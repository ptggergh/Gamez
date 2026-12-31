# Rally cockpit performance

The two passes below sample short, moving sections of the opening straight and first bends in Kalliojärvi. They do not cover every stage, weather pattern, memory pressure over a full rally, multiplayer or loading times.

## Setup

- Windows 11 Home build 26300, AMD Ryzen 7 7800X3D, 63.1 GiB usable RAM. NVIDIA GeForce RTX 4090, 24 GiB, driver 621.40. WebGL reported NVIDIA through ANGLE Direct3D 11.
- Playwright with headless Microsoft Edge 159.0.4402.78. The viewport was 1280 × 720 at device scale factor 1. Ultra rendered at 1280 × 720 and REALITY at 1792 × 1008. Both used the complete graphics presets from `afterhours/config.js`, cockpit camera and an uncapped game frame rate. Edge scheduling still limits presentation.
- The harness loaded the local `--test` build on port 4185, selected Solo Rally and the Impreza, and drove by supplying analog throttle, brake and steering commands toward a 13 m/s target. Normal animation, simulation, fixed steps, co-driver, HUD and rendering continued. It blocked non-local requests, non-GET requests and sockets. No scores were submitted.
- Each sample started after 14 m of progress and above 6 m/s, excluding the countdown, shader warm-up at launch and initial acceleration. The remaining warm-up and traffic from other applications can affect results.

## Frame measurements

The tick column measures elapsed wall time on the main thread, including simulation, JavaScript rendering work, graphics submission and possible driver waits. GPU time uses asynchronous WebGL 2 `EXT_disjoint_timer_query_webgl2` queries around ticks with Edge developer extensions enabled. Tick and GPU work can overlap. Intervals use consecutive rendered animation timestamps. FPS is the reciprocal of the mean interval.

| Pass | Preset | Frames | FPS | Tick mean / p95 ms | GPU mean / p95 ms | Interval median / p95 / p99 / max ms | Intervals >25 / >50 ms |
| --- | --- | ---: | ---: | --- | --- | --- | --- |
| 1 | Ultra | 1458 | 145.52 | 2.71 / 4.5 | 5.21 / 13.4 | 6.1 / 12.2 / 24.3 / 36.4 | 13 / 0 |
| 1 | REALITY | 1355 | 135.4 | 3.29 / 5.9 | 6.86 / 14.73 | 6.1 / 18.2 / 24.3 / 30.4 | 3 / 0 |
| 2 | REALITY | 1648 | 164.7 | 2.33 / 3.4 | 5.29 / 10.53 | 6.1 / 6.1 / 6.2 / 24.2 | 0 / 0 |
| 2 | Ultra | 1650 | 165 | 2.13 / 2.9 | 4.82 / 8.04 | 6.1 / 6.1 / 6.2 / 6.5 | 0 / 0 |

## Load and memory

Renderer counters include repeated submissions for shadows, mirrors, reflections and post-processing as recorded by Three.js. Heap samples use Edge precise JavaScript memory reporting, excluding native driver and most GPU allocations. The final two columns use system-wide NVIDIA samples every 500 ms. Other applications share the GPU.

| Pass | Preset | Distance m | Draw calls mean / p95 | Triangles mean / p95, millions | JS heap start / peak / end MiB | GPU use mean / max | VRAM peak MiB |
| --- | --- | --- | --- | --- | --- | --- | ---: |
| 1 | Ultra | 14.09–132.38 | 438 / 609 | 3.82 / 5.69 | 121 / 147 / 145 | 60.3% / 95% | 4665 |
| 1 | REALITY | 14.09–132.19 | 486 / 658 | 4.33 / 5.78 | 146 / 151 / 130 | 82.6% / 98% | 5294 |
| 2 | REALITY | 14.09–132.18 | 486 / 672 | 4.27 / 6.06 | 138 / 151 / 134 | 74.1% / 79% | 3056 |
| 2 | Ultra | 14.09–132.18 | 430 / 564 | 3.77 / 5.15 | 127 / 147 / 141 | 45.5% / 49% | 2772 |

All four 10-second samples had valid GPU timer results for every measured tick. Pass 1 had four Edge GPU processes at the pre-drive checks, including the test process. Device utilization was variable and one system sample per preset reported zero. Pass 2 reversed the order with only two Edge GPU processes observed. It was the quieter measurement, though other activity cannot be excluded. Both quieter runs reached approximately 165 FPS, consistent with the browser's animation cadence. REALITY took more GPU time and reached one 24.2 ms interval. The other applications present during pass 1 make the slower results unsuitable for isolating the cost of either preset.

## Reproduction

With the local test build already served, run `node profile-rally.cjs 10000` and then `node profile-rally.cjs 10000 5,3` in the QA workspace. The first argument controls the sample length in milliseconds and the next controls preset order. The harness prints JSON for each pass. An unavailable WebGL timer produces a null GPU time, with no substitution from frame pacing.
