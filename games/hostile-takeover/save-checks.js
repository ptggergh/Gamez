// Additional checks for external files. Running this only at the import
// boundary keeps the common autosave path inexpensive on small laptops.
import { industries, products, technologies } from './catalog.js';
import { classes, modelsById } from './motor.js';
import { agreement } from './exchange.js';

function check(ok) {
  if (!ok) throw Error('This file contains invalid game records. Your save was unchanged.');
}
const list = Array.isArray;
const id = x => Number.isSafeInteger(x) && x >= 0;
const text = x => typeof x === 'string' && x.length <= 2048 && !/[<>\u0000-\u001f]/.test(x);
const numbers = (o, names) => check(names.split(' ').every(k => Number.isFinite(o?.[k])));
const labels = (o, names) => check(names.split(' ').every(k => text(o?.[k])));
const index = (items, key) => id(key) && key < items.length;
const tech = key => technologies.some(t => t.id === key);

function exchange(s) {
  const x = s.exchange, company = k => index(s.companies, k);
  check(id(x?.serial) && id(x.sequence));
  for (const k of ['index','lots','cars','models','issues','contracts','deals','ledger']) check(list(x[k]));
  check(x.index.length === classes.length && x.index.every(Number.isFinite));
  const designs = spec => {
    check(index(classes, spec?.kind) && text(spec.name));
    numbers(spec, 'msrp demand reliability');
  };
  const serials = new Set();
  for (const car of [...x.lots, ...x.cars]) {
    check(id(car?.id) && car.id < x.serial && !serials.has(car.id));
    serials.add(car.id);
    numbers(car, 'age miles condition ask');
    if (car.design) designs(car.design);
    else check(index(modelsById, car.model));
  }
  for (const lot of x.lots) {
    check(id(lot.ends) && id(lot.bid) && (lot.bidder === null || company(lot.bidder)));
    check(typeof lot.auction === 'boolean');
  }
  for (const car of x.cars) {
    check(company(car.owner) && id(car.basis) && (car.placement === null || id(car.placement)));
  }
  for (const model of x.models) {
    check(company(model.owner) && id(model.basis) && id(model.days) && id(model.business));
    designs(model.design);
  }
  for (const issue of x.issues) {
    check(company(issue.id) && list(issue.history) && issue.history.every(Number.isFinite));
    numbers(issue, 'shares cents dividend listed');
    check(issue.holdings && typeof issue.holdings === 'object' && !list(issue.holdings));
    for (const [k,v] of Object.entries(issue.holdings)) check(company(Number(k)) && id(v));
  }
  for (const row of x.ledger) {
    check(company(row.id) && text(row.text));
    numbers(row, 'day amount');
  }
  for (const deal of x.deals) {
    check(company(deal.buyer) && company(deal.seller) && ['pending','counter'].includes(deal.status));
    check(id(deal.id) && id(deal.ends) && id(deal.amount));
  }
  for (const order of x.contracts) {
    check(company(order.buyer) && (order.seller === null || company(order.seller)));
    check(['pending','counter','active'].includes(order.status) && Object.hasOwn(agreement, order.kind));
    check(id(order.id) && id(order.business) && index(products, order.product));
    numbers(order, 'ends rate quantity days spend units missed paid');
  }
}

export function validateImport(s) {
  const { size, ai, volatility, complexity, intelligence } = s.options;
  if (s.taken !== undefined) check(list(s.taken) && s.taken.every(text));
  check([8,12,16].includes(size) && id(ai) && ai < 20 && [1,2,3,4].includes(intelligence));
  check(volatility >= 0 && volatility <= 2 && complexity >= .5 && complexity <= 2);
  check(id(s.rng) && id(s.nextEmployee) && id(s.nextBusiness) && s.day > 0);
  check(s.cities.length <= 4 && s.cities.every(text) && s.districts.length === 18*s.cities.length);
  check(s.lots.length === size*size*s.districts.length && s.businesses.length <= s.lots.length);
  numbers(s, 'freight confidence inflation');
  const employees = new Set();
  const employee = e => {
    check(id(e?.id) && !employees.has(e.id));
    employees.add(e.id);
    labels(e,'name role specialty');
    numbers(e,'skill management reliability satisfaction experience training wage');
  };
  s.candidates.forEach(employee);
  for (const c of s.companies) {
    labels(c, 'name strategy logo brand');
    check(typeof c.ai === 'boolean' && typeof c.bankrupt === 'boolean');
    numbers(c, 'cash debt interest payment reputation revenue expenses profit output largestAcquisition arrears');
    numbers(c.breakdown, 'interest principal tax insurance rentalIncome propertyTax');
    for (const h of c.history) numbers(h, 'day revenue expenses profit cash worth rank');
    check(c.research.every(tech) && (c.project === null || (tech(c.project.id) && id(c.project.remaining))));
    for (const sub of c.subsidiaries || []) {
      check(text(sub.name) && list(sub.businesses) && sub.businesses.every(id));
      numbers(sub,'day amount');
    }
  }
  for (const d of s.districts) {
    labels(d,'name type');
    numbers(d,'population income demand value traffic infrastructure growth');
    for (const h of d.households) {
      numbers(h, 'count income size employment education savings loyalty');
      labels(h,'preference occupation transport housing');
    }
  }
  const occupied = new Set();
  for (const l of s.lots) {
    if (l.development !== undefined) check(text(l.development));
    labels(l,'name zone');
    numbers(l,'size land condition traffic price rent tax');
    check(typeof l.built === 'boolean' && typeof l.listed === 'boolean');
    if (l.business !== null) {
      check(!occupied.has(l.business));
      occupied.add(l.business);
    }
  }
  for (const b of s.businesses) {
    if (b.condition !== undefined) {
      for (const [part, amount] of Object.entries(b.condition)) {
        check(['equipment','interior','storage'].includes(part) && id(amount) && amount <= 100);
      }
    }
    check(industries[b.industry]?.products.includes(b.product) && list(b.pipeline));
    labels(b, 'name supplier');
    numbers(b, 'price wage hours ads service equipment interior storage production stock capacity inventoryCost revenue expenses profit customers output satisfaction productivity share brand forSale age routed');
    check(id(b.stock) && id(b.capacity) && b.stock <= b.capacity && b.capacity > 0);
    for (const h of b.history) numbers(h,'day revenue expenses profit customers');
    for (const p of b.pipeline) numbers(p,'day units cost');
    b.staff.forEach(employee);
  }
  for (const item of [...s.news, ...s.events]) {
    labels(item, 'title text');
    check(id(item.day ?? item.until));
  }
  for (const i of industries) {
    check(Object.hasOwn(s.markets,i.input) && Object.hasOwn(s.markets,i.output));
  }
  for (const [name,m] of Object.entries(s.markets)) {
    check(text(name) && text(m.reason) && list(m.history) && m.history.every(Number.isFinite));
    numbers(m,'price demand supply');
  }
  exchange(s);
}
