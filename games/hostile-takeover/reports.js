import { industries } from './catalog.js';
import { credit, value, worth } from './economy.js';
import { holdingValue, valuation } from './exchange.js';
import { sum } from './utils.js';
import { esc, num, money, pct, tone, delta, icon, mark, field, select, btn, nav, meters, table, chart, empty } from './ui.js';

let ranking = 'worth', historyDays = 0, query = '', newsPage = 0, commodity = '';
const line = (label, amount) => `<div class="between"><span class="muted">${label}</span><strong>${amount}</strong></div>`;
const badge = (c, actor) => `<div class="row">${mark(c)}<div><strong>${esc(c.name)}</strong>${c.id === actor ? ' <span class="tag good">You</span>' : ''}
  <div class="small muted">${c.bankrupt ? 'In receivership' : c.ai ? esc(c.strategy) : 'Founder'}</div></div></div>`;
const tag = value => `<span class="tag">${value}</span>`;
const panel = (title, content, right = '') => `<section class="panel stack"><div class="between"><h2>${title}</h2>${right}</div>${content}</section>`;
const ratio = (a, b) => b > 0 ? a / b : 0;
const activity = (s, c) => s.businesses.filter(b => b.owner === c.id);
const portfolio = (s, c) => sum(s.lots, l => l.owner === c.id ? l.price : 0);
const formatChange = v => `<span class="${tone(v)}">${v > 0 ? '+' : ''}${pct(v)}</span>`;

function creditForm(label, maximum) {
  const borrow = label === 'Borrow';
  return `<form class="row filterbar" data-act="rep-${borrow ? 'borrow' : 'repay'}">
    ${field(label + ' up to ' + money(maximum), 'amount', Math.min(borrow ? 1000 : maximum, maximum),
      'type="number" min="1" max="' + maximum + '" step="1" required')}
    <button class="${borrow ? 'primary' : ''}" type="submit">${label}</button>
  </form>`;
}

function finance({ state: s, actor, me: c }) {
  const branches = activity(s, c);
  const capacity = credit(s, actor), canPay = Math.max(0, Math.min(c.debt, c.cash));
  const total = worth(s, actor), h = c.history, recent = h.slice(-30);
  const income = sum(recent, x => x.revenue), costs = sum(recent, x => x.expenses);
  const avg = ratio(sum(recent, x => x.profit), recent.length);
  const principal = Math.min(c.debt, c.payment);
  const horizon = Math.ceil(ratio(c.debt, principal));
  const interest = Math.ceil(c.debt * c.interest / 360);
  const estimate = c.cash + avg * 7 - Math.min(c.debt, principal * 7);
  const history = h.slice(-90);
  const reset = s.options.bankruptcy === 'strict' ? 1250 : 3500;
  const recovery = c.bankrupt ? `<section class="notice stack">
    <h2>Company in receivership</h2><p>Restructuring releases your debts and surrenders your portfolio. You can start again with ${money(reset)} in the same economy.</p>
    <div>${btn('rep-recover', 'Review restructuring', '', 'danger')}</div></section>` : '';
  const balance = panel('Balance sheet',
    line('Cash', money(c.cash)) +
    line('Businesses', money(sum(branches, b => value(s, b)))) +
    line('Property', money(portfolio(s, c))) +
    line('Vehicles, shares & escrow', money(holdingValue(s, actor))) +
    line('Debt', money(-c.debt)) + '<hr>' + line('Net worth', money(total)),
    tag('Day ' + num(s.day)));
  const plot = panel('Net worth', chart(history.map(x => x.worth), 155) +
    (history.length ? `<div class="between small muted">Day ${num(history[0].day)} · ${money(history[0].worth)}<span>Day ${num(history.at(-1).day)} · ${money(history.at(-1).worth)}</span></div>` : ''),
    history.length > 1 ? delta(history.at(-1).worth - history[0].worth) : tag('Daily close'));
  const financing = panel('Corporate credit',
    line('Outstanding principal', money(c.debt)) +
    line('Available credit', money(capacity)) +
    (principal ? line('Next principal payment', money(principal)) +
      line('Next interest charge', money(interest)) +
      `<p class="small">${num(horizon)} daily payments left. Extra payments shorten the term.</p>` : '') +
    (capacity ? creditForm('Borrow', capacity) : '') +
    (canPay && !c.bankrupt ? creditForm('Repay', canPay) : '') +
    `<p class="small">New loans add daily principal payments for up to 180 days. Property, reputation and recent profits affect your credit limit.</p>`,
    tag(pct(c.interest) + ' annual interest'));
  const earnings = panel('Income statement',
    line('Revenue', money(income)) + line('Expenses', money(-costs)) +
    line('Net profit', delta(sum(recent, x => x.profit))) + '<hr>' +
    line('Average daily profit', delta(avg)) +
    line('Cash in seven days', recent.length ? money(estimate) : 'Awaiting results') +
    `<p class="small">This estimate carries forward recent profit and deducts scheduled principal. Changes in inventory, investments and market conditions can shift actual cash flow.</p>`,
    tag(recent.length ? 'Last ' + recent.length + (recent.length === 1 ? ' day' : ' days') : 'No trading days yet'));
  const d = c.breakdown;
  const detail = panel('Latest settlement',
    `<div class="grid2">
      <div class="stack">${line('Rental income', money(d.rentalIncome))}
        ${line('Property tax', money(d.propertyTax))}
        ${line('Income tax', money(d.tax))}${line('Insurance', money(d.insurance))}</div>
      <div class="stack">${line('Interest paid', money(d.interest))}
        ${line('Principal repaid', money(d.principal))}
        ${line('Payroll at current branches', money(sum(branches, b => b.breakdown?.payroll || 0)))}
        ${line('Automatic restocking', money(sum(branches, b => b.breakdown?.purchases || 0)))}</div>
    </div><p class="small">Repaying principal reduces debt. Inventory purchases affect cash immediately and count as expenses as goods sell or expire.</p>`,
    tag('Day ' + num(s.day)));
  const statement = recent.length ? panel('Daily statements',
    table(['Day', 'Revenue', 'Expenses', 'Net profit', 'Closing cash', 'Net worth'],
      recent.slice().reverse().map(x => [num(x.day), money(x.revenue), money(x.expenses), delta(x.profit), money(x.cash), money(x.worth)]))) : '';
  return recovery + meters(['Cash', money(c.cash)], ['Revenue', money(c.revenue), 'Latest day'],
    ['Expenses', money(c.expenses), 'Latest day'], ['Net profit', delta(c.profit), 'Latest day']) +
    `<div class="split">${plot}${balance}</div><div class="split">${earnings}${financing}</div>` + detail + statement;
}

// Each metric uses the same aggregate for the standings and side-by-side view.
const metrics = {
  worth: ['Net worth', money, 'Cash and holdings less outstanding debt.'],
  valuation: ['Corporate valuation', money, 'Estimated business value including earnings, reputation and growth.'],
  profit: ['Monthly profit', delta, 'Net profit over the last 30 trading days.'],
  revenue: ['Revenue', money, 'Revenue over the last 30 trading days.'],
  staff: ['Employees', num, 'Current employees across all branches.'],
  share: ['Market share', pct, 'Share of the last 30 days of revenue among ranked corporations.'],
  property: ['Real estate', money, 'Current assessed value of owned lots and buildings.'],
  reputation: ['Brand reputation', v => num(v) + ' / 100', 'Customer reputation across all branches.'],
  output: ['Manufacturing output', num, 'Units produced by factories during the latest day.'],
  margin: ['Business efficiency', pct, 'Net profit divided by revenue over the last 30 days.'],
  acquisition: ['Largest acquisition', money, 'Largest successful purchase of another operation.'],
  growth: ['Company growth', pct, 'Net worth change relative to the first recorded close in the last 30 days.'],
  stability: ['Financial stability', pct, 'Share of profitable days in up to 90 trading days.']
};
function scores(s) {
  const rows = s.companies.filter(c => c.mergedInto == null).map(c => {
    const firms = activity(s, c), month = c.history.slice(-30), track = c.history.slice(-90);
    const profit = sum(month, x => x.profit), revenue = sum(month, x => x.revenue);
    const net = worth(s, c.id), initial = month[0]?.worth;
    return {
      c, worth: net, valuation: valuation(s, c), profit, revenue, branches: firms.length,
      staff: sum(firms, b => b.staff.length), property: portfolio(s, c), reputation: c.reputation,
      output: sum(firms, b => industries[b.industry].kind === 'factory' ? b.output : 0),
      margin: ratio(profit, revenue), acquisition: c.largestAcquisition || 0,
      growth: initial ? (net - initial) / Math.abs(initial) : 0,
      stability: ratio(track.filter(x => x.profit > 0).length, track.length)
    };
  });
  const total = sum(rows, r => r.revenue);
  for (const row of rows) row.share = ratio(row.revenue, total);
  return rows;
}
const compareButton = (r, actor) => r.c.id === actor ? nav('finance', 'Finances') : btn('rep-compare', 'Compare', r.c.id);
const canOffer = (r, me) => !r.c.bankrupt && !me.bankrupt && (r.branches > 0 || r.property > 0);
const offer = (r, me) => canOffer(r, me) ? btn('trade-deal', 'Make offer', r.c.id) : '';
function competitors({ state: s, actor, me }) {
  const rivals = scores(s).filter(r => r.c.id !== actor).sort((a, b) => b.valuation - a.valuation);
  if (!rivals.length) return empty('No rival corporations', 'Independent businesses and households still trade in your city.', nav('market', 'Open marketplace'));
  return meters(['Rivals', num(rivals.length)], ['Rival branches', num(sum(rivals, r => r.branches))],
    ['Rival employees', num(sum(rivals, r => r.staff))], ['Your valuation', money(valuation(s, me))]) +
    panel('Corporate directory', table(['Company', 'Valuation', 'Branches', '30d profit', 'Cash', 'Actions'],
      rivals.map(r => [badge(r.c, actor), money(r.valuation), num(r.branches), delta(r.profit), money(r.c.cash),
        `<div class="row">${compareButton(r, actor)}${offer(r, me)}</div>`])),
      nav('leaders', 'Rankings ' + icon('arrow')));
}

function compare(id, { state: s, actor, me, modal }) {
  const list = scores(s), player = list.find(r => r.c.id === actor), rival = list.find(r => r.c.id === id);
  if (!rival || !player) return;
  const firms = activity(s, rival.c);
  modal('Company comparison', `<div class="stack">
    <div class="between">${badge(me, actor)}${badge(rival.c, actor)}</div>
    ${table(['Measure', esc(me.name), esc(rival.c.name)], [
      ['Cash', money(me.cash), money(rival.c.cash)], ['Outstanding debt', money(me.debt), money(rival.c.debt)],
      ...Object.entries(metrics).map(([key, [title, format]]) => [title, format(player[key]), format(rival[key])])
    ])}
    ${firms.length ? '<h3>Rival operations</h3>' + table(['Location', 'Industry', 'Price index', 'Daily profit'], firms.map(b =>
      [esc(s.districts[s.lots[b.lot].district].name), esc(industries[b.industry].name), num(b.price) + '%', delta(b.profit)])) : ''}
    <div class="row">${offer(rival, me)}</div></div>`);
}

function leaders({ state: s, actor, me }) {
  const ranked = scores(s).sort((a, b) => b[ranking] - a[ranking]);
  const [label, format, hint] = metrics[ranking];
  const top = ranked[0][ranking], current = ranked.find(r => r.c.id === actor);
  const yourRank = ranked.findIndex(r => r[ranking] === current[ranking]) + 1;
  const rows = ranked.map(r => {
    const rank = ranked.findIndex(other => r[ranking] === other[ranking]) + 1;
    return ['#' + rank, badge(r.c, actor), `<strong>${format(r[ranking])}</strong>`,
      `<div class="progress" style="min-width:78px"><i style="width:${Math.max(0, ratio(r[ranking], top)) * 100}%"></i></div>`,
      compareButton(r, actor)];
  });
  const filters = `<form data-act="rep-rank" class="row filterbar">
    ${select('Rank by', 'metric', Object.entries(metrics).map(([k, [name]]) => [k, name]), ranking)}
    <button type="submit">Apply</button></form>`;
  const history = me.history.slice(-90);
  const days = history.length ? [1, 7, 14, 30, 60, 90].filter(n => n <= history.length).map(n =>
    [n, 'Day ' + num(history.at(-n).day)]) : [];
  const offset = days.some(([n]) => n === historyDays) ? historyDays : 1;
  const day = history.at(-offset)?.day;
  const old = s.companies.map(c => ({ c, row: c.history.find(h => h.day === day) }))
    .filter(x => x.row).sort((a,b) => a.row.rank - b.row.rank);
  const past = old.length ? panel('Historical net worth',
    table(['Rank', 'Corporation', 'Net worth', 'Daily profit'], old.map(({ c, row }) =>
      ['#' + row.rank, badge(c, actor), money(row.worth), delta(row.profit)])),
    `<form data-act="rep-history" class="row filterbar">${select('Close', 'days', days, offset)}<button>View</button></form>`) : '';
  return panel('World standings', `<div class="between"><p>${hint}</p>${tag('Your rank · #' + yourRank + ' of ' + ranked.length)}</div>` +
    table(['Rank', 'Corporation', label, 'Relative', 'Details'], rows), filters) + past;
}

function marketView(s) {
  const markets = Object.entries(s.markets).map(([name, m]) => {
    const previous = m.history.at(-8) || m.history[0] || 1;
    return { name, m, change: m.price / previous - 1 };
  }).sort((a,b) => Math.abs(b.change) - Math.abs(a.change));
  const { name, m } = markets.find(x => x.name === commodity) || markets[0];
  // Hold today's supply, orders and freight constant for a one-day scenario.
  const imbalance = m.demand / Math.max(.12, m.supply);
  const target = Math.min(2.25, Math.max(.56, imbalance ** .87 * (1 + .09 * (s.freight - 1))));
  const projected = m.price + .21 * (target - m.price);
  const flow = `<form data-act="rep-market" class="row filterbar">
      ${select('Commodity', 'commodity', markets.map(x => x.name).sort(), name)}
      <button type="submit">Inspect</button></form>
    <div class="between"><strong>${esc(name)}</strong>${tag(pct(m.price) + ' of launch price')}</div>
    ${chart(m.history.map(x => x * 100), 100)}
    ${line('Demand ÷ supply', imbalance.toFixed(2) + '×')}
    ${line('Next-day outlook', formatChange(projected / m.price - 1))}
    <p class="small">${esc(m.reason)}. The outlook assumes today’s supply, orders and freight costs hold steady.</p>`;
  const movers = table(['Commodity', 'Price index', '7d shift'], markets.slice(0, 7).map(x => [
    btn('rep-item', esc(x.name), x.name, 'quiet tiny'), pct(x.m.price), formatChange(x.change)
  ]));
  return panel('Price history', flow) + panel('Largest moves', movers);
}
function news({ state: s }) {
  const all = s.news.filter(article => (article.title + ' ' + article.text).toLowerCase().includes(query.toLowerCase()));
  const offset = Math.min(newsPage, Math.max(0, Math.ceil(all.length / 12) - 1));
  const events = s.events.length ? panel('Active events', s.events.map(e => `<article class="article">
    <div class="between"><strong>${esc(e.title)}</strong>${tag('Through day ' + num(e.until - 1))}</div>
    <p>${esc(e.text)}</p></article>`).join('')) : '';
  const find = `<form data-act="rep-search" class="row">
    <input type="search" name="query" aria-label="Search news" placeholder="Company or industry" value="${esc(query)}" maxlength="80">
    <button type="submit">${icon('search')} Search</button>${query ? btn('rep-reset','Clear','','quiet','type="button"') : ''}</form>`;
  const feed = all.slice(offset * 12, offset * 12 + 12).map(article => `<article class="article">
    <div class="label">Day ${num(article.day)}</div>
    <h3>${esc(article.title)}</h3><p>${esc(article.text)}</p></article>`).join('') || '<p>No stories match your search.</p>';
  const pager = all.length > 12 ? `<div class="between">
    ${btn('rep-news', 'Newer', offset - 1, '', offset ? '' : 'disabled')}
    <span class="small muted">${offset + 1} / ${Math.ceil(all.length / 12)}</span>
    ${btn('rep-news', 'Older', offset + 1, '', all.length <= (offset + 1) * 12 ? 'disabled' : '')}</div>` : '';
  return meters(['Consumer confidence', pct(s.confidence)], ['Price level', pct(s.inflation)],
    ['Freight index', pct(s.freight)], ['Active events', num(s.events.length)]) +
    `<div class="split"><div class="stack">${events}${panel('Business wire', feed + pager, find)}</div>
      <div class="stack">${marketView(s)}</div></div>`;
}

export function reports(page, ctx) {
  return ({ finance, competitors, leaders, news })[page](ctx);
}
export async function reportClick(action, el, ctx) {
  const id = el.dataset.id;
  const input = key => new FormData(el).get(key);
  switch (action) {
    case 'rep-borrow': case 'rep-repay': {
      const type = action === 'rep-borrow' ? 'BORROW' : 'REPAY';
      const amount = Number(input('amount'));
      if (await ctx.send({ type, amount })) ctx.toast((type === 'BORROW' ? 'Borrowed ' : 'Repaid ') + money(amount));
      return;
    }
    case 'rep-recover':
      ctx.modal('Restructure the company', `<div class="stack"><p>Creditors take your remaining assets. Your debt, research and reputation reset. You keep the company name and restart with ${money(ctx.state.options.bankruptcy === 'strict' ? 1250 : 3500)}.</p>
        ${btn('rep-confirm', 'Confirm restructuring', '', 'danger')}</div>`);
      return;
    case 'rep-confirm':
      if (await ctx.send({ type: 'RECOVER' })) ctx.close();
      return;
    case 'rep-compare': return compare(Number(id), ctx);
    case 'rep-rank': ranking = input('metric'); break;
    case 'rep-history': historyDays = Number(input('days')); break;
    case 'rep-search': query = input('query').trim(); newsPage = 0; break;
    case 'rep-reset': query = ''; newsPage = 0; break;
    case 'rep-news': newsPage = Math.max(0, Number(id)); break;
    case 'rep-market': commodity = input('commodity'); break;
    case 'rep-item': commodity = id; break;
    default: return;
  }
  ctx.render();
}
