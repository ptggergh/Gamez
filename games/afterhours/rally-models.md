# Rally vehicle models

## Sources and permissions

The six rally cars use original geometry, markings and instrument graphics authored for AFTERHOURS. The six supplied vehicle photographs informed the appearance of the cars. The accompanying rally screenshots served as visual benchmarks for daylight, wet and winter rendering. No game assets, photograph pixels, downloaded vehicle meshes or manufacturer CAD were incorporated.

The cockpit reuses the project's `sti-nor_gl.webp` and `sti-arm.webp` surface maps derived from Rob Tuytel’s [Leather Red 03](https://polyhaven.com/a/leather_red_03) under the [Poly Haven CC0 license](https://polyhaven.com/license). The [STI materials notes](sti-assets.md) describe these files. The other vehicle surfaces use meshes, materials and textures drawn in the application.

The Works, Private and Winter schemes are interpretations. Car names, badge shapes and selected lettering reference real vehicles and companies. No manufacturer or sponsor authorization, endorsement or trademark license has been obtained. The CC0 license applies only to the referenced material maps.

## Model coverage

The [engineering notes](rally-engineering.md) list the dimensions, wheelbases and drivetrain references used by the game. The following guide identifies the main visual differences and supplemental references. Some reference photos show adjacent model years or related rally builds.

| Vehicle | Main visual features | Supplemental reference |
| --- | --- | --- |
| Subaru Impreza WRC 2001 | Tall paired lamp pods, bonnet scoop, blue cage, gold twin spokes, sedan wing, RPM display and water temperature | [2001 photographic guide](https://dmodelkits.store/products/fast-guide-subaru-impreza-wrc-2001) |
| Mitsubishi Lancer Evolution VI Group A | Rectangular lights, split rear aerofoil, white wheels, switch toggles and needle tachometer | [Invelt Group A Evolution VI TME](https://www.inveltcollection.com/mitsubishi-lancer-evolution-vi-tme-6-5-gr-a/p-73/) |
| Ford Focus RS WRC 2008 | Upright hatch, multi-spoke gravel wheels, vertical rear lamps, dashboard vents and boost display | [Iconic Auctioneers 2007 Focus WRC](https://www.iconicauctioneers.com/2007-ford-focus-rec13256-2-stoneleigh-0224) |
| Citroën C4 WRC 2010 | Twin chevrons, sloping rear glazing, red wheel controls, angled center panel and tire wear display | [Girardo C4 gallery](https://girardo.com/features/reliving-loeb-s-monte-carlo-magic-with-our-title-winning-citroen-c4-wrc/) |
| Volkswagen Polo R WRC 2015 | Compact wheelbase, twin bonnet outlets per side, high hatch spoiler, digital gear and coolant display | [MotorBox 2015 gallery](https://www.motorbox.com/auto/magazine/volkswagen-polo-r-wrc-2) |
| Toyota GR Yaris Rally1 2024 | Widened arches, rear-quarter ducts, layered wing and end fences, high handbrake, battery charge and hybrid power readout | [Toyota GR Yaris Rally1 2024](https://toyotagazooracing.com/wrc/cars/2024/) |

## Implementation and limits

- `rally-body.js`, `rally-aero.js` and `rally-wrap.js` form each shell from longitudinal stations with separate door, glass and wheel assemblies. Each livery uses a 4096 × 4096 paint map based on closed panel coordinates. Trim includes lens covers, light reflectors, intake meshes, wing supports, vents, aerials and mud flaps.
- `vehicle-gear.js` and `vehicle-finish.js` retain the road cars' moving wheel, suspension, tread and surface systems. Steering, wheel motion and contamination use the simulation state. The spare, seat webbing, fire bottle, ducts and mud flaps are fixed visual details.
- `rally-cabin.js` builds left-hand-drive interiors with integrated cages, bucket seats, belts, intercom wiring, spare-wheel retention, suppression equipment, control panels and a dedicated navigation display. The cars share control conventions and an instrument data source. Switch locations, sight lines, wheel profiles, dial layouts, suspension hardware and panel shapes are visual estimates. Some controls are decorative.
- The silhouettes, detail density and lighting differ from scanned or commercial simulator assets. Fine seams, light transitions, body attachments and extreme steering or suspension positions can show small intersections. The model does not simulate damage deformation.

## Render checks

All six cars were rendered in Edge from front, side and rear angles, from both seats and looking back toward the harnesses. Review led to changes to the bonnet and tail lettering, grille recesses, pillar fit, door trim, harness routing, cluster visibility, wing geometry and mirror sight lines. Additional checks covered the Private and Winter schemes. A controlled comparison rendered the six original road cars before and after the integration from exterior and driver angles. Draw and triangle counts matched across the twelve views, with a maximum mean absolute channel difference below 0.001 on a 0–255 scale. These isolated renders test vehicle presentation and do not measure full-stage performance.
