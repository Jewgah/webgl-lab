import * as THREE from 'three';
import { createRenderer, loop, onPause, onResume } from '../../lib/runtime.js';
import { debounce } from '@ykob/js-util';
import { MathEx } from '@ykob/js-util';
import isiOS from './isiOS.js';
import isAndroid from './isAndroid.js';

import ForcePerspectiveCamera from './ForcePerspectiveCamera';
import CameraController from './CameraController';
import FlameCore from './FlameCore';
import FlameCylinder from './FlameCylinder';
import FlameStone from './FlameStone';
import BackgroundSphere from './BackgroundSphere';

export default function() {
  // ==========
  // Define common variables
  //
  const resolution = new THREE.Vector2();
  const mousemove = new THREE.Vector2();
  const canvas = document.getElementById('canvas-webgl');
  const renderer = createRenderer({
    alpha: true,
    antialias: true,
    canvas: canvas,
  });
  const scene = new THREE.Scene();
  const camera = new ForcePerspectiveCamera();
  const cameraController = new CameraController(camera);
  const clock = new THREE.Clock();

  camera.far = 50000;
  camera.setFocalLength(35);

  // ==========
  // Define unique variables
  //

  const flameCore = new FlameCore();
  const flameCylinder = new FlameCylinder();
  const flameStone = new FlameStone();
  const backgroundSphere = new BackgroundSphere();

  // ==========
  // Define functions
  //
  const render = () => {
    const time = clock.getDelta();
    flameCore.render(time);
    flameCylinder.render(time);
    flameStone.render(time);
    backgroundSphere.render(time);
    cameraController.render(time, mousemove);
    renderer.render(scene, camera);
  };
  onPause(() => clock.stop());
  onResume(() => clock.start());
  const resizeCamera = () => {
    camera.aspect = resolution.x / resolution.y;
    camera.updateProjectionMatrix();
  };
  const resizeWindow = () => {
    resolution.set(document.body.clientWidth, window.innerHeight);
    canvas.width = resolution.x;
    canvas.height = resolution.y;
    resizeCamera();
    renderer.setSize(resolution.x, resolution.y);
  };
  const on = () => {
    window.addEventListener('resize', debounce(resizeWindow, 1000));
    if (isiOS() || isAndroid()) {
      window.addEventListener('deviceorientation', (event) => {
        if (resolution.x / resolution.y < 1) {
          mousemove.set(
            event.gamma / 60,
            MathEx.clamp((Math.abs(event.beta) - 90), -90, 90) * -0.02
          );
        } else {
          mousemove.set(0, 0);
        }
      });
    } else {
      window.addEventListener('mousemove', (event) => {
        mousemove.set(
          event.clientX / resolution.x * 2.0 - 1.0,
          -(event.clientY / resolution.y * 2.0 - 1.0)
        );
      });
      window.addEventListener('mouseout', (event) => {
        mousemove.set(0, 0);
      });
    }
  };

  // ==========
  // Initialize
  //
  const init = () => {
    flameCore.createObj();
    flameCylinder.createObj();
    flameStone.createObj();
    backgroundSphere.createObj();

    scene.add(flameCore.obj);
    scene.add(flameCylinder.obj);
    scene.add(flameStone.obj);
    scene.add(backgroundSphere.obj);

    renderer.setClearColor(0x000000, 1.0);
    cameraController.init([0, 1500, 3000], [0, -100, 0]);
    clock.start();

    on();
    resizeWindow();
    loop(render);
  }
  init();
}
