// Each service carries its own small illustration (pure HTML/CSS/SVG, no images).
const art = {
  mobile: `<div class="art art-mobile" aria-hidden="true">
    <div class="wire-phone p1"><i class="w40"></i><b></b><i></i><i class="w70"></i></div>
    <div class="wire-phone p2"><i class="w70"></i><span class="tiles"><b></b><b></b><b></b><b></b></span><i></i><em></em></div>
    <div class="wire-phone p3"><i class="w40"></i><i></i><i></i><i class="w70"></i><b></b></div>
  </div>`,
  flutter: `<div class="art art-flutter" aria-hidden="true">
    <span class="node root">one codebase</span>
    <svg viewBox="0 0 300 70" preserveAspectRatio="none"><path d="M150 0V30H40V70M150 30V70M150 30H260V70"/></svg>
    <span class="leaves"><span class="node">Android</span><span class="node">iOS</span><span class="node">Web</span></span>
  </div>`,
  native: `<div class="art art-native" aria-hidden="true">
    <div class="half"><span>Kotlin</span><small>Android</small></div>
    <div class="half"><span>Swift</span><small>iOS</small></div>
  </div>`,
  custom: `<div class="art art-code" aria-hidden="true"><pre><code><span class="c">// shaped around your workflow</span>
<span class="k">const</span> solution = <span class="k">await</span> build({
  problem: <span class="s">'yours'</span>,
  fits: [<span class="s">'your team'</span>, <span class="s">'your data'</span>],
  scales: <span class="k">true</span>,
});<span class="caret"></span></code></pre></div>`,
  ai: `<div class="art art-ai" aria-hidden="true">
    <svg viewBox="0 0 400 180">
      <g class="links"><path d="M40 40 160 90M40 90H160M40 140 160 90M160 90 270 50M160 90 270 130M270 50 360 90M270 130 360 90"/></g>
      <g class="flow"><path pathLength="100" d="M40 40 160 90 270 50 360 90"/><path pathLength="100" d="M40 140 160 90 270 130 360 90"/></g>
      <g class="dots"><circle cx="40" cy="40" r="7"/><circle cx="40" cy="90" r="7"/><circle cx="40" cy="140" r="7"/><circle cx="270" cy="50" r="9"/><circle cx="270" cy="130" r="9"/></g>
      <path class="hub" d="M160 66l21 12v24l-21 12-21-12V78Z"/><circle class="out" cx="360" cy="90" r="12"/>
    </svg>
  </div>`,
  saas: `<div class="art art-saas" aria-hidden="true">
    <div class="plate l3"><span>Billing &amp; accounts</span></div>
    <div class="plate l2"><span>Product logic</span></div>
    <div class="plate l1"><span>Dashboard</span></div>
  </div>`,
};

const services = [
  ['mobile', 'Mobile Application Development', 'From first sketch to store listing: product design, engineering, release and the updates that follow.', 'span-7 dark'],
  ['flutter', 'Flutter Development', 'One well-structured Dart codebase delivering a consistent, fast app on every platform you target.', 'span-5'],
  ['native', 'Android & iOS Development', 'Native Kotlin and Swift work for the things that live close to the device: background services, location, widgets and permissions.', 'span-5'],
  ['custom', 'Custom Software Development', 'Web tools, internal systems and APIs designed around how you actually work, not the other way round.', 'span-7'],
  ['ai', 'AI Integration & Intelligent Applications', 'Language models and AI services wired into real product features, with sensible limits, fallbacks and attention to your data.', 'span-7 dark'],
  ['saas', 'SaaS & Digital Product Development', 'Subscription-ready products with accounts, dashboards and the plumbing needed to run them.', 'span-5'],
];

export const servicesSection = () => `<section class="section services light" id="services" aria-labelledby="services-title">
  <div class="wrap">
    <div class="section-head">
      <p class="kicker">What we do</p>
      <h2 id="services-title">Six capabilities, one product mindset.</h2>
    </div>
    <div class="bento">
      ${services.map(([key, title, text, cls]) => `<article class="tile ${cls}" data-reveal data-spot>
        ${art[key]}
        <div class="tile-copy"><h3>${title.replace('&', '&amp;')}</h3><p>${text}</p></div>
      </article>`).join('\n      ')}
    </div>
  </div>
</section>`;
