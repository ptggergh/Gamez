# 2016 WRX STI model notes

The full-detail Subaru uses original Three.js geometry in `vehicle.js`, `sti-body.js`, `sti-cabin.js` and `sti-trim.js`. The model uses the [U.S. specification sheet](https://subarumedia.iconicweb.com/mediasite/specs/2016_Subaru_WRX_STI_specs.pdf) for its main dimensions and wheel locations. The panels, instrument cluster, left-hand-drive dashboard, seats, steering wheel, hands, lamps and trim were shaped by eye. No manufacturer CAD, third-party car mesh or reference photograph is included. No manufacturer endorsement is implied.

## Visual references

- The [Subaru Canada model guide](https://www.pr.subaru.ca/Content/7907/Media/en-ca/Download/2016STI_PG_EN.pdf) and [2016 WRX STI photograph](https://commons.wikimedia.org/wiki/File:2016_Subaru_WRX_STI.jpg) by Per Johansson informed the exterior.
- The [VAB cabin photograph](https://commons.wikimedia.org/wiki/File:Subaru_WRX_STI_%28VAB%29_interior.JPG) by Tokumeigakarinoaoshima shows a Japanese right-hand-drive car. The steering position and switch layout were adapted for this build.

## Included texture

`sti-nor_gl.webp` and `sti-arm.webp` are compressed normal and material maps derived from [Leather Red 03](https://polyhaven.com/a/leather_red_03) by Rob Tuytel, Poly Haven, [CC0](https://polyhaven.com/license). The game applies its own colors and roughness. Screens, grille, weave, perforations, markings and tire pattern are drawn at runtime.

## Limits

Sight lines, lens contours, trim fit, hand poses and tread flex are visual estimates. Instrument graphics and control labels are adapted for the game. Wheel position, camber, shaft angle, steering and contact compression come from the simulation. The visual sidewall deformation does not feed forces back into it. Lower-detail traffic and network vehicles retain simpler geometry. Small trim intersections or partially obscured instruments can occur with unusual camera positions and steering angles.

## Phase 3 exterior coverage for all six cars

Original, hand-authored surfaces in `coachwork.js`, `vehicle.js` and `sti-body.js` form the exteriors. The lighting and mechanical details are in `vehicle-finish.js` and `vehicle-gear.js`. No third-party vehicle model was integrated. I investigated matching files at BlendSwap and Sketchfab. The available download paths required sign-in or authentication and I could not establish a usable set with verified provenance. [The exterior audit](vehicle-assets.md) lists the model pages examined.

| Reference car | Sources used for proportions and fit |
| --- | --- |
| Subaru WRX STI | [2016 U.S. specification sheet](https://subarumedia.iconicweb.com/mediasite/specs/2016_Subaru_WRX_STI_specs.pdf) and visual references above |
| Nissan Skyline GT-R R34 | [Nissan Heritage V-spec II](https://www.nissan-global.com/EN/HERITAGE_COLLECTION/280_skyline_gt-r_v-spec_ii.html) |
| BMW M3 E46 | [BMW USA specification sheet](https://www.press.bmwgroup.com/usa/article/attachment/T0022127EN_US/41385) |
| Toyota Supra A80 | [1998 product guide](https://xr793.com/wp-content/uploads/2025/12/1998-Toyota-Supra-Product-Source.pdf) |
| Mazda RX-7 FD | [1993 U.S. brochure](https://www.auto-brochures.com/makes/Mazda/RX-7/Mazda_US%20RX-7_1993.pdf) |
| Mitsubishi Lancer Evolution IX | [2006 technical specifications](https://www.theautochannel.com/news/2005/08/11/140100.html) |

These sources anchor the overall dimensions, wheelbase, tracks and wheel sizes used by the simulation. Panel curves, badge designs, headlights, spokes, tire tread and the visible suspension hardware are visual estimates. I inspected renders of each car's front, rear and cockpit in headless Edge, checked wheel close-ups and steering, and used separate front snow and rear mud fixtures to inspect adhesion. I corrected wheel clearance at a lower dashboard support, grille intersections, sidewall texture orientation and Mazda headlight closure. This does not certify factory fit or photorealism. The sills and arch ends retain some stylization, and hard steering under compression can produce small overlaps. Network and traffic models use simplified geometry.
