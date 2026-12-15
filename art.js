/* Case Files — illustrated art, drawn in code (SVG).
   Style: flat vector, 3–4 tones per object, light from the top left, thin dark outlines only on things you can tap.
   1975 = the sheriff's paper wall map (sepia, push pins). 2024 = the Bureau's dark GIS screen.
   All places are fictional (Halden Valley). */
(function () {
  'use strict';
  const ART = window.ART = {};
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const qa = (s) => "'" + String(s).replace(/'/g, "\\'") + "'";
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const reseed = (n) => { seed = n; };

  /* ================= small drawing helpers ================= */
  function trees(cx, cy, n, r, spread, tone) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = cx + (rnd() - 0.5) * spread, y = cy + (rnd() - 0.5) * spread * 0.6, rr = r * (0.7 + rnd() * 0.6);
      s += `<circle cx="${x.toFixed(1)}" cy="${(y + rr * 0.25).toFixed(1)}" r="${rr.toFixed(1)}" fill="rgba(0,0,0,.12)"/>` +
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(1)}" fill="${tone[i % tone.length]}"/>`;
    }
    return s;
  }
  function house(x, y, w, h, wall, roof, rot) {
    return `<g transform="translate(${x} ${y}) rotate(${rot || 0})"><rect x="${-w / 2}" y="${-h / 2 + 1.5}" width="${w}" height="${h}" fill="rgba(0,0,0,.15)"/>` +
      `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${wall}" stroke="${roof}" stroke-width=".8"/>` +
      `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h / 2}" fill="${roof}" opacity=".45"/><line x1="${-w / 2}" y1="0" x2="${w / 2}" y2="0" stroke="${roof}" stroke-width="1"/></g>`;
  }
  function block(x, y, w, h, fill, stroke) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="1"/>` +
      `<rect x="${x}" y="${y + h - 4}" width="${w}" height="4" fill="rgba(0,0,0,.12)"/>`;
  }
  function lotRows(x, y, cols, rows, sp, color) {
    let s = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c <= cols; c++) s += `<line x1="${x + c * sp}" y1="${y + r * 20}" x2="${x + c * sp}" y2="${y + r * 20 + 14}" stroke="${color}" stroke-width="1"/>`;
    return s;
  }
  function label(x, y, t, o) {
    o = o || {};
    return `<text x="${x}" y="${y}" class="${o.cls || 'm-label'}" text-anchor="${o.anchor || 'middle'}"${o.size ? ` font-size="${o.size}"` : ''}>${esc(t)}</text>`;
  }

  /* ================= MAPS ================= */
  const MAP_PLACES = {
    a: [
      { ks: ['dorm'], x: 150, y: 118, n: 'Halden Hall' },
      { ks: ['lib'], x: 232, y: 150, n: 'College library' },
      { ks: ['apt'], x: 300, y: 222, n: "Vale's apartment" },
      { ks: ['benson'], x: 92, y: 262, n: 'Benson driveway' },
      { ks: ['carrow'], x: 792, y: 160, n: 'Carrow State lot' },
      { ks: ['mall', 'clara'], x: 455, y: 300, n: 'Halden Mall' },
      { ks: ['westbrook'], x: 560, y: 478, n: 'Westbrook College' },
      { ks: ['granger'], x: 842, y: 384, n: 'Granger Heights' },
      { ks: ['car'], x: 742, y: 338, n: 'Gas station' }
    ],
    b: [
      { ks: ['archive'], x: 470, y: 238, n: 'Bureau Archive' },
      { ks: ['helen', 'helen2'], x: 186, y: 118, n: "Helen Cho's house" },
      { ks: ['rosa'], x: 612, y: 198, n: 'Riverside Care Home' },
      { ks: ['coroner'], x: 236, y: 470, n: 'Port Selene Coroner' },
      { ks: ['craft'], x: 712, y: 404, n: 'CraftHaven' },
      { ks: ['trash', 'house'], x: 852, y: 444, n: 'Oak Hollow Lane' }
    ]
  };
  const MAP_FLAGS = {
    a: { 'Maple Ridge': [118, 92], Carrow: [770, 80], Westbrook: [600, 440], 'Halden Mall': [420, 268], 'Granger Heights': [860, 340] },
    b: {}
  };

  function marker(m, ctx, era, sc) {
    sc = sc || 1;
    let st = null, k = null;
    for (const key of m.ks) {
      const s = ctx.state(key);
      if (!s || s.hidden) continue;
      if (!st || (s.ok && !st.ok)) { st = s; k = key; }
    }
    if (!st) return '';
    const cls = st.ok ? (st.revisit ? 'visited' : 'open') : st.locked ? 'locked' : st.noAP ? 'noap' : 'done';
    const click = st.ok || st.locked || st.noAP ? ` onclick="G.doAction(${qa(k)})" role="button" tabindex="0"` : '';
    const pin = era === 'a'
      ? `<ellipse cx="3" cy="2" rx="9" ry="4" fill="rgba(0,0,0,.25)"/><line x1="0" y1="0" x2="0" y2="-16" stroke="#555" stroke-width="2"/><circle cx="0" cy="-20" r="9" class="pin-head"/><circle cx="-3" cy="-23" r="3" fill="rgba(255,255,255,.6)"/>`
      : `<circle r="16" class="ring"/><circle r="7" class="pin-head"/><circle r="2.5" fill="#0f1d24"/>`;
    const tagY = m.up ? -40 : (era === 'a' ? 16 : 28);
    return `<g class="mk mk-${cls}" transform="translate(${m.x} ${m.y})"${click} aria-label="${esc(m.n)}"><g transform="scale(${sc})">` +
      `<g class="mk-drop">${pin}</g>` +
      `<g class="mk-tag" transform="translate(0 ${tagY})"><rect x="${-m.n.length * 3.6 - 8}" y="-11" width="${m.n.length * 7.2 + 16}" height="18" rx="3"/>` +
      `<text y="2" text-anchor="middle">${esc(m.n)}${cls === 'done' ? ' ✓' : cls === 'locked' ? ' 🔒' : ''}</text></g></g></g>`;
  }

  // Case A pins on the painted Halden Valley map (assets/bg/halden-valley-map-1975.webp, 1000 x 625 space)
  const MAP75 = {
    places: [
      { ks: ['lib'], x: 532, y: 206, n: 'College library' },
      { ks: ['dorm'], x: 600, y: 166, n: 'Halden Hall', up: true },
      { ks: ['benson'], x: 396, y: 160, n: 'Benson driveway', up: true },
      { ks: ['apt'], x: 500, y: 248, n: "Vale's apartment" },
      { ks: ['carrow'], x: 422, y: 312, n: 'Carrow State lot' },
      { ks: ['westbrook'], x: 124, y: 304, n: 'Westbrook College' },
      { ks: ['mall', 'clara'], x: 620, y: 350, n: 'Mall parking lot' },
      { ks: ['car'], x: 810, y: 330, n: 'Gas station' },
      { ks: ['granger'], x: 849, y: 246, n: 'Granger Heights' }
    ],
    flags: { 'Maple Ridge': [548, 150], Carrow: [318, 286], Westbrook: [160, 288], 'Halden Mall': [708, 300], 'Granger Heights': [900, 226] },
    string: 'M510 186 L356 309 L124 308 Z'
  };
  function map1975(ctx) {
    const src = window.ASSETS ? window.ASSETS.map75 : null;
    if (!src) return map1975drawn(ctx);
    let s = `<svg viewBox="0 30 1000 420" class="map-svg map-75 map-painted" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Painted map of Halden Valley, 1975. Illustrative.">
<image href="${src}" x="0" y="0" width="1000" height="625" preserveAspectRatio="none"/>
<circle cx="838" cy="47" r="30" class="moon-glow"/>`;
    (ctx.flags || []).forEach((f) => {
      const p = MAP75.flags[f.n]; if (!p || !f.on) return;
      s += `<g class="flag ${f.kind}" transform="translate(${p[0]} ${p[1]})"><line y2="-26" stroke="#2a1d10" stroke-width="2"/><path d="M0 -26 L18 -21 L0 -15Z"/></g>`;
    });
    if (ctx.proven && ctx.proven('D1')) s += `<path d="${MAP75.string}" fill="none" stroke="#b23a3a" stroke-width="2.5" class="string-draw"/>`;
    s += `<text x="985" y="440" text-anchor="end" class="m-sub m-illus">Illustrative map</text>`;
    s += MAP75.places.map((m) => marker(m, ctx, 'a', 1.6)).join('');
    return s + '</svg>';
  }

  function map1975drawn(ctx) {
    reseed(19);
    const paper = '#e9dcc0', ink = '#6b5838', bld = '#cdb894', bldS = '#8a7652';
    let s = `<svg viewBox="0 0 1000 620" class="map-svg map-75" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map of Halden Valley, 1975">
<defs>
  <pattern id="m75grid" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M50 0H0V50" fill="none" stroke="#c9b993" stroke-width=".6"/></pattern>
  <radialGradient id="m75vig" cx="50%" cy="45%" r="75%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#5a4527" stop-opacity=".35"/></radialGradient>
</defs>
<rect width="1000" height="620" fill="${paper}"/><rect width="1000" height="620" fill="url(#m75grid)"/>`;
    // contour hills
    for (let i = 0; i < 5; i++) s += `<ellipse cx="90" cy="520" rx="${40 + i * 26}" ry="${24 + i * 16}" fill="none" stroke="#bda97c" stroke-width="1"/>`;
    for (let i = 0; i < 4; i++) s += `<ellipse cx="930" cy="560" rx="${30 + i * 24}" ry="${18 + i * 14}" fill="none" stroke="#bda97c" stroke-width="1"/>`;
    for (let i = 0; i < 4; i++) s += `<ellipse cx="520" cy="70" rx="${30 + i * 22}" ry="${14 + i * 10}" fill="none" stroke="#bda97c" stroke-width="1"/>`;
    // forests
    const g = ['#9aab72', '#8a9c64', '#7f915a'];
    s += trees(90, 470, 26, 11, 150, g) + trees(330, 520, 18, 10, 120, g) + trees(940, 220, 16, 10, 90, g) + trees(620, 210, 14, 9, 110, g) + trees(40, 160, 10, 9, 60, g);
    // river
    const river = 'M-10 40 C 120 60, 210 230, 330 250 S 460 340, 520 380 S 700 470, 1010 520';
    s += `<path d="${river}" fill="none" stroke="#8fb0c4" stroke-width="22" stroke-linecap="round"/>` +
      `<path d="${river}" fill="none" stroke="#a9c6d6" stroke-width="10" stroke-linecap="round"/>` +
      `<path d="${river}" fill="none" stroke="#e7f1f5" stroke-width="2" stroke-dasharray="6 18" class="flow"/>`;
    s += `<text class="m-label m-water" font-size="14"><textPath href="#m75riv" startOffset="74%">Halden River</textPath></text><path id="m75riv" d="${river}" fill="none"/>`;
    // roads
    const hwy = 'M60 170 C 200 190, 300 230, 455 300 S 700 340, 990 380';
    const carrowRd = 'M455 300 C 560 250, 640 180, 790 150 S 920 110, 990 100';
    const westRd = 'M455 300 C 470 360, 520 420, 560 470 S 620 560, 640 640';
    const local = 'M170 60 L230 200 M120 140 L320 140 M300 90 L300 240 M90 262 L200 220';
    [hwy, carrowRd, westRd].forEach((d) => { s += `<path d="${d}" fill="none" stroke="#8a6d3b" stroke-width="11"/><path d="${d}" fill="none" stroke="#e6c56f" stroke-width="7"/>`; });
    s += `<path d="${local}" fill="none" stroke="#a48c62" stroke-width="5"/><path d="${local}" fill="none" stroke="#efe3c6" stroke-width="2.5"/>`;
    s += `<rect x="304" y="226" width="36" height="16" fill="#9c8a6a" transform="rotate(28 322 234)"/>`; // bridge
    s += `<g transform="translate(610 328) rotate(-12)"><rect x="-16" y="-9" width="32" height="18" rx="9" fill="#fff" stroke="#8a6d3b" stroke-width="2"/><text y="5" text-anchor="middle" class="m-shield">9</text></g>`;
    // Maple Ridge: town grid, college quad, library, dorm, sheriff's office
    s += `<rect x="168" y="104" width="110" height="74" fill="#b7c48f" stroke="${bldS}" stroke-width="1"/>`; // quad
    s += block(196, 126, 56, 30, '#c7ab7f', bldS) + `<rect x="214" y="132" width="20" height="18" fill="#a88b5e"/>`; // library
    s += block(128, 100, 40, 22, bld, bldS) + block(130, 126, 32, 16, bld, bldS); // Halden Hall
    s += block(240, 186, 30, 20, bld, bldS) + block(280, 196, 30, 26, '#c3aa80', bldS) + block(322, 168, 26, 30, bld, bldS);
    s += block(184, 196, 34, 22, '#b89f75', bldS) + `<path d="M201 200l3 6 6 .5-4.5 4 1.5 6-6-3.4-6 3.4 1.5-6-4.5-4 6-.5z" fill="#8a2c2c"/>`; // sheriff star
    for (let i = 0; i < 9; i++) s += house(70 + (i % 3) * 26, 210 + Math.floor(i / 3) * 26, 16, 12, '#d8c7a4', '#a5875a', 0);
    s += label(220, 82, 'MAPLE RIDGE', { cls: 'm-town' }) + label(224, 116, 'Maple Ridge College', { size: 10 }) + label(201, 236, "Sheriff's Office", { size: 10 });
    // Carrow + Carrow State
    for (let i = 0; i < 12; i++) s += block(690 + (i % 4) * 34, 52 + Math.floor(i / 4) * 26, 26, 18, bld, bldS);
    s += `<rect x="760" y="132" width="90" height="46" fill="#cfc3a6" stroke="${bldS}"/>` + lotRows(764, 136, 8, 2, 11, '#8a7652');
    s += block(856, 128, 46, 40, '#c7ab7f', bldS);
    s += label(760, 40, 'CARROW', { cls: 'm-town' }) + label(870, 186, 'Carrow State', { size: 10 });
    // Halden Mall
    s += `<rect x="378" y="252" width="150" height="96" fill="#d4c8ab" stroke="${bldS}"/>` + lotRows(384, 296, 12, 2, 12, '#8a7652');
    s += block(400, 258, 106, 32, '#c2a57a', bldS) + label(453, 278, 'HALDEN MALL', { size: 11, cls: 'm-bld' });
    // Westbrook + Comet Oil
    for (let i = 0; i < 8; i++) s += block(600 + (i % 4) * 30, 470 + Math.floor(i / 4) * 26, 22, 18, bld, bldS);
    s += `<rect x="470" y="452" width="80" height="60" fill="#b7c48f" stroke="${bldS}"/>` + block(484, 462, 50, 26, '#c7ab7f', bldS);
    s += `<g transform="translate(588 430)"><rect x="-16" y="-10" width="32" height="20" fill="#e9e1cf" stroke="#8a2c2c" stroke-width="1.5"/><circle cx="-6" cy="0" r="3" fill="#8a2c2c"/><circle cx="6" cy="0" r="3" fill="#8a2c2c"/></g>`;
    s += label(588, 416, 'Comet Oil', { size: 10 }) + label(620, 548, 'WESTBROOK', { cls: 'm-town' }) + label(510, 528, 'Teachers College', { size: 10 });
    // Granger Heights: curved suburban streets
    s += `<path d="M770 340 C 820 330, 880 350, 930 340 M770 390 C 830 380, 880 400, 940 392 M800 420 C 840 430, 900 440, 950 430" fill="none" stroke="#a48c62" stroke-width="4"/>`;
    for (let i = 0; i < 18; i++) s += house(780 + (i % 6) * 28, 352 + Math.floor(i / 6) * 32 + (i % 2) * 4, 14, 11, '#dccbaa', '#9b7d52', (i % 3) * 8 - 8);
    s += label(870, 312, 'GRANGER HEIGHTS', { cls: 'm-town' });
    s += `<g transform="translate(742 338)"><rect x="-12" y="-8" width="24" height="16" fill="#e9e1cf" stroke="${bldS}"/></g>`;
    // victim / sighting flags
    const flags = MAP_FLAGS.a;
    (ctx.flags || []).forEach((f) => {
      const p = flags[f.n]; if (!p || !f.on) return;
      s += `<g class="flag ${f.kind}" transform="translate(${p[0]} ${p[1]})"><line y2="-26" stroke="#4a3a24" stroke-width="2"/><path d="M0 -26 L18 -21 L0 -15Z"/></g>`;
    });
    // red string between the three victim towns once the pattern is proven
    if (ctx.proven && ctx.proven('D1')) s += `<path d="M118 92 L770 80 L600 440 Z" fill="none" stroke="#b23a3a" stroke-width="2" class="string-draw"/>`;
    // cartouche, compass, scale
    s += `<g transform="translate(22 550)"><rect width="250" height="48" fill="#f3ead6" stroke="${ink}" stroke-width="1.5"/><rect x="4" y="4" width="242" height="40" fill="none" stroke="${ink}" stroke-width=".6"/>` +
      `<text x="125" y="22" text-anchor="middle" class="m-title">HALDEN VALLEY</text><text x="125" y="37" text-anchor="middle" class="m-sub">Sheriff's Office survey map · 1975 · Illustrative</text></g>`;
    s += `<g transform="translate(940 60)" class="compass"><circle r="26" fill="#f3ead6" stroke="${ink}"/><path d="M0 -22L6 0L0 22L-6 0Z" fill="${ink}"/><path d="M0 -22L6 0L-6 0Z" fill="#8a2c2c"/><text y="-30" text-anchor="middle" class="m-sub">N</text></g>`;
    s += `<g transform="translate(860 596)"><rect width="40" height="6" fill="${ink}"/><rect x="40" width="40" height="6" fill="#f3ead6" stroke="${ink}"/><text x="40" y="-4" text-anchor="middle" class="m-sub">5 miles</text></g>`;
    s += `<rect width="1000" height="620" fill="url(#m75vig)" pointer-events="none"/>`;
    s += (MAP_PLACES.a.map((m) => marker(m, ctx, 'a')).join(''));
    return s + '</svg>';
  }

  function map2024(ctx) {
    reseed(41);
    const land = '#17303a', road = '#2e5864', hwy = '#4b8f9b', bld = '#244651', txt = '#8fd3df';
    const coast = 'M0 420 C 90 400, 150 440, 230 430 S 360 400, 430 430 S 560 470, 640 440 S 800 410, 880 450 S 960 470, 1000 455 L1000 620 L0 620Z';
    let s = `<svg viewBox="0 0 1000 620" class="map-svg map-24" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map of Halden Valley, 2024">
<defs>
  <pattern id="m24grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#1d3a45" stroke-width=".8"/></pattern>
  <linearGradient id="m24sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f3a4f"/><stop offset="1" stop-color="#08202d"/></linearGradient>
  <linearGradient id="m24scan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fe3f0" stop-opacity="0"/><stop offset=".5" stop-color="#7fe3f0" stop-opacity=".18"/><stop offset="1" stop-color="#7fe3f0" stop-opacity="0"/></linearGradient>
</defs>
<rect width="1000" height="620" fill="${land}"/><rect width="1000" height="620" fill="url(#m24grid)"/>
<path d="${coast}" fill="url(#m24sea)"/><path d="${coast}" fill="none" stroke="#3aa0b5" stroke-width="2"/>`;
    // sea waves
    for (let i = 0; i < 7; i++) s += `<path d="M${60 + i * 140} ${520 + (i % 2) * 40} q 15 -8 30 0 t 30 0" fill="none" stroke="#2b6f86" stroke-width="1.5" class="wave" style="animation-delay:${i * 0.4}s"/>`;
    // river + creeks (north) + drainage canals (south)
    const river = 'M560 -10 C 540 80, 600 160, 560 240 S 470 360, 500 430';
    s += `<path d="${river}" fill="none" stroke="#2a6f8f" stroke-width="12"/><path d="${river}" fill="none" stroke="#5fb7d0" stroke-width="1.5" stroke-dasharray="4 14" class="flow"/>`;
    const creeks = 'M120 60 C 160 110, 200 150, 260 170 S 360 200, 420 190 M300 40 C 320 90, 350 130, 420 190 M660 60 C 690 110, 700 140, 760 160';
    s += `<path d="${creeks}" fill="none" stroke="#4fb0c6" stroke-width="2.5" stroke-dasharray="7 5" opacity=".9"/>`;
    s += label(268, 196, 'creek paths', { cls: 'm24-small' });
    const canals = 'M140 330 L140 420 M330 320 L330 412 M720 320 L720 428 M900 330 L900 446 M140 330 L330 320';
    s += `<path d="${canals}" fill="none" stroke="#3aa0b5" stroke-width="3"/>` + label(232, 316, 'drainage canals', { cls: 'm24-small' });
    // roads
    const hw = 'M-10 220 C 200 230, 380 250, 560 250 S 860 300, 1010 330';
    const coastRd = 'M-10 380 C 200 380, 400 370, 600 390 S 850 410, 1010 420';
    const nsRd = 'M300 -10 C 290 120, 320 260, 300 400 M760 -10 C 740 140, 760 280, 780 420';
    s += `<path d="${hw}" fill="none" stroke="${hwy}" stroke-width="7"/><path d="${coastRd}" fill="none" stroke="${hwy}" stroke-width="5"/><path d="${nsRd}" fill="none" stroke="${road}" stroke-width="4"/>`;
    for (let i = 0; i < 26; i++) s += `<line x1="${rnd() * 1000}" y1="${rnd() * 400}" x2="${rnd() * 1000}" y2="${rnd() * 400}" stroke="${road}" stroke-width="1" opacity=".35"/>`;
    // towns (building footprints)
    const town = (cx, cy, n, w) => { let t = ''; for (let i = 0; i < n; i++) t += `<rect x="${(cx + (rnd() - 0.5) * w).toFixed(0)}" y="${(cy + (rnd() - 0.5) * w * 0.6).toFixed(0)}" width="${(6 + rnd() * 14).toFixed(0)}" height="${(5 + rnd() * 10).toFixed(0)}" fill="${bld}"/>`; return t; };
    s += town(200, 110, 46, 190) + town(660, 90, 40, 180) + town(250, 360, 40, 200) + town(820, 370, 44, 200) + town(470, 240, 14, 70);
    s += `<rect x="400" y="168" width="70" height="34" fill="#2d5562" stroke="#4b8f9b"/>` + label(435, 160, 'Halden Mall', { cls: 'm24-small' });
    // marina docks
    s += `<g stroke="#4b8f9b" stroke-width="2">${[0, 1, 2, 3, 4].map((i) => `<line x1="${180 + i * 22}" y1="436" x2="${180 + i * 22}" y2="470"/>`).join('')}<line x1="170" y1="436" x2="280" y2="436"/></g>` + label(226, 488, 'Port Selene Marina', { cls: 'm24-small' });
    // Oak Hollow Lane cul-de-sac (once his address is known)
    if (ctx.has && ctx.has('B15')) s += `<path d="M820 400 L850 440" stroke="#7fe3f0" stroke-width="3"/><circle cx="855" cy="446" r="10" fill="none" stroke="#7fe3f0" stroke-width="3"/>`;
    s += label(200, 40, 'MAPLE RIDGE', { cls: 'm24-town' }) + label(668, 34, 'CARROW', { cls: 'm24-town' }) + label(110, 300, 'PORT SELENE', { cls: 'm24-town' }) + label(880, 300, 'BAYVIEW', { cls: 'm24-town' });
    // case dots: 31 north (Prowler), 9 south (Shadow)
    if (ctx.has && ctx.has('B01')) { reseed(5); for (let i = 0; i < 31; i++) { const x = (i % 2 ? 650 : 200) + (rnd() - 0.5) * 220, y = 110 + (rnd() - 0.5) * 140; s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="4" class="case-dot n" style="animation-delay:${(i * 0.03).toFixed(2)}s"/>`; } }
    if (ctx.has && ctx.has('B02')) { reseed(9); for (let i = 0; i < 9; i++) { const x = (i % 2 ? 820 : 250) + (rnd() - 0.5) * 200, y = 360 + (rnd() - 0.5) * 70; s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="5" class="case-dot s" style="animation-delay:${(i * 0.05).toFixed(2)}s"/>`; } }
    if (ctx.proven && ctx.proven('D2')) s += `<path d="M420 120 C 500 220, 520 300, 540 370" fill="none" stroke="#e05555" stroke-width="2" stroke-dasharray="6 6" class="string-draw"/>` + label(560, 320, 'SAME DNA', { cls: 'm24-alert' });
    // HUD
    s += `<rect x="0" y="0" width="1000" height="120" fill="url(#m24scan)" class="scan"/>`;
    s += `<g transform="translate(20 20)"><rect width="270" height="44" rx="4" fill="#0c1a20" stroke="#3aa0b5"/><text x="12" y="19" class="m24-title">HALDEN STATE BUREAU · GIS</text><text x="12" y="35" class="m24-small" text-anchor="start">Cold Case Unit · 2024 · Illustrative map</text></g>`;
    s += `<g transform="translate(830 20)"><rect width="150" height="58" rx="4" fill="#0c1a20" stroke="#3aa0b5"/><circle cx="16" cy="18" r="4" fill="#e05555"/><text x="28" y="22" class="m24-small" text-anchor="start">Prowler case, north</text><circle cx="16" cy="40" r="5" fill="#ff9d5c"/><text x="28" y="44" class="m24-small" text-anchor="start">Shadow case, south</text></g>`;
    s += (MAP_PLACES.b.map((m) => marker(m, ctx, 'b')).join(''));
    return s + '</svg>';
  }

  ART.map = (caseId, ctx) => (caseId === 'b' ? map2024(ctx) : map1975(ctx));

  /* ================= SCENES (800 x 500, side view) ================= */
  function person(x, y, s, spec) {
    // simple standing figure; head drawn by the portrait system for the right face
    const coat = spec.coat || '#5a6b7a';
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="118" rx="34" ry="8" fill="rgba(0,0,0,.3)"/>` +
      `<rect x="-22" y="20" width="44" height="70" rx="16" fill="${coat}"/><rect x="-18" y="86" width="14" height="32" fill="#2e3440"/><rect x="4" y="86" width="14" height="32" fill="#2e3440"/>` +
      `<g transform="translate(-32 -48) scale(.64)">${ART.face(spec.name, spec.mood || 'Calm', spec.caseId)}</g></g>`;
  }
  function streetlight(x, y, h) {
    return `<g><rect x="${x - 3}" y="${y - h}" width="6" height="${h}" fill="#3a3f4a"/><rect x="${x - 3}" y="${y - h}" width="34" height="5" fill="#3a3f4a"/>` +
      `<path d="M${x + 22} ${y - h + 5} L${x - 40} ${y + 10} L${x + 90} ${y + 10}Z" fill="#ffd98a" fill-opacity=".13" class="lamp-cone"/>` +
      `<circle cx="${x + 26}" cy="${y - h + 8}" r="5" fill="#ffe7a6" class="lamp"/></g>`;
  }
  function carSide(x, y, color, s) {
    return `<g transform="translate(${x} ${y}) scale(${s || 1})"><ellipse cx="0" cy="44" rx="96" ry="8" fill="rgba(0,0,0,.35)"/>` +
      `<path d="M-90 30 Q-92 4 -70 0 L-40 -4 Q-22 -30 12 -30 L40 -28 Q60 -26 72 -2 L88 4 Q96 10 94 30Z" fill="${color}"/>` +
      `<path d="M-30 -4 Q-16 -24 10 -24 L36 -22 Q50 -20 58 -4Z" fill="#9cc3d6" opacity=".7"/><line x1="12" y1="-24" x2="10" y2="-3" stroke="${color}" stroke-width="4"/>` +
      `<circle cx="-56" cy="32" r="14" fill="#1b1d22"/><circle cx="-56" cy="32" r="6" fill="#8a8f99"/><circle cx="58" cy="32" r="14" fill="#1b1d22"/><circle cx="58" cy="32" r="6" fill="#8a8f99"/>` +
      `<rect x="82" y="8" width="10" height="6" fill="#ffe7a6"/></g>`;
  }
  function nightSky(h, stars) {
    let s = `<rect width="800" height="${h}" fill="url(#scNight)"/>`;
    reseed(3);
    for (let i = 0; i < (stars || 30); i++) s += `<circle cx="${(rnd() * 800).toFixed(0)}" cy="${(rnd() * h * 0.7).toFixed(0)}" r="${(rnd() * 1.4 + 0.3).toFixed(1)}" fill="#fff" opacity="${(0.3 + rnd() * 0.6).toFixed(2)}" class="${i % 5 ? '' : 'twinkle'}"/>`;
    return s + `<circle cx="680" cy="60" r="22" fill="#f1ead2" opacity=".85"/><circle cx="690" cy="54" r="20" fill="#18203a"/>`;
  }
  const DEFS = `<defs>
    <linearGradient id="scNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1328"/><stop offset="1" stop-color="#28325a"/></linearGradient>
    <linearGradient id="scAsphalt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3d45"/><stop offset="1" stop-color="#22242a"/></linearGradient>
    <linearGradient id="scWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f6a58"/><stop offset="1" stop-color="#57523f"/></linearGradient>
    <linearGradient id="scWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5434"/><stop offset="1" stop-color="#5a3c24"/></linearGradient>
    <radialGradient id="scLamp" cx="50%" cy="0%" r="80%"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".45"/><stop offset="1" stop-color="#ffe3a0" stop-opacity="0"/></radialGradient>
    <radialGradient id="scTorch" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff3c4" stop-opacity=".55"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
  </defs>`;

  const SCENES = {
    library(p) {
      let s = `<rect width="800" height="500" fill="#4a3a2a"/>`;
      // shelves
      for (let r = 0; r < 4; r++) {
        s += `<rect x="0" y="${30 + r * 70}" width="800" height="8" fill="#2e2216"/>`;
        reseed(r + 11);
        for (let x = 0; x < 800;) { const w = 8 + rnd() * 10, h = 40 + rnd() * 22; s += `<rect x="${x.toFixed(0)}" y="${(30 + r * 70 - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${['#8a3b2c', '#2f5a6b', '#6b7a3a', '#8a6a2c', '#5a3a6b', '#3b3b3b'][Math.floor(rnd() * 6)]}"/>`; x += w + 1; }
      }
      // window with rain (top right)
      s += `<rect x="610" y="60" width="140" height="170" fill="#0f1730" stroke="#2e2216" stroke-width="8"/><line x1="680" y1="60" x2="680" y2="230" stroke="#2e2216" stroke-width="5"/><line x1="610" y1="145" x2="750" y2="145" stroke="#2e2216" stroke-width="5"/>`;
      s += `<g clip-path="inset(0)">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<line x1="${622 + i * 16}" y1="70" x2="${618 + i * 16}" y2="86" stroke="#8fb0d0" stroke-width="1.2" class="rain" style="animation-delay:${(i * 0.17).toFixed(2)}s"/>`).join('')}</g>`;
      // noticeboard
      s += `<rect x="330" y="90" width="130" height="90" fill="#a77b4f" stroke="#5a3c24" stroke-width="5"/>` +
        `<rect x="342" y="100" width="34" height="42" fill="#f3ebdd" transform="rotate(-4 359 121)"/><rect x="384" y="104" width="30" height="36" fill="#e3b341" transform="rotate(3 399 122)"/><rect x="420" y="98" width="30" height="46" fill="#f3ebdd" transform="rotate(-2 435 121)"/><rect x="356" y="146" width="40" height="26" fill="#d8e3ef"/>`;
      // floor + desk + lamp
      s += `<rect x="0" y="300" width="800" height="200" fill="#3a2b1d"/><rect x="0" y="300" width="800" height="6" fill="#241a10"/>`;
      s += `<rect x="90" y="250" width="200" height="90" fill="url(#scWood)"/><rect x="80" y="240" width="220" height="14" fill="#8a5f37"/>` +
        `<rect x="200" y="196" width="4" height="46" fill="#222"/><path d="M180 196 L224 196 L214 178 L190 178Z" fill="#2f5a3a"/><ellipse cx="202" cy="300" rx="120" ry="70" fill="url(#scLamp)" class="lamp-glow"/>` +
        `<rect x="120" y="228" width="40" height="12" fill="#e9e1cf"/><rect x="126" y="220" width="36" height="10" fill="#a33"/>`;
      // bike rack through the doorway (bottom right)
      s += `<rect x="500" y="300" width="200" height="140" fill="#0f1730"/><rect x="500" y="300" width="200" height="140" fill="none" stroke="#2e2216" stroke-width="8"/>` +
        `<g stroke="#9aa3b0" stroke-width="4" fill="none"><path d="M520 420 q20 -40 40 0 M560 420 q20 -40 40 0 M600 420 q20 -40 40 0"/></g><circle cx="560" cy="410" r="4" fill="#c7d46a"/>`;
      return s;
    },
    classroom() {
      let s = `<rect width="800" height="500" fill="url(#scWall)"/><rect x="60" y="60" width="300" height="140" fill="#2f4a3a" stroke="#6b5838" stroke-width="8"/>` +
        `<text x="210" y="138" text-anchor="middle" fill="#e9e1cf" font-family="Caveat, cursive" font-size="34" opacity=".8">Evening class</text>`;
      // window showing gas station
      s += `<rect x="520" y="50" width="220" height="170" fill="#151c38" stroke="#3a3326" stroke-width="10"/><rect x="560" y="150" width="140" height="60" fill="#e9e1cf"/><rect x="556" y="140" width="148" height="12" fill="#b23a3a"/><text x="630" y="150" text-anchor="middle" fill="#fff" font-size="10" font-family="Inter">COMET OIL</text>` +
        `<rect x="580" y="172" width="16" height="30" fill="#b23a3a"/><rect x="664" y="172" width="16" height="30" fill="#b23a3a"/><circle cx="630" cy="120" r="40" fill="#ffd98a" fill-opacity=".12" class="lamp-glow"/>`;
      s += `<rect x="0" y="300" width="800" height="200" fill="#5a4630"/>`;
      for (let i = 0; i < 6; i++) { const x = 90 + (i % 3) * 170, y = 320 + Math.floor(i / 3) * 80; s += `<rect x="${x}" y="${y}" width="120" height="14" fill="#8a5f37"/><rect x="${x + 10}" y="${y + 14}" width="6" height="40" fill="#3a2b1d"/><rect x="${x + 104}" y="${y + 14}" width="6" height="40" fill="#3a2b1d"/>`; }
      return s;
    },
    room(p) {
      const apt = p === 'apt';
      let s = `<rect width="800" height="500" fill="${apt ? '#6a6f73' : '#7b7460'}"/><rect x="0" y="330" width="800" height="170" fill="${apt ? '#4a4038' : '#5c4a36'}"/>`;
      s += `<rect x="560" y="70" width="150" height="130" fill="#1b2340" stroke="#3a3326" stroke-width="8"/><line x1="635" y1="70" x2="635" y2="200" stroke="#3a3326" stroke-width="5"/>`;
      // desk with lamp
      s += `<rect x="110" y="250" width="200" height="16" fill="#8a5f37"/><rect x="120" y="266" width="12" height="80" fill="#5a3c24"/><rect x="288" y="266" width="12" height="80" fill="#5a3c24"/><rect x="200" y="200" width="4" height="50" fill="#222"/><path d="M182 200 L222 200 L214 184 L190 184Z" fill="#a33"/><ellipse cx="202" cy="280" rx="110" ry="60" fill="url(#scLamp)" class="lamp-glow"/>`;
      if (apt) {
        s += `<rect x="150" y="226" width="40" height="24" fill="#e9e1cf"/><rect x="200" y="232" width="60" height="18" fill="#3b2a5a"/>`; // papers, law books
        s += `<rect x="480" y="90" width="130" height="230" fill="#6b5838"/><rect x="486" y="96" width="118" height="218" fill="#2a241c"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${500 + i * 22} 120 l8 -10 l8 10" fill="none" stroke="#9aa3b0" stroke-width="2"/>`).join('')}<rect x="604" y="96" width="60" height="218" fill="#7a6545" transform="skewY(8)" transform-origin="604 96"/>`;
        s += `<path d="M630 360 L700 360 L692 420 L638 420Z" fill="#3b6ea8"/><rect x="646" y="340" width="10" height="22" fill="#e9e1cf"/><rect x="664" y="346" width="8" height="16" fill="#e3b341"/>`;
      } else {
        s += `<rect x="40" y="330" width="0" height="0"/><rect x="380" y="90" width="80" height="100" fill="#e3b341" transform="rotate(-3 420 140)"/><text x="420" y="146" text-anchor="middle" font-size="14" fill="#2b2b2b" font-family="Special Elite" transform="rotate(-3 420 140)">SPRING '75</text>`;
        s += `<rect x="360" y="330" width="0" height="0"/><rect x="610" y="350" width="110" height="60" rx="6" fill="#7a3b2c"/><rect x="650" y="340" width="30" height="12" rx="4" fill="#4a2318"/>`; // suitcase
        s += person(528, 200, 0.95, { name: 'Jess', coat: '#6b7a3a', caseId: 'a' });
        s += `<rect x="150" y="226" width="44" height="26" fill="#3a5a6b"/>`; // diary
      }
      return s;
    },
    lot(p) {
      let s = nightSky(220, 40) + `<rect y="220" width="800" height="280" fill="url(#scAsphalt)"/>`;
      // buildings on the horizon
      const bld = { carrowlot: 'campus', mall: 'mall', granger: 'houses', benson: 'house' }[p] || 'campus';
      if (bld === 'mall') s += `<rect x="40" y="110" width="400" height="110" fill="#3a3550"/><rect x="40" y="100" width="400" height="14" fill="#2a263a"/><text x="240" y="150" text-anchor="middle" fill="#ffcf6a" font-family="Special Elite" font-size="26" class="neon">HALDEN MALL</text><rect x="140" y="170" width="70" height="50" fill="#ffe7a6" opacity=".8"/>` +
        `<g transform="translate(540 160)"><rect x="0" y="0" width="90" height="70" fill="#e9e1cf"/><path d="M-8 0 L98 0 L90 -22 L0 -22Z" fill="#c2477e"/><circle cx="45" cy="-34" r="14" fill="#f3d6e0"/><rect x="38" y="-22" width="14" height="16" fill="#e3b341"/></g>`;
      if (bld === 'campus') s += `<rect x="380" y="130" width="380" height="90" fill="#3a3550"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${400 + i * 50}" y="150" width="24" height="30" fill="${i % 3 ? '#2a263a' : '#ffe7a6'}" opacity=".8"/>`).join('')}` +
        `<g transform="translate(120 150)"><rect width="80" height="80" fill="#8a8f99"/><rect x="10" y="14" width="60" height="30" fill="#ffe7a6" opacity=".85"/><rect x="-8" y="-10" width="96" height="12" fill="#5a5f6a"/></g>`;
      if (bld === 'houses') for (let i = 0; i < 4; i++) s += `<g transform="translate(${60 + i * 190} 140)"><rect width="140" height="80" fill="${['#5a4a6b', '#4a5a6b', '#6b5a4a', '#4a6b5a'][i]}"/><path d="M-10 0 L70 -50 L150 0Z" fill="#2a263a"/><rect x="20" y="30" width="26" height="24" fill="${i === 0 ? '#ffe7a6' : '#1b2340'}"/></g>`;
      if (bld === 'house') s += `<g transform="translate(40 120)"><rect width="230" height="100" fill="#6b5a4a"/><path d="M-14 0 L115 -60 L244 0Z" fill="#3a2e25"/><rect x="40" y="40" width="40" height="60" fill="#3a2e25"/><rect x="130" y="34" width="50" height="34" fill="#ffe7a6" opacity=".85"/></g>`;
      // parking lines
      // two rows of parking stalls, seen at a slight angle
      for (let row = 0; row < 2; row++) {
        const y = row ? 420 : 300, h = row ? 70 : 46;
        s += `<line x1="0" y1="${y + h}" x2="800" y2="${y + h}" stroke="#d8d2c0" stroke-width="3" opacity=".45"/>`;
        for (let i = 0; i < 12; i++) s += `<line x1="${30 + i * 70}" y1="${y}" x2="${24 + i * 70}" y2="${y + h}" stroke="#d8d2c0" stroke-width="3" opacity=".5"/>`;
      }
      s += `<path d="M0 395 L800 395" stroke="#e3b341" stroke-width="2" stroke-dasharray="26 22" opacity=".5"/>`;
      if (p === 'mall') s += carSide(380, 330, '#7a3b2c', .7) + carSide(150, 450, '#3b5a4a', .9) + carSide(470, 452, '#c4a46a', .9);
      s += streetlight(330, 300, 160) + streetlight(720, 300, 150);
      if (p === 'benson') s += carSide(560, 380, '#c4a46a', 1.2);
      else if (p !== 'mall') s += carSide(600, 390, '#5a6b7a', 1);
      if (p === 'granger') s += `<path d="M560 420 L800 420 L800 470 L560 470Z" fill="#2a2c33"/>` + person(230, 220, 0.9, { name: 'Granger Heights neighbour', coat: '#c2477e', caseId: 'a' });
      if (p === 'benson') s += person(200, 230, 0.95, { name: 'Kyle Benson', coat: '#3b6ea8', caseId: 'a' });
      if (p === 'carrowlot') s += person(170, 230, 0.8, { name: 'Ben Sato', coat: '#4a5a6b', caseId: 'a' });
      return s;
    },
    car() {
      // inside the Comet at 3 a.m., trooper's flashlight sweeping
      let s = `<rect width="800" height="500" fill="#121418"/><rect x="0" y="0" width="800" height="200" fill="#1a2033"/>` +
        `<path d="M40 40 Q400 -10 760 40 L780 200 L20 200Z" fill="#26304a"/><path d="M60 60 Q400 20 740 60 L756 190 L44 190Z" fill="#0d1328"/>` +
        `<circle cx="640" cy="110" r="5" fill="#ffd98a"/><circle cx="660" cy="104" r="3" fill="#ffd98a" opacity=".6"/>`; // gas station lights
      s += `<path d="M380 200 L800 200 L800 290 Q600 260 380 250Z" fill="#3a2e25"/><rect x="520" y="160" width="110" height="48" rx="6" fill="#2a221b"/><rect x="530" y="168" width="90" height="10" fill="#4a3b2e"/>`; // dashboard + glovebox
      s += `<circle cx="470" cy="250" r="56" fill="none" stroke="#2a221b" stroke-width="12"/>`; // wheel
      s += `<path d="M300 280 Q320 220 420 230 L460 470 L280 470Z" fill="#7a5a3a"/><path d="M470 300 Q520 250 620 262 L650 470 L470 470Z" fill="#8a6a46"/>`; // seats
      s += `<path d="M20 300 Q40 250 180 256 L230 470 L0 470Z" fill="#6b4e33"/><rect x="150" y="270" width="70" height="44" rx="6" fill="#5a6b4a"/>`; // back seat + bag
      s += `<rect x="660" y="300" width="140" height="170" fill="#1b1d22"/><path d="M670 330 L790 330" stroke="#3a3f4a" stroke-width="4"/>`; // trunk view
      s += `<ellipse cx="400" cy="260" rx="120" ry="90" fill="url(#scTorch)" class="torch"/>`;
      return s;
    },
    archive() {
      let s = `<rect width="800" height="500" fill="#2a2520"/>`;
      for (let r = 0; r < 3; r++) {
        s += `<rect x="0" y="${120 + r * 120}" width="800" height="10" fill="#5e4b33"/>`;
        for (let i = 0; i < 9; i++) { const special = r === 1 && (i === 1 || i === 6); s += `<rect x="${20 + i * 88}" y="${50 + r * 120}" width="78" height="70" fill="${special ? '#c9a978' : '#a88b5e'}"/><rect x="${36 + i * 88}" y="${70 + r * 120}" width="46" height="18" fill="#f3ebdd" opacity="${special ? 1 : 0.6}"/>`; }
      }
      s += `<text x="147" y="203" text-anchor="middle" font-family="Special Elite" font-size="8" fill="#2b2b2b">HILLSIDE PROWLER</text><text x="587" y="203" text-anchor="middle" font-family="Special Elite" font-size="8" fill="#2b2b2b">COAST SHADOW</text>`;
      s += `<rect x="260" y="330" width="280" height="140" fill="#5a3c24"/><rect x="250" y="320" width="300" height="14" fill="#7a5434"/><rect x="320" y="340" width="60" height="44" fill="#f3ebdd" transform="rotate(-6 350 362)"/><rect x="390" y="344" width="34" height="34" fill="#e3b341" transform="rotate(5 407 361)"/><rect x="430" y="342" width="34" height="34" fill="#e3b341" transform="rotate(-8 447 359)"/>`;
      s += `<rect x="395" y="0" width="10" height="40" fill="#111"/><path d="M370 40 L430 40 L420 54 L380 54Z" fill="#3a3f4a"/><path d="M380 54 L420 54 L560 330 L240 330Z" fill="#ffe3a0" fill-opacity=".1" class="lamp-cone"/>`;
      return s;
    }
  };
  const PLACE_SCENE = { library: 'library', westbrook: 'classroom', dorm: 'room', apt: 'room', carrowlot: 'lot', mall: 'lot', granger: 'lot', benson: 'lot', car: 'car', archive: 'archive' };
  ART.scene = (placeId, fallback) => {
    const kind = PLACE_SCENE[placeId] || fallback || 'room';
    const fn = SCENES[kind] || SCENES.room;
    return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" class="scene-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${DEFS}${fn(placeId)}</svg>`;
  };

  /* ================= COLD OPEN PANELS ================= */
  const PANELS = {
    libraryNight: () => SCENES.library() + `<rect width="800" height="500" fill="#0a0d1a" opacity=".55" class="lights-off"/>`,
    clippings: () => `<rect width="800" height="500" fill="#3a2e25"/>` + [0, 1, 2].map((i) => `<g transform="translate(${130 + i * 200} ${120 + (i % 2) * 40}) rotate(${(i - 1) * 6})" class="clip" style="animation-delay:${i * 0.35}s"><rect width="170" height="220" fill="#efe6d2"/><rect x="14" y="16" width="142" height="18" fill="#2b2b2b"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((j) => `<rect x="14" y="${50 + j * 18}" width="${100 + (j * 37) % 42}" height="6" fill="#8a8578"/>`).join('')}<text x="85" y="210" text-anchor="middle" font-family="Special Elite" font-size="12" fill="#2b2b2b">${['MAPLE RIDGE', 'CARROW', 'WESTBROOK'][i]}</text></g>`).join(''),
    carLight: () => nightSky(500, 20) + `<rect y="380" width="800" height="120" fill="#22242a"/>` + streetlight(400, 400, 260) + `<g class="drive">${carSide(0, 400, '#c4a46a', 1.1)}</g>`,
    desk: () => `<rect width="800" height="500" fill="#2a2520"/><rect y="300" width="800" height="200" fill="url(#scWood)"/><rect x="250" y="250" width="300" height="190" fill="#c9a978" transform="rotate(-3 400 345)"/><rect x="270" y="270" width="200" height="16" fill="#f3ebdd" transform="rotate(-3 400 345)"/>` +
      `<rect x="600" y="150" width="6" height="150" fill="#222"/><path d="M570 150 L640 150 L626 120 L584 120Z" fill="#2f5a3a"/><ellipse cx="420" cy="350" rx="300" ry="140" fill="url(#scLamp)" class="lamp-glow"/>`,
    note: () => `<rect width="800" height="500" fill="#c9a978"/><rect x="180" y="80" width="440" height="340" fill="#efe6d2" transform="rotate(2 400 250)"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((j) => `<rect x="220" y="${130 + j * 26}" width="${260 + (j * 53) % 90}" height="6" fill="#8a8578" transform="rotate(2 400 250)"/>`).join('')}` +
      `<g class="clip"><rect x="420" y="200" width="170" height="150" fill="#e3b341" transform="rotate(-6 505 275)"/><text x="505" y="260" text-anchor="middle" font-family="Caveat, cursive" font-size="26" fill="#2b2b2b" transform="rotate(-6 505 275)">Watch the</text><text x="505" y="292" text-anchor="middle" font-family="Caveat, cursive" font-size="26" fill="#2b2b2b" transform="rotate(-6 505 275)">creek paths. R.L.</text></g>`,
    policeCar: () => nightSky(500, 30) + `<rect y="380" width="800" height="120" fill="#22242a"/><g transform="translate(140 220)"><rect width="200" height="160" fill="#3a3550"/><path d="M-10 0 L100 -60 L210 0Z" fill="#2a263a"/><rect x="80" y="70" width="40" height="40" fill="#ffe7a6" opacity=".6"/></g>` +
      carSide(560, 400, '#e9e1cf', 1.2) + `<rect x="540" y="358" width="40" height="8" fill="#3b6ea8" class="siren-b"/><rect x="580" y="358" width="40" height="8" fill="#b23a3a" class="siren-r"/>`,
    boxes: () => SCENES.archive(),
    handoff: () => PANELS.desk() + `<g class="clip"><rect x="200" y="200" width="160" height="110" fill="#a88b5e"/><rect x="220" y="230" width="110" height="22" fill="#f3ebdd"/><text x="275" y="246" text-anchor="middle" font-family="Special Elite" font-size="10">HILLSIDE PROWLER</text></g><g class="clip" style="animation-delay:.4s"><rect x="420" y="210" width="160" height="110" fill="#a88b5e"/><rect x="440" y="240" width="110" height="22" fill="#f3ebdd"/><text x="495" y="256" text-anchor="middle" font-family="Special Elite" font-size="10">COAST SHADOW</text></g>`
  };
  ART.panel = (key) => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" class="panel-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${DEFS}${(PANELS[key] || PANELS.desk)()}</svg>`;

  /* ================= PORTRAITS (face system) ================= */
  // skin, hair colour, hair style, sex, age, extras, shirt colour
  const SK = { l1: '#f1d2b8', l2: '#e8c4a0', m1: '#d9a77c', m2: '#c68e63', d1: '#9a6440', d2: '#6e4529' };
  const PEOPLE = {
    a: {
      'Rosa Lin': { skin: SK.l2, hair: '#1b1b1f', style: 'bob', f: 1, age: 31, shirt: '#3b4a6b', x: ['collar'] },
      'Sheriff Dale Merrick': { skin: SK.m1, hair: '#9a9a9a', style: 'short', age: 56, shirt: '#b49a6a', x: ['mustache', 'hat', 'star'] },
      'Sheriff Merrick': { alias: 'Sheriff Dale Merrick' },
      'Marcus Doyle': { skin: SK.m2, hair: '#4a3020', style: 'short', age: 34, shirt: '#4c6b3c', x: ['stubble'] },
      'Clara Moss': { skin: SK.l1, hair: '#a57a4a', style: 'long', f: 1, age: 18, shirt: '#c2477e' },
      'Simon Kerr': { skin: SK.l1, hair: '#2b2018', style: 'messy', age: 25, shirt: '#555c66', x: ['stubble'] },
      'Adrian Vale': { skin: SK.l2, hair: '#5a3a22', style: 'wavy', age: 28, shirt: '#2e3a5a', x: ['tie', 'smile'] },
      'Leon Pratt': { skin: SK.l2, hair: '#6b4a2a', style: 'balding', age: 41, shirt: '#d9733b' },
      'Megan Hart': { skin: SK.l1, hair: '#a8442a', style: 'curly', f: 1, age: 26, shirt: '#2b9a9a' },
      'Paul Greer': { skin: SK.l2, hair: '#8a8a8a', style: 'slick', age: 52, shirt: '#2b2b33', x: ['glasses', 'tie'] },
      'Dr. Victor Sandoval': { skin: SK.m1, hair: '#2b2018', style: 'slick', age: 49, shirt: '#e9e9e9', x: ['glasses', 'mustache'] },
      'Trooper Hank Ostrow': { skin: SK.l2, hair: '#5a4030', style: 'short', age: 38, shirt: '#3b4a5a', x: ['cap', 'collar'] },
      'Det. Walt Ostrow': { skin: SK.l2, hair: '#5a4030', style: 'short', age: 44, shirt: '#6b5a4a', x: ['tie', 'bags'] },
      'Tom Reyes': { skin: SK.m2, hair: '#1b1b1f', style: 'short', age: 30, shirt: '#8a6a2c', x: ['glasses'] },
      Jess: { skin: SK.d1, hair: '#1b1b1f', style: 'afro', f: 1, age: 19, shirt: '#6b7a3a' },
      'Ben Sato': { skin: SK.l2, hair: '#1b1b1f', style: 'short', age: 50, shirt: '#4a5a6b', x: ['cap'] },
      'Ice cream stand worker': { skin: SK.m1, hair: '#6b4a2a', style: 'ponytail', f: 1, age: 20, shirt: '#c2477e', x: ['cap'] },
      Rita: { skin: SK.m1, hair: '#2b2018', style: 'long', f: 1, age: 21, shirt: '#8a4fb0' },
      'Granger Heights neighbour': { skin: SK.l1, hair: '#bdbdbd', style: 'curly', f: 1, age: 68, shirt: '#c2477e' },
      'Kyle Benson': { skin: SK.l1, hair: '#c4a060', style: 'messy', age: 17, shirt: '#3b6ea8' }
    },
    b: {
      'Theo Barker': { skin: SK.d1, hair: '#1b1b1f', style: 'curlyShort', age: 26, shirt: '#2b4a6b', x: ['collar'] },
      'Dana Holt': { skin: SK.l2, hair: '#b8b8b8', style: 'bob', f: 1, age: 64, shirt: '#5a3a4a', x: ['glasses'] },
      'Rosa Lin': { skin: SK.l2, hair: '#e6e6e6', style: 'bob', f: 1, age: 82, shirt: '#3b4a6b', x: ['glasses'] },
      'Helen Cho': { skin: SK.l2, hair: '#9a9a9a', style: 'bob', f: 1, age: 66, shirt: '#2b9a9a' },
      'Dennis Ward': { skin: SK.l1, hair: '#bdbdbd', style: 'balding', age: 70, shirt: '#6b5a4a', x: ['stubble'] },
      'Mei Tan': { skin: SK.l2, hair: '#1b1b1f', style: 'ponytail', f: 1, age: 33, shirt: '#e3b341', x: ['glasses'] },
      'Gerald Marsh': { skin: SK.l1, hair: '#e0e0e0', style: 'thin', age: 74, shirt: '#7a6545', x: ['cardigan'] },
      'Frank Marsh': { skin: SK.l1, hair: '#c8c8c8', style: 'short', age: 70, shirt: '#3b4a5a', x: ['beard'] },
      'Raymond Ellis': { skin: SK.d2, hair: '#bdbdbd', style: 'short', age: 72, shirt: '#4c6b3c' },
      'Victor Hale': { skin: SK.l2, hair: '#9a9a9a', style: 'slick', age: 75, shirt: '#2b2b33', x: ['stubble'] },
      'Linda Marsh': { skin: SK.l1, hair: '#d0d0d0', style: 'curly', f: 1, age: 72, shirt: '#8a4fb0' },
      'DA Ana Reyes': { skin: SK.m1, hair: '#1b1b1f', style: 'bun', f: 1, age: 45, shirt: '#2b2b33', x: ['collar'] },
      'Dr. Ruth Okafor': { skin: SK.d2, hair: '#d0d0d0', style: 'short', f: 1, age: 78, shirt: '#e9e9e9', x: ['glasses'] },
      'Karen Whitlow': { skin: SK.l1, hair: '#a57a4a', style: 'long', f: 1, age: 62, shirt: '#2b9a9a' },
      'Owen Bright': { skin: SK.m1, hair: '#9a9a9a', style: 'short', age: 69, shirt: '#d9733b' },
      'Lucy Fenn': { skin: SK.l1, hair: '#c4a060', style: 'ponytail', f: 1, age: 44, shirt: '#c2477e' },
      'Michael Hayes, son of the 1984 victims': { skin: SK.l2, hair: '#5a4030', style: 'short', age: 49, shirt: '#3b4a5a' }
    }
  };
  function hash(s) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }
  function specFor(name, caseId) {
    const book = PEOPLE[caseId] || {};
    let sp = book[name] || PEOPLE.a[name] || PEOPLE.b[name];
    if (sp && sp.alias) sp = book[sp.alias];
    if (sp) return sp;
    const h = hash(name);
    const skins = Object.values(SK), hairs = ['#1b1b1f', '#4a3020', '#6b4a2a', '#a57a4a', '#9a9a9a'];
    return { skin: skins[h % skins.length], hair: hairs[(h >> 3) % hairs.length], style: ['short', 'long', 'bob', 'wavy'][(h >> 5) % 4], f: (h >> 7) % 2, age: 30 + (h % 40), shirt: ['#3b4a6b', '#6b5a4a', '#4c6b3c', '#5a3a4a'][(h >> 9) % 4] };
  }
  const MOODS = {
    calm: { brow: 'M-15 -6 q7 -3 12 0 M3 -6 q7 -3 12 0', mouth: 'M-8 16 q8 5 16 0' },
    relieved: { brow: 'M-15 -7 q7 -4 12 0 M3 -7 q7 -4 12 0', mouth: 'M-9 15 q9 7 18 0' },
    excited: { brow: 'M-15 -9 q7 -4 12 0 M3 -9 q7 -4 12 0', mouth: 'M-9 14 q9 9 18 0 Z' },
    composed: { brow: 'M-15 -6 l12 0 M3 -6 l12 0', mouth: 'M-7 16 q7 2 14 0' },
    guarded: { brow: 'M-15 -5 l12 1 M3 -4 l12 -1', mouth: 'M-7 17 l14 0' },
    flat: { brow: 'M-15 -5 l12 0 M3 -5 l12 0', mouth: 'M-7 17 l14 0' },
    nervous: { brow: 'M-15 -4 q6 -5 12 -3 M3 -7 q6 -2 12 3', mouth: 'M-8 18 q4 -3 8 0 q4 3 8 0' },
    hostile: { brow: 'M-15 -8 l12 4 M3 -4 l12 -4', mouth: 'M-8 19 q8 -5 16 0' }
  };
  function hairBack(sp) {
    const c = sp.hair;
    switch (sp.style) {
      case 'long': return `<path d="M-30 -6 Q-34 40 -24 58 L24 58 Q34 40 30 -6Z" fill="${c}"/>`;
      case 'curly': return `<g fill="${c}">${[-26, -14, 0, 14, 26].map((x) => `<circle cx="${x}" cy="${12 + Math.abs(x) * 0.4}" r="12"/>`).join('')}</g>`;
      case 'bob': return `<path d="M-30 -8 Q-32 26 -24 30 L24 30 Q32 26 30 -8Z" fill="${c}"/>`;
      case 'ponytail': return `<path d="M22 -10 Q44 6 34 40 Q30 20 18 6Z" fill="${c}"/>`;
      case 'bun': return `<circle cx="0" cy="-38" r="11" fill="${c}"/>`;
      case 'afro': return `<circle cx="0" cy="-8" r="38" fill="${c}"/>`;
      default: return '';
    }
  }
  function hairFront(sp) {
    const c = sp.hair;
    switch (sp.style) {
      case 'short': return `<path d="M-26 -10 Q-26 -36 0 -36 Q26 -36 26 -10 Q20 -22 0 -24 Q-18 -24 -26 -10Z" fill="${c}"/>`;
      case 'curlyShort': return `<g fill="${c}">${[-20, -10, 0, 10, 20].map((x) => `<circle cx="${x}" cy="${-26 - (2 - Math.abs(x) / 10) * 2}" r="8"/>`).join('')}</g>`;
      case 'messy': return `<path d="M-27 -8 L-24 -30 L-14 -24 L-8 -38 L2 -28 L12 -38 L16 -26 L28 -30 L26 -8 Q14 -20 0 -20 Q-14 -20 -27 -8Z" fill="${c}"/>`;
      case 'wavy': return `<path d="M-27 -6 Q-30 -34 -6 -37 Q20 -40 28 -18 Q30 -8 26 -4 Q22 -16 10 -18 Q14 -10 4 -12 Q-4 -22 -16 -16 Q-22 -12 -27 -6Z" fill="${c}"/>`;
      case 'slick': return `<path d="M-26 -10 Q-24 -36 4 -36 Q28 -34 26 -10 Q18 -26 -6 -26 Q-18 -24 -26 -10Z" fill="${c}"/><path d="M-10 -32 Q6 -30 20 -22" stroke="rgba(255,255,255,.25)" stroke-width="2" fill="none"/>`;
      case 'balding': return `<path d="M-27 -2 Q-28 -18 -22 -22 L-20 -6Z M27 -2 Q28 -18 22 -22 L20 -6Z" fill="${c}"/>`;
      case 'thin': return `<path d="M-26 -6 Q-26 -30 0 -32 Q26 -30 26 -6 Q16 -24 0 -24 Q-16 -24 -26 -6Z" fill="${c}" opacity=".8"/>`;
      case 'bob': case 'long': return `<path d="M-28 -2 Q-30 -36 0 -37 Q30 -36 28 -2 Q22 -22 6 -24 Q-2 -18 -14 -20 Q-24 -16 -28 -2Z" fill="${c}"/>`;
      case 'curly': return `<g fill="${c}">${[-22, -10, 2, 14, 24].map((x) => `<circle cx="${x}" cy="-26" r="10"/>`).join('')}</g>`;
      case 'ponytail': case 'bun': return `<path d="M-27 -6 Q-28 -36 0 -36 Q28 -36 27 -6 Q20 -24 0 -25 Q-20 -24 -27 -6Z" fill="${c}"/>`;
      case 'afro': return '';
      default: return '';
    }
  }
  ART.face = (name, mood, caseId) => {
    const sp = specFor(name, caseId || 'a');
    const m = MOODS[String(mood || 'calm').toLowerCase()] || MOODS.calm;
    const x = sp.x || [];
    const old = sp.age >= 60;
    const skinShade = 'rgba(0,0,0,.12)';
    let s = `<svg viewBox="0 0 100 100" width="100" height="100" xmlns="http://www.w3.org/2000/svg" class="face" aria-hidden="true"><g transform="translate(50 52)">`;
    // shoulders
    s += `<path d="M-42 50 Q-40 26 -14 22 L14 22 Q40 26 42 50Z" fill="${sp.shirt}"/>`;
    if (x.includes('cardigan')) s += `<path d="M-6 24 L0 50 L6 24" fill="#e9e1cf"/><circle cx="0" cy="36" r="1.6" fill="#3a2e25"/><circle cx="0" cy="44" r="1.6" fill="#3a2e25"/>`;
    if (x.includes('collar')) s += `<path d="M-10 22 L0 32 L10 22" fill="#f3ebdd"/>`;
    if (x.includes('tie')) s += `<path d="M-8 22 L0 30 L8 22" fill="#f3ebdd"/><path d="M-3 28 L3 28 L5 46 L0 50 L-5 46Z" fill="#8a2c2c"/>`;
    if (x.includes('star')) s += `<path d="M-22 32l2 4 4 .4-3 3 1 4-4-2.2-4 2.2 1-4-3-3 4-.4z" fill="#e3b341"/>`;
    // neck + hair back + head
    s += `<rect x="-8" y="10" width="16" height="16" fill="${sp.skin}"/><rect x="-8" y="10" width="16" height="6" fill="${skinShade}"/>`;
    s += hairBack(sp);
    s += `<ellipse cx="0" cy="-4" rx="${sp.f ? 23 : 25}" ry="30" fill="${sp.skin}"/>`;
    s += `<ellipse cx="-24" cy="-2" rx="4" ry="7" fill="${sp.skin}"/><ellipse cx="24" cy="-2" rx="4" ry="7" fill="${sp.skin}"/>`;
    s += `<path d="M10 -30 Q26 -20 24 10 Q20 24 6 26 Q18 10 10 -30Z" fill="${skinShade}"/>`; // shade (light from top left)
    // eyes, brows, nose, mouth
    const blink = `class="eye"`;
    s += `<g ${blink}><ellipse cx="-9" cy="0" rx="3" ry="${mood && /nervous/i.test(mood) ? 3.4 : 2.6}" fill="#1b1b1f"/><ellipse cx="9" cy="0" rx="3" ry="${mood && /nervous/i.test(mood) ? 3.4 : 2.6}" fill="#1b1b1f"/><circle cx="-8" cy="-1" r=".9" fill="#fff"/><circle cx="10" cy="-1" r=".9" fill="#fff"/></g>`;
    s += `<path d="${m.brow}" stroke="${old ? '#9a9a9a' : sp.hair}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M0 2 Q-3 10 1 11" stroke="rgba(0,0,0,.25)" stroke-width="1.6" fill="none"/>`;
    if (x.includes('bags') || old) s += `<path d="M-13 5 q4 2 8 0 M5 5 q4 2 8 0" stroke="rgba(0,0,0,.2)" stroke-width="1" fill="none"/>`;
    if (old) s += `<path d="M-14 -14 q6 -2 10 0 M4 -14 q6 -2 10 0 M-16 12 q-2 4 0 8 M16 12 q2 4 0 8" stroke="rgba(0,0,0,.15)" stroke-width="1" fill="none"/>`;
    const mouth = x.includes('smile') && /calm/i.test(mood || 'calm') ? MOODS.relieved.mouth : m.mouth;
    s += `<path d="${mouth}" stroke="#7a3b2c" stroke-width="2.4" fill="${/Z$/.test(mouth) ? '#7a3b2c' : 'none'}" stroke-linecap="round"/>`;
    if (x.includes('stubble')) s += `<path d="M-20 10 Q0 32 20 10 Q14 22 0 24 Q-14 22 -20 10Z" fill="rgba(0,0,0,.12)"/>`;
    if (x.includes('beard')) s += `<path d="M-22 6 Q-20 34 0 36 Q20 34 22 6 Q16 18 8 20 Q0 14 -8 20 Q-16 18 -22 6Z" fill="${sp.hair}"/>`;
    if (x.includes('mustache')) s += `<path d="M-11 11 Q-6 6 0 9 Q6 6 11 11 Q6 13 0 11 Q-6 13 -11 11Z" fill="${old || sp.age > 50 ? '#8a8a8a' : sp.hair}"/>`;
    s += hairFront(sp);
    if (x.includes('glasses')) s += `<g fill="none" stroke="#2b2b2b" stroke-width="1.8"><circle cx="-9" cy="0" r="7"/><circle cx="9" cy="0" r="7"/><path d="M-2 0 h4 M-16 -1 l-8 -3 M16 -1 l8 -3"/></g>`;
    if (x.includes('cap')) s += `<path d="M-27 -14 Q-26 -40 0 -40 Q26 -40 27 -14Z" fill="#2e3a5a"/><path d="M-28 -14 L34 -14 Q30 -6 -26 -10Z" fill="#1e2840"/><circle cx="0" cy="-26" r="3" fill="#e3b341"/>`;
    if (x.includes('hat')) s += `<ellipse cx="0" cy="-22" rx="40" ry="7" fill="#7a5a3a"/><path d="M-22 -22 Q-22 -48 0 -48 Q22 -48 22 -22Z" fill="#8a6a46"/><rect x="-22" y="-28" width="44" height="5" fill="#5a3c24"/>`;
    return s + '</g></svg>';
  };
})();
