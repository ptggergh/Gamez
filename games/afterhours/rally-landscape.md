# Rally stage scenery

Competition roads follow the centreline, width, elevation, crown and camber in `route.js`. Each stage uses a repeatable seed. The scene uses roughly 65 metre chunks and a nearer layer of blades, loose aggregate and leaf groups. Near and distant tree geometry reduces the number of branches drawn through the fog. The foliage atlas contains lightweight, alpha-tested branch and grass clusters. Distant trees use crossed profiles with additional sprays.

## Scanned materials

The following [Poly Haven assets are licensed under CC0](https://polyhaven.com/license). The material packs in `assets/alpine` are locally bundled, downscaled derivatives for the browser.

| Material | Source and artist |
| --- | --- |
| road-tone.webp and road-nor.webp | [Gravel Road](https://polyhaven.com/a/gravel_road) by Amal Kumar |
| duff-tone.webp and duff-nor.webp | [Forest Ground 04](https://polyhaven.com/a/forest_ground_04) by Rob Tuytel and Rico Cilliers |
| crag-tone.webp and crag-nor.webp | [Rock Face 04](https://polyhaven.com/a/rock_face_04) by Dimitrios Savva |
| arboreal.webp | [Tree Small 02](https://polyhaven.com/a/tree_small_02) by Rico Cilliers, [Fir Tree 01](https://polyhaven.com/a/fir_tree_01) by Rob Tuytel and Rico Cilliers, [Grass Bermuda 01](https://polyhaven.com/a/grass_bermuda_01) by Rico Cilliers |

Surface colour maps include material ambient occlusion. The gravel detail map packs two normal channels and displacement. The branch atlas combines scanned foliage with procedurally composed twigs and stems. Roof, timber, sponsor graphics, marshals and stage structures are generated locally. Snow, pavement, tracked impressions and conifers share the base game's existing material packs.

## Interaction and rendering limits

The physics probe reads the local surface from the route. The road shader uses the same start and end stations with irregular boundaries to show loose material scattered across a surface change. Snowbanks use the shared deformable shoulder system with mesh displacement, packed colour, recovery and network contact marks. A driver's physical range remains the route corridor and snowbanks. Behind it, the forest, crowd, architecture and shoreline form a visual backdrop. The pebbles, leaves and grass blades scattered on the road are rendering detail. Water outside the road uses sky and sun shading with ripples. Marshals and spectators have animated limbs and simplified faces.
