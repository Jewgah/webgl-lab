# WebGL Lab

Adapted from ykob/sketch-threejs by Yoichi Kobayashi (MIT): ported to three.js r18x and Vite, curated and redesigned by Jordan Perez

**Live:** https://jewgah.github.io/webgl-lab/

![WebGL Lab gallery](docs/screenshot.jpg)

Eight shader-heavy sketches from [ykob/sketch-threejs](https://github.com/ykob/sketch-threejs), moved from three.js r128 and a gulp/webpack build to three.js r187 and Vite, with a new gallery and a page per sketch that explains what its shaders do.

## Sketches

| Sketch | Original | Technique |
|---|---|---|
| Flow Field | `flow_field_4` (2020) | GPGPU ping-pong float render targets, noise flow field, instanced trails from 5 frames of velocity history |
| Sun | `sun` (2019) | Normal-map UV distortion, HSV fire ramp, fresnel-faded shell, additive rays and sparks |
| Aura | `aura` (2019) | Silhouette render targets, 8x8 box blur, outer-edge band modulated by scrolling noise |
| Fire Ball | `fire_ball_2` (2021) | SkinnedMesh tail on spring-driven bones, hand-written skinning shader, bright pass + Gaussian blur bloom |
| Glass | `glass` (2021) | Frame-buffer refraction offset by surface normals, roughness map, cycling tint |
| Flame | `flame` (2018) | Plane wrapped into a cylinder in the vertex shader, 3D simplex noise displacement, derivative flat shading |
| Planet | `planet` (2018) | CPU 4D simplex terrain with terraces, height-banded colour, derivative normals, instanced clouds |
| Splash | `splash` (2019) | Point sprites displaced and coloured only by noise-texture lookups |

The longer write-up for each one lives in [`src/data.js`](src/data.js) and on its page.

## What the port changed

- `WebGL1Renderer` (removed) replaced by `WebGLRenderer` (WebGL2).
- Shaders that used `GL_OES_standard_derivatives` (planet, flame, aura) now compile as GLSL ES 3.00, where `dFdx`/`dFdy` are core.
- `RGBFormat` (removed in r137) replaced by RGBA data in the flow-field GPGPU textures; `DataTexture.needsUpdate` set explicitly.
- Fire Ball: the removed `material.skinning` flag replaced by an explicit bone texture and its size.
- `three/examples/jsm` imports moved to `three/addons`; CommonJS `require` moved to ES modules; a case-sensitive import that would break on Linux fixed.
- Glass: the refraction buffer is now sized in device pixels, so the effect lines up on high-DPI screens.
- Shared runtime (`src/lib/runtime.js`): device pixel ratio capped at 2, rendering paused while the tab is hidden, GPU resources disposed when leaving the page.
- glslify kept through a small Vite plugin, so the original `#pragma glslify` imports still work.

## Run it

```sh
npm install
npm run dev      # http://localhost:5173/webgl-lab/
npm run build    # static output in dist/
```

Pushes to `main` deploy to GitHub Pages through `.github/workflows/deploy.yml`.

## Original sketches

The upstream repository has 49 sketches (counting its `_default` template). This lab keeps 8 of them. Everything else was dropped to keep the collection focused on the shader work: `_default`, `attract`, `beam`, `blink`, `buddha`, `burn`, `butterfly`, `comet`, `crystal`, `cyberspace`, `dissolve`, `distort`, `dna`, `easy_glitch`, `egg`, `fire_ball`, `flow_field`, `flow_field_2`, `flow_field_3`, `flow_field_5`, `fog`, `gallery`, `glitch`, `hole`, `hyper_space`, `image_data`, `instancing`, `land`, `metal_cube`, `newyear2019`, `node`, `node_text`, `particle`, `puddle`, `reel`, `repel`, `shadow`, `skull`, `transform`, `water`, `webcam`. Sketches whose models or textures upstream excludes from its MIT licence (skull, crystal, buddha, newyear2019, water) were left out for that reason too.

The originals are still at https://github.com/ykob/sketch-threejs.

## Licence

MIT, see [LICENSE](LICENSE) (Copyright (c) 2021 Yoichi Kobayashi). Upstream excludes the glass textures from that licence; they are credited there to the [Marble012](https://ambientcg.com/view?id=Marble012) stone texture (ambientCG, formerly CC0 Textures) and the [table_mountain_1](https://polyhaven.com/a/table_mountain_1) HDRI (Poly Haven, formerly HDRI Haven), both published under CC0.
