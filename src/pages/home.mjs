import { site } from '../data/site.mjs';
import { products } from '../data/products.mjs';
import { layout } from '../components/layout.mjs';
import { hero } from '../components/hero.mjs';
import { about } from '../components/about.mjs';
import { servicesSection } from '../components/services.mjs';
import { productsSection } from '../components/products.mjs';
import { stack } from '../components/stack.mjs';
import { approach } from '../components/approach.mjs';
import { contact } from '../components/contact.mjs';

export const home = () =>
  layout({
    title: 'BitSyncr | Mobile App, Flutter & AI Software Development',
    description:
      'BitSyncr is an independent software product company building Flutter, Android and iOS apps, custom software and AI-powered products.',
    path: '/',
    home: true,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${site.url}/#org`,
          name: site.name,
          url: `${site.url}/`,
          logo: `${site.url}/assets/img/logo-512.png`,
          email: site.email,
          foundingDate: String(site.founded),
          sameAs: [site.instagram.url, site.playDeveloper],
          knowsAbout: ['Mobile app development', 'Flutter app development', 'Android applications', 'iOS applications', 'Custom software development', 'AI application development'],
        },
        ...products.map((p) => ({
          '@type': 'MobileApplication',
          name: p.name,
          description: p.description,
          operatingSystem: p.platform,
          installUrl: p.store,
          publisher: { '@id': `${site.url}/#org` },
        })),
      ],
    },
    body: [hero(), about(), servicesSection(), productsSection(), stack(), approach(), contact()].join('\n'),
  });
