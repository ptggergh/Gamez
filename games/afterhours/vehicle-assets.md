# Six-car exterior and surface audit

## Geometry sources

The shipped full-detail car surfaces are original Three.js geometry. The authoring code defines cross sections, bevels, lens covers, reflectors, ribs, stamped wing supports and wheel assemblies. The dimensions and running gear start from the references in [vehicle specifications](spec-notes.md). The cabin material credits are in [STI model notes](sti-assets.md). Vehicle badges are graphic interpretations. These models have no manufacturer approval.

I evaluated matching assets, including the [BMW E46 at BlendSwap](https://blendswap.com/blend/10588), [Subaru Impreza at BlendSwap](https://blendswap.com/blend/5738), [R34 V-Spec II](https://sketchfab.com/3d-models/free-nissan-skyline-r34-gtr-v-spec-ii-c5150de5f582474baeb079ac18f673be), [Evo IX](https://sketchfab.com/3d-models/2006-mitsubishi-lancer-evolution-ix-mr-f0509bed976d453c92dfcd83a5ac14e5), [RX-7](https://sketchfab.com/3d-models/mazda-rx-7-fd-d35ff630df614771b82e7b2f59035b1e) and [Supra A80](https://sketchfab.com/3d-models/toyota-supra-mk4-a80-61d402d6de904374bfe5a98907c85b1d). BlendSwap requested sign-in and [Sketchfab requires authenticated downloads](https://sketchfab.com/developers/download-api/downloading-models). I did not establish a compatible, retrievable set with reliable source provenance and independent moving parts. None of those models, thumbnails or textures are included.

## What the model simulates

- Body dimensions, axle positions, wheel travel, individual steering and camber, rolling speed and tire compression use the dynamics state. Eye-estimated trim, openings, wing shapes and suspension hardware vary in fidelity. The visible links and springs communicate the upright movement, with forces calculated separately in the dynamics module.
- Each casing has modeled rubber shoulders and a circumferential sequence of beveled tread blocks. Sidewall lettering uses an original relief map. Its fictitious product name avoids implying a specific tire supplier. The wheel-load shader can show different snow, mud and wetness at each tire.
- The full-detail vehicle uses separate per-corner arch deposits, local splatter, overall grime, body wetness and roof accumulation. Water beads perturb clear-coat normals under scene lighting. Their motion approximates flow over the panel. This is a shader approximation to individual liquid droplets. Rear and side spray on the glazing is more approximate than windshield accumulation.
- A second player joining on Ultra or higher uses full geometry, moving tread and per-wheel contamination. Lower presets and AI traffic use reduced detail. Only the local player has full mirror and paint reflection passes.

## Render checks

Headless Edge rendered all six full-detail vehicles from front and rear three-quarter and cockpit views. Targeted inspections included extreme steering, the sidewalls, wet body panels, different front snow and rear mud loads, raised and closed Mazda lights, R34 tail-light spacing, and the Evolution's split grille. These checks exposed a wheel intersecting the lower dashboard support, discontinuities where the front grilles met the bumper, and tire sidewall UV orientation. The support, panel tessellation and sidewall UVs were corrected. The simplified models also rendered. The close-ups used selected load fixtures to isolate each visual response. Test timings in this setup are unsuitable as performance claims for the full world.

Some panel and seam transitions remain stylized, including the meeting of the sills and front wheel openings. Strong compression and steering can produce small overlaps. There is no scanned body data, measured suspension linkage model, component damage, or tire-specific measured tread.
