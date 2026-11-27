// GLSL ES 3.00 (WebGL2): dFdx/dFdy are core, so the ES 1.00 derivatives
// extension this shader used is gone. These defines keep the 1.00 syntax.
#define varying in
#define texture2D texture
out highp vec4 pc_fragColor;
#define gl_FragColor pc_fragColor
precision highp float;

varying vec3 vPosition;
varying vec2 vUv;
varying float vDistance;

#pragma glslify: convertHsvToRgb = require(@ykob/glsl-util/src/convertHsvToRgb);

void main() {
  // Flat Shading
  vec3 light = normalize(-vPosition);
  vec3 normal = normalize(cross(dFdx(vPosition), dFdy(vPosition)));
  float diff = (dot(normal, light) + 1.0) / 2.0;

  vec3 hsv = vec3(
    0.86 + diff * 0.24,
    1.0 - diff * 0.4,
    (diff * 0.88 + 0.12) * vDistance
    );
  vec3 rgb = convertHsvToRgb(hsv);

  gl_FragColor = vec4(rgb, 1.0);
}
