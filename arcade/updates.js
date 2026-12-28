'use strict';

// Latest first. A release with only an id and date uses the standard minor-update line.
// Each line also appears in the scrolling strip, one pass through the games at a time.
const gameUpdates = [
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
  "below-zero": "fb1373073e55",
  "cold-wake": "6161ad675ecb",
  "boost-arena": "3446eb68e3a6",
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
  "horizon-drive": "464a2cd781b7",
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
