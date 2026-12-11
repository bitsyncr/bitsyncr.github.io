import { products, tools } from '../data/products.mjs';
import { esc, href, ext } from './layout.mjs';
import { icon } from './icons.mjs';

// Illustration of the Silent Salah behaviour and Qibla compass (not a screenshot).
export const geofence = () => `<figure class="geo">
  <div class="geo-map" role="img" aria-label="Illustration: a phone entering the area around a mosque switches to silent, and its sound returns when it leaves">
    <svg viewBox="0 0 420 300" aria-hidden="true">
      <g class="streets"><path d="M-10 70H430M-10 235H430M90-10V310M330-10V310M-10 190 180-10"/></g>
      <circle class="fence" cx="230" cy="150" r="88"/>
      <g class="mosque" transform="translate(230 150)">
        <path d="M-30 26V0h60v26ZM-22 0c0-14 10-20 22-30 12 10 22 16 22 30ZM-44 26v-50l5-9 5 9v50Z"/>
      </g>
      <path class="route" d="M20 235H150L230 175H330V70H410"/>
      <circle class="walker" r="9"/>
    </svg>
    <span class="geo-state" aria-hidden="true">
      <span class="state-a">${icon('sound')} Sound on</span>
      <span class="state-b">${icon('mute')} Silent mode</span>
    </span>
  </div>
  <div class="compass" role="img" aria-label="Illustration of the Qibla compass">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="54"/><circle class="ticks" cx="60" cy="60" r="46"/>
      <g class="needle"><path d="M60 20 69 60H51Z"/><path class="tail" d="M60 100 51 60h18Z"/><rect x="53" y="4" width="14" height="13" rx="2"/></g>
      <circle class="pivot" cx="60" cy="60" r="5"/>
    </svg>
    <span>Qibla</span>
  </div>
  <figcaption>How it works, illustrated</figcaption>
</figure>`;

const screens = (list, root) => `<div class="screens">
  ${list.map((s) => `<div class="phone"><img src="${href(root, s.src)}" alt="${esc(s.alt)}" width="${s.width}" height="${s.height}" loading="lazy" decoding="async"></div>`).join('\n  ')}
</div>`;

export const productVisual = (p, root = '') => {
  if (p.visual?.type === 'geofence') return geofence();
  if (p.visual?.type === 'screens') return screens(p.visual.screens, root);
  return '';
};

const showcase = (p, i) => `<article class="product theme-${p.theme || 'plum'}${i % 2 ? ' flip' : ''}" id="${p.slug}" data-reveal aria-labelledby="${p.slug}-title">
  <div class="product-copy">
    <div class="product-id">
      <img src="${p.icon}" alt="" width="56" height="56" loading="lazy">
      <div><h3 id="${p.slug}-title">${esc(p.name)}</h3><span>${esc(p.platform)}</span></div>
    </div>
    <p class="product-tagline">${esc(p.tagline)}</p>
    <p>${esc(p.description)}</p>
    <dl class="features">
      ${p.features.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('\n      ')}
    </dl>
    <div class="actions">
      ${p.store ? `<a class="btn btn-light" href="${p.store}" ${ext}>${icon('play')} Get it on Google Play</a>` : ''}
      ${p.page ? `<a class="btn btn-ghost" href="${p.page}">About the app ${icon('arrow')}</a>` : ''}
    </div>
  </div>
  <div class="product-visual">${productVisual(p)}</div>
</article>`;

export const productsSection = () => `<section class="section products" id="products" aria-labelledby="products-title">
  <span class="anchor-alias" id="portfolio"></span>
  <div class="wrap">
    <div class="section-head">
      <p class="kicker">Our products</p>
      <h2 id="products-title">We don't only build for others. We ship our own.</h2>
      <p>Apps we design, own and keep improving.</p>
    </div>
    ${products.map(showcase).join('\n    ')}
    ${tools.map((t) => `<a class="tool-row" href="${t.href}" data-reveal>
      <span class="tag">Free tool</span>
      <b>${esc(t.name)}</b>
      <span>${esc(t.description)}</span>
      ${icon('arrow')}
    </a>`).join('\n    ')}
  </div>
</section>`;
