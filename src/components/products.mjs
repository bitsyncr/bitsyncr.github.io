import { products, contributions } from '../data/products.mjs';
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
      <div><h3 id="${p.slug}-title">${esc(p.name)}</h3><span>${esc(p.platform)}${p.soon ? ` · ${esc(p.soon)}` : ''}</span></div>
    </div>
    <p class="product-tagline">${esc(p.tagline)}</p>
    <p>${esc(p.description)}</p>
    <dl class="features">
      ${p.features.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('\n      ')}
    </dl>
    <div class="actions">
      ${p.store ? `<a class="btn btn-light" href="${p.store}" ${ext}>${icon('play')} Get it on Google Play</a>` : ''}
      ${p.page ? `<a class="btn btn-ghost" href="${p.page}">About the app ${icon('arrow')}</a>` : ''}
      ${p.website ? `<a class="btn btn-ghost" href="${p.website}" ${ext}>Visit website ${icon('out')}</a>` : ''}
    </div>
    ${p.more ? `<p class="more">Also on Google Play: ${p.more.map(([label, url]) => `<a href="${url}" ${ext}>${esc(label)}</a>`).join(' · ')}</p>` : ''}
  </div>
  <div class="product-visual">${productVisual(p)}</div>
</article>`;

// Illustration of the energy a solar monitoring app reports on (not a screenshot).
const energyFlow = () => `<figure class="flow-art">
  <svg viewBox="0 0 420 320" role="img" aria-label="Illustration: solar panels feed an inverter, which powers the battery and home load and connects to the grid">
    <g class="rails"><path d="M210 82V128M178 160H92V232M210 192V232M242 160H328V232"/></g>
    <g class="charge"><path pathLength="100" d="M210 82V128"/><path pathLength="100" d="M178 160H92V232"/><path pathLength="100" d="M210 192V232"/><path pathLength="100" d="M328 232V160H242"/></g>
    <g class="unit"><rect x="150" y="18" width="120" height="64" rx="14"/><path d="M174 36h72l8 28h-88ZM198 36l-4 28M222 36l4 28M170 50h80"/></g>
    <g class="hub"><path d="M210 124l32 18v36l-32 18-32-18v-36Z"/><path d="M214 144l-12 18h9l-5 15 14-21h-10Z"/></g>
    <g class="unit"><rect x="52" y="232" width="80" height="64" rx="14"/><path d="M72 252h36v24H72ZM108 259h5v10h-5M79 258v12M87 258v12M95 258v12"/></g>
    <g class="unit"><rect x="170" y="232" width="80" height="64" rx="14"/><path d="M192 264l18-16 18 16M197 261v19h26v-19"/></g>
    <g class="unit"><rect x="288" y="232" width="80" height="64" rx="14"/><path d="M316 282l12-36 12 36M319 272h18M313 254h30"/></g>
    <g class="labels"><text x="292" y="54">Solar</text><text x="254" y="128">Inverter</text><text x="92" y="314">Battery</text><text x="210" y="314">Load</text><text x="328" y="314">Grid</text></g>
  </svg>
  <figcaption>Energy flow, illustrated</figcaption>
</figure>`;

// Carries on the left/right alternation from the product list above it.
const contribution = (c, i) => `<article class="product theme-${c.theme}${(products.length + i) % 2 ? ' flip' : ''}" id="${c.slug}" data-reveal aria-labelledby="${c.slug}-title">
  <div class="product-copy">
    <div class="product-id">
      <img src="${c.icon}" alt="" width="56" height="56" loading="lazy">
      <div><h3 id="${c.slug}-title">${esc(c.name)}</h3><span>${esc(c.platform)} · Published by ${esc(c.publisher)}</span></div>
    </div>
    <p class="product-tagline">${esc(c.tagline)}</p>
    <p>${esc(c.description)}</p>
    <dl class="features">
      ${c.features.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('\n      ')}
    </dl>
    <p class="credit">${esc(c.note)}${c.stat ? ` <b>${esc(c.stat)}.</b>` : ''}</p>
    <div class="actions">
      <a class="btn btn-light" href="${c.store}" ${ext}>${icon('play')} View on Google Play</a>
      ${c.appStore ? `<a class="btn btn-ghost" href="${c.appStore}" ${ext}>View on the App Store ${icon('out')}</a>` : ''}
    </div>
  </div>
  <div class="product-visual">${energyFlow()}</div>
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
    ${contributions.length ? `<div class="subhead" data-reveal>
      <h3>Engineering work beyond our own products</h3>
      <p>Apps published by others that we have helped build.</p>
    </div>
    ${contributions.map(contribution).join('\n    ')}` : ''}
  </div>
</section>`;
