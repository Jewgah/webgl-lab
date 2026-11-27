// Shared runtime for every ported sketch.
// - createRenderer(): WebGL2 renderer with the device pixel ratio capped at 2.
// - loop(fn): the single animation loop, paused while the tab is hidden.
// - onPause/onResume: lets a sketch stop its clock so time does not jump.
// - Every scene and render target the renderer touches is recorded so that
//   all GPU resources are released when the page is left (pagehide).
import * as THREE from 'three';

const MAX_DPR = 2;
const renderers = new Set();
const scenes = new Set();
const targets = new Set();
const pauseHandlers = new Set();
const resumeHandlers = new Set();

let frameFn = null;
let rafId = 0;
let disposed = false;

export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export function createRenderer(options = {}) {
  const renderer = new THREE.WebGLRenderer(options);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));

  const render = renderer.render.bind(renderer);
  renderer.render = (scene, camera) => {
    scenes.add(scene);
    render(scene, camera);
  };
  const setRenderTarget = renderer.setRenderTarget.bind(renderer);
  renderer.setRenderTarget = (target, ...rest) => {
    if (target) targets.add(target);
    setRenderTarget(target, ...rest);
  };

  renderers.add(renderer);
  return renderer;
}

const tick = () => {
  if (disposed || document.hidden) {
    rafId = 0;
    return;
  }
  frameFn();
  rafId = requestAnimationFrame(tick);
};

export function loop(fn) {
  frameFn = fn;
  if (!rafId && !document.hidden) rafId = requestAnimationFrame(tick);
}

export const onPause = (fn) => pauseHandlers.add(fn);
export const onResume = (fn) => resumeHandlers.add(fn);

document.addEventListener('visibilitychange', () => {
  if (disposed) return;
  if (document.hidden) {
    cancelAnimationFrame(rafId);
    rafId = 0;
    pauseHandlers.forEach((fn) => fn());
  } else {
    resumeHandlers.forEach((fn) => fn());
    if (frameFn && !rafId) rafId = requestAnimationFrame(tick);
  }
});

const disposeMaterial = (material) => {
  Object.values(material.uniforms || {}).forEach((u) => {
    if (u && u.value && u.value.isTexture) u.value.dispose();
  });
  ['map', 'normalMap', 'envMap', 'alphaMap', 'roughnessMap'].forEach((k) => {
    if (material[k] && material[k].isTexture) material[k].dispose();
  });
  material.dispose();
};

export function disposeAll() {
  if (disposed) return;
  disposed = true;
  cancelAnimationFrame(rafId);
  scenes.forEach((scene) => {
    scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach(disposeMaterial);
      }
      if (obj.isInstancedMesh) obj.dispose();
    });
  });
  targets.forEach((t) => t.dispose());
  renderers.forEach((r) => {
    r.dispose();
    r.forceContextLoss();
  });
  scenes.clear();
  targets.clear();
  renderers.clear();
}

window.addEventListener('pagehide', disposeAll);
// A page restored from the back/forward cache has already released its GPU
// resources, so start it fresh.
window.addEventListener('pageshow', (e) => {
  if (e.persisted) window.location.reload();
});
