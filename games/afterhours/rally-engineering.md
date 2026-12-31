# AFTERHOURS Rally • engineering notes

## Which numbers came from public records?

These are reference configurations for the game. Real cars varied by event, year and evolution. The table retains the units used in each source. Mass excludes game occupants. Each occupied seat adds 75 kg and changes static sag and inertia.

| Reference and data source | Mass | Length × width • wheelbase | Published output | Forward gears |
| --- | ---: | --- | --- | ---: |
| [Subaru Impreza WRC 2001](https://www.juwra.com/subaru_impreza_wrc2001.html) | 1,230 kg | 4,405 × 1,770 • 2,525 mm | 300 hp, 520 Nm | 6 |
| [Mitsubishi Lancer Evolution VI Group A](https://www.juwra.com/mitsubishi_lancer_evo6.html) | 1,230 kg | 4,350 × 1,770 • 2,510 mm | 290 hp, 510 Nm | 6 |
| [Ford Focus RS WRC 2008](https://www.juwra.com/ford_focus_08.html) | 1,230 kg | 4,362 × 1,800 • 2,640 mm | 300 hp, 550 Nm | 5 |
| [Citroën C4 WRC, 2010 appearance](https://mail.juwra.com/citroen_c4_wrc.html) | 1,230 kg | 4,274 × 1,800 • 2,608 mm | 315 hp, 568 Nm | 6 |
| [Volkswagen Polo R WRC 2015](https://mb.cision.com/Public/596/9759455/b73a8e1b01d8f893.pdf#page=8) | 1,200 kg | 3,976 × 1,820 • 2,480 mm | 234 kW, 430 Nm | 6 |
| [Toyota GR Yaris Rally1 2024](https://toyotagazooracing.com/wrc/cars/2024/) | 1,260 kg | 4,225 × 1,875 • 2,630 mm | Over 500 PS and 500 Nm combined | 5 |

Some figures depend on the source. The Impreza uses the JUWRA peak above. [Ultimatecarpage lists 471 Nm](https://www.ultimatecarpage.com/spec/944/Subaru-Impreza-WRC.html) for its example. Citroën values apply to the C4 WRC family. The [Polo dimensional record](https://www.ultimatecarpage.com/spec/6087/Volkswagen-Polo-R-WRC.html) supplements its engine and brake sheet. The game's catalogue field uses rounded published power labels, including 318 metric horsepower for the Polo. The Toyota label of 510 is an estimate of combined metric horsepower at a favourable operating point. The energy available from its hybrid system varies throughout a stage.

### Body proportions

The shell leaves room for projecting trim, bumpers and aero within the overall lengths above. The split between front and rear overhang is estimated from the reference profiles. Relative to the axle midpoint, the centre of the body sits 95 mm forward on the Focus, 84 mm on the C4, 75 mm on the Polo and 93 mm on the GR Yaris. The two saloons retain equal overhangs. The contact hull and bumper camera use the same offsets. Wheel positions, centre of mass, suspension and steering remain unchanged.

## What is modelled?

The browser integrates the rigid chassis, suspension, tyres and driveline at 480 substeps per simulated second. The game samples controls at 120 Hz between render updates. Each wheel has unsprung mass, tyre deflection, compression and rebound damping, a travel stop, static alignment and compression-dependent camber. Tyre forces use contact load, local surface, combined longitudinal and lateral slip, and temperature. Tread strain relaxes with travel. Large slides approach the dissipative direction on the friction ellipse. A stopped rear wheel still generates sliding friction along its actual motion over the road.

The competition cars have estimated individual torque curves, engine and input shaft inertia, turbo response, shift timing, gear stacks, steering racks, wheel and tyre sizes, axle preload and locking characteristics, spring and damper rates, and aerodynamic loads. Differences include the Lancer's estimated rear multilink camber gain, the Focus's five-speed box and active centre transfer, the Polo's equal-split fixed drive and the Toyota's motor-generator. The [WRC Focus overview](https://www.wrc.com/en/misc/ford-focus-rs-wrc) gives background on the Ford drivetrain. The all-surface setup uses 15-inch wheels and gravel brakes. The simulator keeps that setup across stages. It omits event-specific tyre choices and tarmac brake conversions.

### Rally grip and shoulder update

The rally contact table estimates the tread response per surface. For example, the gravel peak friction coefficient is 0.785 before load, temperature, wear and contamination. The tread builds force sooner in combined slip. The ice, dry tarmac and roadside grass coefficients are unchanged. The automatic gearbox can short-shift if engine speed outruns road speed, provided the next ratio will hold after the tyres regain traction. Short digital steering inputs start more gradually. Analogue steering and manual gear selection retain their original response.

On a level gravel test pad with the throttle held down, the six cars averaged 18.7% of samples above 24% mean absolute wheel slip, down from 39.6%. The sample interval runs from 1.5 through 6 seconds after launch without steering. This measures wheelspin, separate from the lateral response to a 140 ms steering tap. These are simulated results.

### Cornering and recovery

The keyboard adds steering lock more slowly at speed. Its rate tapers beyond the geometric steering angle of a nominal 8.25 m/s² arc plus a small margin. This is an input calibration. It never commands a direction, measures a slide to apply countersteer or targets a particular yaw rate. Sustained input can still reach full lock. Analogue steering retains its previous range and response.

An estimated front/rear lateral capacity balance of 0.973 and 1.027 gives the rear tyres a small margin near saturation. The same balance applies before, during and after contact. Lateral and longitudinal forces still share a combined slip ellipse. Wheel loads, surface and driver inputs determine when the car gets grip back.

The former 63 mm shoulder drop and abrupt grass transition could put all four wheels on a slope toward the retaining wall. The outer verge now rises by 85 mm in the terrain profile, or 110 mm in winter, relative to the usual road crossfall. The visual mesh and suspension probes sample the same terrain. Gravel stages transition through loose gravel to dirt. Rough boundaries dissipate more energy during a scrape, using an estimated friction coefficient of 0.44 and restitution of 0.016. Bridge and tunnel walls and deformable snowbanks retain their own parameters.

In a keyboard test on the first left bend at Kalliojärvi, the Impreza hit the outside boundary, then received one second of opposite steering after a 300 ms delay. It crossed back inside the road in 1.52 s with the throttle released and 2.00 s at full throttle. In both trials it then sustained less than 3° of sideslip and 7°/s of yaw for 200 ms above 12 m/s. On the earlier build it was still outside the road after 3 s. The tests compare the same driver commands. Entry angles can change as steering changes. Results do not predict recovery from every crash.

### Wider rally run-off

Rally stages now have 5 m of run-off on each side. The road surface, centreline, timing gates and ranked course limits stay in place. The last 1.5 m rises to the boundary. Roadside poles, gates, rails and snowbanks follow the new edge. The vehicle contact solver still uses the full body footprint, including the corners of the bumpers.

The preceding comparison uses the old 1.8 m shoulder as a test fixture. To reach the wider boundary on the same bend, the additional test starts turning at 18 m/s and holds the steering key for 700 ms. The car returns to the road in about two seconds in both throttle cases. Two separate browser runs crossed the old edge without making contact. The more extreme run left the timed corridor.

### Cockpit sight lines

The driver and co-driver cameras use the windshield sill and roof to set their eye height and limit seat travel. The column, instruments and crew keep their original mounting points. The Polo and Yaris have lower window sills, the rally mirror and front cage crossbar sit higher, and the parked wipers sit closer to the glass. The blade geometry and clearing mask share their start and stop angles.

Run `node sightlines.cjs` for both seats in all 12 cars. The test intersects the opaque meshes at three lateral positions and checks nine seat adjustments on level ground with the wipers parked. At the default driver position the nearest clear ground straight ahead is 7.6–8.3 m from the eye in the rally fleet. These are measurements of the game models. Actual visibility changes with terrain, pitch and weather.

### Rally response

This revision keeps each car's mass, inertias, driveline, power curve, steering travel and friction limits. The estimated tyre calibrations use about 6% more lateral stiffness at the front and 11% more at the rear, with 8% shorter lateral relaxation lengths. Force builds in less rolling distance. The rear tyres need slightly less slip angle to support a turn. Lateral force still shares the contact patch with acceleration and braking.

Keyboard inputs pick up sooner near centre, unwind faster and enter the fine adjustment range a little earlier at speed. At the default pedal rate the keyboard throttle takes 0.23 s to reach full pedal travel, previously 0.26 s. An idle gamepad no longer overrides the keyboard ramp. Analogue steering retains proportional travel. The competition rules and hydraulic handbrake are unchanged.

Run `node rally-response.mjs` for the six-car direction changes on four surfaces. At a 22 m/s entry on gravel, mean time to reverse yaw following a keyboard reversal fell from 274 to 249 ms. With analogue inputs it fell from 142 to 128 ms. Each comparison uses the same inputs before and after. In the separate 72 gravel trials in `node rally-recovery.mjs`, mean peak sideslip fell from 11.07° to 9.85° and mean settling time from 1.25 s to 1.15 s. On packed snow, nine of 72 severe turns still exceeded the four-second observation window, down from 15. These are level-pad simulation results.

### Handbrake and transmission

The earlier road clutch routine could catch a locked axle on ice, with throttle added on brake release and recovery gated by a timer. The automatic road clutch now waits for measured wheel rotation to return. The player's throttle remains authoritative outside gear synchronisation and launch control.

In rally cars the hydraulic lever opens the estimated rear transfer coupling as line pressure rises. The front axle remains connected to the gearbox. Rear caliper torque acts through rotor radius and pad friction, while front brake demand stays zero unless the player also uses the service brake. Releasing the lever allows centre torque to build progressively. Each tyre resumes rolling according to its own contact forces, torque, velocity and inertia. Competitive stages disable steering self-alignment assistance, electronic yaw intervention, traction control and ABS. The optional automatic gearbox still operates the clutch and changes ratios. Sequential forward shifts can unload the driveline without a clutch pedal. A manual launch from neutral requires the clutch if the manual clutch option is enabled.

### Energy and condition

The Toyota uses a simulated 3.9 kWh pack, 100 kW motor and 180 Nm shaft limit from the manufacturer sheet. The model applies motor torque through an estimated reduction and debits mechanical work and conversion losses. A fraction of service brake work can return energy to the pack, reducing heat at the discs. The starting allowance of 390 kJ and initial 83% charge are simulation choices. A 30 kJ recovery threshold and 100 kJ repeat allowance are representative of [Rally Italia Sardegna 2024, section 11.9](https://app-cdn.sportity.com/ac244374-b7d8-467c-a8c8-46f809267210/db89c648-725e-47e6-9586-887af99bda6e_SR%2029.03%20definitivo.pdf#page=19). Event-specific control software and homologated maps are unavailable.

Contact work heats tyres, and surface abrasiveness and sliding consume tread. Brake work and airflow affect rotor temperature and fade. Suspension strikes and collision impulse contribute to a simplified damage model. Front impacts can compromise the radiator. Coolant temperature depends on engine work, airflow and radiator condition, so overheating and accumulated wear can reduce available torque. There is no deformable-body crash simulation.

### Sound

Each car uses an original synthesised four-cylinder pressure waveform with separate intake and exhaust pulse spacing, burn envelope, resonance and reflected waves. Crank speed controls firing frequency. Turbine state, throttle lift, gear engagement, transmission shaft speed, motor torque, suspension movement and contact impulses drive the other layers. The acoustic and mechanical calibrations are estimates. No telemetry or engine recordings from the works teams were available.

## Reproducible local checks

- `node rally-dimensions.cjs` measures the six rendered bodies and wheel centres and compares both collision probes with the mesh at three headings. Add `--diagnostic` to identify the vertices at the nose and tail.

- `node rally-grip.mjs` checks straight launches, steering corrections and partial throttle over seven surfaces for six cars.
- `node rally-clearance.mjs` checks 5 m of run-off on both sides, including angled cars on the tightest bends.
- `node rally-recovery.mjs` covers 360 uniform-surface turns and four barrier scrapes on the Finland layout. Each uniform-surface turn starts at 22 m/s. Recovery measurements stop at four seconds. Long slides remain possible, especially on packed snow.
- `node rally-dynamics.mjs` runs the Motorsport Complex test with individual surface probes, rear lock, release, opposite steering inputs and a cloned driver transfer state.
- `node rally-audio.cjs` renders six 5.5 second stereo acceleration, lift and braking runs with Edge Web Audio. `--wav` enables listening exports.
- `node rally-drive.cjs all` runs local browser driving checks for all stages. `node rally-drive.cjs fleet` runs one stage with each car. Both require the local test build on port 4185. A test-only controller supplies steering and pedals. These checks skip presentation frames during measurement and never submit a result.
- `node slide-test.mjs --verify`, `node dynamics-test.mjs --routes` and `node powertrain-test.mjs` preserve the six road-car regression checks.

Passing these checks establishes repeatable game behaviour within the tested conditions. No real-car instrumented acceleration, skidpad or suspension telemetry was available for validation.

