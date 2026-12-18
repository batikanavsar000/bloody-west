/* ===== Bloody West cinematic intro =====
   Blood drops fall, pool, climb into the logo, the logo drips,
   then the logo flies into its place in the header and the store is revealed.
   Pure SVG + CSS + vanilla JS. Every frame is computed from one clock (render(t)).

   Ported from the reference implementation (intro.js) with two changes:
   - LOGO is passed in (our real logo file) instead of a baked-in data URI.
   - the flight target is found via a configurable selector (a data attribute
     on our real header logo) instead of the demo's '.head img'. */

const NS = 'http://www.w3.org/2000/svg';

export function playIntro({ logoSrc, targetSelector = '[data-header-logo]', onFinish } = {}) {
  const LW0 = 834, LH0 = 634; // logo native size
  const COLOR = '#9B201E'; // logo red
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- timeline (ms) ----------
  const T = {
    heroStart: 150, impact: 760, // first slow drop
    rainStart: 850, rainEnd: 1450, // more drops fill the pool
    fillStart: 1250, fillEnd: 2250, // liquid climbs into the letters
    dripStart: 2150, detach: 2560, // letters drip
    sheen: 2300, tagIn: 2300, tagOut: 2850,
    fly: 2950, flyDur: 720, // logo flies to the header
  };
  T.end = T.fly + T.flyDur + 120;

  // ---------- helpers ----------
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const prog = (t, a, b) => clamp((t - a) / (b - a));
  const eOut = (p) => 1 - (1 - p) ** 3;
  const eInOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2);
  const eFly = (p) => (p < 0.5 ? 8 * p * p * p * p : 1 - (-2 * p + 2) ** 4 / 2);
  const lerp = (a, b, p) => a + (b - a) * p;
  function rng(seed) {
    return () => {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const el = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    parent && parent.appendChild(e);
    return e;
  };
  const set = (e, a) => {
    for (const k in a) e.setAttribute(k, a[k]);
  };

  // ---------- DOM ----------
  const root = document.createElement('div');
  root.id = 'bw-intro';
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = `
    <div class="bwi-bg"></div>
    <div class="bwi-stage">
      <div class="bwi-flash"></div>
      <svg class="bwi-goo">
        <defs><filter id="bwi-goo" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b"/>
          <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" result="g"/>
          <feComposite in="SourceGraphic" in2="g" operator="atop"/>
        </filter></defs>
        <g class="g" filter="url(#bwi-goo)" fill="${COLOR}"></g>
        <g class="hi"></g>
      </svg>
      <div class="bwi-tag">Underground rock'n'roll store</div>
    </div>
    <div class="bwi-logo">
      <img class="bwi-glow" src="${logoSrc}" alt="">
      <svg viewBox="0 0 ${LW0} ${LH0}">
        <defs>
          <mask id="bwi-lm" style="mask-type:alpha"><image href="${logoSrc}" width="${LW0}" height="${LH0}"/></mask>
          <clipPath id="bwi-wave"><path class="wv"/></clipPath>
          <linearGradient id="bwi-sh" gradientUnits="userSpaceOnUse" x1="-320" x2="-40" y1="0" y2="120">
            <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#ffe3da" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="bwi-wet" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stop-color="#e2493d"/><stop offset=".18" stop-color="${COLOR}"/><stop offset="1" stop-color="#5e110f"/>
          </linearGradient>
        </defs>
        <image class="ghost" href="${logoSrc}" width="${LW0}" height="${LH0}" opacity="0"/>
        <g clip-path="url(#bwi-wave)">
          <rect class="wet" width="${LW0}" height="${LH0}" fill="url(#bwi-wet)" mask="url(#bwi-lm)"/>
          <image class="final" href="${logoSrc}" width="${LW0}" height="${LH0}" opacity="0"/>
        </g>
        <path class="edge" fill="none" stroke="#ff6b57" stroke-width="5" stroke-linecap="round" mask="url(#bwi-lm)" opacity="0"/>
        <rect class="sheen" width="${LW0}" height="${LH0}" fill="url(#bwi-sh)" mask="url(#bwi-lm)" opacity="0"/>
      </svg>
    </div>
    <div class="bwi-grain"></div>
    <div class="bwi-bar t"></div><div class="bwi-bar b"></div>
    <button class="bwi-skip" type="button">Skip intro</button>`;

  // film grain tile (generated once)
  (function grainTile() {
    const c = document.createElement('canvas');
    c.width = c.height = 180;
    const x = c.getContext('2d');
    const d = x.createImageData(180, 180);
    for (let i = 0; i < d.data.length; i += 4) {
      const v = Math.random() * 255;
      d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
      d.data[i + 3] = 255;
    }
    x.putImageData(d, 0, 0);
    root.querySelector('.bwi-grain').style.backgroundImage = `url(${c.toDataURL()})`;
  })();

  const $ = (s) => root.querySelector(s);
  const stage = $('.bwi-stage'), bg = $('.bwi-bg'), flash = $('.bwi-flash'), tag = $('.bwi-tag'),
    gG = $('.g'), gHi = $('.hi'), logo = $('.bwi-logo'), glow = $('.bwi-glow'),
    wv = $('.wv'), edge = $('.edge'), ghost = $('.ghost'), fin = $('.final'), sheen = $('.sheen'), shGrad = $('#bwi-sh'),
    grain = $('.bwi-grain'), barT = $('.bwi-bar.t'), barB = $('.bwi-bar.b'), skipBtn = $('.bwi-skip'),
    goo = $('.bwi-goo');

  // ---------- particles ----------
  const R = rng(7);
  const hero = [el('circle', {}, gG), el('circle', {}, gG), el('circle', {}, gG)];
  const heroHi = el('ellipse', { fill: '#fff', opacity: 0.5 }, gHi);
  const pool = el('ellipse', {}, gG);
  const poolHi = el('ellipse', { fill: '#ff8a78', opacity: 0 }, gHi);
  const ring = el('ellipse', { fill: 'none', stroke: '#C8342F', 'stroke-width': 2 }, gHi);
  const splash = Array.from({ length: 10 }, () => ({
    e: el('circle', {}, gG), a: -Math.PI / 2 + (R() - 0.5) * 2.3, v: 280 + R() * 300, r: 2.5 + R() * 4.5,
  }));
  const rain = Array.from({ length: 14 }, (_, i) => ({
    e: el('circle', {}, gG), tail: el('circle', {}, gG), bump: el('circle', {}, gG), hi: el('circle', { fill: '#fff', opacity: 0.45 }, gHi),
    t0: T.rainStart + (i / 13) * (T.rainEnd - T.rainStart) * (0.75 + R() * 0.5) - 420, dx: (R() - 0.5) * 2, r: 5.5 + R() * 5, dur: 400 + R() * 160,
  }));
  // drip points at the bottoms of W, S, T, T (logo coords)
  const drips = [[127, 619], [397, 611], [516, 625], [641, 608]].map(([x, y], i) => ({
    x, y, t0: T.dripStart + i * 85, anchor: el('ellipse', {}, gG), neck: el('rect', {}, gG), d: el('circle', {}, gG), falls: i === 2,
  }));

  // ---------- layout ----------
  let L = {};
  function layout() {
    const W = innerWidth, H = innerHeight;
    const lw = Math.min(W * 0.66, 620, (H * 0.56 * LW0) / LH0), lh = (lw * LH0) / LW0;
    const lx = (W - lw) / 2, ly = (H - lh) / 2 - H * 0.035;
    L = { W, H, lw, lh, lx, ly, k: lw / LW0, poolX: lx + lw * 0.47, poolY: ly + lh * 1.0 };
    logo.style.width = `${lw}px`;
    logo.style.height = `${lh}px`;
    tag.style.top = `${ly + lh + Math.max(26, lh * 0.08)}px`;
    flash.style.left = `${L.poolX}px`;
    flash.style.top = `${L.poolY}px`;
  }
  const lx2s = (X) => L.lx + X * L.k, ly2s = (Y) => L.ly + Y * L.k;

  function wavePath(level, amp, t) {
    let d = `M0 ${LH0 + 40} L0 ${level}`;
    for (let x = 0; x <= LW0; x += 18) {
      const y = level + amp * Math.sin((x / LW0) * Math.PI * 4 + t * 0.006) + amp * 0.55 * Math.sin((x / LW0) * Math.PI * 6.6 - t * 0.0045);
      d += ` L${x} ${y.toFixed(1)}`;
    }
    return { clip: `${d} L${LW0} ${LH0 + 40} Z`, line: d.replace(/^M0 \S+ L/, 'M') };
  }

  // ---------- one frame ----------
  function render(t) {
    const { W, H, lw, lh, lx, ly, poolX, poolY } = L;

    // camera: slow push-in until the flight
    const S = 1 + 0.045 * eInOut(prog(t, 0, T.fly));
    stage.style.transform = `scale(${S})`;

    // hero drop (slow motion, with a tail so goo makes a teardrop)
    const hp = prog(t, T.heroStart, T.impact);
    const hy = lerp(-60, poolY - 4, hp ** 2.15);
    const falling = t >= T.heroStart && t < T.impact;
    const hr = 13, stretch = 1 + hp * 1.4;
    set(hero[0], { cx: poolX, cy: hy, r: falling ? hr : 0 });
    set(hero[1], { cx: poolX, cy: hy - hr * 1.25 * stretch, r: falling ? hr * 0.62 : 0 });
    set(hero[2], { cx: poolX, cy: hy - hr * 2.3 * stretch, r: falling ? hr * 0.34 : 0 });
    set(heroHi, { cx: poolX - 4, cy: hy - 4, rx: falling ? 2.6 : 0, ry: falling ? 4 : 0 });

    // impact flash + crown ring
    const fp = prog(t, T.impact, T.impact + 520);
    flash.style.opacity = t < T.impact ? 0 : (fp < 0.12 ? fp / 0.12 : 1 - eOut((fp - 0.12) / 0.88)) * 0.9;
    const rp = prog(t, T.impact, T.impact + 480);
    set(ring, { cx: poolX, cy: poolY, rx: 10 + 130 * eOut(rp), ry: 3 + 26 * eOut(rp), opacity: t < T.impact || rp >= 1 ? 0 : 0.75 * (1 - rp) });

    // pool: grows with every drop, then gets absorbed into the letters
    const grow = eOut(prog(t, T.impact, T.impact + 180)) * 0.25 + eOut(prog(t, T.rainStart, T.rainEnd + 200)) * 0.75;
    const absorb = eInOut(prog(t, T.fillStart + 150, T.fillEnd + 100));
    const prx = lw * 0.4 * grow * (1 - absorb), pry = prx * 0.13 + (prx > 1 ? 5 : 0);
    set(pool, { cx: poolX, cy: poolY, rx: Math.max(0, prx), ry: Math.max(0, pry) });
    set(poolHi, { cx: poolX - prx * 0.25, cy: poolY - pry * 0.35, rx: prx * 0.35, ry: pry * 0.18, opacity: prx > 4 ? 0.35 : 0 });

    // splash droplets (ballistic, fall back into the pool)
    const st = (t - T.impact) / 1000;
    splash.forEach((s) => {
      if (st <= 0) {
        set(s.e, { r: 0 });
        return;
      }
      const x = poolX + Math.cos(s.a) * s.v * st, y = poolY - 6 + Math.sin(s.a) * s.v * st + 0.5 * 1700 * st * st;
      set(s.e, { cx: x, cy: y, r: y > poolY && st > 0.08 ? 0 : s.r });
    });

    // rain drops
    rain.forEach((d) => {
      const x = poolX + d.dx * lw * 0.3;
      const p = (t - d.t0) / d.dur;
      const y = lerp(-40, poolY - 3, p * p);
      const on = p > 0 && p < 1;
      set(d.e, { cx: x, cy: y, r: on ? d.r : 0 });
      set(d.tail, { cx: x, cy: y - d.r * 1.6, r: on ? d.r * 0.5 : 0 });
      set(d.hi, { cx: x - d.r * 0.3, cy: y - d.r * 0.3, r: on ? d.r * 0.25 : 0 });
      const bp = (t - d.t0 - d.dur) / 260;
      set(d.bump, { cx: x, cy: poolY - 4 - 6 * (1 - bp), r: bp > 0 && bp < 1 && prx > 6 ? d.r * 1.5 * (1 - bp) : 0 });
    });

    // liquid climbing into the letters
    const fp2 = eInOut(prog(t, T.fillStart, T.fillEnd));
    const level = lerp(LH0 + 30, -40, fp2);
    const amp = 13 * Math.sin(Math.PI * Math.min(1, fp2 * 1.05)) + 2 * (1 - fp2);
    const w = wavePath(level, amp, t);
    wv.setAttribute('d', w.clip);
    edge.setAttribute('d', w.line);
    edge.setAttribute('opacity', t > T.fillStart && fp2 < 1 ? 0.9 * Math.sin(Math.PI * fp2) : 0);
    ghost.setAttribute('opacity', 0.16 * eOut(prog(t, T.rainStart + 150, T.fillStart + 300)) * (1 - fp2));
    // wet gradient while filling, settles into the flat logo colour (matches the header logo)
    fin.setAttribute('opacity', eInOut(prog(t, T.fillEnd - 150, T.fly - 50)));

    // drips under the letters (one detaches and falls)
    drips.forEach((d) => {
      const p = eOut(prog(t, d.t0, d.t0 + 380));
      const sx = lx2s(d.x), sy = ly2s(d.y);
      const goneP = prog(t, T.fly - 220, T.fly);
      let dy = (6 + 34 * p) * Math.max(0.6, L.k * 1.4), r = (4 + 8 * p) * Math.max(0.6, L.k * 1.4);
      let ar = 12 * Math.min(1, p * 3) * Math.max(0.6, L.k * 1.4);
      if (d.falls && t > T.detach) {
        const ft = (t - T.detach) / 1000;
        dy += 0.5 * 2200 * ft * ft;
        ar *= 1 - prog(t, T.detach, T.detach + 250);
      }
      const fade = 1 - goneP;
      let neckLen = dy;
      if (d.falls && t > T.detach) neckLen = (6 + 34) * Math.max(0.6, L.k * 1.4) * (1 - prog(t, T.detach, T.detach + 260));
      const nw = r * 0.7 * fade;
      set(d.anchor, { cx: sx, cy: sy - 3, rx: ar * fade, ry: ar * 0.8 * fade });
      set(d.neck, { x: sx - nw / 2, y: sy - 4, width: Math.max(0, nw), height: Math.max(0, neckLen - r * 0.4), rx: nw / 2 });
      set(d.d, { cx: sx, cy: sy + dy, r: t < d.t0 ? 0 : r * (d.falls ? 1 : fade) });
    });

    // glow, sheen, tagline
    glow.style.opacity = 0.55 * eOut(prog(t, T.fillEnd - 300, T.fillEnd + 300)) * (1 - prog(t, T.fly, T.fly + 400));
    const sp = eInOut(prog(t, T.sheen, T.sheen + 560));
    shGrad.setAttribute('gradientTransform', `translate(${lerp(0, LW0 + 380, sp)} 0)`);
    sheen.setAttribute('opacity', t > T.sheen && sp < 1 ? 1 : 0);
    const tin = eOut(prog(t, T.tagIn, T.tagIn + 450)), tout = prog(t, T.tagOut, T.fly);
    tag.style.opacity = tin * (1 - tout);
    tag.style.transform = `translateY(${(1 - tin) * 10}px)`;
    tag.style.letterSpacing = `${0.75 - 0.2 * tin}em`;

    // logo position: follows the camera, then flies to the header logo
    const cx = W / 2, cy = H / 2;
    const x0 = cx + (lx - cx) * S, y0 = cy + (ly - cy) * S;
    const fp3 = eFly(prog(t, T.fly, T.fly + T.flyDur));
    let x = x0, y = y0, s = S;
    if (t > T.fly && target) {
      x = lerp(x0, target.left, fp3);
      y = lerp(y0, target.top, fp3) - Math.sin(Math.PI * fp3) * 18;
      s = lerp(S, target.width / lw, fp3);
    }
    logo.style.transform = `translate(${x}px,${y}px) scale(${s / 1})`;
    goo.style.opacity = 1 - prog(t, T.fly - 120, T.fly + 120);

    // reveal: curtain fades, letterbox opens, the page settles into place
    const rv = eInOut(prog(t, T.fly + 80, T.fly + T.flyDur));
    bg.style.opacity = 1 - rv;
    grain.style.opacity = 0.11 * (1 - rv);
    barT.style.transform = `translateY(${-100 * eInOut(prog(t, T.fly, T.fly + 520))}%)`;
    barB.style.transform = `translateY(${100 * eInOut(prog(t, T.fly, T.fly + 520))}%)`;
    skipBtn.style.opacity = 1 - prog(t, T.fly - 200, T.fly);
    document.body.style.setProperty('--bwi-page', (1.035 - 0.035 * rv).toFixed(4));
  }

  // ---------- player ----------
  let start = 0, raf = 0, target = null, playing = false;
  const headLogo = () => document.querySelector(targetSelector);

  function measureTarget() {
    const h = headLogo();
    if (!h) return null;
    document.body.style.setProperty('--bwi-page', 1);
    const r = h.getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width };
  }
  function frame(now) {
    const t = now - start;
    render(t);
    if (t >= T.end) return finish();
    raf = requestAnimationFrame(frame);
  }
  function finish() {
    cancelAnimationFrame(raf);
    playing = false;
    document.body.classList.remove('bwi-playing');
    document.body.style.removeProperty('--bwi-page');
    root.remove();
    document.removeEventListener('keydown', onSkip);
    window.removeEventListener('resize', onResize);
    onFinish?.();
  }
  function onSkip(e) {
    if (e && e.type === 'keydown' && e.key === 'Tab') return;
    const t = performance.now() - start;
    if (t < T.fly - 10) start -= T.fly - 10 - t; // jump straight to the flight
  }
  function onResize() {
    if (!playing) return;
    layout();
    const keep = document.body.style.getPropertyValue('--bwi-page');
    target = measureTarget();
    document.body.style.setProperty('--bwi-page', keep);
  }

  function play() {
    if (playing) return;
    playing = true;
    document.body.appendChild(root);
    document.body.classList.add('bwi-playing');
    layout();
    target = measureTarget();
    if (reduce) {
      // no motion: logo just appears, then the store fades in
      root.querySelectorAll('.bwi-goo,.bwi-tag,.bwi-grain').forEach((n) => {
        n.style.display = 'none';
      });
      start = performance.now() - (T.fillEnd + 50);
      render(T.fillEnd + 50);
      setTimeout(() => {
        root.style.transition = 'opacity .5s';
        root.style.opacity = 0;
        setTimeout(() => {
          root.style.opacity = '';
          root.style.transition = '';
          root.querySelectorAll('.bwi-goo,.bwi-tag,.bwi-grain').forEach((n) => {
            n.style.display = '';
          });
          finish();
        }, 520);
      }, 700);
      return;
    }
    start = performance.now();
    render(0);
    raf = requestAnimationFrame(frame);
  }

  root.addEventListener('click', onSkip);
  document.addEventListener('keydown', onSkip);
  window.addEventListener('resize', onResize);

  play();

  // lets the caller force an early, clean stop (e.g. the app unmounting)
  return function stop() {
    if (!playing) return;
    finish();
  };
}
