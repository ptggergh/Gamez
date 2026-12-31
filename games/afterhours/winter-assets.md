# Road surfaces, Frozen Mountains and background traffic

## Credits

The following [Poly Haven textures](https://polyhaven.com/license) are [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The game embeds repacked and resized versions for offline use.

| Source | Creator | Local material | Use |
| --- | --- | --- | --- |
| [Snow 02](https://polyhaven.com/a/snow_02) | Rob Tuytel | powder | Fine, undisturbed snow |
| [Snow 03](https://polyhaven.com/a/snow_03) | Rob Tuytel | granules | Coarser windrows and thrown grit |
| [Snow 04](https://polyhaven.com/a/snow_04) | Rob Tuytel | ruts | Compaction and broken crust |
| [Asphalt 02](https://polyhaven.com/a/asphalt_02) | Rob Tuytel | tar | Underlying pavement and aggregate |
| [Pine Bark](https://polyhaven.com/a/pine_bark) | Dimitrios Savva | pine | Trunks and branches |
| [Gravel](https://polyhaven.com/a/gravel) | Dimitrios Savva | soil | Stones, compacted fines and organic debris |
| [Dry Mud Field 001](https://polyhaven.com/a/dry_mud_field_001) | Rob Tuytel and Rico Cilliers | soil | Uneven dirt and dried clumps |

The packed WebP maps under **assets/alpine** use the XY components of the source OpenGL normals and an occlusion and height blend. Companion maps contain height, diffuse intensity and roughness. The pine material uses a separate bark color map. Individual maps range from 1,024 to 2,048 pixels per side. The two 1,280-pixel soil maps share a single atlas, including diffuse, height and occlusion information in their blue channel. The original spruce atlas contains eight procedurally drawn, snow-laden boughs. Tapered stems, curved branch meshes, shrubs, steel barriers, marker poles, street lamps, road and terrain geometry are generated locally.

## What the simulation represents

- The winter road mesh and the tire contact solver share the same sloped, crowned route, shallow wheel ruts and irregular shoulder height. Graphics quality controls mesh sampling. Contact calculations keep their full resolution.
- Road shading combines the scanned surfaces with patchy wetness, glazing, salt, compacted tire paths and weather-driven snow cover. Scattering uses an approximation based on indirect diffuse light.
- Each tire contact can modify a sparse history of 32 × 32 sample tiles. Up to 6,144 tiles hold recent changes anywhere along the route. A 512 × 1,536 texture shows the nearby region, roughly 25.6 metres across and 77 metres along the road. The wheel probes use the same data to sample snow packing, loose layer depth and displaced water. The solid support grade stays fixed. The soft layer changes vertex height, shading normals and roughness.
- The track history includes nearby traffic and remote wheel paths. Clients regenerate tracks from vehicle motion. Differences in timing or graphics detail can produce small differences in the visual result. Track history is local to a drive. Newly joining players can receive recent bank impacts through the session's event history.
- Puddle depth follows the same basin equation in physics and shading. Tire contact excites local rings, removes part of the water film and darkens a path. The shader estimates ripples and optical effects. This is a shallow-film approximation.
- The unguarded snowbanks on Frozen Mountains deform at contact. The bumper first encounters the soft face at 14 cm above the local road support. Snow can give way up to 77 cm before the solid backing engages, with a smaller allowance around lamp bases. The impact changes mesh heights, vertex normals, exposed snow color and subsequent contact depth. Precipitation gradually restores the profile. Guardrails, bridges, structures and other maps retain firm edges.
- The initial snowbank profile varies with road edges, barriers and turnouts. Ground shading includes contact darkening near posts and roots. Snow on the branches uses textured geometry and a weather-controlled tint. Nearby trees use denser branch geometry. Distant foliage uses reduced mesh detail and fog culling.
- The WebP files are compressed for delivery and decoded for the GPU. The renderer uses ordinary texture sampling with mipmaps. It does not require external texture requests during a drive.

## Route validation

On Frozen Mountains the wheel probes recover the same longitudinal and lateral coordinates used to place the mesh. Solving for the interpolated road normal removed a projection error of up to 33.7 mm near a tight bend. An offline check sampled 52,380 positions across five lateral offsets around the full loop. The maximum height error in that round trip was below one micrometre. This checks the mathematical surface independently of its rendering.

At the High preset a separate check sampled the center of each base pavement triangle before soft-layer shading. Across 460,944 samples within the two lanes, the median vertical difference from the tire probe was 0.51 mm. The 95th percentile was 1.98 mm or less. The maximum measured difference including the wider turnout and wash bay was 5.4 mm. Coarser presets can have larger interpolation errors.

The two road edges were also tested at 18,624 stations and sides. At each one, a point 5 cm inside cleared the edge and a point 5 cm outside gave an inward contact normal. These are geometry tests. They do not establish a physical tire model’s accuracy in real snow.


## Background traffic

Three original body profiles share geometry across the traffic pool. Their rolling wheels use four instances per car. The shared body shader handles lamps, glass, paint and simplified weather residue. Arithmetic steering follows the road curvature. Nearby traffic samples road height and material at all four wheels, leaves impressions and emits spray through the same particle system as the player. These cars follow the traffic planner with simplified contact response. They do not run a full drivetrain and suspension solver.

## Interaction checks

- A loaded wheel on a powder patch reduced the local loose layer from 41.9 mm to 14.1 mm. Airborne wheels left no trace. Previously visited areas, a remote wheel path, the start line and the wide skid pad retained marks in the test.
- On the wet test track, the simulated water film at station 18 m fell from 5.08 mm to 2.98 mm after a wheel passed. Rain replenished the film.
- A controlled Subaru test at 3.4 m/s hit the right shoulder near station 8 m. The solver stopped the car with under 2 mm of residual hard overlap. Forwarding the resulting bank history restored the deformation at a different detail level in a second world.
- A 6,000-step four-wheel stress run stayed under the tile budget. These checks measure implementation consistency. They do not validate real-world braking distances, snow strength or GPU frame rates.
