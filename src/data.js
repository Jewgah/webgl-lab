// Curated sketch list. Technique notes were written from reading each
// sketch's shaders and JS; `original` is the sketch's folder upstream.
export const REPO = 'https://github.com/Jewgah/webgl-lab';
export const UPSTREAM = 'https://github.com/ykob/sketch-threejs';

export const sketches = [
  {
    id: 'flow_field_4',
    title: 'Flow Field',
    year: 2020,
    tags: ['GPGPU', 'Instancing', 'Float textures'],
    summary: '5,000 particles with motion trails, simulated entirely on the GPU.',
    technique:
      'Velocity and acceleration live in float render targets that ping-pong every frame. A fragment shader samples a noise texture at each particle position to get a flow-field force, adds drag, and integrates. Each trail is an instanced cylinder whose vertex shader reads five frames of velocity history, rotates the segment along its direction with a quaternion and tints it by heading.',
    interaction: 'Drag to orbit.',
    original: 'flow_field_4',
  },
  {
    id: 'sun',
    title: 'Sun',
    year: 2019,
    tags: ['Texture distortion', 'Additive blending'],
    summary: 'A boiling sun built from layered textures, without any procedural noise.',
    technique:
      'The core and a wobbling outer shell sample the same surface texture through UVs displaced by a normal map that rotates over time, then map brightness to an HSV fire ramp. The shell fades at grazing angles to the camera, a ring mesh draws rotating sun rays with a radial mask, and additive point sprites orbit as sparks.',
    interaction: 'Watch it simmer.',
    original: 'sun',
  },
  {
    id: 'aura',
    title: 'Aura',
    year: 2019,
    tags: ['Render targets', 'Blur', 'Noise'],
    summary: 'Torus knots wrapped in a flickering aura that follows their silhouette.',
    technique:
      'Each knot is first rendered as a flat silhouette into its own 512px render target. A billboard behind it reads that texture through an 8x8 box blur, keeps only the soft band just outside the edge, and multiplies it by three scrolling noise octaves so the glow licks upward like a flame.',
    interaction: 'Watch them orbit.',
    original: 'aura',
  },
  {
    id: 'fire_ball_2',
    title: 'Fire Ball',
    year: 2021,
    tags: ['SkinnedMesh', 'Bloom', 'Springs'],
    summary: 'A comet whose tail is a skinned cylinder pulled by spring physics.',
    technique:
      'The tail is a SkinnedMesh with 21 bones, each chasing the one ahead with Hooke\'s law and drag. A raw vertex shader does the skinning by hand from the bone texture and swells the surface with noise scaled by acceleration. The frame then goes through a bright pass, a two-pass separable Gaussian blur and a bloom composite.',
    interaction: 'Click and drag to steer the core.',
    original: 'fire_ball_2',
  },
  {
    id: 'glass',
    title: 'Glass',
    year: 2021,
    tags: ['Refraction', 'Frame buffer', 'OBJ'],
    summary: 'Floating stones of glass that bend the landscape behind them.',
    technique:
      'The scene is rendered once without the glass into a frame buffer. The glass shader then samples that buffer at its own screen position, offset by the surface normal (more strongly at the edges), and adds a roughness map and a slowly cycling tint, which reads as thick refractive glass.',
    interaction: 'Drag to orbit.',
    original: 'glass',
  },
  {
    id: 'flame',
    title: 'Flame',
    year: 2018,
    tags: ['Simplex noise', 'Vertex displacement', 'Derivatives'],
    summary: 'A flame rising over a field of 5,000 instanced stone pillars.',
    technique:
      'A flat plane is wrapped into a tapering cylinder inside the vertex shader, and 3D simplex noise pushes its radius outward over time to make the tongues of fire, drawn with additive blending. The core and the instanced pillars get flat-shaded normals from screen-space derivatives (dFdx and dFdy) of their positions.',
    interaction: 'Move the mouse to sway the camera.',
    original: 'flame',
  },
  {
    id: 'planet',
    title: 'Planet',
    year: 2018,
    tags: ['Procedural terrain', 'Instancing', 'Flat shading'],
    summary: 'A random low-poly planet with terraced land, sea and drifting clouds.',
    technique:
      'Three octaves of 4D simplex noise displace a subdivided octahedron on the CPU, with smoothsteps that terrace the result into plateaus. The land shader bands colour by height and lights each face with a normal rebuilt from dFdx and dFdy. Clouds are one InstancedMesh of boxes. The hue is random on every visit.',
    interaction: 'Drag to spin the planet.',
    original: 'planet',
  },
  {
    id: 'splash',
    title: 'Splash',
    year: 2019,
    tags: ['Point sprites', 'Texture-driven motion'],
    summary: 'Clouds of glowing points that ripple like splashing paint.',
    technique:
      'Three layers of a dense icosphere are drawn as additive points. The vertex shader reads one channel of a noise texture per axis, each scrolled along a different plane, and uses them to offset every point and pick its hue. The motion comes from texture lookups alone, with no noise maths in the shader.',
    interaction: 'Watch it ripple.',
    original: 'splash',
  },
];

export const byId = (id) => sketches.find((s) => s.id === id);
