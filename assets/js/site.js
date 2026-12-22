(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

  /* ---------- Copyright year: follows the calendar without a rebuild ---------- */
  // Never goes below the year the page was built, in case a device clock is wrong.
  $$('[data-year]').forEach((el) => (el.textContent = Math.max(Number(el.textContent), new Date().getFullYear())));

  /* ---------- Header and mobile menu ---------- */
  const header = $('[data-header]');
  const menuBtn = $('[data-menu]');
  const setMenu = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    header.classList.toggle('open', open);
    document.documentElement.classList.toggle('menu-open', open);
    $$('main, .site-footer').forEach((el) => (el.inert = open));
  };
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  $$('.site-header a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });
  matchMedia('(min-width: 961px)').addEventListener('change', (e) => e.matches && setMenu(false));

  /* ---------- Scroll-driven state: header, active link, words, track ---------- */
  const words = $('[data-words]');
  if (words) {
    words.innerHTML = words.textContent.trim().split(/\s+/).map((w) => `<span class="word">${w}</span>`).join(' ');
  }
  const wordEls = words ? $$('.word', words) : [];
  const track = $('[data-track]');
  const steps = track ? $$(':scope > li', track) : [];
  const navLinks = $$('[data-nav]');
  const sections = navLinks.map((a) => document.getElementById(a.dataset.nav)).filter(Boolean);
  const clamp = (v) => Math.min(1, Math.max(0, v));

  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const vh = innerHeight;
    header.classList.toggle('scrolled', scrollY > 12);

    if (sections.length > 1) {
      let current = sections[0];
      sections.forEach((s) => { if (s.getBoundingClientRect().top < vh * 0.4) current = s; });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = sections[sections.length - 1];
      navLinks.forEach((a) => {
        if (a.dataset.nav === current.id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }
    if (words) {
      const r = words.getBoundingClientRect();
      const p = reduced.matches ? 1 : clamp((vh * 0.9 - r.top) / (r.height + vh * 0.35));
      const lit = Math.round(p * wordEls.length);
      wordEls.forEach((w, i) => w.classList.toggle('lit', i < lit));
    }
    if (track) {
      const r = track.getBoundingClientRect();
      const p = reduced.matches ? 1 : clamp((vh * 0.85 - r.top) / (r.height + vh * 0.25));
      track.style.setProperty('--p', p.toFixed(3));
      steps.forEach((li, i) => li.classList.toggle('on', p >= i / steps.length + 0.02));
    }
  };
  const requestScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  addEventListener('scroll', requestScroll, { passive: true });
  addEventListener('resize', requestScroll);
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => io.observe(el));

    // Pause looping illustrations while they are off screen.
    const pause = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle('offscreen', !e.isIntersecting));
    });
    $$('.stage, .tile, .geo, .flow-art').forEach((el) => pause.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Pointer effects ---------- */
  if (finePointer.matches) {
    $$('[data-spot]').forEach((el) => el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));

    const hero = $('.hero');
    const layers = $$('[data-depth]');
    hero?.addEventListener('pointermove', (e) => {
      if (reduced.matches) return;
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / innerHeight - 0.5;
      layers.forEach((l) => { l.style.translate = `${(-x * l.dataset.depth).toFixed(1)}px ${(-y * l.dataset.depth).toFixed(1)}px`; });
    });
  }

  /* ---------- Stack diagram ---------- */
  const stack = $('[data-stack]');
  if (stack) {
    const slabs = $$('[data-slab]', stack);
    const rows = $$('[data-layer]', stack);
    const activate = (i) => {
      slabs.forEach((s) => s.classList.toggle('active', s.dataset.slab === i));
      rows.forEach((r) => r.classList.toggle('active', r.dataset.layer === i));
    };
    rows.forEach((r) => ['pointerenter', 'focus', 'click'].forEach((ev) => r.addEventListener(ev, () => activate(r.dataset.layer))));
    activate('3');
  }

  /* ---------- Hero hex lattice ---------- */
  const canvas = $('[data-lattice]');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const R = 38;
    let w = 0, h = 0, edges = [], verts = [], base, pulses = [], raf = 0, visible = true;
    const mouse = { x: -999, y: -999 };

    const build = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const index = new Map(), seen = new Set();
      verts = []; edges = [];
      const vert = (x, y) => {
        const key = `${Math.round(x)},${Math.round(y)}`;
        if (!index.has(key)) { index.set(key, verts.length); verts.push({ x, y, n: [] }); }
        return index.get(key);
      };
      const dx = Math.sqrt(3) * R;
      for (let row = -1; row * R * 1.5 < h + R; row++) {
        for (let col = -1; col * dx < w + dx; col++) {
          const cx = col * dx + (row & 1 ? dx / 2 : 0), cy = row * R * 1.5;
          const ids = [];
          for (let i = 0; i < 6; i++) {
            const a = (Math.PI / 180) * (60 * i - 30);
            ids.push(vert(cx + R * Math.cos(a), cy + R * Math.sin(a)));
          }
          ids.forEach((a, i) => {
            const b = ids[(i + 1) % 6];
            const key = a < b ? `${a}-${b}` : `${b}-${a}`;
            if (!seen.has(key)) { seen.add(key); edges.push([a, b]); verts[a].n.push(b); verts[b].n.push(a); }
          });
        }
      }
      base = new Path2D();
      edges.forEach(([a, b]) => { base.moveTo(verts[a].x, verts[a].y); base.lineTo(verts[b].x, verts[b].y); });
      const count = w < 700 ? 5 : 12;
      pulses = Array.from({ length: count }, () => spawn());
      draw();
    };

    const spawn = () => {
      const from = Math.floor(Math.random() * verts.length);
      const n = verts[from].n;
      return { from, to: n[Math.floor(Math.random() * n.length)], prev: -1, t: Math.random(), life: 4 + Math.random() * 8 };
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(221,221,221,0.065)';
      ctx.stroke(base);
      edges.forEach(([a, b]) => {
        const x = (verts[a].x + verts[b].x) / 2 - mouse.x, y = (verts[a].y + verts[b].y) / 2 - mouse.y;
        const d = x * x + y * y;
        if (d < 24000) {
          ctx.strokeStyle = `rgba(234,150,3,${(0.55 * (1 - d / 24000)).toFixed(3)})`;
          ctx.beginPath(); ctx.moveTo(verts[a].x, verts[a].y); ctx.lineTo(verts[b].x, verts[b].y); ctx.stroke();
        }
      });
      pulses.forEach((p) => {
        const a = verts[p.from], b = verts[p.to];
        const x = a.x + (b.x - a.x) * p.t, y = a.y + (b.y - a.y) * p.t;
        const g = ctx.createLinearGradient(a.x, a.y, x, y);
        g.addColorStop(0, 'rgba(234,150,3,0)'); g.addColorStop(1, 'rgba(255,176,46,0.9)');
        ctx.strokeStyle = g; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(x, y); ctx.stroke();
      });
    };

    let last = 0;
    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      pulses.forEach((p, i) => {
        p.t += dt * 1.5; p.life -= dt;
        if (p.t >= 1) {
          if (p.life <= 0) { pulses[i] = spawn(); return; }
          const options = verts[p.to].n.filter((n) => n !== p.from);
          const next = options[Math.floor(Math.random() * options.length)];
          if (next === undefined) { pulses[i] = spawn(); return; }
          p.from = p.to; p.to = next; p.t = 0;
        }
      });
      draw();
      raf = requestAnimationFrame(frame);
    };
    const update = () => {
      cancelAnimationFrame(raf);
      if (visible && !document.hidden && !reduced.matches) { last = performance.now(); raf = requestAnimationFrame(frame); }
      else draw();
    };

    build(); update();
    let timer;
    new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => { if (canvas.clientWidth !== w || canvas.clientHeight !== h) build(); }, 150);
    }).observe(canvas);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); }).observe(canvas);
    document.addEventListener('visibilitychange', update);
    reduced.addEventListener('change', () => { update(); onScroll(); });
    canvas.parentElement.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      if (reduced.matches) draw();
    });
    canvas.parentElement.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  }

  /* ---------- Contact form ---------- */
  const form = $('[data-form]');
  if (form) {
    form.noValidate = true;
    const fields = ['name', 'email', 'message'].map((id) => form.elements.namedItem(id));
    const status = $('[data-status]', form);
    const statusText = $('[data-status-text]', form);
    const fallback = $('[data-fallback]', form);
    let composed = '';

    const problem = (el) => {
      const v = el.value.trim();
      if (!v) return { name: 'Please enter your name.', email: 'Please enter your email.', message: 'Please tell us about your idea.' }[el.name];
      if (el.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Please enter a valid email address.';
      if (el.name === 'message' && v.length < 20) return 'Please add a little more detail (at least 20 characters).';
      return '';
    };
    const check = (el) => {
      const msg = problem(el);
      const out = document.getElementById(`${el.id}-error`);
      out.textContent = msg; out.hidden = !msg;
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg) el.setAttribute('aria-describedby', out.id); else el.removeAttribute('aria-describedby');
      return !msg;
    };
    fields.forEach((el) => {
      el.addEventListener('blur', () => el.value && check(el));
      el.addEventListener('input', () => el.getAttribute('aria-invalid') === 'true' && check(el));
    });

    const show = (text, withFallback) => {
      status.hidden = false; statusText.textContent = text; fallback.hidden = !withFallback;
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const bad = fields.filter((el) => !check(el));
      if (bad.length) { status.hidden = true; bad[0].focus(); return; }

      const data = Object.fromEntries(new FormData(form));
      const subject = `${data.topic} enquiry from ${data.name.trim()}`;
      composed = `${data.message.trim()}\n\n${data.name.trim()}\n${data.email.trim()}`;
      const wa = $('[data-wa]', form);
      wa.href = `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${composed}`)}`;

      if (form.dataset.endpoint) {
        const button = $('[type="submit"]', form);
        button.disabled = true;
        show('Sending…', false);
        try {
          const res = await fetch(form.dataset.endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
          if (!res.ok) throw new Error(res.status);
          form.reset();
          show('Thank you. Your message has been sent.', false);
        } catch {
          show(`Sending failed. Please email ${form.dataset.email} or use one of these:`, true);
        }
        button.disabled = false;
        return;
      }

      location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composed)}`;
      show(`Your email app should now show a draft to ${form.dataset.email}. Press send there to deliver it. No draft?`, true);
    });

    $('[data-copy]', form).addEventListener('click', async (e) => {
      const button = e.currentTarget;
      try {
        await navigator.clipboard.writeText(`To: ${form.dataset.email}\n\n${composed}`);
        button.textContent = 'Copied';
      } catch {
        button.textContent = 'Copy not available';
      }
      setTimeout(() => (button.textContent = 'Copy message'), 2000);
    });
  }
})();
