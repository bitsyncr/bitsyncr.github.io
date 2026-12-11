import { readFileSync } from 'node:fs';
import { products } from '../data/products.mjs';
import { layout, esc, ext } from '../components/layout.mjs';
import { productVisual } from '../components/products.mjs';
import { icon } from '../components/icons.mjs';

const salah = products.find((p) => p.slug === 'silent-salah');

export const silentSalah = () =>
  layout({
    title: 'Silent Salah: Auto Silent Mode in Mosques | BitSyncr',
    description:
      'Silent Salah silences your Android phone when you enter a mosque and restores sound when you leave, with Qibla compass, prayer times and Azan alerts.',
    path: '/silent-salah/',
    root: '../',
    body: `<section class="page-hero theme-salah" id="home">
  <div class="wrap page-hero-grid">
    <div>
      <div class="product-id"><img src="../${salah.icon}" alt="" width="64" height="64"><div><span>A BitSyncr product · ${salah.platform}</span></div></div>
      <h1>Silent Salah</h1>
      <p class="lede">${esc(salah.tagline)}</p>
      <p>${esc(salah.description)}</p>
      <div class="actions">
        <a class="btn btn-light" href="${salah.store}" ${ext}>${icon('play')} Get it on Google Play</a>
        <a class="btn btn-ghost" href="privacy.html">Privacy Policy</a>
      </div>
    </div>
    <div>${productVisual(salah, '../')}</div>
  </div>
</section>
<section class="section light">
  <div class="wrap">
    <div class="section-head"><p class="kicker">Features</p><h2>Set it up once. It looks after the rest.</h2></div>
    <ul class="principles">
      ${[
        ...salah.features,
        ['Custom prayer settings', 'Choose calculation method, reminder times and Azan sounds.'],
        ['Battery friendly', 'Designed to run efficiently in the background.'],
      ].map(([t, d], i) => `<li data-reveal><span class="hexnum" aria-hidden="true">${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n      ')}
    </ul>
    <p class="back"><a href="../#products">${icon('arrow')} All BitSyncr products</a></p>
  </div>
</section>`,
  });

export const privacy = () =>
  layout({
    title: 'Privacy Policy: Silent Salah | BitSyncr',
    description: 'How the Silent Salah app collects, uses and protects your information.',
    path: '/silent-salah/privacy.html',
    root: '../',
    body: `<section class="page-hero compact" id="home">
  <div class="wrap narrow">
    <p class="kicker">Silent Salah</p>
    <h1>Privacy Policy</h1>
    <p>Last updated: September 2025</p>
    <p class="back"><a href="./">${icon('arrow')} Back to Silent Salah</a></p>
  </div>
</section>
<section class="section light">
  <div class="wrap narrow prose">
${readFileSync(new URL('./privacy-content.html', import.meta.url), 'utf8')}
  </div>
</section>`,
  });

export const notFound = () =>
  layout({
    title: 'Page not found | BitSyncr',
    description: 'The page you were looking for does not exist.',
    path: '/404.html',
    root: '/',
    noindex: true,
    body: `<section class="page-hero compact tall" id="home">
  <div class="wrap narrow">
    <p class="kicker">Error 404</p>
    <h1>This page is out of sync.</h1>
    <p>The address may have changed or never existed.</p>
    <div class="actions"><a class="btn btn-primary" href="/">Back to home ${icon('arrow')}</a></div>
  </div>
</section>`,
  });
