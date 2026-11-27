import * as THREE from 'three';
import { MathEx } from '@ykob/js-util';
import vs from './glsl/backgroundSphere.vs';
import fs from './glsl/backgroundSphere.fs';

export default class BackgroundSphere {
  constructor(h) {
    this.uniforms = {
      time: {
        type: 'f',
        value: 0
      },
      addH: {
        type: 'f',
        value: h + 0.3
      },
    };
    this.obj;
  }
  createObj() {
    const geometry = new THREE.SphereGeometry(200, 128, 128);

    const material = new THREE.RawShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: vs,
      fragmentShader: fs,
      side: THREE.BackSide,
    });

    this.obj = new THREE.Mesh(geometry, material);
  }
  render(time) {
    this.uniforms.time.value += time;
  }
}
