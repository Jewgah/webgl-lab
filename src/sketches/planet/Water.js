import * as THREE from 'three';
import { MathEx } from '@ykob/js-util';
import vs from './glsl/water.vs';
import fs from './glsl/water.fs';

export default class Water {
  constructor(h) {
    this.uniforms = {
      time: {
        type: 'f',
        value: 0
      },
      addH: {
        type: 'f',
        value: h
      },
    };
    this.obj;
  }
  createObj() {
    // Define Geometry
    const geometry = new THREE.OctahedronGeometry(50, 30);

    // Define Material
    const material = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: this.uniforms,
      vertexShader: vs,
      fragmentShader: fs,
      transparent: true,
    });

    // Create Object3D
    this.obj = new THREE.Mesh(geometry, material);
  }
  render(time) {
    this.uniforms.time.value += time;
  }
}
