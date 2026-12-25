# Hostile Takeover online integration

Gamez currently starts a local, single-player simulation. It needs no account or cloud service. This directory contains the shared-world transaction code and an optional PostgreSQL migration. No online game is deployed or advertised.

## Connection model

| File | Responsibility |
| --- | --- |
| `../provider.js` | The UI can use `list`, `open`, `snapshot`, `subscribe` and `dispatch` with either provider. The online provider sends commands and refreshes server snapshots. It rejects client clock changes and imported worlds. |
| `authority.js` | A verified account maps to one human company through membership. The server accepts named commands with a limited set of fields. It runs the same engine that drives single-player. |
| `server.js` | `endpoint(service, siteOrigin)` returns an HTTP handler. `supabaseStore(service)` connects the authority to the database. |
| `provision.js` | A trusted server job can call `provisionWorld(service, options)` to create a private world for an ordered list of existing Auth accounts. There is no player-facing provisioning route. |
| `schema.sql` | Private world state, members, command receipts and revision notifications live in their own tables. Row policies limit reads to the caller’s membership and world revision notices. Only the service can call the game RPCs. |

The service loads an isolated snapshot and evaluates the command against it. A transaction locks the world, rechecks membership and compares the revision. The snapshot, receipt and notice commit together. Orders for the same property, auction or surplus lot cannot both commit against one revision. A stale order needs review against the new price or owner. Retrying an identical command with the same request ID returns the latest snapshot without a second charge. Reusing the ID for a different command fails.

Business listings authorize sale at the listed price. A human merger reserves the buyer’s funds and requires seller acceptance of the same operating portfolio. A human contract needs the other party’s acceptance. It can be countered. No client may replace balances, impersonate the other party, import a local save or invoke the scheduler.

## Configure a private staging world

1. Set up Supabase Auth in an isolated staging project. Apply `schema.sql` once as the database owner. Include `public.ht_revisions` in the Realtime publication. Keep the other game tables out of the publication.
2. Bundle the game engine and its imported modules with `server.js` in an Edge Function named `ht-world`. Create a service client inside the function from server environment secrets. Disable session persistence and token refresh on that client. Pass the exact Gamez origin and this client to `endpoint`. For a Deno host, the serving call is `Deno.serve(endpoint(service, siteOrigin))`. The handler verifies each bearer token using Auth. Never place a privileged key or that service client in the static game.
3. Run the following once from a trusted server process with a service client and existing Supabase Auth user IDs. Supply 2–20 distinct accounts and up to 20 corporations including AI. Use fictional profile information. The helper creates a fresh simulation, then commits the private world, ordered memberships and initial revision together. A missing account rolls back the transaction. Account IDs stay out of the shared game state. Record the returned world ID for the scheduler and authenticated lobby.

   ```js
   import { provisionWorld } from './multiplayer/provision.js'

   const worldId = await provisionWorld(service, {
     name: 'Port Sterling',
     members: [
       { userId: firstAuthId, name: 'Foundry', logo: '◆', color: '#62e6b0' },
       { userId: secondAuthId, name: 'Northline', logo: '▲', color: '#79bcff' }
     ],
     ai: 8,
     pauseWhenEmpty: true
   })
   ```

   Optional `seed`, `size` and `capital` configure the economy. The helper defaults to a random seed, a standard city and $10,000 per corporation. The pause option freezes an empty world after the one-minute presence window.
4. Run `advanceWorld(supabaseStore(service), worldId)` on a trusted scheduler for each provisioned world. Elapsed database time drives one day every eight seconds. A call settles up to 30 days, leaving additional elapsed time for the next pass. Empty private worlds configured to pause require continued scheduler calls to discard idle time. Run the scheduler frequently enough for the desired display cadence. A command and a tick that race on a revision cannot both commit. Retry a missed tick at the next pass.
5. Connect an authenticated browser client with only the project URL and publishable key. The current `boot.js` starts a local game. For the online branch of that entry point, select a world from the authenticated lobby and call the exported `boot(dataProvider, worldId, onLeave)` in `app.js`. The UI opens the world, selects the authenticated company, subscribes to changes and closes the provider on departure.

   ```js
   import { boot } from './app.js'
   import { SupabaseProvider } from './provider.js'

   await boot(new SupabaseProvider({client, onError}), worldId, onLeave)
   ```

   Supply a lobby callback for `onLeave` and a visible connection error handler for `onError`. The provider lists the caller’s memberships via `list()`, listens for revision changes and polls every 20 seconds to recover from missed notifications. Reopen the selected world after signing back in.
6. Persist a distinct request ID for each unresolved order. Reuse it only when retrying the same command after a lost response. Show errors and let the player review changed terms before submitting a revised order. Keep single-player export, import, local clock controls and debug controls out of the online interface.

## Visibility, fairness and launch work

The current adapter returns the **full simulation snapshot** to every authorized world member. This is suitable for a transparent staging game where everyone agrees to equal access to fictional balances, contracts, staffing, offers and the simulation seed. Any member can inspect information omitted by the visual interface. The seed and generator state may reveal future events. Avoid real names, emails, tokens, account identifiers and private invite codes in the simulation.

Before a public launch, choose and disclose a visibility model. For confidential competition, generate actor-specific views on the server. Keep hidden orders, private finances, random state and undisclosed business decisions out of responses. Use server quotes for calculations that depend on hidden inputs. Test each actor’s view and exported responses for unintended disclosure. Membership policies alone do not hide fields inside an authorized response.

The migration supports pre-provisioned worlds. Login and lobby screens, invitation issuance and redemption, public discovery, friend lists, reconnecting unresolved orders across devices, member changes and scheduler hosting still require integration. Apply admission checks, rate limits, request size limits and retention rules on the server. Any administrative world or membership change must lock the world and advance its revision. Confirm account removal and stale membership behavior before inviting players.

The local integration tests use disposable PostgreSQL and simulated identity tokens. They cover atomic provisioning and rollback, denied table access, command receipts, duplicate bids, concurrent purchases, counterpart approval, bulk stock and equipment quotes, failed impersonation, and concurrent clock settlement. They do not verify a hosted Auth or Realtime deployment. Before launch, repeat those checks with separate test accounts, reconnects and 2–20 clients on staging. Measure bandwidth and compute usage against the chosen hosting plan. Current changed revisions return a complete snapshot. Consider cached shared geography, smaller per-actor updates and batched notifications before running large worlds continuously.


## Invite-only beta deployment

This staging branch adds an online lobby. After the original schema migration,
install `lobby.sql` once. Turn on Anonymous Sign-ins in Supabase Auth; browser
guest accounts are bound to the browser profile and cannot be recovered after
clearing its data. No email, real name, or password is needed from players.

Deploy an Edge Function called `ht-world` with `onlineEndpoint` from
`online-server.js`, an administrator Supabase client made in the Edge Function
environment, the exact Gamez origin `https://ptggergh.github.io`, and the private
`GAMEZ_HOST_CODE` environment variable (at least 16 random characters).
Use the service key only inside the Edge Function. The browser receives only
the publishable project key. The function verifies the user's bearer token
using Supabase Auth on every non-preflight request; the legacy gateway JWT
check can be disabled if incompatible with the project's signing keys.

The host creates a waiting room with the private host access code. Anyone
with its 12-character invite code can join before the host starts it, up to
eight members. Starting creates the world atomically and locks membership.
All participants may inspect the full fictional world snapshot. Only use
fictional company names. There is no public discovery, chat, or account
recovery. Unstarted rooms can be canceled or left. Started worlds persist
until administratively removed. Limits: three hosted rooms per guest and 24
rooms total. Review the project usage before expanding the beta.

The clock uses server time only: a minute of active wall time advances a day.
The next authenticated open/poll advances due days, with compare-and-swap
protection, and empty worlds pause after a 60-second presence window. No
paid scheduler is required; an online world does not accrue offline income.
Commands continue to use the original server-authoritative engine.
Singleplayer saves and clock settings are independent.

Browser sessions use Auth's anonymous signup and refresh endpoints and a local
browser session; the provider polls at 20 seconds. No CDN or external SDK is
necessary in the frontend. Versioned server code should be pinned to a
reviewed commit when deploying. Before releasing the branch to main, verify
the migration, function startup, unauthenticated rejection, and two independent
browser guests completing a transaction in the same remote world. The mock
tests are not a hosted integration test. Free quotas, especially bandwidth from
full snapshots, can limit playtime; do not upgrade to a paid plan automatically.
