import { mark } from './mark.mjs';
import { icon } from './icons.mjs';

export const hero = () => `<section class="hero" id="home" aria-labelledby="hero-title">
  <canvas class="lattice" data-lattice aria-hidden="true"></canvas>
  <div class="wrap hero-copy">
    <p class="eyebrow"><span class="dot"></span>Software product studio</p>
    <h1 id="hero-title">Turning ideas into digital products <em>that matter.</em></h1>
    <p class="lede">We design, engineer, and build modern mobile applications and software products that solve real-world problems.</p>
    <div class="actions">
      <a class="btn btn-primary" href="#products">Explore Our Work ${icon('arrow')}</a>
      <a class="btn btn-ghost" href="#contact">Let's Talk</a>
    </div>
  </div>

  <div class="stage wrap" data-parallax-root>
    <svg class="wires" viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true">
      <path class="wire" d="M500 180 H400 L340 80 H210"/>
      <path class="wire" d="M500 180 H400 L340 280 H210"/>
      <path class="wire" d="M500 180 H600 L660 80 H790"/>
      <path class="wire" d="M500 180 H600 L660 280 H790"/>
      <path class="pulse" pathLength="100" d="M500 180 H400 L340 80 H210"/>
      <path class="pulse pulse-2" pathLength="100" d="M500 180 H600 L660 80 H790"/>
      <path class="pulse pulse-4" pathLength="100" d="M500 180 H600 L660 280 H790"/>
      <path class="pulse pulse-3" pathLength="100" d="M500 180 H400 L340 280 H210"/>
    </svg>

    <a class="chip-card chip-salah" href="#silent-salah" data-depth="14">
      <span class="chip-head"><img src="assets/img/products/salah-icon.png" alt="" width="40" height="40"><span><b>Silent Salah</b><small>Live on Google Play</small></span></span>
      <span class="state" aria-hidden="true">
        <span class="state-a">${icon('sound')} Sound on</span>
        <span class="state-b">${icon('mute')} Silenced</span>
      </span>
    </a>

    <div class="core" data-depth="6" aria-hidden="true">
      <span class="ring ring-1"></span><span class="ring ring-2"></span>
      <span class="core-hex">${mark('core-mark')}</span>
    </div>

    <a class="chip-card chip-expense" href="#expense-tracker" data-depth="18">
      <span class="chip-head"><img src="assets/img/products/expense-icon.png" alt="" width="40" height="40"><span><b>Expense Tracker</b><small>Live on Google Play</small></span></span>
      <span class="meter" aria-hidden="true"><i style="--w:72%"></i><i style="--w:44%"></i><i style="--w:58%"></i></span>
    </a>

    <a class="chip-card chip-mangwao" href="#mangwao" data-depth="12">
      <span class="chip-head"><img src="assets/img/products/mangwao-icon.png" alt="" width="40" height="40"><span><b>Mangwao</b><small>Live on Google Play</small></span></span>
      <span class="ride" aria-hidden="true"><span class="ride-road"><i></i></span><small>Order on the way</small></span>
    </a>

    <a class="chip-card chip-geomimic" href="#geomimic" data-depth="16">
      <span class="chip-head"><img src="assets/img/products/geomimic-icon.png" alt="" width="40" height="40"><span><b>GeoMimic</b><small>Live on Google Play</small></span></span>
      <span class="mock" aria-hidden="true"><span class="mock-map"><i></i></span><small>Mock location on</small></span>
    </a>
  </div>
</section>`;
