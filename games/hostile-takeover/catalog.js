// The catalog is immutable world data. Save files store only numeric IDs.
// Name | start | crew | base ticket | gross margin % | operating model | input | output | variants
const rows = {
  Retail: `
Grocery store|3200|2|26|32|retail|Groceries|Groceries|Weekly basket,Fresh produce,Pantry box
Convenience store|2600|1|12|37|retail|Groceries|Groceries|Quick meal,Household goods,Snacks
Clothing boutique|4100|2|54|48|retail|Apparel|Apparel|Everyday wear,Outerwear,Formalwear
Electronics store|8100|2|210|24|retail|Computers|Devices|Laptop,Smart display,Home computer
Furniture store|9700|3|354|39|retail|Furniture|Furniture|Desk,Dining set,Sofa
Hardware shop|5500|2|63|33|retail|Tools|Tools|Hand tools,Fasteners,Power tools
Jewelry shop|15400|2|620|51|luxury|Metals|Jewelry|Necklace,Ring,Watch
Sporting goods shop|6500|2|90|38|retail|Apparel|Sports|Racquet,Running shoes,Training kit
Department store|35000|8|127|35|retail|Apparel|Goods|Home goods,Seasonal collection,Accessories
Discount retailer|13700|4|49|23|retail|Goods|Goods|Family pack,Closeout crate,Essentials
Antique store|4900|1|160|46|luxury|Furniture|Decor|Wall art,Collectibles,Restored table
Shopping mall|124000|9|470|73|rental|Construction|Retail space|Kiosk,Storefront,Anchor unit
Online retailer|2800|1|74|31|online|Goods|Goods|Daily essentials,Home bundle,Office bundle
Bookstore|2900|1|19|42|retail|Paper|Books|Novel,Textbook,Art album
Garden center|5400|2|37|43|retail|Plants|Plants|Seed tray,Herb pot,Fruit tree
Athletic footwear|3600|1|79|38|retail|Apparel|Sports|Trail shoe,Court shoe,Walking shoe`,
  Hospitality: `
Coffee shop|1800|1|8|65|food|Groceries|Meals|Espresso,Coffee and pastry,Iced coffee
Bakery|2900|2|13|58|food|Grain|Meals|Bread loaf,Pastry box,Cake
Fast food restaurant|7700|3|15|54|food|Groceries|Meals|Lunch combo,Wrap meal,Family meal
Fine dining|17200|5|98|62|luxury|Produce|Meals|Seasonal plate,Tasting menu,Chef selection
Food truck|1150|1|11|55|food|Groceries|Meals|Rice bowl,Street tacos,Pita pocket
Hotel|44000|8|146|72|rental|Goods|Lodging|City room,Double room,Corner suite
Resort|128000|12|352|76|rental|Groceries|Lodging|Spa stay,Villa stay,Family week
Caterer|3400|2|143|48|food|Produce|Meals|Lunch platters,Event buffet,Banquet dinner
Ice cream shop|2300|1|7|61|food|Dairy|Meals|Scoops,Fruit sorbet,Sundae
Meal factory|24200|5|73|29|factory|Produce|Groceries|Prepared box,Frozen dinners,Meal kit
Noodle bar|4100|2|18|51|food|Grain|Meals|Broth bowl,Noodle box,Hot pot
Juice stand|900|1|6|60|food|Produce|Meals|Cold pressed juice,Blended juice,Fruit smoothie`,
  Automotive: `
Used car dealership|3600|1|2200|23|dealer|Vehicles|Vehicles|City compact,Family sedan,Utility van
New car dealership|24600|4|13800|16|dealer|Vehicles|Vehicles|Hatchback,Modern sedan,Crossover
Luxury dealership|62800|5|35000|21|luxury|Vehicles|Vehicles|Tourer,Executive sedan,Flagship SUV
Exotic dealership|116000|4|79500|25|luxury|Vehicles|Vehicles|Roadster,Sports coupé,Track special
Auto repair shop|4100|2|142|56|service|Parts|Repair|Service check,Engine repair,Transmission work
Performance tuning|7700|2|325|53|service|Parts|Repair|Intake kit,Suspension package,Power package
Tire shop|5300|2|173|36|retail|Tires|Tires|All season set,Touring set,Winter set
Car wash|2400|1|19|72|service|Water|Cleaning|Exterior wash,Wash and wax,Full wash
Detail studio|1950|1|79|66|service|Goods|Cleaning|Cabin clean,Paint polish,Full detail
Auto parts shop|4900|2|67|34|retail|Parts|Parts|Brake kit,Ignition kit,Lighting kit
Car rental|16500|3|82|61|rental|Vehicles|Mobility|Compact rental,Sedan rental,Van rental
Vehicle assembly|95000|12|8300|24|factory|Parts|Vehicles|Fleet compact,Urban SUV,Electric coupe
Auto auction house|15800|3|257|71|broker|Vehicles|Trade|Inspection,Consignment,Fleet sale
Car transporter|12100|2|390|42|freight|Energy|Freight|Single tow,Dealer run,Enclosed transport
EV charging station|8200|1|31|37|service|Energy|Mobility|Top up,Full charge,Fleet charge
Battery plant|43000|6|412|32|factory|Metals|Batteries|Starter pack,Hybrid battery,EV battery`,
  Manufacturing: `
Steel mill|67000|9|680|22|factory|Ore|Steel|Rolled steel,Structural beam,Steel plate
Aluminum refinery|48000|7|791|26|factory|Ore|Metals|Sheet stock,Ingots,Aircraft alloy
Electronics plant|41000|6|236|29|factory|Chips|Devices|Display,Audio board,Sensor module
Computer factory|54300|7|570|26|factory|Chips|Computers|Office desktop,Notebook,Workstation
Furniture factory|19200|4|260|35|factory|Timber|Furniture|Shelving,Cabinet,Bed frame
Textile mill|18600|5|46|28|factory|Fiber|Apparel|Cotton roll,Woven fabric,Technical fabric
Truck factory|135000|14|12400|25|factory|Steel|Vehicles|Cargo van,Flatbed truck,Heavy tractor
Tire plant|27400|5|84|29|factory|Rubber|Tires|Commuter tire,SUV tire,Truck tire
Building materials|16400|4|92|31|factory|Stone|Construction|Concrete mix,Roofing panels,Floor tiles
Packaging plant|13600|3|32|27|factory|Paper|Packaging|Shipping box,Mailers,Display carton
Industrial equipment|71000|8|2400|27|factory|Steel|Machinery|Motor,Compressor,Hydraulic lift
Appliance plant|32700|6|380|29|factory|Devices|Goods|Oven,Refrigerator,Washer
Machine shop|9300|3|149|37|factory|Steel|Parts|Bearing,Gear set,Axle
Tool factory|17200|4|47|39|factory|Steel|Tools|Fasteners,Socket set,Power drill
Paper mill|21700|5|73|26|factory|Timber|Paper|Pulp,Office paper,Card stock
Glassworks|24200|5|126|33|factory|Stone|Glass|Pane,Bottle crate,Tempered sheet`,
  Technology: `
Software studio|5300|2|165|78|digital|Cloud|Software|Office license,Design license,Enterprise license
Computer repair|1600|1|82|62|service|Devices|Repair|Diagnostics,Hardware repair,Data recovery
Game studio|8200|3|37|76|digital|Software|Games|Strategy game,Adventure game,Simulation game
Data center|76000|7|390|47|factory|Energy|Cloud|Storage block,Compute rack,Server cluster
Cloud computing|23500|4|177|58|digital|Computers|Cloud|Hosting plan,Compute hours,Private cluster
Chip foundry|136000|11|178|34|factory|Metals|Chips|Controller,Processor,Accelerator
Internet provider|33800|5|91|56|digital|Cloud|Network|Home line,Fiber line,Dedicated line
Smartphone factory|57000|8|371|30|factory|Chips|Devices|Pocket phone,Camera phone,Foldable phone
AI research lab|42000|6|562|67|digital|Cloud|Software|Language tools,Vision tools,Planning system
Robotics workshop|64000|7|1510|36|factory|Chips|Machinery|Sorting arm,Assembly arm,Warehouse robot
Design agency|2600|1|139|81|digital|Software|Marketing|Brand guide,Website design,Product design
Network installer|4800|2|203|48|service|Devices|Network|Home router,Office network,Building network`,
  'Real estate': `
Rental houses|13600|1|72|75|rental|Construction|Housing|Room lease,Cottage lease,House lease
Apartment complex|52900|4|119|79|rental|Construction|Housing|Studio lease,Apartment lease,Duplex lease
Office tower|88000|5|276|78|rental|Construction|Offices|Private office,Office suite,Full floor
Industrial warehouse|22800|3|129|68|warehouse|Energy|Storage|Pallet bay,Loading bay,Cold storage
Construction company|17400|5|1260|32|construction|Construction|Development|Foundation,Structure,Turnkey build
Property developer|36500|5|1920|36|construction|Construction|Development|Infill project,Mixed use block,Business park
Property manager|3100|1|126|71|broker|Software|Housing|Tenant search,Lease management,Portfolio care
Luxury residences|107000|6|502|74|rental|Furniture|Housing|Loft,Penthouse,Garden villa
Shopping center|65800|5|254|72|rental|Construction|Retail space|Stall,Shop unit,Showroom
Land developer|25200|4|1370|38|construction|Stone|Development|Grading,Utility lines,Road access
Self storage|12300|1|36|81|warehouse|Energy|Storage|Locker,Storage room,Container
Renovation crew|5700|2|471|41|construction|Tools|Development|Painting,Kitchen refit,Full remodel`,
  Resources: `
Grain farm|6800|2|42|49|farm|Water|Grain|Wheat,Oats,Corn
Livestock ranch|11900|3|74|43|farm|Grain|Dairy|Milk crate,Cream crate,Cheese wheel
Greenhouse|3900|2|31|52|farm|Water|Produce|Lettuce,Tomatoes,Berries
Timber company|12100|3|121|46|extract|Energy|Timber|Logs,Boards,Hardwood
Quarry|23200|4|157|47|extract|Energy|Stone|Gravel,Limestone,Granite
Food processor|17200|4|52|32|factory|Grain|Groceries|Flour,Cereal,Snack bars
Recycling plant|18600|4|62|45|extract|Energy|Metals|Scrap metal,Aluminum batch,Copper batch
Renewable power|41400|3|138|68|extract|Machinery|Energy|Solar power,Wind power,Stored power
Water utility|24600|4|74|53|extract|Energy|Water|Irrigation water,Filtered water,Process water
Farm equipment|38900|6|1270|29|factory|Steel|Machinery|Plow,Seeder,Tractor
Metal mine|37200|6|271|37|extract|Machinery|Ore|Iron ore,Bauxite,Copper ore
Plant nursery|3200|1|27|49|farm|Water|Plants|Seedlings,Shrubs,Young trees
Fiber plantation|8400|2|53|41|farm|Water|Fiber|Cotton,Flax,Jute
Rubber plantation|12600|3|75|46|farm|Water|Rubber|Raw latex,Rubber sheets,Industrial rubber`,
  Services: `
Trucking company|11800|2|344|39|freight|Energy|Freight|Pallet run,Local haul,Long haul
Delivery company|3700|2|24|54|freight|Energy|Delivery|Parcel,Next day parcel,Same day parcel
Logistics depot|19800|4|179|52|warehouse|Packaging|Storage|Receiving,Order picking,Distribution
Shipping line|58400|7|1090|38|freight|Energy|Freight|Coastal freight,Container,Refrigerated load
Courier desk|1450|1|21|57|freight|Energy|Delivery|Documents,Small parcel,Priority parcel
Taxi company|6200|2|27|57|freight|Energy|Mobility|City ride,Airport ride,Private hire
Bus company|32000|5|9|58|freight|Energy|Mobility|Local ticket,Express ticket,Day pass
Cleaning service|940|1|72|75|service|Goods|Cleaning|Home clean,Office clean,Deep clean
Advertising agency|4100|2|230|73|digital|Software|Marketing|Local campaign,Online campaign,City campaign
Insurance office|9400|3|167|46|broker|Software|Insurance|Property policy,Vehicle policy,Commercial cover
Accounting firm|3100|1|153|81|broker|Software|Finance|Bookkeeping,Payroll,Annual report
Consultancy|3500|1|264|79|broker|Software|Advice|Operations review,Growth plan,Restructuring
Recruitment agency|4300|2|180|72|broker|Marketing|Recruitment|Job posting,Shortlist,Executive search
Fitness center|8300|2|29|74|service|Goods|Fitness|Day pass,Class pass,Personal training
Entertainment venue|14900|4|36|63|service|Energy|Leisure|Admission,Exhibit ticket,Group pass
Photo studio|2400|1|95|69|service|Paper|Media|Portrait session,Product shoot,Event shoot
Bike workshop|1700|1|39|53|service|Parts|Repair|Puncture fix,Tune up,Wheel rebuild
Parcel lockers|5100|1|14|58|warehouse|Energy|Delivery|Small locker,Large locker,Return locker`
}

const roles = { retail:'Cashier', service:'Sales associate', food:'Cook', luxury:'Sales associate', dealer:'Sales associate',
  broker:'Accountant', digital:'Engineer', factory:'Manufacturing worker', farm:'Grower', extract:'Operator',
  construction:'Builder', warehouse:'Warehouse worker', online:'Marketing specialist', rental:'Property manager', freight:'Driver' }
export const industries = [], products = []
export const sectors = Object.keys(rows)
for (const [sector, data] of Object.entries(rows)) {
  for (const row of data.trim().split('\n')) {
    const [name, cost, staff, ticket, pct, kind, input, output, variants] = row.split('|')
    const id = industries.length
    const role = sector==='Automotive' && kind==='service' ? 'Mechanic' : roles[kind]
    const wage = ({digital:135,broker:110,food:65,farm:74,service:79,retail:68,extract:95,construction:102,factory:98,freight:87,warehouse:82,luxury:114}[kind] || 91) + id%9
    const industry = {id,name,sector,kind,cost:+cost,staff:+staff,wage,margin:pct/100,input,output,role,products:[],ticket:+ticket}
    for (const [index,variant] of variants.split(',').entries()) {
      for (const [level,tier] of ['Budget','Standard','Premium','Luxury'].entries()) {
        const retail = Math.max(2,Math.round(ticket * [.72,1,1.55,2.55][level] * [.83,1,1.27][index]))
        const wholesale = Math.max(1,Math.round(retail*(1-industry.margin) * [1.06,1,.97,.93][level]))
        const storage = (kind==='dealer' ? 7 : kind==='factory'||kind==='extract' ? 3 : 1) + index
        const item = {
          id:products.length,name:variant+' · '+tier, industry:id,tier,quality:30+level*21+index,retail,
          wholesale,cost:Math.max(1,Math.floor(wholesale*.77)),storage,shipping:Math.max(.08,wholesale*.035*storage**.5),
          time:kind==='farm' ? 4+index : kind==='factory'||kind==='construction' ? 2+index : 1,
          durability:kind==='food'? 2+index : name==='Grocery store'? 6 : kind==='farm'?10: 60+level*45,
          season:(id*3+index)%4, demand:[1.26,1,.69,.38][level]*[1,.91,.81][index], recognition:18+(id*7+index*11+level*3)%43
        }
        industry.products.push(item.id)
        products.push(item)
      }
    }
    industries.push(industry)
  }
}

export const technologies = [
  {id:'routing',name:'Route planning',cost:1800,days:8,description:'Combine supplier runs to reduce freight and last-mile delivery costs.'},
  {id:'cold',name:'Cold storage',cost:2500,days:10,description:'Reduce spoilage and extend shelf life for groceries, meals and harvests.'},
  {id:'quality',name:'Quality assurance',cost:3800,days:14,description:'Catch defects before shipping. Fewer returns and better customer reviews.'},
  {id:'energy',name:'Smart grid',cost:5200,days:15,description:'Schedule power-intensive work off peak to cut energy costs by 38%.'},
  {id:'software',name:'Sales analytics',cost:6500,days:18,description:'Managers adjust prices more precisely. Online stores and software reach more customers.'},
  {id:'lean',name:'Precision tooling',cost:9100,days:21,description:'Reduce input waste by 11% in manufacturing and construction.'},
  {id:'automation',name:'Factory robotics',cost:16500,days:28,description:'Increase factory and warehouse throughput with fewer staff.'},
  {id:'vehicles',name:'Vehicle design',cost:22000,days:30,description:'Improve showroom demand and the reliability of assembled vehicles.'}
]
