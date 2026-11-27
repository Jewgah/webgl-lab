import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import glslify from 'glslify';

const root = dirname(fileURLToPath(import.meta.url));

// The original sketches pull shared GLSL chunks with `#pragma glslify`.
// This plugin runs glslify on every shader file and exports it as a string.
const glslifyPlugin = () => ({
  name: 'glslify',
  transform(code, id) {
    if (!/\.(glsl|vs|fs|vert|frag)$/.test(id)) return null;
    const src = glslify.compile(code, { basedir: dirname(id) });
    return { code: `export default ${JSON.stringify(src)};`, map: null };
  },
});

export default defineConfig({
  base: '/webgl-lab/',
  plugins: [glslifyPlugin()],
  build: {
    target: 'es2022', chunkSizeWarningLimit: 700,
    rollupOptions: {
      input: {
        index: resolve(root, 'index.html'),
        sketch: resolve(root, 'sketch.html'),
      },
    },
  },
});
