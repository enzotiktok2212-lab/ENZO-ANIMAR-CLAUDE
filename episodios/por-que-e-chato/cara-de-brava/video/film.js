// THE FILM — camera, transitions, hook globe, maps, overlays and subtitles. Pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, L = globalThis.L, SC = globalThis.SC, S = globalThis.SCORE;
  const { clamp, lerp, ease } = U;
  const W = 1080, H = 1920, CX = 540, CY = 960;
  const shots = S.shots, HK = S.HK;
  const TAU = Math.PI * 2;

  // ---------- offscreen layers for transitions ----------
  let bufA = null, bufB = null;
  function buf(ctx, which) {
    const cw = ctx.canvas.width, ch = ctx.canvas.height;
    let b = which ? bufB : bufA;
    if (!b || b.width !== cw || b.height !== ch) { b = G.makeCanvas(cw, ch); if (which) bufB = b; else bufA = b; }
    const x = b.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cw, ch); x.setTransform(G.scale, 0, 0, G.scale, 0, 0);
    return [b, x];
  }

  // ---------- auto-framing: every shot centres its key subject and keeps it above the subtitles ----------
  // A dry run of the scene (identity camera) finds the keyed heads (L.person key / focusPt); the camera then puts
  // their centre at x = 540 and the head at a target height that clears the top overlays and the subtitle band.
  let aimCv = null;
  function aim(sh) {
    if (sh._aimed) return; sh._aimed = true;
    if (sh.scene === 'globe' || sh.scene === 'map' || sh.p.auto === false) return;
    if (!aimCv) aimCv = G.makeCanvas(64, 64);
    const x = aimCv.getContext('2d'); x.setTransform(G.scale, 0, 0, G.scale, 0, 0);
    const keep = globalThis.FOCUS; globalThis.FOCUS = [];
    const tm = (sh.t0 + sh.t1) / 2, p = Object.assign({ t0: sh.parentT0 }, sh.p);
    try { SC[sh.scene](x, tm, p); } catch (e) { /* drawing errors show up in the real frame */ }
    const F = globalThis.FOCUS; globalThis.FOCUS = keep;
    if (!F.length) return;
    const mx = F.reduce((a, f) => a + f.x, 0) / F.length, my = F.reduce((a, f) => a + f.y, 0) / F.length, r = Math.max(...F.map((f) => f.r));
    let z = sh.cam.z;
    const hasOv = (sh.ovs || []).length > 0;
    // the head may not be taller than the room between the overlay (or the pill) and the subtitles
    // camera moves zoom up to ~12% around the screen centre: keep the limits valid at the tightest moment
    const M = 1.12, topLim = CY + ((hasOv ? 665 : 335) - CY) / M, botLim = CY + (1330 - CY) / M;
    const maxZ = (botLim - topLim) / (2.55 * r * M);
    if (z > maxZ) z = maxZ;
    const R = r * z * M;
    let ty = Math.max(hasOv ? 900 : 840, topLim + 1.35 * R);
    if (ty + 1.2 * R > botLim) ty = botLim - 1.2 * R;
    const fr = sh.fr || [1, 0, 0];
    sh.cam = { x: mx + fr[1] * 0.35, y: my - (ty - CY) / z, z };
  }

  // ---------- camera ----------
  function camera(sh, t) {
    const d = sh.t1 - sh.t0, a = t - sh.t0, u = clamp(a / d);
    let { x, y, z } = sh.cam, rot = 0, ox = 0, oy = 0, persp = 0, blur = 0, vig = 0;
    switch (sh.move) {
      case 'punch': z *= 0.86 + 0.14 * ease.outExpo(clamp(a / 0.28)) + 0.025 * u; break;
      case 'slowIn': z *= 1 + 0.1 * u; vig = 1; break;
      case 'slowOut': z *= 1.12 - 0.1 * u; vig = 1; break;
      case 'fastOut': z *= 1 + 0.32 * (1 - ease.outExpo(clamp(a / 0.34))); break;
      case 'panL': ox = 70 * (1 - ease.outCubic(u)); z *= 1.04; break;
      case 'panR': ox = -70 * (1 - ease.outCubic(u)); z *= 1.04; break;
      case 'crane': oy = -110 * (1 - ease.outCubic(u)); z *= 1.04; break; // rises into place from below (never pushes the subject into the top cards)
      case 'dutch': rot = 0.075 - 0.04 * u; z *= 1.08 + 0.03 * u; break;
      case 'persp': persp = 0.55 * (1 - ease.outCubic(clamp(u * 1.5))); z *= 1.06; break;
      case 'whip': ox = 700 * (1 - ease.outExpo(clamp(a / 0.3))); blur = 14 * (1 - clamp(a / 0.22)); break;
      default: break;
    }
    return { x: x + ox, y: y + oy, z, rot, persp, blur, vig };
  }
  function applyCam(ctx, c) {
    ctx.translate(CX, CY);
    if (c.persp) { const k = Math.cos(c.persp); ctx.transform(k, Math.sin(c.persp) * 0.18, 0, 1, 0, 0); }
    ctx.rotate(c.rot); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y);
  }
  function vignette(ctx, a = 1) {
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = L.rg(ctx, CX, CY, 520, 1250, ['rgba(0,0,0,0)', 'rgba(0,0,0,0.42)']); ctx.fillRect(0, 0, W, H); ctx.restore();
  }

  // ---------- globe ----------
  const WORLD = GEO.world;
  function globe(ctx, t, cx, cy, R, lon0, lat0, o = {}) {
    const p0 = (lat0 * Math.PI) / 180, s0 = Math.sin(p0), c0 = Math.cos(p0);
    const proj = (lon, lat) => {
      const l = ((lon - lon0) * Math.PI) / 180, p = (lat * Math.PI) / 180;
      const cp = Math.cos(p), sp = Math.sin(p), cl = Math.cos(l);
      const cosc = s0 * sp + c0 * cp * cl;
      let x = cp * Math.sin(l), y = c0 * sp - s0 * cp * cl;
      if (cosc < 0) { const n = Math.hypot(x, y) || 1; x /= n; y /= n; }
      return [cx + x * R, cy - y * R, cosc];
    };
    // glow
    ctx.save(); ctx.fillStyle = L.rg(ctx, cx, cy, R * 0.9, R * 1.35, ['rgba(120,190,255,0.35)', 'rgba(120,190,255,0)']); ctx.fillRect(cx - R * 1.5, cy - R * 1.5, R * 3, R * 3); ctx.restore();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); L.fs(ctx, L.rg(ctx, cx - R * 0.35, cy - R * 0.4, R * 0.1, R * 1.1, ['#4FB3F2', '#1F76C9', '#0E4A8E']), 6);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
    // graticule
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 2;
    for (let lo = -180; lo < 180; lo += 30) { ctx.beginPath(); let pen = false; for (let la = -80; la <= 80; la += 5) { const q = proj(lo, la); if (q[2] < 0) { pen = false; continue; } if (pen) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); pen = true; } ctx.stroke(); }
    for (const name in WORLD) {
      if (name === 'Antarctica') continue;
      const isNK = name === S.COUNTRY.geo;
      for (const r of WORLD[name]) {
        let vis = false; const pts = [];
        for (let i = 0; i < r.length; i += 2) { const q = proj(r[i], r[i + 1]); if (q[2] > 0) vis = true; pts.push(q); }
        if (!vis) continue;
        ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath();
        let fill = '#7CC873';
        if (name === 'South Korea' || name === 'China' || name === 'Japan' || name === 'Russia') fill = o.dim ? '#A9C99A' : '#7CC873';
        ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = 'rgba(28,24,38,0.75)'; ctx.lineWidth = 2.2; ctx.stroke();
        if (isNK && o.flagK > 0) {
          ctx.save(); ctx.clip();
          const bb = pts.reduce((b, q) => [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[0]), Math.max(b[3], q[1])], [1e9, 1e9, -1e9, -1e9]);
          const wipe = bb[0] + (bb[2] - bb[0] + 20) * o.flagK;
          ctx.beginPath(); ctx.rect(bb[0] - 10, bb[1] - 10, wipe - bb[0] + 10, bb[3] - bb[1] + 20); ctx.clip();
          L.flagFlat(ctx, S.COUNTRY.flag, bb[0] - 10, bb[1] - 6, bb[2] - bb[0] + 20, bb[3] - bb[1] + 12, 0);
          ctx.restore();
          ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.strokeStyle = '#1C1826'; ctx.lineWidth = 3.5; ctx.stroke();
        }
      }
    }
    // shading
    ctx.fillStyle = L.rg(ctx, cx - R * 0.4, cy - R * 0.45, R * 0.2, R * 1.2, ['rgba(255,255,255,0.18)', 'rgba(255,255,255,0)', 'rgba(0,10,40,0.35)']); ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.restore();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = '#1C1826'; ctx.stroke();
    return proj;
  }
  function spaceBg(ctx, t) {
    ctx.fillStyle = L.lg(ctx, 0, 0, 0, H, ['#0A1A4A', '#14307A', '#0B1C52']); ctx.fillRect(-600, -600, W + 1200, H + 1200);
    for (let i = 0; i < 160; i++) { const x = -300 + L.h(1, i) * 1700, y = -300 + L.h(2, i) * 2500, r = 1 + 2.6 * L.h(3, i), tw = 0.45 + 0.55 * Math.abs(Math.sin(t * (1 + L.h(4, i) * 2) + i)); ctx.fillStyle = `rgba(255,255,255,${tw * 0.85})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  }
  function pin(ctx, x, y, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    L.shadow(ctx, 0, 4, 18, 0.3);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-30, -60, -58, -92, -58, -128); ctx.arc(0, -128, 58, Math.PI, 0); ctx.bezierCurveTo(58, -92, 30, -60, 0, 0); ctx.closePath();
    L.fs(ctx, L.lg(ctx, -58, 0, 58, 0, ['#FF6B5A', '#E1252B', '#A8141A']), 6);
    L.circ(ctx, 0, -128, 24, '#fff', 5);
    ctx.restore();
  }
  function titleTwo(ctx, a, b, y, t0, t) {
    const k = ease.outBack(clamp((t - t0) / 0.35), 2);
    ctx.save(); ctx.translate(CX, y); ctx.scale(k, k);
    // three lines like the Hawaii episode: ONDE VOCÊ VAI / NASCER / DESSA VEZ?
    const parts = a.split(' '), l1 = parts.slice(0, 3).join(' '), l2 = parts.slice(3).join(' ');
    L.text(ctx, l1, 0, -40, { size: 76, color: '#fff', sw: 18 });
    L.text(ctx, l2, 0, 52, { size: 76, color: '#fff', sw: 18 });
    L.text(ctx, b, 0, 150, { size: 84, color: '#FFD23F', sw: 20, maxW: 900 });
    ctx.restore();
  }
  function drawGlobeShot(ctx, t, sh) {
    spaceBg(ctx, t);
    const mode = sh.p.mode;
    let lon = HK.lon, scale = 1, flagK = 0, pinRot = 0;
    const cy = 1010, R = 390;
    if (mode === 'spin') {
      lon = S.spinLon(t);
      scale = t < 0.35 ? 0.55 + 0.45 * ease.outExpo(t / 0.35) : 1 + 0.06 * clamp((t - 0.35) / 2.4);
      // pin knocks on each tick
      const last = HK.ticks.filter((x) => x <= t).pop();
      if (last != null) pinRot = 0.16 * Math.exp(-(t - last) * 14) * Math.sin((t - last) * 40);
    } else if (mode === 'flag') {
      const a = t - sh.t0;
      scale = 1.06 + 2.6 * ease.inOutCubic(clamp(a / 0.55)) + 0.1 * a;
      flagK = clamp((t - HK.flagFill) / 0.45);
      pinRot = 0.25 * Math.exp(-a * 6) * Math.sin(a * 28);
    } else if (mode === 'outro') {
      const a = t - sh.t0;
      lon = HK.lon + 260 - a * 70; scale = 0.75 + 0.25 * ease.outExpo(clamp(a / 0.4));
    }
    const tipY = cy - R * Math.sin((20 * Math.PI) / 180) + 2;
    const fy = mode === 'flag' ? tipY + 30 : cy; // zoom around the country when it is chosen
    ctx.save(); ctx.translate(CX, fy); ctx.scale(scale, scale); ctx.translate(-CX, -fy);
    globe(ctx, t, CX, cy, R, lon, HK.lat - 20, { flagK });
    ctx.restore();
    const tipS = (tipY - fy) * scale + fy;
    pin(ctx, CX, tipS - (mode === 'flag' ? 26 * (scale - 1) : 0), pinRot);
    vignette(ctx, 0.9);
    if (mode === 'spin') titleTwo(ctx, 'ONDE VOCÊ VAI NASCER', 'DESSA VEZ?', 330, 0.05, t);
    if (mode === 'outro') {
      titleTwo(ctx, 'ONDE VOCÊ VAI NASCER', 'DA PRÓXIMA VEZ?', 330, sh.t0 + 0.05, t);
      // tiny sources line at the very bottom (as in the Hawaii episode)
      ctx.save(); ctx.font = `700 19px ${L.FONT}`; ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.textAlign = 'center';
      const words = ('Fontes: ' + S.SOURCES.join(' · ')).split(' '); let line = '', yy = 1790; const rows = [];
      words.forEach((w) => { const tt = line ? line + ' ' + w : w; if (ctx.measureText(tt).width > 900) { rows.push(line); line = w; } else line = tt; }); rows.push(line);
      rows.forEach((r, i) => ctx.fillText(r, CX, yy + i * 24)); ctx.restore();
    }
    if (mode === 'flag') {
      const k = ease.outBack(clamp((t - HK.name) / 0.35), 2.2);
      if (k > 0) {
        ctx.save(); ctx.translate(CX, 470); ctx.scale(k, k);
        L.flag(ctx, S.COUNTRY.flag, -130, -200, 260, 130, t, { lw: 5 });
        L.text(ctx, S.COUNTRY.label, 0, 50, { size: 84, color: '#fff', sw: 20 });
        ctx.restore();
      }
    }
  }

  // ---------- regional map (country / city) ----------
  const MAPC = [S.COUNTRY.geo, ...S.COUNTRY.neighbours.map((n) => n.geo)];
  function drawMapShot(ctx, t, sh, cam) {
    const mode = sh.p.mode, a = t - sh.t0;
    ctx.fillStyle = L.lg(ctx, 0, 0, 0, H, ['#6EC1EE', '#4AA6E0']); ctx.fillRect(-600, -600, W + 1200, H + 1200);
    for (let i = 0; i < 14; i++) L.line(ctx, [[-200, i * 160 + ((t * 20) % 160)], [1300, i * 160 + ((t * 20) % 160)]], 'rgba(255,255,255,0.06)', 3);
    // view: center lon/lat + scale k (px per degree)
    const CO = S.COUNTRY; let lon0 = CO.lon, lat0 = CO.lat, k = CO.k;
    if (mode === 'country') { const u = ease.outCubic(clamp(a / 0.9)); k = lerp(CO.k * 0.7, CO.k, u); }
    if (mode === 'city' || mode === 'city2') { const u = mode === 'city' ? ease.inOutCubic(clamp(a / 0.9)) : 1; lon0 = lerp(CO.lon, CO.city.lon, u); lat0 = lerp(CO.lat, CO.city.lat, u); k = lerp(CO.k, CO.city.k, u) * (mode === 'city2' ? 1 + 0.25 * ease.outExpo(clamp(a / 0.3)) + 0.03 * a : 1); }
    const cl = Math.cos((lat0 * Math.PI) / 180);
    const P = (lon, lat) => [CX + (lon - lon0) * k * cl, CY - (lat - lat0) * k];
    MAPC.forEach((name) => {
      const rings = GEO.world[name]; if (!rings) return;
      rings.forEach((r) => {
        ctx.beginPath(); for (let i = 0; i < r.length; i += 2) { const q = P(r[i], r[i + 1]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); } ctx.closePath();
        ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowOffsetY = 10; ctx.fillStyle = name === CO.geo ? '#E8473E' : '#E9E1CC'; ctx.fill(); ctx.restore();
        ctx.lineWidth = name === CO.geo ? 7 : 4; ctx.strokeStyle = '#1C1826'; ctx.lineJoin = 'round'; ctx.stroke();
      });
    });
    // neighbour labels
    const lab = (txt, lon, lat, size, col = '#6B6250') => { const q = P(lon, lat); ctx.save(); ctx.font = `900 ${size}px ${L.FONT}`; ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.globalAlpha = 0.75; ctx.fillText(txt, q[0], q[1]); ctx.restore(); };
    if (mode === 'country') { CO.neighbours.forEach((n) => n.label && lab(n.label, n.lon, n.lat, n.size || 46)); L.flag(ctx, CO.flag, CX - 90, 250, 180, 90, t, { lw: 4 }); L.text(ctx, CO.label, CX, 420, { size: 76, color: '#fff', sw: 18 }); }
    if (mode === 'city' || mode === 'city2') {
      const q = P(CO.city.lon, CO.city.lat);
      const pk = ease.outBack(clamp((t - (sh.p.cityT || S.cue(CO.city.line, CO.city.word) - 0.2)) / 0.3), 2.5);
      const pulse = 1 + 0.25 * Math.abs(Math.sin(t * 5));
      ctx.save(); ctx.globalAlpha = 0.35; L.circ(ctx, q[0], q[1], 40 * pulse, '#FFD23F', 0); ctx.restore();
      L.circ(ctx, q[0], q[1], 22, '#FFD23F', 6); L.star(ctx, q[0], q[1], 14, '#C8312F', 0);
      if (pk > 0) { ctx.save(); ctx.translate(q[0], q[1] - 110); ctx.scale(pk, pk); L.text(ctx, CO.city.label, 0, 0, { size: 92, color: '#FFD23F', sw: 20 }); ctx.restore(); }
    }
  }

  // ---------- overlays ----------
  function cardBox(ctx, x, y, w, h, fill = '#FFFFFF') {
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.3)'; L.rr(ctx, x + 8, y + 12, w, h, 26); ctx.fill(); ctx.restore();
    L.rr(ctx, x, y, w, h, 26); L.fs(ctx, fill, 7);
  }
  function fmtNum(v, dec, suffix) { const s = v.toFixed(dec).replace('.', ','); const [a, b] = s.split(','); return a.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (b ? ',' + b : '') + (suffix || ''); }
  function drawOverlay(ctx, o, t, sh, idx) {
    const a = t - o.t; if (a < 0 || t > o.until) return;
    const pop = ease.outBack(clamp(a / 0.32), 2.4);
    if (o.k === '__none__') {
    } else if (o.k === 'hook') {
      // the series title: a purple pill + the two-line question
      const k1 = ease.outBack(clamp(a / 0.35), 2.2), k2 = ease.outBack(clamp((a - 0.18) / 0.35), 2.2);
      ctx.save(); ctx.translate(CX, 380); ctx.scale(k1, k1); ctx.rotate(-0.02);
      L.text(ctx, 'POR QUE É CHATO', 0, 0, { size: 92, color: '#FFFFFF', sw: 20 });
      ctx.restore();
      ctx.save(); ctx.translate(CX, 500); ctx.scale(k2, k2); ctx.rotate(0.015);
      L.text(ctx, 'TER CARA DE BRAVA?', 0, 0, { size: 96, color: '#FFD23F', sw: 22, maxW: 980 });
      ctx.restore();
    } else if (o.k === 'say') {
      // speech bubble (dialogue), top band, tail pointing down to the speaker
      ctx.save(); ctx.translate(CX, 470); ctx.scale(pop, pop); ctx.rotate(Math.sin(t * 3) * 0.008);
      ctx.font = `900 62px ${L.FONT}`;
      const words = o.text.split(' '); const rows = []; let line = '';
      words.forEach((w) => { const tt = line ? line + ' ' + w : w; if (ctx.measureText(tt).width > 760) { rows.push(line); line = w; } else line = tt; }); rows.push(line);
      const bw = Math.min(900, Math.max(...rows.map((r) => ctx.measureText(r).width)) + 110), bh = rows.length * 76 + 70;
      ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.28)'; L.rr(ctx, -bw / 2 + 8, -bh / 2 + 12, bw, bh, 44); ctx.fill(); ctx.restore();
      L.poly(ctx, [[-30, bh / 2 - 6], [10, bh / 2 + 70], [40, bh / 2 - 6]]); L.fs(ctx, '#FFFFFF', 7);
      L.rr(ctx, -bw / 2, -bh / 2, bw, bh, 44); L.fs(ctx, '#FFFFFF', 7);
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-26, bh / 2 - 12, 62, 16);
      rows.forEach((r, i) => L.text(ctx, r, 0, -((rows.length - 1) * 76) / 2 + i * 76 + 4, { size: 62, color: '#1C1826', stroke: null, shadow: false }));
      ctx.restore();
    } else if (o.k === 'note') {
      // the note from school about her "attitude"
      ctx.save(); ctx.translate(CX, 500); ctx.scale(pop, pop); ctx.rotate(-0.05);
      cardBox(ctx, -380, -190, 760, 380, '#FFFDF2');
      for (let i = 0; i < 5; i++) L.line(ctx, [[-330, -70 + i * 56], [330, -70 + i * 56]], 'rgba(90,140,200,0.35)', 3);
      L.line(ctx, [[-300, -180], [-300, 180]], 'rgba(230,80,80,0.5)', 3);
      L.circ(ctx, -340, -150, 18, '#E53935', 4);
      L.text(ctx, 'BILHETE DA ESCOLA', 0, -120, { size: 42, color: '#7A7468', stroke: null, shadow: false });
      L.text(ctx, 'Sobre a', 0, -20, { size: 70, color: '#1C1826', stroke: null, shadow: false });
      const k = clamp((a - 0.3) / 0.25);
      L.text(ctx, 'ATITUDE', 0, 80, { size: 104, color: '#E53935', stroke: null, shadow: false });
      if (k > 0) { ctx.save(); ctx.beginPath(); ctx.moveTo(-200, 140); ctx.lineTo(-200 + 400 * k, 132); ctx.lineWidth = 9; ctx.strokeStyle = '#E53935'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }
      ctx.restore();
    } else if (o.k === 'cal') {
      // a month of lunches alone: the days get crossed out
      ctx.save(); ctx.translate(CX, 480); ctx.scale(pop, pop); ctx.rotate(0.03);
      cardBox(ctx, -330, -200, 660, 400, '#FFFFFF');
      L.rr(ctx, -330, -200, 660, 100, 26); L.fs(ctx, '#3D7DD8', 7);
      L.text(ctx, '1 MÊS', 0, -150, { size: 66, color: '#FFFFFF', sw: 14 });
      const n = Math.floor(clamp((a - 0.1) / 0.6) * 20);
      for (let i = 0; i < 20; i++) { const x = -255 + (i % 5) * 128, y = -55 + Math.floor(i / 5) * 72; L.rr(ctx, x - 44, y - 26, 88, 54, 10); L.fs(ctx, '#F1F3F6', 3); if (i < n) { L.line(ctx, [[x - 22, y - 14], [x + 22, y + 16]], '#E53935', 9); L.line(ctx, [[x + 22, y - 14], [x - 22, y + 16]], '#E53935', 9); } }
      ctx.restore();
    } else if (o.k === 'comment') {
      // a TikTok-like comment box asking for her name
      ctx.save(); ctx.translate(CX, 500); ctx.scale(pop, pop);
      cardBox(ctx, -440, -120, 880, 240, '#FFFFFF');
      L.circ(ctx, -340, -10, 58, '#7B3FE4', 5);
      L.line(ctx, [[-370, -26], [-352, -16]], '#FFFFFF', 7); L.line(ctx, [[-310, -26], [-328, -16]], '#FFFFFF', 7);
      L.circ(ctx, -358, 0, 7, '#FFFFFF', 0); L.circ(ctx, -322, 0, 7, '#FFFFFF', 0);
      L.text(ctx, 'Comenta o nome dela', 60, -40, { size: 54, color: '#1C1826', stroke: null, shadow: false, maxW: 600 });
      const typed = '@' + 'brava_mas_feliz'.slice(0, Math.floor(clamp((a - 0.25) / 0.8) * 15)) + (Math.floor(t * 3) % 2 ? '|' : '');
      L.rr(ctx, -230, 10, 600, 76, 38); L.fs(ctx, '#F1F3F6', 3);
      L.text(ctx, typed, 70, 50, { size: 44, color: '#FE2C55', stroke: null, shadow: false, weight: 900, maxW: 560 });
      ctx.restore();
    } else if (o.k === 'card') {
      let bigTxt = o.big;
      if (o.count) { const v = lerp(o.count[0], o.count[1], ease.outCubic(clamp(a / 0.6))); bigTxt = a < 0.6 ? fmtNum(v, o.dec || 0, o.suffix) : o.big; }
      const y = 470;
      ctx.save(); ctx.translate(CX, y); ctx.scale(pop, pop); ctx.rotate(-0.02);
      const bw = Math.max(620, Math.min(940, L.measure(ctx, o.big, 118) + 120));
      cardBox(ctx, -bw / 2, -150, bw, 330, '#FFFDF6');
      L.text(ctx, bigTxt, 0, -60, { size: 118, color: o.color || '#FF8A1F', sw: 22, maxW: bw - 60 });
      ctx.save(); ctx.font = `900 46px ${L.FONT}`; ctx.fillStyle = '#1C1826'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const words = o.desc.split(' '); let line = '', ys = 50; const lines = [];
      words.forEach((w) => { const tt = line ? line + ' ' + w : w; if (ctx.measureText(tt).width > bw - 80) { lines.push(line); line = w; } else line = tt; }); lines.push(line);
      if (lines.length > 1) ys = 30; lines.forEach((l, i) => ctx.fillText(l, 0, ys + i * 52));
      ctx.font = `700 26px ${L.FONT}`; ctx.fillStyle = '#7A7468'; ctx.fillText(o.src, 0, 140);
      ctx.restore(); ctx.restore();
    } else if (o.k === 'ticket') {
      // "BILHETE PRA VIDA": the series' opening probability card (Hawaii model)
      ctx.save(); ctx.translate(CX, 520); ctx.scale(pop, pop); ctx.rotate(-0.025);
      cardBox(ctx, -380, -230, 760, 470, '#FFFDF6');
      L.text(ctx, 'BILHETE PRA VIDA', 0, -180, { size: 34, color: '#7A7468', stroke: null, shadow: false });
      ctx.save(); ctx.setLineDash([12, 10]); L.line(ctx, [[-330, -148], [330, -148]], '#B9AFA0', 3); ctx.restore();
      L.text(ctx, o.place, 0, -100, { size: 52, color: '#1C1826', stroke: null, shadow: false, maxW: 680 });
      L.text(ctx, o.gender || 'menino', 0, -50, { size: 36, color: '#E8473E', stroke: null, shadow: false, weight: 700 });
      L.text(ctx, o.big, 0, 40, { size: 118, color: '#E8473E', sw: 14, stroke: '#1C1826', shadow: false, maxW: 680 });
      L.text(ctx, o.desc, 0, 130, { size: 38, color: '#1C1826', stroke: null, shadow: false, maxW: 680 });
      L.text(ctx, o.src, 0, 185, { size: 24, color: '#8A8478', stroke: null, shadow: false, weight: 700, maxW: 680 });
      ctx.restore();
    } else if (o.k === 'label') {
      // ages and local words: yellow outlined text in the top band (Hawaii model)
      const x = o.x ?? 270, y = o.y ?? 400;
      ctx.save(); ctx.translate(x, y); ctx.scale(pop, pop); ctx.rotate(-0.03);
      L.text(ctx, o.text, 0, 0, { size: o.size || 84, color: '#FFD23F', sw: 18 });
      ctx.restore();
    } else if (o.k === 'tag') {
      const y = o.y || (o.y2 ? 560 : 420);
      ctx.save(); ctx.translate(CX, y); ctx.scale(pop, pop);
      const tw = L.measure(ctx, o.text, 70) + (o.flag ? 160 : 90);
      L.rr(ctx, -tw / 2, -56, tw, 112, 56); L.fs(ctx, '#1C1826', 0);
      L.rr(ctx, -tw / 2, -62, tw, 112, 56); L.fs(ctx, o.bg || '#FFFFFF', 6);
      let tx = 0;
      if (o.flag) { L.flagFlat(ctx, o.flag, -tw / 2 + 30, -32, 84, 56, 4); tx = 50; }
      L.text(ctx, o.text, tx, -6, { size: 70, color: o.color && o.color !== '#FFD84A' ? o.color : '#1C1826', stroke: o.color === '#FFD84A' ? '#1C1826' : null, sw: 12, shadow: false });
      if (o.color === '#FFD84A') L.text(ctx, o.text, tx, -6, { size: 70, color: '#FFD84A', sw: 14, shadow: false });
      ctx.restore();
    } else if (o.k === 'gloss') {
      ctx.save(); ctx.translate(CX, 440); ctx.scale(pop, pop); ctx.rotate(0.015);
      cardBox(ctx, -440, -120, 880, 240, '#FFD23F');
      L.flagFlat(ctx, S.COUNTRY.flag, -400, -88, 120, 60, 4);
      ctx.save(); ctx.font = `900 74px ${L.FONT}`; ctx.fillStyle = '#1C1826'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const wt = Math.min(1, 560 / ctx.measureText(o.word).width); ctx.font = `900 ${74 * wt}px ${L.FONT}`; ctx.fillText(o.word, -260, -56); ctx.restore();
      ctx.save(); ctx.font = `900 48px ${L.FONT}`; ctx.fillStyle = '#3A2E10'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const m = '= ' + o.mean; const k2 = Math.min(1, 800 / ctx.measureText(m).width); ctx.font = `900 ${48 * k2}px ${L.FONT}`; ctx.fillText(m, 0, 50); ctx.restore();
      ctx.restore();
    } else if (o.k === 'big') {
      const n = o.lines.length;
      const y0 = 470 - (n - 1) * 55;
      if (o.trophy || o.clock) {
        ctx.save(); ctx.translate(CX, y0 + n * 110 + 70); ctx.scale(pop, pop);
        if (o.trophy) { L.poly(ctx, [[-60, -70], [60, -70], [40, 0], [-40, 0]]); L.fs(ctx, '#F2B92E', 5); L.box(ctx, -12, 0, 24, 30, '#F2B92E', 4); L.box(ctx, -40, 30, 80, 20, '#8A5E3A', 4, 4); }
        else { L.circ(ctx, 0, -10, 60, '#fff', 6); L.line(ctx, [[0, -10], [0, -46]], '#1C1826', 7); L.line(ctx, [[0, -10], [26, 4]], '#1C1826', 7); }
        ctx.restore();
      }
      o.lines.forEach((ln, i) => {
        const k = ease.outBack(clamp((a - i * 0.12) / 0.3), 2.6);
        if (k <= 0) return;
        ctx.save(); ctx.translate(CX, y0 + i * 112); ctx.scale(k, k);
        if (o.style === 'happy') {
          // bouncy rainbow letters
          ctx.font = `900 98px ${L.FONT}`; const tw = ctx.measureText(ln).width; let x = -tw / 2;
          const cols = ['#FF5A5A', '#FFA62B', '#FFD93D', '#4CD964', '#38B6FF', '#B57BFF'];
          [...ln].forEach((ch, j) => { const cw = L.measure(ctx, ch, 98); const bob = Math.sin(t * 9 + j * 0.7 + i) * 10; L.text(ctx, ch, x + cw / 2, bob, { size: 98, color: cols[(j + i) % cols.length], sw: 18 }); x += cw; });
        } else {
          const col = o.style === 'party' ? '#FFD23F' : '#FFD23F';
          L.text(ctx, ln, 0, 0, { size: n > 2 ? 86 : 104, color: i % 2 && o.style !== 'party' ? '#FFFFFF' : col, sw: 20, maxW: 980 });
        }
        ctx.restore();
      });
      if (o.style === 'happy') { const k = ease.outBack(clamp((a - 0.5) / 0.3), 3); ctx.save(); ctx.translate(CX + Math.sin(t * 3) * 6, y0 + n * 112 + 30); ctx.scale(k, k); L.circ(ctx, 0, 0, 62, '#FFD93D', 6); L.circ(ctx, -22, -14, 8, '#1C1826', 0); L.circ(ctx, 22, -14, 8, '#1C1826', 0); ctx.beginPath(); ctx.arc(0, 4, 32, 0.15 * Math.PI, 0.85 * Math.PI); ctx.lineWidth = 7; ctx.strokeStyle = '#1C1826'; ctx.stroke(); ctx.restore(); }
    } else if (o.k === 'stamp') {
      const k = clamp(a / 0.16);
      ctx.save(); ctx.translate(CX, 520); ctx.rotate(-0.18); const s = 2.4 - 1.4 * ease.outCubic(k); ctx.scale(s, s); ctx.globalAlpha = k;
      ctx.strokeStyle = '#E1252B'; ctx.lineWidth = 12; L.rr(ctx, -300, -80, 600, 160, 18); ctx.stroke();
      L.text(ctx, o.text, 0, 6, { size: 110, color: '#E1252B', sw: 14, stroke: '#fff', shadow: false });
      ctx.restore();
    } else if (o.k === 'mark') {
      ctx.save(); ctx.translate(CX, 600); ctx.scale(pop, pop);
      const col = o.ok ? '#2FB35A' : '#E1252B';
      L.circ(ctx, 0, -40, 90, col, 7);
      if (o.ok) L.line(ctx, [[-40, -40], [-10, -8], [44, -80]], '#fff', 18); else { L.line(ctx, [[-36, -76], [36, -4]], '#fff', 18); L.line(ctx, [[36, -76], [-36, -4]], '#fff', 18); }
      L.text(ctx, o.text, 0, 110, { size: 72, color: o.ok ? '#7CFF9A' : '#FF6B5A', sw: 18 });
      ctx.restore();
    } else if (o.k === 'bubble') {
      ctx.save(); ctx.translate(CX - 60, 520); ctx.scale(pop, pop); ctx.rotate(Math.sin(t * 20) * 0.03);
      ctx.beginPath(); ctx.ellipse(0, 0, 300, 130, 0, 0, TAU); L.fs(ctx, '#fff', 7);
      L.poly(ctx, [[-120, 100], [-200, 230], [-30, 120]]); L.fs(ctx, '#fff', 0);
      L.line(ctx, [[-120, 106], [-200, 230], [-40, 122]], '#1C1826', 7);
      L.text(ctx, o.text, 0, 0, { size: 96, color: '#E1252B', sw: 16, stroke: '#1C1826', shadow: false });
      ctx.restore();
    } else if (o.k === 'icon') {
      const x = CX + (o.slot - 1) * 300, y = 470;
      ctx.save(); ctx.translate(x, y); ctx.scale(pop, pop);
      L.circ(ctx, 0, 0, 120, '#fff', 7);
      if (o.icon === 'web') { L.circ(ctx, 0, 0, 70, '#5FB3EE', 6); L.line(ctx, [[-70, 0], [70, 0]], '#1C1826', 5); ctx.beginPath(); ctx.ellipse(0, 0, 30, 70, 0, 0, TAU); ctx.lineWidth = 5; ctx.strokeStyle = '#1C1826'; ctx.stroke(); }
      else if (o.icon === 'film') { L.box(ctx, -70, -50, 140, 100, '#2A2A33', 5, 10); for (let i = 0; i < 4; i++) { L.box(ctx, -60 + i * 34, -42, 20, 14, '#fff', 0); L.box(ctx, -60 + i * 34, 28, 20, 14, '#fff', 0); } L.poly(ctx, [[-14, -20], [24, 0], [-14, 20]]); L.fs(ctx, '#FFD23F', 3); }
      else { ctx.save(); ctx.rotate(-0.6); L.poly(ctx, [[0, -80], [14, -40], [14, 10], [70, 40], [70, 56], [14, 36], [12, 66], [30, 80], [30, 90], [0, 82], [-30, 90], [-30, 80], [-12, 66], [-14, 36], [-70, 56], [-70, 40], [-14, 10], [-14, -40]]); L.fs(ctx, '#5FB3EE', 5); ctx.restore(); }
      const kx = clamp((a - 0.22) / 0.15);
      if (kx > 0) { ctx.globalAlpha = kx; ctx.beginPath(); ctx.arc(0, 0, 112, 0, TAU); ctx.lineWidth = 18; ctx.strokeStyle = '#E1252B'; ctx.stroke(); L.line(ctx, [[-78, -78], [78, 78]], '#E1252B', 18); }
      ctx.restore();
    }
  }

  // ---------- one shot (scene + camera + overlays) ----------
  function drawShot(ctx, sh, t) {
    ctx.save();
    if (sh.scene === 'globe') { drawGlobeShot(ctx, t, sh); ctx.restore(); return; }
    aim(sh);
    const c = camera(sh, t);
    
    ctx.save();
    if (sh.scene === 'map') { const z = c.z / (sh.cam.z || 1); ctx.translate(CX, CY); ctx.rotate(c.rot); ctx.scale(z, z); ctx.translate(-CX - (c.x - sh.cam.x), -CY - (c.y - sh.cam.y)); drawMapShot(ctx, t, sh, c); }
    else {
      applyCam(ctx, c);
      const p = Object.assign({ t0: sh.parentT0 }, sh.p);
      if (sh.p.markT != null) p.t0 = sh.p.markT;
      if (sh.p.stampT != null) p.t0 = sh.p.stampT;
      if (sh.scene === 'folder' && sh.p.mark === 0 && sh.p.markT == null) p.t0 = sh.t0 - 1;
      SC[sh.scene](ctx, t, p);
    }
    ctx.restore();
    ctx.filter = 'none';
    if (c.vig) vignette(ctx, 0.85);
    else vignette(ctx, 0.35);
    // overlays of this run (screen space)
    (sh.ovs || []).forEach((o, i) => { if (t < sh.runEnd + 0.01) drawOverlay(ctx, o, t, sh, i); });
    ctx.restore();
  }

  // ---------- transitions ----------
  function composite(ctx, type, k, A, B, t) {
    // k: 0..1 progress across the transition; A = outgoing canvas, B = incoming
    const dw = W, dh = H;
    const draw = (img, alpha = 1) => { ctx.save(); ctx.globalAlpha = alpha; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(img, 0, 0); ctx.restore(); };
    const drawT = (img, fn, alpha = 1, filter) => { ctx.save(); fn(); ctx.globalAlpha = alpha; if (filter) ctx.filter = filter; ctx.drawImage(img, 0, 0, dw, dh); ctx.restore(); };
    switch (type) {
      case 'whip': {
        const e = ease.inOutCubic(k), off = e * W * 1.1, b = 22 * Math.sin(Math.PI * k);
        drawT(A, () => ctx.translate(-off, 0), 1);
        drawT(B, () => ctx.translate(W * 1.1 - off, 0), 1);
        break;
      }
      case 'iris': {
        const r = k < 0.5 ? (1 - ease.inCubic(k * 2)) * 1200 : ease.outCubic((k - 0.5) * 2) * 1200;
        ctx.save(); ctx.fillStyle = '#0B0B14'; ctx.fillRect(0, 0, W, H); ctx.beginPath(); ctx.arc(CX, CY, Math.max(1, r), 0, TAU); ctx.clip(); ctx.drawImage(k < 0.5 ? A : B, 0, 0, dw, dh); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.arc(CX, CY, Math.max(1, r), 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = '#FFD23F'; ctx.stroke(); ctx.restore();
        break;
      }
      case 'push': {
        const za = 1 + 0.7 * ease.inCubic(k), zb = 0.6 + 0.4 * ease.outCubic(k);
        drawT(A, () => { ctx.translate(CX, CY); ctx.scale(za, za); ctx.translate(-CX, -CY); }, 1 - k);
        drawT(B, () => { ctx.translate(CX, CY); ctx.scale(zb, zb); ctx.translate(-CX, -CY); }, k);
        break;
      }
      case 'slideUp': {
        const e = ease.inOutCubic(k);
        drawT(A, () => ctx.translate(0, -e * H), 1);
        drawT(B, () => ctx.translate(0, H - e * H), 1);
        break;
      }
      case 'spin': {
        if (k < 0.5) { const u = ease.inCubic(k * 2); drawT(A, () => { ctx.translate(CX, CY); ctx.rotate(u * 1.4); ctx.scale(1 - 0.6 * u, 1 - 0.6 * u); ctx.translate(-CX, -CY); }, 1); }
        else { const u = 1 - ease.outCubic((k - 0.5) * 2); drawT(B, () => { ctx.translate(CX, CY); ctx.rotate(-u * 1.4); ctx.scale(1 + 0.6 * u, 1 + 0.6 * u); ctx.translate(-CX, -CY); }, 1); }
        break;
      }
      case 'flash': {
        drawT(k < 0.5 ? A : B, () => {}, 1);
        const f = 1 - Math.abs(k - 0.5) * 2; ctx.save(); ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, W, H); ctx.restore();
        break;
      }
      case 'slide': {
        const e = ease.inOutCubic(k);
        drawT(A, () => ctx.translate(-e * W * 0.35, 0), 1 - 0.4 * e);
        drawT(B, () => { ctx.translate(W - e * W, 0); }, 1);
        ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(W - e * W - 24, 0, 24, H); ctx.restore();
        break;
      }
      case 'bounce': {
        if (k < 0.4) { const u = ease.inCubic(k / 0.4); drawT(A, () => { ctx.translate(CX, CY); ctx.scale(1 - 0.25 * u, 1 - 0.25 * u); ctx.translate(-CX, -CY); }, 1 - u * 0.6); }
        else { const u = (k - 0.4) / 0.6, z = 1.35 - 0.35 * ease.outBack(u, 3); ctx.save(); ctx.fillStyle = '#0B0B14'; ctx.fillRect(0, 0, W, H); ctx.restore(); drawT(B, () => { ctx.translate(CX, CY); ctx.scale(z, z); ctx.translate(-CX, -CY); }, 1); }
        break;
      }
      case 'clouds': {
        drawT(k < 0.5 ? A : B, () => {}, 1);
        const c = Math.sin(Math.PI * k);
        for (let i = 0; i < 26; i++) {
          const yy = -200 + L.h(7, i) * 2300, side = i % 2 ? 1 : -1;
          const x = CX + side * (1 - c) * 1400 + (L.h(8, i) - 0.5) * 700 + (k - 0.5) * 900 * side;
          L.cloud(ctx, x - 120, yy, 2.2 + L.h(9, i) * 2.2, Math.min(1, c * 1.6));
        }
        ctx.save(); ctx.fillStyle = `rgba(255,255,255,${Math.max(0, c * 1.6 - 0.75)})`; ctx.fillRect(0, 0, W, H); ctx.restore();
        break;
      }
      default: drawT(k < 0.5 ? A : B, () => {}, 1);
    }
  }

  // ---------- subtitles ----------
  function subtitles(ctx, t) {
    const sb = S.subs.find((s) => t >= s.t - 0.02 && t < s.hold);
    if (!sb) return;
    const size = 66, y = 1450; // Hawaii (the model episode): lower and a bit smaller
    ctx.save(); ctx.font = `900 ${size}px ${L.FONT}`;
    const vis = sb.words.filter((w) => t >= w.t - 0.02);
    const gap = 36; const ws = vis.map((w) => ctx.measureText(w.w.toUpperCase()).width);
    let total = ws.reduce((a, b) => a + b, 0) + gap * (vis.length - 1);
    const sc = Math.min(1, 980 / total);
    let x = CX - (total * sc) / 2;
    vis.forEach((w, i) => {
      const k = ease.outBack(clamp((t - w.t) / 0.16), 3);
      const cw = ws[i] * sc;
      ctx.save(); ctx.translate(x + cw / 2, y); ctx.scale(k * sc, k * sc);
      L.text(ctx, w.w.toUpperCase(), 0, 0, { size, color: w.key ? '#FFD23F' : '#FFFFFF', sw: 20 });
      ctx.restore();
      x += cw + gap * sc;
    });
    ctx.restore();
  }

  // ---------- main ----------
  function shotAt(t) { let lo = 0, hi = shots.length - 1; while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (shots[mid].t0 <= t) lo = mid; else hi = mid - 1; } return lo; }
  function pill(ctx, t) {
    if (t < S.lines[0].end + 0.35) return;
    ctx.save(); ctx.translate(CX, 250);
    const w = L.measure(ctx, 'POR QUE É CHATO…', 40) + 70;
    L.rr(ctx, -w / 2, -34, w, 68, 34); L.fs(ctx, L.lg(ctx, -w / 2, 0, w / 2, 0, ['#8E44EC', '#6A2FD0']), 5);
    L.text(ctx, 'POR QUE É CHATO…', 0, 2, { size: 40, color: '#FFFFFF', stroke: null, shadow: false });
    ctx.restore();
  }
  function draw(ctx, t) {
    globalThis.FOCUS = [];
    const i = shotAt(t), sh = shots[i];
    const nx = shots[i + 1];
    // transition window: [cut - td/2, cut + td/2]
    let trans = null;
    if (sh.td && t < sh.t0 + sh.td / 2 && i > 0) trans = { from: shots[i - 1], to: sh, k: (t - (sh.t0 - sh.td / 2)) / sh.td };
    else if (nx && nx.td && t >= nx.t0 - nx.td / 2) trans = { from: sh, to: nx, k: (t - (nx.t0 - nx.td / 2)) / nx.td };
    if (trans) {
      const [A, ax] = buf(ctx, 0), [B, bx] = buf(ctx, 1);
      drawShot(ax, trans.from, t); drawShot(bx, trans.to, t);
      composite(ctx, trans.to.trans, clamp(trans.k), A, B, t);
    } else drawShot(ctx, sh, t);
    pill(ctx, t);
    if (t > S.lines[0].end + 0.1) subtitles(ctx, t);
  }
  globalThis.SHOT_AT = (t) => shots[shotAt(t)];

  globalThis.CAST = {};
  Studio.film({
    post: { paper: 0, vignette: 0, grain: 0.02 },
    fadeOut: 0,
    async init() {
      await Studio.loadFont('InterX', 'assets/inter-latin-900-normal.woff2', '900');
      await Studio.loadFont('InterX', 'assets/inter-latin-ext-900-normal.woff2', '900');
    },
    draw,
  });
})();
