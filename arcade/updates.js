'use strict';

// Latest first. A release with only an id and date uses the standard minor-update line.
// Each line also appears in the scrolling strip, one pass through the games at a time.
const gameUpdates = [
  { id: 'deepcore', date: '2027-01-01' },
  {
    id: 'deepcore',
    date: '2026-12-31',
    title: 'DEEPCORE · Field Lab',
    lines: [
      'Leave a mystery at the lab and come back to a discovery.',
      'Rarer minerals take longer to identify. Start several analyses at once and check their timers under Research.',
      'Analysis keeps running while the game is closed. Reopen your saved world to collect the results automatically.',
      'Spectroscopy lets you send samples from the mine. Friends on different devices can now pair directly with an invite and reply.'
    ],
  },
  {
    id: 'deepcore',
    date: '2026-12-31',
    title: 'DEEPCORE · Breaking the bank',
    lines: [
      'What happens if you dig underneath a lake?',
      'Cut a channel through the bank and watch water spill into lower tunnels and collect in hollows.',
      'Springs feed the pools. Wade through the shallows or hold Space to swim up in deeper water.',
      'Save your expedition and come back to the pools you made.'
    ],
  },
  {
    id: 'deepcore',
    date: '2026-12-31',
    title: 'DEEPCORE · Field training',
    lines: [
      'Can you bring your first crystal back to town?',
      'Follow four quick steps from the first strike to the surface. Skip or replay the tutorial from the expedition menu.',
      'Earn your first upgrade over several finds. New tools and deeper lift stops unlock at a slower pace.',
      'Returning miners keep their levels, equipment and previously visited lift stops.'
    ],
  },
  {
    id: 'deepcore',
    date: '2026-12-31',
    title: 'DEEPCORE · On the mark',
    lines: [
      'Watch the tip of your pick meet the rock on every swing.',
      'A new grip and a timed backswing line up each hit with the crosshair.',
      'Follow the compass and track mining progress without losing sight of the vein.',
      'Browse 3D finds in your pack, pin a route on the new survey map and preview builds before placing them.'
    ],
  },
  {
    id: 'deepcore',
    date: '2026-12-31',
    title: 'DEEPCORE · First descent',
    lines: [
      'What lies behind the next wall of stone?',
      'Cut a tunnel of your own or ride the lift into 19 underground regions.',
      'Inspect your finds in 3D, trade them in town or save a favorite for the museum.',
      'Invite a friend to explore and mine together in a private two-player expedition.'
    ],
  },
  {
    id: 'abyss-ocean',
    date: '2026-12-31',
    title: 'ABYSS · Legends of the Deep',
    lines: [
      'What could be big enough to fill your entire headlight beam with one eye?',
      'Six rare giants now roam open water, each with its own depth range and way of moving.',
      'Watch for scattering fish and listen for a low rumble as something passes the hull.',
      'Press F2 and choose Wildlife, then Legends, to stage a pass or inspect each model in 3D.'
    ],
  },
  {
    id: 'abyss-ocean',
    date: '2026-12-31',
    title: 'ABYSS · Ocean Survey',
    lines: [
      'How far down can you follow a whale before you lose sight of it?',
      'Choose from 11 dive sites and pilot your submarine from tropical reefs to the hadal trench.',
      'Press B to browse 3,378 named species and set a course for their habitats.',
      'Send a camera drone in for a closer look, or press F2 to try the sandbox without changing your save.'
    ],
  },
  {
    id: 'afterhours',
    date: '2026-12-30',
  },
  {
    id: 'afterhours',
    date: '2026-12-30',
  },
  {
    id: 'afterhours',
    date: '2026-12-30',
  },
  {
    id: 'afterhours',
    date: '2026-12-30',
  },
  {
    id: 'afterhours',
    date: '2026-12-30',
    title: 'AFTERHOURS · Rally',
    lines: [
      'One of you drives. The other calls the next blind corner.',
      'Pick one of six rally cars and tackle 30 stages across ten regions.',
      'Chase a time solo or run a championship with repairs between events.',
      'Catch a gravel slide with finer steering and more room on the shoulders.'
    ],
  },
  {
    id: 'afterhours',
    date: '2026-12-30',
    title: 'AFTERHOURS · Riding shotgun',
    lines: [
      'Look over with Y and catch your passenger filming the next hairpin.',
      'Press J in a shared car for a dashboard camera that frames both players.',
      'Watch the other player turn their head, steer or raise the phone.',
      'Trade seats at a stop and your helmet, gloves and suit go with you.'
    ],
  },
  {
    id: 'afterhours',
    date: '2026-12-30',
    title: 'AFTERHOURS · Tracks in the snow',
    lines: [
      'Cut a set of tracks through fresh powder and feel the difference on your second pass.',
      'Tap the handbrake to slide the rear tires, then feel them pick up grip as you release it.',
      'Share a car with a friend, film from the passenger seat and trade places at a stop.',
      'Drag to orbit in Chase, then click a wheel and zoom in to watch snow build up.'
    ],
  },
  {
    id: 'absolutely-unemployed',
    date: '2026-12-29',
  },
  {
    id: 'absolutely-unemployed',
    date: '2026-12-29',
    title: 'Absolutely Unemployed · Hill Trips',
    lines: [
      'How far can a shopping cart roll from the top of Mount Mild?',
      'Follow winding roads through hillside neighborhoods to the tidal river.',
      'Race a bicycle, take the gondola, glide through hoops on a paper plane or pilot a runaway sheep.',
      'Open Hill trips on the map for a free shuttle to all eleven stops.'
    ],
  },
  {
    id: 'absolutely-unemployed',
    date: '2026-12-29',
    title: 'Absolutely Unemployed · Chain Reaction',
    lines: [
      'What happens when you throw a magnet into a geyser?',
      'Press F at a street fixture or T to throw a prop. Discover 16 combinations.',
      'Recruit a flock, start a dance mob or hitch a ride on a parcel drone.',
      'Ultra shows detailed streets and moving traffic up to 420 metres away.'
    ],
  },
  {
    id: 'absolutely-unemployed',
    date: '2026-12-29',
  },
  {
    id: 'absolutely-unemployed',
    date: '2026-12-29',
    title: 'Absolutely Unemployed · High Roads',
    lines: [
      'How fast can a shopping cart get down a mountain?',
      'Climb winding roads through Questionable Falls and pick up speed on the way down.',
      'Open Hill drives on the map for three timed routes, 32 hoops and a shot at a new best time.',
      'Keep an eye on the skyline for a flying pig and a giant rubber duck.'
    ],
  },
  {
    id: 'absolutely-unemployed',
    date: '2026-12-29',
    title: 'Absolutely Unemployed · Fender Benders',
    lines: [
      'Who taught the shopping carts to drive?',
      'Bumpers now catch traffic head-on, from the side and in reverse.',
      'Brush past a pedestrian and they’ll sidestep. Hit them faster and they’ll tumble, then get back up.'
    ],
  },
  {
    id: 'absolutely-unemployed',
    date: '2026-12-29',
    title: 'Absolutely Unemployed · Big Sky',
    lines: [
      'Can you spot the Ferris wheel from the other side of town?',
      'See 540 meters on High or set your own view up to 1,150 meters.',
      'Look for drifting balloons, colorful rooftops and windows that light up after dark.',
      'Adjust nearby detail separately to keep busy streets running smoothly.'
    ],
  },
  {
    id: 'absolutely-unemployed',
    date: '2026-12-29',
  },
  {
    id: 'absolutely-unemployed',
    date: '2026-12-29',
    title: 'Absolutely Unemployed · Orbital Fetch',
    lines: [
      'How far would Deputy Biscuit go for a ball?',
      'Find him at the Public Park and press E to play fetch.',
      'Try the bouncier walk, smoother turns and quicker stops.',
    ],
  },
  {
    id: 'absolutely-unemployed',
    date: '2026-12-29',
    title: 'Absolutely Unemployed · The Playbook',
    lines: [
      'Can your passenger keep a shopping cart upright on spring wheels?',
      'Press G for 21 events and attractions across Questionable Falls.',
      'Race ten cart classes, run a kitchen together or deliver an impossible sofa.',
      'Try six arcade games, play a round of golf and save a photo with friends.',
    ],
  },
  {
    id: 'absolutely-unemployed',
    date: '2026-12-29',
    title: 'Absolutely Unemployed · World Tour & Mayhem',
    lines: [
      'How far can you get on a tandem bicycle with a professional complainer?',
      'Explore 30 districts by road or rail, from Mount Mild to the Loop Coaster.',
      'Take two-role jobs with friends, invite a local along or build a sofa relay.',
      'Try the new Chromebook preset or set a frame limit up to 240 FPS.',
    ],
  },
  {
    id: 'absolutely-unemployed',
    date: '2026-12-29',
    title: 'Absolutely Unemployed · Welcome to Questionable Falls',
    lines: [
      'You just got fired from a job you never applied for.',
      'Bring friends to a 12-player town, take an odd job or start a shopping-cart race.',
      'Follow a trail of suspicious paperwork, furnish your apartment and uncover 80 secrets.',
    ],
  },
  { id: 'rawframe', date: '2026-12-29' },
  {
    id: 'rawframe',
    date: '2026-12-29',
    title: 'RAWFRAME · Beneath the plaster',
    lines: [
      'Walk along the South Arcade wall and watch the broken plaster reveal the bricks underneath.',
      'Graffiti follows the cracks. Wood, tiles, metal, gravel and concrete have depth of their own.',
      'Try High or above for ray-traced bounce lighting and contact shadows. You can adjust Ray-traced lighting and Parallax occlusion separately in Graphics.',
    ],
  },
  {
    id: 'rawframe',
    date: '2026-12-29',
    title: 'RAWFRAME · A clearer view',
    lines: [
      'Turn fast. The view stops when your mouse does.',
      'Motion blur is off on all six presets. If you turn it on, only the scenery near the edges blurs during turns.',
      'Press F to inspect four rebuilt models with new sights, worn metal, textured grips and wood grain.',
    ],
  },
  {
    id: 'rawframe',
    date: '2026-12-29',
    title: 'RAWFRAME · The Foundry',
    lines: [
      'The race is over. The Foundry is open for arena night.',
      'Cross the dirt track, take the stairs or slip through the old timing office in free-for-all and team matches with up to 12 bots.',
      'Try four fictional blasters, chain moving orbs in Target Challenge and tune the body camera to your liking.',
    ],
  },
  {
    id: 'crownfire',
    date: '2026-12-28',
    title: 'Crownfire · Ranked 1v1',
    lines: [
      'Can a pawn defeat a queen? Settle the capture in a first-person duel.',
      'Each of the six pieces has a different weapon and ability. Win the fight to hold the square or take it from your opponent.',
      'Eliminate the enemy king to win. Queue for a ranked match, share a private room code or practice against a bot.',
    ],
  },
  {
    id: 'horizon-drive',
    date: '2026-12-28',
    title: 'Horizon Drive · Crash Park',
    lines: [
      'How much of your hood will a steel pole take?',
      'Take a coupe, sedan or SUV into a freshly generated city with traffic, deliveries and a nine-gate time trial.',
      'Test a ramp, steel posts, a solid wall and movable crash drums. Hard hits can bend the frame and throw off your steering.',
      'Press T for slow motion, X to see frame strain and V to replay the last eight seconds from another angle.',
    ],
  },
  {
    id: 'boost-arena',
    date: '2026-12-28',
  },
  {
    id: 'boost-arena',
    date: '2026-12-28',
    title: 'Boost Arena · Ranked AI',
    lines: [
      'Can you beat a Legend in a duel?',
      'Ranked looks for a full human lobby first. After 60 seconds, take on AI at your playlist rating in 1v1, 2v2 or 3v3.',
      'Higher ranks read rebounds, challenge aerials and recover faster. Watch for a dodge on kickoff.',
      'AI matches count toward placements and can move your rating by up to 8 points.',
    ],
  },
  {
    id: 'boost-arena',
    date: '2026-12-28',
    title: 'Boost Arena · Private match antics',
    lines: [
      'What happens when a tornado hits a car soccer match?',
      'In special host sessions, watch for flying cars, surprise swaps and shots that bend in midair.',
      'A label marks assisted rounds. They leave your career stats and match rewards unchanged.',
      'Ranked matches and public queues keep their usual rules.',
    ],
  },
  {
    id: 'boost-arena',
    date: '2026-12-28',
    title: 'Boost Arena · Ranks and rewards',
    lines: [
      'What badge will you earn after five ranked matches?',
      'Climb separate 1v1, 2v2 and 3v3 ladders. See emblems beside driver names on the pitch and in the standings.',
      'Earn coins for active play, wins, saves and goals. Check your rating change and coin breakdown after the match.',
      'Preview 18 cars and 20 goal celebrations in the Garage. Unlock your favorites, from wheels to boost trails.',
    ],
  },
  {
    id: 'beatshift',
    date: '2026-12-28',
    title: 'Beatshift · One button, three forms',
    lines: [
      'Can you snag that last gold crystal while running on the ceiling?',
      'Jump, fly and zigzag through 24 tracks across six worlds, each with its own original soundtrack.',
      'Watch a preview, practice from checkpoints or switch on instant retry.',
      'Collect 72 crystals on full runs to unlock all 12 pilots.',
      'On the road to Vigil, something watches your every move.',
    ],
  },
  {
    id: 'summit',
    date: '2026-12-28',
    title: 'Summit · A new ascent',
    lines: [
      'That gold carabiner is just one jump off the main route. Do you have the grip to reach it?',
      'Climb six pitches from red sandstone to glacial ice. Each flag saves your place.',
      'Time your leaps, cross crumbling holds and clip your rope at teal ledges.',
      'Earn up to 18 stars for speed, clean climbs and collecting carabiners. Unlock jackets and gear in the Outfitter.',
    ],
  },
  { id: 'cold-wake', date: '2026-12-28' },
  {
    id: 'below-zero',
    date: '2026-12-28',
    title: 'A signal from below',
    lines: [
      'Your sonar picked up two knocks. The recorder caught them eleven seconds earlier.',
      'Pilot 18 submarines through eight regions, from a sunlit reef to an ancient seafloor.',
      'Use the recovery arm to lift cargo or send a small drone through a wreck hatch.',
      'Host a two-to-four-player expedition, trade finds and outfit your next dive.',
    ],
  },
  {
    id: 'cold-wake',
    date: '2026-12-28',
    title: 'Something in the swell',
    lines: [
      'You’re the only boat out here. What’s making that second wake?',
      'Take the Kestrel pilot boat, the Cormorant trawler or the Skua RIB on a 1.5-nautical-mile crossing.',
      'Your engine and lights can draw the attention of rare creatures from the deep.',
      'Set the weather and time of day in Free Sail, then chart your own course.',
    ],
  },
  {
    id: 'boost-arena',
    date: '2026-12-28',
    title: 'Open wheels and afterburners',
    lines: [
      'Which car would you take up the wall?',
      'Try the open-wheel Rift RS, the low Selene R or the rugged Ridgeback in the Garage.',
      'Hold your boost key to preview the exhaust flames. Watch the new panel markings and shot trails as the ball spins.',
    ],
  },
  {
    id: 'boost-arena',
    date: '2026-12-28',
    title: 'Kickoff on four wheels',
    lines: [
      'Can you take the ball up the wall and score before the wheels touch down?',
      'Practice flicks and aerials, then play casual or ranked matches from 1v1 to 3v3.',
      'Host a private lobby and share the invite link. Choose sides, watch from the stands or team up against AI.',
      'Pick a car, tune its paint and take it to one of eight stadiums.',
    ],
  },
  {
    id: 'nightfall-express',
    date: '2026-12-28',
    title: 'Nine stops to daybreak',
    lines: [
      'Six empty chairs, five trains on one line and a torn manuscript. What happened on the last journey?',
      'Explore three new carriages on the way to Lost Terminus. Visit the Dining Car, Signal Cabin and Archive.',
      'Every carriage now has five clues and a hands-on puzzle before the main lock.',
      'Pin two clues side by side and work through the evidence in your journal, solo or with a friend online.',
    ],
  },
  {
    id: 'nightfall-express',
    date: '2026-12-28',
    title: 'A ticket for two',
    lines: [
      'Who will you bring aboard the Nightfall Express? All six carriages now support online co-op.',
      'Choose Multiplayer, create a room and send a friend the invite link or room code.',
      'Search opposite ends of the carriage, compare clues in your shared journal and work the same controls.',
      'When the lock opens, both passengers have to walk through the door.',
    ],
  },
  {
    id: 'nightfall-express',
    date: '2026-12-28',
    title: 'Explore on foot',
    lines: [
      'What did the last passenger leave behind? You’ll have to get close to find out.',
      'Walk with WASD and aim at nearby objects. Click or press E to open a drawer, then inspect what’s inside.',
      'The journal keeps your discoveries. Travel shortcuts and full solutions are gone. Press H for a nudge.',
    ],
  },
  {
    id: 'nightfall-express',
    date: '2026-12-28',
    title: 'A ticket for the missing train',
    lines: [
      'Your sister’s train vanished thirty years ago. Tonight, you have a ticket.',
      'Search six carriages for clues, from a punched ticket in the parlour to a letter in the last car.',
      'Move your mouse to look around. Press Tab to free the cursor, J for your journal or H for a hint.',
    ],
  },
  {
    id: 'the-unrecorded',
    date: '2026-12-25',
    title: 'The last broadcast',
    lines: [
      'The phone is ringing in Reception. Nobody else is on shift.',
      'Search 25 rooms for nine missing tapes. Compare the footage with what you see and solve 12 puzzles across six chapters.',
      'Press Tab for the map, evidence and hints. What you uncover can lead to three different endings.',
    ],
  },
  {
    id: 'turbo-rivals',
    date: '2026-12-25',
    title: 'Lights out on nine circuits',
    lines: [
      'Save a drift boost for the last corner and steal the lead at the line.',
      'Pair 16 drivers with 16 karts. Take on a full championship or try to stay off the bottom of the Elimination grid.',
      'Race your own ghost in Time Trial or share a keyboard with a friend in Split Screen.',
    ],
  },
  {"id":"hostile-takeover","date":"2026-12-24","title":"Major release","lines":["— Build a corporate empire in a living, competitive economy. Own businesses, dominate industries, negotiate contracts, acquire competitors and reshape an entire city."]},
  {"id":"forgotten-earth","date":"2026-12-24","title":"The Restless","lines":["A runner can trip over the fallen. Watch what happens when a crowd hits a doorway.","Ten movement styles and three attacks give the infected different rhythms.","Look for sharper textures, contact shadows and flashlight shadows. Infected blood effects can be turned off in Settings."]},
  {"id":"forgotten-earth","date":"2026-12-24","title":"Field Armory","lines":["Pick your gear before you head back into the valley.","Open the Admin panel to preview 76 weapons, equip a charged projector or grab matching cells.","Choose supply quantities and collect overflow gear from your reserve."]},
  {"id":"forgotten-earth","date":"2026-12-23","title":"Flight Instinct","lines":["One sharp sound can send the whole clearing running. Crouch for a quieter approach.","Wildlife responds to impacts, moves with the terrain and flees from nearby disturbances.","Watch the hand on your tool. Swings, recoil and infected attacks have new timing."]},
  {"id":"forgotten-earth","date":"2026-12-23","title":"Below Mercer","lines":["The last shift left something sealed beneath Mercer P1. Follow the stairs past the parked cars.","Search Juniper Arcade, Meridian General, Civic School, Intake Research, Depot Workshop and Northstar Service.","Thirteen new infected figures react to impacts with jointed physics. Listen for movement, calls and breaking glass.","Open the local admin panel with the backtick key or from the pause menu."]},
  {"id":"forgotten-earth","date":"2026-12-23","title":"After the Sirens","lines":["Something followed you down Mercer Avenue. Walkers, crawlers and runners track noise, and the streets get busier after dark.","Start Last Train at the Cedar relief locker. Check your field kit with I for the next lead.","Search cabinets, upgrade your pack, repair gear and manage supplies. Switch to Exploration in Settings for a peaceful journey."]},
  { id: 'forgotten-earth', date: '2026-12-23' },
  {
    id: 'forgotten-earth',
    date: '2026-12-22',
    title: 'The Lost Postmarks',
    lines: [
      'A mail boat lies on the bottom of Stillwater Lake. Open J and pick Fieldwork to start looking for eight lost postmarks.',
      'Follow the compass on foot or swim across the valley. The map now marks destinations without skipping the journey.',
      'Light the beacon at Brass Point, wake the waterwheel and watch for fish over the new lake bed.',
      'Boots leave tracks across the trail. Rain pools along the road ahead. Try 4K output, new anti-aliasing options and spatial upscaling in Settings.'
    ]
  },
  {
    id: 'forgotten-earth',
    date: '2026-12-22',
    title: 'The Rain Choir',
    lines: [
      'An instrument is playing under Stillwater Lake. Press Q to follow the signal through the valley.',
      'Dive for a lost recording, reconnect the lookout and answer a melody with five brass keys. Discover two endings and replay longer duets.',
      'Watch rain collect in trail ruts, drip from the trees and run down cabin windows. Choose Thunderstorm in Settings to bring the storm in early.',
      'Explore the forest and abandoned city, record wildlife and save a path-traced photograph with T on supported devices.',
    ],
  },
  { id: 'hollowwood', date: '2026-12-22' },
  {
    id: 'hollowwood',
    date: '2026-12-22',
    title: 'The Second Voice',
    lines: [
      'Your sister vanished 30 years ago. Tonight she called. Trace her voice through nine haunted zones to three endings.',
      'Explore a forest 16× its old size. Follow the bells, restart the lake pumps and record the silence at Tent Seven.',
      'Something slips out of sight when you turn. Stop walking and listen for one more footstep.',
      'Find three equipment caches, hunt down 16 survey tags and race the clock on the Night Mail trail.',
      'Beat the clock at the switchyard, then take the quarry lift down to a place the map leaves out.',
      'Pin a lead, fast-travel between landmarks and replay June’s tapes. Your progress saves as you go.',
      'Drifting ash, moving water, shifting fog and directional sound give each district its own atmosphere.',
    ],
  },
  {
    id: 'torque',
    date: '2026-12-21',
    title: 'From the garage to the mile',
    lines: [
      'Pick your rival and race up to a full mile. Will your quarter-mile build hold together that long?',
      'Choose the difficulty, chase split times and take on 10 career challenges for cash.',
      'Eight engine swaps start with stock parts. Fit hardware built for the new motor and see it under the hood.',
      'Buy cars, sell spare parts, repair blown engines for free and keep a separate Free Play garage.',
    ],
  },
  {
    id: 'cutline',
    date: '2026-12-18',
    title: 'Chain reaction',
    lines: [
      'One sideswipe can send traffic spinning across three lanes. The impact camera catches what happens behind you.',
      'Traffic panels crumple on contact. Give your impact meter time to recover or the next collision could end your run.',
      'Sharper steering, better tire grip, revised rain reflections and a moving skyline change the drive through Tokyo.',
    ],
  },
  { id: 'nightshift', date: '2026-12-16' },
];

// Published game folder or standalone HTML revision. The homepage checks these
// against the public repository so even a patch without a written note appears.
const gameRevisions = {
  "deepcore": "5ececa81721d",
  "abyss-ocean": "ecb3152e8f21",
    "afterhours": "0e28ac035ccd",
  "absolutely-unemployed": "23f5fa440e60",
  "rawframe": "679f1bd6eb71",
  "crownfire": "c66f1602fd88",
  "beatshift": "3ef1f4b42823",
  "below-zero": "fb1373073e55",
  "cold-wake": "6161ad675ecb",
  "boost-arena": "eee2ef6e7e0f",
  "nightfall-express": "584705bc83ad",
  "the-unrecorded": "1a462b10fc96",
  "turbo-rivals": "f29e7c8c57b6",
  "hostile-takeover": "5a8bcb95c4aa",
  "forgotten-earth": "253065a8e81a",
  "torque": "a852a83e0922",
  "cutline": "2eb0607f846f",
  "rigworks": "f6fc8b3ca202",
  "stillwater": "cd343da0c300",
  "nightshift": "e539e843e0d1",
  "redline": "b952890be590",
  "nonsense": "dad008248c9f",
  "flipmarket": "b6276417ba79",
  "deepstrike": "5e3a62bc96b4",
  "tiny-fishing": "643fec475443",
  "donut-clicker": "2d47edacf94e",
  "egg-clicker": "bfc232f39427",
  "horizon-drive": "40437682d352",
  "highway-nights": "6cc6d20c8d6c",
  "garage-kings": "bc1b0fea8b26",
  "yolk-brawl": "4035a76ff73b",
  "nitro-quarry": "e8420411c65a",
  "blockhaven": "513674c56ce0",
  "starforge": "87cb31555670",
  "blackmarket": "28c9cc69741d",
  "outbreak": "090c36842b86",
  "streetline": "48c599cc065f",
  "abyss": "e4c289a79da2",
  "blockworld": "8707023ce805",
  "hollowwood": "afafbe264dd4",
  "summit": "b59c89b53f2d",
  "bench": "0b188085f973",
  "deep-earth": "7ec8ca2858d9",
  "neon-royale": "340f399d3c8d",
  "f1-2026": "589042123b6b",
  "frontline": "4ac558155472"
};
