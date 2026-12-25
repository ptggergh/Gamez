# HOSTILE TAKEOVER

[Play on Gamez](https://ptggergh.github.io/Gamez/games/hostile-takeover/)

Choose **Single Player** for a local economy with three browser saves, or **Multiplayer** to play with 2–8 friends in a shared world. Every company, currency and security is fictional.

Single Player includes New company, Load game and Continue when a save exists. Multiplayer uses a guest session in this browser. Keep its site data to retain access to online worlds. The host uses a private access code to create a room, then shares only the 12-character invite code. Everyone joins before the host starts the world. Choose Main menu to switch modes.

## Start a company

The default city has 18 districts and 2,592 properties. Your company has $10,000, no debt and no locations. Difficulty controls how AI rivals plan. Expand into three additional regions from Properties. There is no victory screen or wealth cap.

- **Open a business.** Pick one of 116 industries. The opening quote includes initial inventory, four days of rent, recruiting and equipment. Compare different products and staffing levels. You work at the oldest location, covering one position.
- **Run a production chain.** Factories, farms and extraction sites can route supplies into compatible businesses through Logistics. Research can reduce energy use, shipping costs and spoilage. Transport between regions costs more.
- **Develop land.** Buy a vacant lot, inspect it, then choose Develop property. Assemble up to 12 unlisted sites in the same district for a larger project. Lease the new space to tenants or run your own operations.
- **Trade vehicles.** Compare condition, mileage, repair costs and market value. Buy directly or join an auction, restore a car, assign it to a fleet or sell through a staffed dealership.
- **Compete.** Hire specialists, review demand in the commodity market, propose contracts and buy listed divisions. Earnings, assets and obligations affect takeover valuations. Use Finances to review cash, debt service and recovery.
- **Control time.** Space pauses and resumes. The step button settles one day. The local economy waits while a dialog or form field is active. When offline simulation is enabled, an unpaused game advances at 1× for up to 30 days after an absence.

## Saving

Three IndexedDB slots use the database `gamez.hostile-takeover.singleplayer`. Each completed action and day saves automatically. The previous save is retained for recovery. Use Settings to export a JSON copy, change performance options or switch slots. Clearing browser data removes local saves. Saves are specific to the browser profile and origin.

## Scope of this release

Residents and small independent stores are modeled in district groups. Corporate locations, staff, vehicles and inventories have individual records. The 1,392 catalog entries include product and service variants across four price tiers. Consumer and wholesale markets combine local companies with regional supply. Events are generated from economic conditions and variations on market shocks. Regional expansion shares one corporate treasury. Acquired divisions operate under the buyer.

Available agreements cover wholesale supply, freight, fleet maintenance and joint advertising. Negotiated real-estate leases, separately incorporated subsidiaries, joint construction contracts, international customs and bespoke product design outside vehicles are not included. Data tables use bounded pages, and the canvas redraws by district. Browser performance varies with device, storage speed and company size.

## Developer notes

Serve this directory over HTTP or HTTPS. Opening the HTML directly from disk can block native ES modules and workers. The player site requires no installed dependencies. Source is split across the UI (`app.js`, `operations.js`, `trading.js`, `reports.js`, `map.js`), command rules (`validation.js`, `exchange.js`, `development.js`, `surplus.js`), daily simulation (`engine.js`, `economy.js`, `city.js`, `markets.js`, `ai.js`) and storage (`provider.js`, `worker.js`, `session.js`, `storage.js`).

See the [multiplayer setup guide](multiplayer/README.md) for trusted provisioning, validation, SQL policies, revision control, reconnects and remaining work. Only Multiplayer connects to Supabase. The public site does not load test code or the server entry points.

Run the core tests with Node 24 from the game directory.

```sh
node --test tests/economy.mjs tests/development.mjs tests/exchange.mjs
```

The two database tests use a disposable PostgreSQL instance with simulated authentication. The browser tests use a temporary loopback server. Install test-only packages in a development checkout, set `CHROMIUM_PATH` to an installed Chromium-based browser, then run the complete suite.

```sh
npm install --no-save --no-package-lock @electric-sql/pglite@0.6.4 playwright-core@1.66.0
node --test tests/*.mjs tests/*.cjs
```

Barlow Condensed is included under the [SIL Open Font License](barlow-license.txt).

