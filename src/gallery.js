import { sketches } from './data.js';

const base = import.meta.env.BASE_URL;
const grid = document.getElementById('grid');

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

grid.innerHTML = sketches
  .map(
    (s, i) => `
    <li class="card">
      <a href="${base}sketch.html?s=${s.id}">
        <div class="thumb">
          <img src="${base}thumbs/${s.id}.jpg" alt="" loading="lazy" width="640" height="400" />
          <span class="num">${String(i + 1).padStart(2, '0')}</span>
        </div>
        <div class="card-body">
          <h2>${esc(s.title)}</h2>
          <p>${esc(s.summary)}</p>
          <ul class="tags">${s.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </div>
      </a>
    </li>`,
  )
  .join('');
