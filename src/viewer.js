import { sketches, byId, REPO, UPSTREAM } from './data.js';

const base = import.meta.env.BASE_URL;
const inits = import.meta.glob('./sketches/*/init.js');
const $ = (id) => document.getElementById(id);

const id = new URLSearchParams(location.search).get('s');
const sketch = byId(id);
if (!sketch) location.replace(base);
else {
  const i = sketches.indexOf(sketch);
  const n = sketches.length;
  const link = (s) => `${base}sketch.html?s=${s.id}`;

  document.title = `${sketch.title} | WebGL Lab`;
  $('meta').textContent = `${String(i + 1).padStart(2, '0')} / ${sketch.year}`;
  $('title').textContent = sketch.title;
  $('hint').textContent = sketch.interaction;
  $('technique').textContent = sketch.technique;
  $('tags').innerHTML = '';
  for (const t of sketch.tags) $('tags').appendChild(Object.assign(document.createElement('li'), { textContent: t }));
  $('source').href = `${REPO}/tree/main/src/sketches/${sketch.id}`;
  $('original').href = `${UPSTREAM}/tree/main/src/js/sketch/${sketch.original}`;
  $('prev').href = link(sketches[(i - 1 + n) % n]);
  $('next').href = link(sketches[(i + 1) % n]);
  $('count').textContent = `${i + 1} / ${n}`;
  if (matchMedia('(max-width: 640px)').matches) $('details').open = false;

  inits[`./sketches/${sketch.id}/init.js`]()
    .then((m) => m.default())
    .then(() => document.querySelector('.p-preloader').classList.add('is-hidden'))
    .catch((err) => {
      console.error(err);
      $('error').hidden = false;
      $('error').textContent = 'This sketch could not start: it needs WebGL2, which this browser or device did not provide.';
      document.querySelector('.p-preloader').classList.add('is-hidden');
    });
}
