// Static site build: renders src/ into plain HTML at the repository root,
// which is what GitHub Pages serves. No dependencies.
import { mkdirSync, writeFileSync } from 'node:fs';
import { site } from './src/data/site.mjs';
import { home } from './src/pages/home.mjs';
import { silentSalah, privacy, geomimic, geomimicPrivacy, notFound } from './src/pages/subpages.mjs';

const out = (file, content) => {
  writeFileSync(new URL(file, import.meta.url), content);
  console.log('built', file);
};

out('index.html', home());
out('silent-salah/index.html', silentSalah());
out('silent-salah/privacy.html', privacy());
mkdirSync(new URL('geomimic/', import.meta.url), { recursive: true });
out('geomimic/index.html', geomimic());
out('geomimic/privacy.html', geomimicPrivacy());
out('404.html', notFound());

const urls = ['/', '/silent-salah/', '/silent-salah/privacy.html', '/geomimic/', '/geomimic/privacy.html'];
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${site.url}${u}</loc></url>`).join('\n')}
</urlset>
`);
out('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
