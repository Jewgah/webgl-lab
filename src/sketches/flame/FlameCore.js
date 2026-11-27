import * as THREE from 'three';
import { MathEx } from '@ykob/js-util';
import vs from './glsl/flameCore.vs';
import fs from './glsl/flameCore.fs';

export default class FlameCore {
  constructor() {
    this.uniforms = {
      time: {
        type: 'f',
        value: 0
      },
    };
    this.obj;
  }
  createObj() {
    // Define Geometry
    const geometry = new THREE.OctahedronGeometry(450, 10);

    // Define Material
    const material = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: this.uniforms,
      vertexShader: vs,
      fragmentShader: fs,
    });

    // Create Object3D
    this.obj = new THREE.Mesh(geometry, material);
  }
  render(time) {
    this.uniforms.time.value += time;
  }
}
