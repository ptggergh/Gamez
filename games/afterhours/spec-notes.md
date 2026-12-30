# AFTERHOURS · Vehicle model and validation

This simulation uses published vehicle specifications and estimated dynamics. It has no manufacturer endorsement or real-world handling certification.

## Reference vehicles

These sources informed the dimensions, curb mass, power and torque peaks, tire sizes and gear sets. Values in the code use SI units, with rounded dimensions and separate front and rear track widths. The visual tire radius is calculated from nominal section height and rim diameter. Real loaded rolling radius varies.

| Car | Reference |
| --- | --- |
| 2016 Subaru WRX STI | [Subaru US specification sheet](https://subarumedia.iconicweb.com/mediasite/specs/2016_Subaru_WRX_STI_specs.pdf), standard six-speed |
| 2000 Nissan Skyline GT-R R34 | [Nissan Heritage V·spec II](https://www.nissan-global.com/EN/HERITAGE_COLLECTION/280_skyline_gt-r_v-spec_ii.html), [BNR34 transmission table](https://www.nengun.com/oem/nissan/skyline-gt-r-bnr34/skyline-gt-r-m-spec-may-2001-brochure). The Japanese 280 PS rating converts to approximately 276 mechanical hp. |
| 2002 BMW M3 E46 | [BMW USA specification sheet](https://www.press.bmwgroup.com/usa/article/attachment/T0022127EN_US/41385), coupe |
| 1998 Toyota Supra MK4 | [US product guide](https://xr793.com/wp-content/uploads/2025/12/1998-Toyota-Supra-Product-Source.pdf), [V160 gearing](https://www.toyota-supra.info/supra/mk4/service-specs/) based on the 1997 turbo manual |
| 1993 Mazda RX-7 FD | [Mazda US brochure](https://www.auto-brochures.com/makes/Mazda/RX-7/Mazda_US%20RX-7_1993.pdf), [US transmission data](https://www.rx7.net.nz/usspec.htm), base five-speed |
| 2006 Mitsubishi Lancer Evolution IX | [US specification table](https://www.theautochannel.com/news/2005/08/11/140100.html), [MR test dimensions](https://www.caranddriver.com/reviews/a18202877/2006-mitsubishi-lancer-evolution-ix-first-drive-review/), six-speed |

## Engineering assumptions

The Subaru is the reference implementation. Its specification sheet gives the 13.3 to 1 steering ratio, strut front and double-wishbone rear suspension, 12.8 and 12.4 inch brake rotors, and nominal 41% front torque share. The spring, damper and camber response at each upright are estimates. The model uses these per-axle responses in place of reconstructing individual suspension links.

| Car | Front and rear | Torque distribution model | Estimated unladen CG height | Unladen front weight used |
| --- | --- | --- | ---: | ---: |
| STI | Inverted strut, double wishbone | Active center coupling and torque-sensing rear | 0.490 m | 59% |
| R34 | Multilink, multilink | Rear biased, active front coupling and rear lock | 0.500 m | 56% |
| M3 | Strut, multilink | Rear drive with variable differential lock | 0.500 m | 50.3% |
| Supra | Double wishbone, double wishbone | Rear drive with torque-sensing differential | 0.454 m | 53% |
| RX-7 | Double wishbone, double wishbone | Rear drive with torque-sensing differential | 0.433 m | 50% |
| Evo IX | Inverted strut, multilink | Active center coupling and plate rear differential | 0.514 m | 60.2% |

Treat the following as estimates unless directly specified in the linked sheets. These include weight distribution, inertias and unsprung mass, shaft and clutch parameters, boost response, intermediate torque points, differential and electronic control laws, steering geometry, hydraulic clamp forces, suspension rates, aero drag, tire response, heating and wear. The model uses one nominal rolling radius per car, with load-dependent compression at each wheel. Brake fade, factory ECU maps, bodywork damage and rollover are outside its scope. Engine and tire sounds are synthesized.

## Phase 3 performance audit

The earlier build could stop accelerating on a slippery road with the accelerator fully down. At the Motorsport Complex the R34 reached 27.6 km/h on uniform ice after 20 seconds and was still at 27.6 km/h at 30 seconds. The clutch had locked, yet the launch governor was still restricting fuel. The controller used one RPM target to limit fuel on a low-grip road and another, higher target to decide when the launch was over.

The governor now ends its intervention as the clutch takes up, using the same grip-dependent target for both decisions. On the same test the R34 reached 65.4 and 98.3 km/h. The Supra on uniform snow went from 63.9 and 65.1 km/h to 78.7 and 111.4 km/h. Those tests isolate one surface at a time, with no extra loose layer, path disturbance or gradient. The mountain route has all three.

The audit also found a delay before the clutch began to bite, lost turbo response through every shift and recurring traction-control cuts on snow. The assisted clutch now feeds in torque progressively. Turbo rotor speed and manifold pressure decay separately. The full-throttle upshift compares wheel torque across adjacent gears and checks actual engaged RPM. At full load, the automated shift interrupts drive for less time. Traction control now responds to immediate slip as well as sustained wheelspin. A center coupling can use available grip on the other axle during launch.

### Specification checks

The same six factory power ratings, engine torque curves and gearbox ratios remain in use. The test computes mechanical horsepower from torque and shaft speed using 745.70 watts per hp. It checks listed lb-ft using 1.35582 N·m per lb-ft and mass using 0.45359237 kg per lb. Each occupied seat adds 75 kg to the running car. Occupant weight, seat position and the fraction of load passing directly through suspension links are model assumptions.

| Car | Curb / driver, kg | Rated hp at rpm | Curve hp at that rpm | Peak N·m at rpm | First × final | Full-throttle 1→2 target, rpm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| STI | 1536 / 1611 | 305 at 6000 | 305.0 | 393 at 4000 | 3.636 × 3.900 | 6645 |
| R34 | 1560 / 1635 | 276.3 at 6800 | 276.0 | 392 at 4400 | 3.827 × 3.545 | 7740 |
| M3 | 1549 / 1624 | 333 at 7900 | 332.8 | 355 at 4900 | 4.230 × 3.620 | 7945 |
| Supra | 1590 / 1665 | 320 at 5600 | 320.1 | 427 at 4000 | 3.827 × 3.133 | 6745 |
| RX-7 | 1265 / 1340 | 255 at 6500 | 254.7 | 294 at 5000 | 3.483 × 4.100 | 7945 |
| Evo IX | 1497 / 1572 | 286 at 6500 | 285.7 | 392 at 3500 | 2.909 × 4.583 | 6945 |

The R34 rating uses Nissan's 206 kW. The Evo IX uses the 3300 lb MR test weight. Reference links and trim choices appear in the vehicle table above. Gear-change targets are calculated by the simulator and are specific to the gear pair.

### Measured acceleration

Run `node powertrain-test.mjs --details` from the source workspace with the game dependencies installed. The test uses the Motorsport Complex straight, dry ground, automatic shifts, ABS, traction control and stability control. It starts 10 m into the straight, measures displacement from world coordinates and interpolates threshold crossings. Times below are seconds from idle to 60 mph, with the first foot of movement included. The archived `phase2-dynamics.json` records the previous solver's run at curb mass under the same input and course conditions.

| Car | Previous curb | Current curb | With driver | Driver and passenger | Driver with keyboard | Actual Edge keyboard |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| STI | 5.748 | 5.142 | 5.330 | 5.520 | 5.403 | 5.397 |
| R34 | 6.106 | 5.521 | 5.716 | 5.913 | 5.788 | 5.782 |
| M3 | 5.264 | 5.126 | 5.222 | 5.340 | 5.294 | 5.295 |
| Supra | 5.790 | 5.520 | 5.624 | 5.739 | 5.695 | 5.696 |
| RX-7 | 5.598 | 5.417 | 5.546 | 5.696 | 5.618 | 5.621 |
| Evo IX | 5.581 | 5.124 | 5.319 | 5.515 | 5.391 | 5.386 |

The first four columns apply a full analog pedal step. The last two use the default keyboard response. Keyboard throttle reached 95% in 0.192 s. The final column comes from holding W in the running game in headless Edge with one driver and no traffic. It uses simulation time interpolated across rendered frames. Reporting milliseconds makes the timing check reproducible to within a physics tick. Real hardware, frame pacing and human inputs vary.

For a separate standing start, hold the brake and throttle at rest in automatic mode, then release the brake. This lets the engine build revs while the clutch is open. The test holds both pedals for 1.25 s and starts timing on brake release. The staged quarter mile uses average speed through the last 66 ft. The 0–100 km/h column uses the original single-pedal idle launch.

| Car | Idle 0–100 km/h | Staged 0–60 mph | Published 0–60 mph | Staged quarter mile | Published quarter mile |
| --- | ---: | ---: | ---: | ---: | ---: |
| STI | 5.62 s | 4.93 s | [4.8 s, 2015 STI](https://www.caranddriver.com/reviews/a15109678/2015-subaru-wrx-sti-instrumented-test-review/) | 13.455 s at 104 mph | 13.3 s at 105 mph |
| R34 | 6.03 s | 5.19 s | [4.6 s, 1999 Autocar via GT-R USA](https://www.gtrusablog.com/2017/03/nissan-skyline-gt-r-0-60-mph-and-14.html) | 13.864 s at 101 mph | 13.2 s at 111 mph |
| M3 | 5.47 s | 5.11 s | [5.10 s, 2002 coupe](https://www.autoweek.com/news/a2104831/2002-bmw-m3-mmm-good-bread-and-butter-enthusiast/) | 13.641 s at 106 mph | 13.68 s at 102.3 mph |
| Supra | 5.89 s | 5.35 s | [5.1 s, 1998 Turbo](https://www.motortrend.com/reviews/1998-toyota-supra-turbo) | 13.854 s at 106 mph | 13.6 s at 106 mph |
| RX-7 | 5.81 s | 5.31 s | [5.3 s, 1993 FD](https://www.caranddriver.com/reviews/comparison-test/a32405949/comparison-test-1993-toyota-supra-vs-the-best-sports-cars-of-the-early-1990s/) | 13.844 s at 104 mph | 14.0 s at 100 mph |
| Evo IX | 5.60 s | 4.99 s | [4.6 s, six-speed MR](https://www.caranddriver.com/reviews/a18202877/2006-mitsubishi-lancer-evolution-ix-first-drive-review/) | 13.549 s at 102 mph | 13.4 s at 104 mph |

The largest difference is the R34, 0.59 s slower to 60 mph and approximately 10 mph slower at the quarter-mile trap. Its power is constrained by the published Japanese rating. The comparison uses a different model year and a secondary account of the instrumented test. Tires, launch technique, rollout conventions, test load and conditions vary across these reports. The results do not establish a match to a particular real car.

### Resistance, braking and cornering

The coast test accelerates to 25 m/s, opens the clutch, selects neutral, allows 85 ticks to settle and measures one second of deceleration. For each car, expected deceleration uses aerodynamic drag, tire rolling resistance, running mass and wheel inertia. The tests recorded zero brake torque. Measured and predicted deceleration differed by less than 0.001 m/s². This checks internal consistency. The estimated drag areas and transmission efficiencies still need physical coast and dynamometer data.

| Car | Mean aerodynamic drag | Mean rolling resistance | Neutral deceleration | 70–0 mph | Lateral acceleration | Body roll | Outside load |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| STI | 273 N | 211 N | 0.291 m/s² | 47.68 m | 0.903 g | 3.25° | 78.98% |
| R34 | 263 N | 214 N | 0.282 m/s² | 48.01 m | 0.906 g | 3.38° | 80.77% |
| M3 | 256 N | 213 N | 0.280 m/s² | 47.48 m | 0.918 g | 3.76° | 80.50% |
| Supra | 238 N | 218 N | 0.266 m/s² | 47.92 m | 0.935 g | 3.42° | 78.49% |
| RX-7 | 215 N | 176 N | 0.281 m/s² | 48.71 m | 0.901 g | 3.32° | 77.34% |
| Evo IX | 284 N | 206 N | 0.302 m/s² | 47.24 m | 0.904 g | 3.32° | 80.73% |

Run `node dynamics-test.mjs --routes` for all six cars or add `--sti` for the reference car. This suite uses the route heights and the game's surface sampler. Full braking starts on the first tick reaching 70 mph and ends below 0.025 m/s. A feedback driver follows a 26 m radius circle on the skidpad at increasing speed. Lateral acceleration is the best two-second average before the radius exceeds 29.8 m. Roll and outside load as a percentage of weight are snapshots at the end of that interval.

[Car and Driver’s 2015 STI](https://www.caranddriver.com/reviews/a15109678/2015-subaru-wrx-sti-instrumented-test-review/) stopped in 46.63 m and measured 0.93 g on a larger, 300 ft diameter skidpad. The [Evo IX MR](https://www.caranddriver.com/reviews/a18202877/2006-mitsubishi-lancer-evolution-ix-first-drive-review/) stopped in 47.24 m. The [1993 Supra Turbo](https://www.caranddriver.com/reviews/a15142755/toyota-supra-turbo-instrumented-test/) stopped in 48.77 m.

The Subaru also brakes from 50 km/h on each surface. These are simulation distances. The test samples the local depth and compaction of an undisturbed surface along the straight, so loose material and water vary by wheel and position.

| Dry | Wet | Fresh snow | Packed snow | Slush | Ice | Gravel | Dirt |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 10.22 m | 13.74 m | 29.25 m | 25.01 m | 22.82 m | 72.88 m | 16.11 m | 19.70 m |

## Chassis and material interaction

The horizontal solver integrates linear and angular momentum at 120 Hz with four substeps. Springs, asymmetric dampers, travel stops, anti-roll bars, geometric weight transfer and four unsprung masses determine heave, pitch and roll. Adding an occupant changes mass distribution, inertia, equilibrium ride height and contact loads. The visible wheel centers follow the calculated hub positions. An unloaded wheel loses contact force.

Each tire retains shear at rest. Strain relaxes with rolling distance and a combined-slip brush model bounds cornering and longitudinal force on one friction ellipse. Rolling resistance, load, camber, heat, wear and the local surface affect the response. Snow indentation depends on load, depth and packing. Resistance comes from crushing the layer and accelerating displaced material. Water depth contributes drag and lift. Mud adds drag and reduces tire adhesion. The route supplies supporting height, so these estimates describe loose material above that support.

Soft banks absorb momentum through pressure-limited crushing and shearing. A separate hard surface limits further travel. A targeted angled Subaru test in the running Frozen Mountains scene registered 9–59 mm peak indentation across the wheels, 32–125 N peak plowing resistance per wheel and 10.6 kN total peak soft-bank contact force. The game changed seven bank sections and then registered a separate hard contact. These values describe one controlled run and do not represent calibrated snow measurements.

The gearbox transfers torque through the clutch, shaft inertia and shaft twist. A change takes approximately 0.22–0.36 s depending on load and car. The plate opens, the gearbox passes through neutral, synchronizes and reengages. With a manual clutch, start in neutral, depress the clutch to select first and release gradually while adding throttle. After a stall, depress the clutch and cycle the ignition. Optional keyboard steering assistance limits the requested angle. Analog steering remains proportional.

Solid contacts apply iterated normal and friction impulses with yaw, pitch and roll leverage. Traffic can receive linear impulse feedback within its path constraints. The collision geometry remains a horizontal approximation. The tests also cover stall and restart, unloading and landing, slope parking, state transfer, soft contact energy and momentum, and identical final simulation states under 30, 60, 120, 144, 165 and 240 Hz display groupings. A low-speed lap using scripted inputs passed on all 30 vehicle and route combinations.

## Handbrake and slides

Space or the assigned controller button pulls the lever while held. Clicking the cockpit lever toggles the parking latch. Rear brake effort rises over about 116 ms and falls over about 67 ms. These travel times and the brake leverage are estimates. The automatic clutch opens and center coupling unloads during a pull. A manual clutch stays under driver control. During a lock, sliding friction follows the rubber's velocity relative to the road within the available friction ellipse. Wheel spin-up after release follows tire torque and inertia. Stability control selects the outside front wheel for excess yaw even during steering reversal.

The optional keyboard self-alignment setting lets the rack follow the rolling direction of the front contact patches when the steering keys are released. A steering key, mouse, wheel or stick overrides that return. Use the Driving controls settings to switch it off.

In the flat-pad simulation, a 0.48 s pull at roughly 18 m/s locked both rear wheels in all 96 combinations of car, surface and throttle. Both front wheels kept rolling. Dry lock times ranged from 0.21 to 0.29 s. Ice takes longer to recover after release. A sustained pull at speed can still spin the car. Run `node slide-test.mjs --verify` in the source folder to reproduce the checks. The browser keyboard acceleration column above records the original Phase 3 validation. The solver columns include the handbrake revision.

## Controllers

Browsers expose supported devices through the [Gamepad API](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/getGamepads). Press a button to reveal a connected device. Standard gamepads use the left stick and analog triggers. For wheels, assign the inputs shown in diagnostics and calibrate from centered steering and released pedals. A manual H-pattern uses held gate buttons. Optional [dual-rumble](https://developer.mozilla.org/en-US/docs/Web/API/GamepadHapticActuator/playEffect) starts at zero intensity. Actual steering torque, proprietary drivers and devices hidden from the browser are unsupported.

## Garage rendering

The interactive garage uses WebGL 2. On WebGPU devices, the stationary garage can take a snapshot of the current car from the selected angle. The renderer builds a bounding volume hierarchy over its visible triangles. A compute shader traverses this structure for secondary rays. Hybrid mode rasterizes primary triangle IDs, depth and barycentrics first. Path mode traces the primary camera rays too.

The two stationary modes accumulate 192 samples per pixel, with up to five ray segments, three area lights and a filter that uses surface normals and depth to reduce noise. They use surface colors, roughness, metalness, emission and approximate tinted sheet transmission. Alpha overlays, instrument textures and decorative decals may differ from the interactive view. Glossy scattering is approximate. Browser WebGPU support does not guarantee dedicated ray tracing acceleration. The driving view remains rasterized.
