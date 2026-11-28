// LIB — vector helpers, flags, nature, characters and props (crisp 2D vector look with dark outlines).
(function () {
  const U = globalThis.U, G = globalThis.G;
  const L = {};
  const OL = (L.OL = '#1C1826');
  const TAU = Math.PI * 2;
  L.FONT = '"InterX", "Inter", "WenQuanYi Zen Hei", sans-serif';
  L.KFONT = '"WenQuanYi Zen Hei", "InterX", sans-serif';
  const h = (...a) => U.hash(...a);
  L.h = h;

  // ---------- basic shapes ----------
  L.rr = (ctx, x, y, w, hh, r) => {
    r = Math.min(r, w / 2, hh / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + hh, r); ctx.arcTo(x + w, y + hh, x, y + hh, r);
    ctx.arcTo(x, y + hh, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  };
  L.poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
  L.fs = (ctx, fill, lw = 4, stroke = OL) => {
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
  };
  L.box = (ctx, x, y, w, hh, fill, lw = 4, r = 0) => { if (r) L.rr(ctx, x, y, w, hh, r); else { ctx.beginPath(); ctx.rect(x, y, w, hh); } L.fs(ctx, fill, lw); };
  L.circ = (ctx, x, y, r, fill, lw = 4) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); L.fs(ctx, fill, lw); };
  L.ell = (ctx, x, y, rx, ry, fill, lw = 4, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); L.fs(ctx, fill, lw); };
  L.lg = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => g.addColorStop(Array.isArray(s) ? s[0] : i / (stops.length - 1), Array.isArray(s) ? s[1] : s)); return g; };
  L.rg = (ctx, x, y, r0, r1, stops) => { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); stops.forEach((s, i) => g.addColorStop(Array.isArray(s) ? s[0] : i / (stops.length - 1), Array.isArray(s) ? s[1] : s)); return g; };
  L.line = (ctx, pts, color = OL, lw = 4) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); };
  L.shade = (hex, k) => G.tint(hex, k);
  // soft drop shadow ellipse
  L.shadow = (ctx, x, y, rx, a = 0.22) => { ctx.save(); ctx.fillStyle = `rgba(20,15,30,${a})`; ctx.beginPath(); ctx.ellipse(x, y, rx, rx * 0.22, 0, 0, TAU); ctx.fill(); ctx.restore(); };

  // ---------- text with thick outline ----------
  L.text = (ctx, str, x, y, o = {}) => {
    const size = o.size || 60;
    ctx.save();
    ctx.font = `${o.weight || 900} ${size}px ${o.font || L.FONT}`;
    ctx.textAlign = o.align || 'center';
    ctx.textBaseline = o.base || 'middle';
    if (o.alpha != null) ctx.globalAlpha *= o.alpha;
    if (o.maxW) { const w = ctx.measureText(str).width; if (w > o.maxW) { const k = o.maxW / w; ctx.font = `${o.weight || 900} ${size * k}px ${o.font || L.FONT}`; } }
    if (o.shadow !== false && o.stroke !== null) { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = (o.sw ?? size * 0.2); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineJoin = 'round'; ctx.strokeText(str, x, y + size * 0.07); }
    if (o.stroke !== null) { ctx.lineWidth = o.sw ?? size * 0.2; ctx.strokeStyle = o.stroke || '#111'; ctx.lineJoin = 'round'; ctx.miterLimit = 2; ctx.strokeText(str, x, y); }
    ctx.fillStyle = o.color || '#fff';
    ctx.fillText(str, x, y);
    ctx.restore();
  };
  L.measure = (ctx, str, size, weight = 900, font = L.FONT) => { ctx.save(); ctx.font = `${weight} ${size}px ${font}`; const w = ctx.measureText(str).width; ctx.restore(); return w; };
  // Korean text for signs
  L.ktext = (ctx, str, x, y, size, color = '#fff', o = {}) => {
    ctx.save(); ctx.font = `bold ${size}px ${L.KFONT}`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = color;
    if (o.vertical) { [...str].forEach((c, i) => ctx.fillText(c, x, y + i * size * 1.05)); } else ctx.fillText(str, x, y);
    ctx.restore();
  };

  // ---------- flags (drawn flat into a cache, then waved by strips) ----------
  const flagCache = {};
  function flatFlag(kind, w, hh) {
    const key = kind + w + 'x' + hh;
    if (flagCache[key]) return flagCache[key];
    const c = G.makeCanvas(w, hh), x = c.getContext('2d');
    if (kind === 'nk') {
      x.fillStyle = '#024FA2'; x.fillRect(0, 0, w, hh);
      x.fillStyle = '#fff'; x.fillRect(0, hh * 0.1667, w, hh * 0.6666);
      x.fillStyle = '#ED1C27'; x.fillRect(0, hh * 0.2, w, hh * 0.6);
      const cx = w * 0.36, cy = hh / 2, r = hh * 0.235;
      x.fillStyle = '#fff'; x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.fill();
      starPath(x, cx, cy, r * 0.97, r * 0.38); x.fillStyle = '#ED1C27'; x.fill();
    } else if (kind === 'sk') {
      x.fillStyle = '#fff'; x.fillRect(0, 0, w, hh);
      const cx = w / 2, cy = hh / 2, r = hh * 0.25;
      x.save(); x.translate(cx, cy); x.rotate(Math.atan2(2, 3));
      x.fillStyle = '#CD2E3A'; x.beginPath(); x.arc(0, 0, r, Math.PI, 0); x.fill();
      x.fillStyle = '#0047A0'; x.beginPath(); x.arc(0, 0, r, 0, Math.PI); x.fill();
      x.fillStyle = '#CD2E3A'; x.beginPath(); x.arc(-r / 2, 0, r / 2, 0, TAU); x.fill();
      x.fillStyle = '#0047A0'; x.beginPath(); x.arc(r / 2, 0, r / 2, 0, TAU); x.fill();
      x.restore();
      x.fillStyle = '#111';
      const tri = (ang, pat) => { x.save(); x.translate(cx, cy); x.rotate(ang); x.translate(0, -r * 1.75); for (let i = 0; i < 3; i++) { const yy = i * r * 0.22 - r * 0.22; if (pat[i]) x.fillRect(-r * 0.5, yy, r, r * 0.13); else { x.fillRect(-r * 0.5, yy, r * 0.45, r * 0.13); x.fillRect(r * 0.05, yy, r * 0.45, r * 0.13); } } x.restore(); };
      const a = Math.atan2(2, 3);
      tri(-Math.PI / 2 + a - 0.0, [1, 1, 1]); tri(Math.PI / 2 + a, [0, 0, 0]); tri(-Math.PI / 2 - a + Math.PI, [1, 0, 1]); tri(Math.PI / 2 - a + Math.PI, [0, 1, 0]);
    } else if (kind === 'br') {
      x.fillStyle = '#009C3B'; x.fillRect(0, 0, w, hh);
      x.fillStyle = '#FFDF00'; x.beginPath(); x.moveTo(w * 0.08, hh / 2); x.lineTo(w / 2, hh * 0.1); x.lineTo(w * 0.92, hh / 2); x.lineTo(w / 2, hh * 0.9); x.fill();
      x.fillStyle = '#002776'; x.beginPath(); x.arc(w / 2, hh / 2, hh * 0.24, 0, TAU); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = hh * 0.04; x.beginPath(); x.arc(w / 2 - hh * 0.05, hh * 0.85, hh * 0.45, -Math.PI * 0.62, -Math.PI * 0.32); x.stroke();
    } else if (kind === 'un') {
      x.fillStyle = '#5B92E5'; x.fillRect(0, 0, w, hh);
      x.strokeStyle = '#fff'; x.lineWidth = hh * 0.03; const cx = w / 2, cy = hh / 2;
      for (let i = 1; i <= 3; i++) { x.beginPath(); x.arc(cx, cy, hh * 0.1 * i, 0, TAU); x.stroke(); }
      for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(i * TAU / 8) * hh * 0.3, cy + Math.sin(i * TAU / 8) * hh * 0.3); x.stroke(); }
    }
    flagCache[key] = c;
    return c;
  }
  function starPath(x, cx, cy, R, r) { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r : R; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); }
  L.starPath = starPath;
  L.star = (ctx, cx, cy, R, fill, lw = 0) => { starPath(ctx, cx, cy, R, R * 0.42); L.fs(ctx, fill, lw); };
  // waving flag: (x,y) = top-left of the flag at the pole side
  L.flag = (ctx, kind, x, y, w, hh, t, o = {}) => {
    const amp = o.amp ?? hh * 0.07, sp = o.speed ?? 5, seed = o.seed || 0;
    const img = flatFlag(kind, Math.max(8, Math.round(w * 2)), Math.max(6, Math.round(hh * 2)));
    const N = Math.max(8, Math.round(w / 5));
    ctx.save();
    if (o.alpha != null) ctx.globalAlpha *= o.alpha;
    const off = (u) => Math.sin(u * 7 - t * sp + seed) * amp * u;
    // outline/shadow
    ctx.beginPath();
    for (let i = 0; i <= N; i++) { const u = i / N; ctx.lineTo(x + u * w, y + off(u)); }
    for (let i = N; i >= 0; i--) { const u = i / N; ctx.lineTo(x + u * w, y + hh + off(u)); }
    ctx.closePath(); ctx.lineWidth = o.lw ?? 4; ctx.strokeStyle = OL; ctx.lineJoin = 'round'; ctx.stroke();
    for (let i = 0; i < N; i++) {
      const u = i / N, sw = w / N;
      const dy = off(u + 0.5 / N);
      ctx.drawImage(img, (i / N) * img.width, 0, img.width / N + 1, img.height, x + u * w, y + dy, sw + 0.8, hh);
      const sl = Math.cos((u + 0.5 / N) * 7 - t * sp + seed) * u;
      ctx.fillStyle = sl > 0 ? `rgba(255,255,255,${0.16 * sl})` : `rgba(0,0,0,${-0.22 * sl})`;
      ctx.fillRect(x + u * w, y + dy, sw + 0.8, hh);
    }
    ctx.restore();
  };
  L.flagFlat = (ctx, kind, x, y, w, hh, lw = 3) => { const img = flatFlag(kind, Math.round(w * 2), Math.round(hh * 2)); ctx.drawImage(img, x, y, w, hh); if (lw) { ctx.beginPath(); ctx.rect(x, y, w, hh); L.fs(ctx, null, lw); } };
  L.flagPole = (ctx, kind, x, yBase, poleH, w, t, o = {}) => {
    L.box(ctx, x - 5, yBase - poleH, 10, poleH, '#C9CED6', 3);
    L.circ(ctx, x, yBase - poleH - 6, 8, '#E8C04A', 3);
    L.flag(ctx, kind, x + 5, yBase - poleH + 4, w, w * 0.5, t, o);
  };

  // ---------- nature ----------
  L.cloud = (ctx, x, y, s, a = 1, col = '#fff') => {
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath();
    [[0, 0, 60], [55, -25, 55], [110, 0, 50], [-50, 10, 40], [160, 15, 35]].forEach(([cx, cy, r]) => { ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, TAU); });
    ctx.fillStyle = 'rgba(70,90,130,0.14)'; ctx.save(); ctx.translate(0, 12); ctx.fill(); ctx.restore();
    ctx.fillStyle = col; ctx.fill();
    ctx.restore();
  };
  L.sky = (ctx, top, bot, x0 = -400, y0 = -400, w = 1880, hh = 2800) => { ctx.fillStyle = L.lg(ctx, 0, y0, 0, y0 + hh, [top, bot]); ctx.fillRect(x0, y0, w, hh); };
  L.sun = (ctx, x, y, r, t) => {
    ctx.save(); ctx.fillStyle = L.rg(ctx, x, y, r * 0.5, r * 3, ['rgba(255,240,180,0.55)', 'rgba(255,240,180,0)']); ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); ctx.restore();
    L.circ(ctx, x, y, r, L.rg(ctx, x - r * 0.3, y - r * 0.3, 2, r, ['#FFF6C8', '#FFD25A']), 0);
  };
  L.pine = (ctx, x, y, s, col = '#2F7D4F') => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    L.box(ctx, -8, -40, 16, 40, '#6B4A33', 3);
    for (let i = 0; i < 3; i++) { const yy = -40 - i * 45, w = 70 - i * 16; L.poly(ctx, [[-w, yy], [0, yy - 80], [w, yy]]); L.fs(ctx, i % 2 ? L.shade(col, 0.08) : col, 3.5); }
    ctx.restore();
  };
  L.tree = (ctx, x, y, s, col = '#4E9F5A', t = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.3 + x) * 0.015);
    L.poly(ctx, [[-10, 0], [-7, -90], [7, -90], [10, 0]]); L.fs(ctx, '#7A5236', 3.5);
    ctx.beginPath(); [[0, -150, 62], [-45, -115, 45], [45, -115, 45], [0, -95, 50]].forEach(([cx, cy, r]) => { ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, TAU); });
    L.fs(ctx, col, 4);
    ctx.beginPath(); ctx.arc(-18, -165, 22, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fill();
    ctx.restore();
  };
  L.bush = (ctx, x, y, s, col = '#3F8E4F') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); [[-30, -20, 28], [0, -32, 34], [32, -20, 28]].forEach(([cx, cy, r]) => { ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, TAU); }); L.fs(ctx, col, 3.5); ctx.restore(); };
  L.mountains = (ctx, y, cols, seed = 1, x0 = -400, x1 = 1480, hgt = 380) => {
    cols.forEach((col, k) => {
      ctx.beginPath(); ctx.moveTo(x0, y + 400);
      const n = 7;
      for (let i = 0; i <= n; i++) { const xx = x0 + ((x1 - x0) * i) / n; const yy = y - (k ? 0.65 : 1) * hgt * (0.4 + 0.6 * h(seed, k, i)) + k * 60; ctx.lineTo(xx, i % 2 ? yy : yy + hgt * 0.35); }
      ctx.lineTo(x1, y + 400); ctx.closePath(); L.fs(ctx, col, 4);
    });
  };
  L.grass = (ctx, x0, x1, y, col = '#5DAA55') => { ctx.fillStyle = col; ctx.fillRect(x0, y, x1 - x0, 1400); };

  // ---------- people ----------
  const SKIN = '#F2C9A2', SKIN_D = '#DDA984', HAIR = '#1D1B24';
  L.SKIN = SKIN;
  // limb: two segments with outline
  function limb(ctx, pts, col, w) {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.strokeStyle = OL; ctx.lineWidth = w + 8; ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke();
  }
  // arm pose presets: return [shoulderAng, elbowAng] for L and R (angles from straight-down, + = outward; elbow relative, + = forearm rotates up/inward)
  function armPose(g, t, seed) {
    const s = Math.sin, br = 0.03 * s(t * 2.4 + seed);
    switch (g) {
      case 'wave': return { L: [0.12, 0.05], R: [2.3, 0.9 + 0.45 * s(t * 11 + seed)] };
      case 'wave2': return { L: [2.3, 0.9 + 0.45 * s(t * 11 + seed + 1)], R: [2.3, 0.9 + 0.45 * s(t * 11 + seed)] };
      case 'cheer': return { L: [2.6 + 0.15 * s(t * 9), 0.2], R: [2.6 + 0.15 * s(t * 9 + 1), 0.2] };
      case 'salute': return { L: [0.12, 0], R: [1.9, 2.5] };
      case 'point': return { L: [0.12, 0], R: [1.5 + 0.05 * s(t * 3), 0.1] };
      case 'pointUp': return { L: [0.12, 0], R: [2.8, 0.05] };
      case 'hold': return { L: [0.25, -1.55], R: [0.25, -1.55] };
      case 'holdUp': return { L: [0.35, -2.35], R: [0.35, -2.35] };
      case 'clap': { const c = 0.5 + 0.5 * s(t * 14); return { L: [0.3 + 0.2 * c, -1.9 - 0.3 * c], R: [0.3 + 0.2 * c, -1.9 - 0.3 * c] }; }
      case 'shh': return { L: [0.12, 0], R: [0.22, 3.32] };
      case 'think': return { L: [0.25, -1.5], R: [0.25, 3.15] };
      case 'akimbo': return { L: [0.7, -1.4], R: [0.7, -1.4] };
      case 'write': return { L: [0.25, -1.75], R: [0.3, -1.95 + 0.12 * s(t * 16)] };
      case 'knock': return { L: [0.12, 0], R: [1.35, 1.2 + 0.35 * Math.max(0, s(t * 16))] };
      case 'stamp': { const k = Math.max(0, s(t * 7)); return { L: [0.25, -1.5], R: [0.35 + 0.7 * k, -1.3 + 0.9 * k] }; }
      case 'dance': return { L: [1.4 + 1.1 * s(t * 6), 0.4], R: [1.4 - 1.1 * s(t * 6), 0.4] };
      case 'march': return { L: [0.15 + 0.25 * Math.max(0, s(t * 7)), 0.3], R: [0.15 + 0.25 * Math.max(0, -s(t * 7)), 0.3] };
      case 'shrug': return { L: [0.9, -1.4], R: [0.9, -1.4] };
      case 'sad': return { L: [0.05, 0.05], R: [0.05, 0.05] };
      case 'tv': return { L: [0.25, -1.5], R: [0.3, -1.2] };
      case 'give': return { L: [0.12, 0.05], R: [0.9, -0.5] };
      case 'carry': return { L: [0.12, 0.05], R: [0.15, 0.0] };
      case 'cry': return { L: [0.25, 3.3], R: [0.25, 3.3] };
      case 'cover': return { L: [0.25, 3.35], R: [0.25, 3.35] };
      case 'hug': return { L: [0.4, -1.9], R: [0.4, -1.9] };
      case 'rifle': return { L: [0.12, 0], R: [0.3, 2.4] };
      case 'hoe': { const k = s(t * 6); return { L: [0.9 + 0.5 * k, 1.0], R: [0.6 + 0.5 * k, 1.3] }; }
      case 'eat': return { L: [0.25, -1.55], R: [0.25, 3.0 + 0.2 * s(t * 8)] };
      default: return { L: [0.14 + br, 0.08], R: [0.14 - br, 0.08] };
    }
  }
  L.armPose = armPose;

  // o: {x,y,s, kind:'man'|'woman'|'kid'|'girl'|'old'|'oldw', outfit, colors {top,bottom,accent}, hair, hat, g (gesture), mouth, eyes, look, walk (phase), t, seed, flip, prop, badge, armband, scarf}
  L.person = (ctx, o) => {
    const t = o.t || 0, seed = o.seed || 0, s = o.s || 1;
    const SKIN = o.skin || L.SKIN, SKIN_D = L.shade(SKIN, -0.12);
    const kind = o.kind || 'man';
    const kid = kind === 'kid' || kind === 'girl', female = kind === 'woman' || kind === 'girl' || kind === 'oldw';
    const old = kind === 'old' || kind === 'oldw';
    const P = kid ? { hip: 165, sh: 285, neck: 300, head: 352, hr: 54, legW: 30, armU: 82, armF: 76, armW: 24, shW: 50, hipW: 44 }
      : { hip: 255, sh: 425, neck: 445, head: 505, hr: 52, legW: 38, armU: 118, armF: 108, armW: 30, shW: (female ? 62 : 72), hipW: (female ? 60 : 62) };
    const col = Object.assign({ top: '#3A4766', bottom: '#2F3954', accent: '#C8312F', shoe: '#2A2530' }, o.colors || {});
    const outfit = o.outfit || 'mao';
    ctx.save();
    ctx.translate(o.x, o.y);
    if (o.shadow !== false) L.shadow(ctx, 0, 0, 70 * s * (kid ? 0.75 : 1));
    ctx.scale(s * (o.flip ? -1 : 1), s);
    if (o.alpha != null) ctx.globalAlpha *= o.alpha;
    const breath = Math.sin(t * 2.3 + seed * 3);
    const walk = o.walk;
    const bob = walk != null ? -Math.abs(Math.sin(walk * Math.PI)) * 10 : 0;
    const hop = o.hop || 0;
    ctx.translate(0, bob - hop);
    ctx.rotate((o.lean || 0) + Math.sin(t * 1.25 + seed * 7) * 0.018);
    // legs
    const hipY = -P.hip, legL = P.hip - 18;
    const legSwing = walk != null ? Math.sin(walk * Math.PI) : 0;
    const longSkirt = outfit === 'hanbok';
    const drawLeg = (side) => {
      const sw = side * (walk != null ? legSwing : 0);
      const lift = walk != null ? Math.max(0, side * Math.sin(walk * Math.PI)) * 22 : (o.legLift && side === 1 ? o.legLift : 0);
      const hx = side * P.hipW * 0.45;
      const fx = hx + side * 6 + sw * 10, fy = -lift;
      if (!longSkirt) {
        const pants = (outfit === 'school' && !female) || outfit === 'shorts' ? 'short' : female && outfit !== 'army' && outfit !== 'mao' && outfit !== 'prison' ? 'skirt' : 'long';
        const legCol = pants === 'long' ? col.bottom : SKIN;
        limb(ctx, [[hx, hipY + 10], [fx, fy - 26]], legCol, P.legW);
        if (pants === 'short') { limb(ctx, [[hx, hipY + 10], [hx + (fx - hx) * 0.35, hipY + 10 + (fy - 26 - hipY - 10) * 0.35]], col.bottom, P.legW + 10); }
        // shoe
        ctx.beginPath(); ctx.ellipse(fx + side * 6, fy - 10, P.legW * 0.85, 14, 0, 0, TAU); L.fs(ctx, col.shoe, 4);
        if (outfit === 'army') { L.box(ctx, fx - P.legW / 2 - 3, fy - 70, P.legW + 6, 52, '#2B2A26', 4, 6); }
      }
    };
    const sitDrop = o.sit ? P.hip * 0.45 : 0;
    if (o.sit) {
      [-1, 1].forEach((side) => {
        const hx = side * P.hipW * 0.5, kx = side * P.hipW * 0.75, ky = -P.hip * 0.55 + 4;
        limb(ctx, [[kx, ky], [kx, -26]], col.bottom, P.legW);
        ctx.beginPath(); ctx.ellipse(kx + side * 4, -10, P.legW * 0.85, 14, 0, 0, TAU); L.fs(ctx, col.shoe, 4);
        limb(ctx, [[hx, -P.hip + sitDrop + 14], [kx, ky]], col.bottom, P.legW + 12);
        L.ell(ctx, kx, ky, P.legW * 0.62, P.legW * 0.5, L.shade(col.bottom, 0.12), 3);
      });
      ctx.translate(0, sitDrop);
    } else { drawLeg(-1); drawLeg(1); }
    // torso
    const shY = -P.sh, sq = 1 + 0.012 * breath;
    ctx.save(); ctx.translate(0, hipY); ctx.scale(1, sq); ctx.translate(0, -hipY);
    const torso = () => { ctx.beginPath(); ctx.moveTo(-P.shW, shY + 8); ctx.quadraticCurveTo(-P.shW - 4, shY - 2, -P.shW + 14, shY - 10); ctx.lineTo(P.shW - 14, shY - 10); ctx.quadraticCurveTo(P.shW + 4, shY - 2, P.shW, shY + 8); ctx.lineTo(P.hipW, hipY + 18); ctx.lineTo(-P.hipW, hipY + 18); ctx.closePath(); };
    if (longSkirt) {
      // chima: long bell skirt from chest
      ctx.beginPath(); ctx.moveTo(-P.shW + 6, shY + 50); ctx.quadraticCurveTo(-P.hipW - 30, hipY + 60, -P.hipW - 46, -8); ctx.quadraticCurveTo(0, 6, P.hipW + 46, -8); ctx.quadraticCurveTo(P.hipW + 30, hipY + 60, P.shW - 6, shY + 50); ctx.closePath();
      L.fs(ctx, L.lg(ctx, -80, 0, 80, 0, [L.shade(col.bottom, 0.1), col.bottom, L.shade(col.bottom, -0.18)]), 4);
      L.line(ctx, [[-20, shY + 80], [-28, -20]], 'rgba(0,0,0,0.15)', 4); L.line(ctx, [[22, shY + 80], [30, -20]], 'rgba(0,0,0,0.15)', 4);
    }
    if (female && !longSkirt && outfit !== 'army' && outfit !== 'mao' && outfit !== 'prison') {
      ctx.beginPath(); ctx.moveTo(-P.hipW + 2, hipY + 4); ctx.lineTo(-P.hipW - 18, hipY + (kid ? 92 : 132)); ctx.lineTo(P.hipW + 18, hipY + (kid ? 92 : 132)); ctx.lineTo(P.hipW - 2, hipY + 4); ctx.closePath(); L.fs(ctx, col.bottom, 4);
    }
    const topFill = L.lg(ctx, -P.shW, 0, P.shW, 0, [L.shade(col.top, 0.12), col.top, L.shade(col.top, -0.2)]);
    if (outfit === 'hanbok') {
      ctx.beginPath(); ctx.moveTo(-P.shW, shY + 8); ctx.quadraticCurveTo(-P.shW, shY - 10, -P.shW + 16, shY - 10); ctx.lineTo(P.shW - 16, shY - 10); ctx.quadraticCurveTo(P.shW, shY - 10, P.shW, shY + 8); ctx.lineTo(P.shW - 4, shY + 62); ctx.lineTo(-P.shW + 4, shY + 62); ctx.closePath(); L.fs(ctx, topFill, 4);
      L.poly(ctx, [[-14, shY - 8], [0, shY + 30], [14, shY - 8]]); L.fs(ctx, '#fff', 3);
      // otgoreum ribbon
      L.poly(ctx, [[2, shY + 34], [-14, shY + 120], [-2, shY + 122], [8, shY + 40]]); L.fs(ctx, col.accent, 3);
      L.poly(ctx, [[6, shY + 34], [18, shY + 104], [28, shY + 100], [12, shY + 34]]); L.fs(ctx, col.accent, 3);
    } else {
      torso(); L.fs(ctx, topFill, 4);
      if (outfit === 'mao' || outfit === 'army' || outfit === 'jacket' || outfit === 'prison' || outfit === 'old1950') {
        L.line(ctx, [[0, shY - 6], [0, hipY + 16]], 'rgba(0,0,0,0.35)', 3);
        for (let i = 0; i < 4; i++) L.circ(ctx, 6, shY + 22 + i * ((P.sh - P.hip - 30) / 4), 3.5, L.shade(col.top, -0.35), 0);
        // collar
        L.poly(ctx, [[-22, shY - 10], [-4, shY + 14], [0, shY - 10]]); L.fs(ctx, L.shade(col.top, -0.08), 3);
        L.poly(ctx, [[22, shY - 10], [4, shY + 14], [0, shY - 10]]); L.fs(ctx, L.shade(col.top, -0.08), 3);
        if (!kid) { L.box(ctx, -P.shW + 14, shY + 26, 34, 26, L.shade(col.top, -0.05), 3, 3); L.box(ctx, P.shW - 48, shY + 26, 34, 26, L.shade(col.top, -0.05), 3, 3); }
        if (outfit === 'army') { L.box(ctx, -P.hipW, hipY - 6, P.hipW * 2, 16, '#3B2C1E', 3); L.box(ctx, -12, hipY - 8, 24, 20, '#D4B24A', 3, 3); L.box(ctx, -P.shW - 2, shY - 12, 30, 12, '#C8312F', 3, 2); L.box(ctx, P.shW - 28, shY - 12, 30, 12, '#C8312F', 3, 2); }
        if (outfit === 'prison') { L.line(ctx, [[-P.shW + 10, shY + 80], [-P.shW + 30, shY + 96]], 'rgba(0,0,0,0.3)', 3); L.box(ctx, 18, shY + 30, 40, 22, '#E9E4D8', 3); }
      } else if (outfit === 'school') {
        L.poly(ctx, [[-20, shY - 10], [0, shY + 16], [20, shY - 10]]); L.fs(ctx, '#fff', 3);
        for (let i = 0; i < 3; i++) L.circ(ctx, 0, shY + 30 + i * 30, 3, '#bbb', 0);
      } else if (outfit === 'blouse') {
        L.poly(ctx, [[-22, shY - 10], [0, shY + 22], [22, shY - 10]]); L.fs(ctx, L.shade(col.top, 0.25), 3);
      } else if (outfit === 'suitw') {
        L.poly(ctx, [[-24, shY - 10], [0, shY + 40], [24, shY - 10]]); L.fs(ctx, '#F4F1EA', 3);
        L.line(ctx, [[0, shY + 40], [0, hipY + 16]], 'rgba(0,0,0,0.35)', 3);
      }
      if (o.scarf || outfit === 'school') {
        // red scarf knot
        L.poly(ctx, [[-26, shY - 8], [26, shY - 8], [6, shY + 16], [-6, shY + 16]]); L.fs(ctx, '#E1252B', 3.5);
        L.poly(ctx, [[-4, shY + 12], [-18, shY + 56], [-4, shY + 58], [2, shY + 18]]); L.fs(ctx, '#E1252B', 3.5);
        L.poly(ctx, [[2, shY + 12], [14, shY + 54], [26, shY + 50], [8, shY + 14]]); L.fs(ctx, '#C81D24', 3.5);
        L.circ(ctx, 0, shY + 12, 8, '#E1252B', 3);
      }
      if (o.badge !== false && !kid && outfit !== 'army' && outfit !== 'prison' && outfit !== 'old1950') { L.box(ctx, -P.shW + 18, shY + 18, 22, 12, '#D9262C', 2.5, 3); L.circ(ctx, -P.shW + 29, shY + 24, 3, '#F2D36B', 0); }
      if (o.armband) { L.box(ctx, P.shW - 6, shY + 50, 28, 26, '#D9262C', 3, 3); }
    }
    ctx.restore();
    // arms
    const ap = o.arms || armPose(o.g, t, seed);
    const sleeve = outfit === 'school' ? '#FFFFFF' : outfit === 'hanbok' ? col.top : col.top;
    const hands = {};
    [[-1, ap.L], [1, ap.R]].forEach(([side, [a, b]]) => {
      const sx = side * (P.shW - 10), sy = shY + 10;
      const a1 = a, dir1 = [Math.sin(a1) * side, Math.cos(a1)];
      const ex = sx + dir1[0] * P.armU, ey = sy + dir1[1] * P.armU;
      const a2 = a + b;
      const dir2 = [Math.sin(a2) * side, Math.cos(a2)];
      let hx = ex + dir2[0] * P.armF, hy = ey + dir2[1] * P.armF;
      limb(ctx, [[sx, sy], [ex, ey], [hx, hy]], sleeve, P.armW);
      const shortSl = outfit === 'school' || outfit === 'shorts';
      if (shortSl) limb(ctx, [[ex, ey], [hx, hy]], SKIN, P.armW - 6);
      L.circ(ctx, hx, hy, P.armW * 0.55, SKIN, 3.5);
      hands[side] = [hx, hy];
    });
    // neck + head
    const hy = -P.head + (o.headDrop || 0);
    L.box(ctx, -13, -P.neck - 26, 26, 34, SKIN_D, 3.5, 6);
    ctx.save(); ctx.translate(0, hy); ctx.rotate((o.headTilt || 0) + Math.sin(t * 1.7 + seed) * 0.025);
    if (o.head) { ctx.translate(0, -P.hr * (o.head - 1) * 0.9); ctx.scale(o.head, o.head); }
    if (o.key && globalThis.FOCUS) { const m = ctx.getTransform(), k = 1 / (G.scale || 1); globalThis.FOCUS.push({ key: o.key, x: m.e * k, y: m.f * k, r: P.hr * Math.hypot(m.a, m.b) * k }); }
    drawHead(ctx, o, P, t, seed, female, kid, old, SKIN);
    ctx.restore();
    // hat over
    // props in hands
    if (o.prop) L.prop(ctx, o.prop, hands, t, P);
    ctx.restore();
    return hands;
  };

  function drawHead(ctx, o, P, t, seed, female, kid, old, SKIN) {
    const r = P.hr, hair = o.hairColor || (old ? '#B9B6B2' : HAIR);
    const hs = o.hair || (kid ? (female ? 'pigtails' : 'bowl') : female ? (old ? 'perm' : 'bob') : old ? 'old' : 'side');
    // back hair
    if (o.hat === 'veil') { ctx.save(); ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.moveTo(-r * 0.9, -r * 0.9); ctx.quadraticCurveTo(-r * 2.0, r * 1.2, -r * 1.7, r * 3.2); ctx.lineTo(r * 1.7, r * 3.2); ctx.quadraticCurveTo(r * 2.0, r * 1.2, r * 0.9, -r * 0.9); ctx.closePath(); L.fs(ctx, '#FFFFFF', 3); ctx.restore(); }
    if (hs === 'bob' || hs === 'pigtails' || hs === 'long') { ctx.beginPath(); ctx.ellipse(0, 6, r * 1.15, r * 1.2, 0, Math.PI * 0.95, Math.PI * 2.05); ctx.lineTo(r * 1.12, r * 0.9); ctx.lineTo(-r * 1.12, r * 0.9); ctx.closePath(); L.fs(ctx, hair, 4); }
    if (hs === 'puffs') { L.circ(ctx, -r * 0.95, -r * 0.95, r * 0.55, hair, 4); L.circ(ctx, r * 0.95, -r * 0.95, r * 0.55, hair, 4); L.ell(ctx, -r * 0.7, -r * 0.62, 10, 7, o.tie || '#4FC3F7', 2.5, 0.6); L.ell(ctx, r * 0.7, -r * 0.62, 10, 7, o.tie || '#4FC3F7', 2.5, -0.6); }
    if (hs === 'pigtails') { L.ell(ctx, -r * 1.15, r * 0.25, 16, 30, hair, 3.5, 0.3); L.ell(ctx, r * 1.15, r * 0.25, 16, 30, hair, 3.5, -0.3); L.circ(ctx, -r * 1.02, -r * 0.1, 7, '#E1252B', 2.5); L.circ(ctx, r * 1.02, -r * 0.1, 7, '#E1252B', 2.5); }
    // ears
    L.ell(ctx, -r * 0.98, 4, 11, 16, SKIN, 3.5); L.ell(ctx, r * 0.98, 4, 11, 16, SKIN, 3.5);
    // face
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.98, r * 1.12, 0, 0, TAU);
    L.fs(ctx, L.rg(ctx, -r * 0.3, -r * 0.4, r * 0.2, r * 1.4, [L.shade(SKIN, 0.1), SKIN, L.shade(SKIN, -0.1)]), 4);
    // wrinkles for old
    if (old) { L.line(ctx, [[-r * 0.35, -r * 0.55], [r * 0.35, -r * 0.55]], 'rgba(120,70,50,0.35)', 2.5); L.line(ctx, [[-r * 0.55, r * 0.35], [-r * 0.4, r * 0.55]], 'rgba(120,70,50,0.35)', 2.5); L.line(ctx, [[r * 0.55, r * 0.35], [r * 0.4, r * 0.55]], 'rgba(120,70,50,0.35)', 2.5); }
    // eyes
    const look = (o.look || 0) * 4, lookY = (o.lookY || 0) * 3;
    const blink = o.eyes === 'closed' || ((t * 1.0 + seed * 0.37) % 3.7) < 0.12;
    const ey = -r * 0.05;
    [-1, 1].forEach((sd) => {
      const ex = sd * r * 0.38;
      if (blink || o.eyes === 'happy') {
        ctx.beginPath(); if (o.eyes === 'happy') ctx.arc(ex, ey + 5, 9, Math.PI * 1.1, Math.PI * 1.9); else { ctx.moveTo(ex - 9, ey + 2); ctx.lineTo(ex + 9, ey + 2); }
        ctx.strokeStyle = OL; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.stroke();
      } else {
        const wide = o.eyes === 'wide' ? 1.25 : 1;
        L.ell(ctx, ex, ey, 10.5 * wide, 9.5 * wide, '#fff', 3);
        L.circ(ctx, ex + look, ey + 1 + lookY, 6 * wide, '#2A1E1A', 0);
        L.circ(ctx, ex + look + 2, ey - 2 + lookY, 2.1, '#fff', 0);
      }
      // brows
      const br = o.brows || 'neutral';
      const bcol = hair === '#B9B6B2' ? '#8E8A86' : HAIR;
      if (br === 'mad') {
        // the resting "angry" face: low, thick brows slanting down to the nose
        ctx.beginPath(); ctx.moveTo(ex - sd * 15, ey - 20); ctx.quadraticCurveTo(ex, ey - 19, ex + sd * 14, ey - 10); ctx.lineTo(ex + sd * 13, ey - 4); ctx.quadraticCurveTo(ex, ey - 12, ex - sd * 15, ey - 14); ctx.closePath(); L.fs(ctx, bcol, 2.5);
        // upper lid over the eye
        ctx.save(); ctx.beginPath(); ctx.moveTo(ex - 13, ey - 13); ctx.lineTo(ex + 13, ey - 13); ctx.lineTo(ex + 13, ey + sd * 0 - 1 + (sd > 0 ? -5 : 2)); ctx.lineTo(ex - 13, ey - 1 + (sd > 0 ? 2 : -5)); ctx.closePath(); ctx.fillStyle = L.shade(SKIN, -0.05); ctx.fill(); ctx.restore();
      } else {
        const by = ey - 19 - (br === 'up' ? 6 : 0);
        const tilt = br === 'sad' ? -5 : br === 'angry' ? 5 : 0;
        L.line(ctx, [[ex - sd * 11, by], [ex + sd * 11, by + tilt]], bcol, 4.5);
      }
    });
    // nose
    L.line(ctx, [[-1, r * 0.12], [3, r * 0.27], [-3, r * 0.3]], 'rgba(150,90,60,0.7)', 3);
    // cheeks
    ctx.fillStyle = 'rgba(240,120,110,0.22)'; ctx.beginPath(); ctx.ellipse(-r * 0.55, r * 0.33, 11, 7, 0, 0, TAU); ctx.ellipse(r * 0.55, r * 0.33, 11, 7, 0, 0, TAU); ctx.fill();
    // mouth
    const m = o.mouth || 'smile', my = r * 0.55;
    const talk = o.talk ? 0.5 + 0.5 * Math.sin(t * 22 + seed) : 0;
    ctx.strokeStyle = OL; ctx.lineWidth = 4; ctx.lineCap = 'round';
    if (o.talk) { L.ell(ctx, 0, my, 10, 3 + 8 * talk, '#7A2E2E', 3); }
    else if (m === 'smile') { ctx.beginPath(); ctx.arc(0, my - 10, 13, Math.PI * 0.2, Math.PI * 0.8); ctx.stroke(); }
    else if (m === 'grin') { ctx.beginPath(); ctx.moveTo(-17, my - 4); ctx.quadraticCurveTo(0, my + 18, 17, my - 4); ctx.closePath(); L.fs(ctx, '#fff', 3.5); }
    else if (m === 'open') { L.ell(ctx, 0, my, 11, 12, '#7A2E2E', 3.5); }
    else if (m === 'o') { L.ell(ctx, 0, my, 7, 8, '#7A2E2E', 3.5); }
    else if (m === 'sad') { ctx.beginPath(); ctx.arc(0, my + 8, 12, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke(); }
    else if (m === 'frown') { ctx.beginPath(); ctx.moveTo(-12, my + 3); ctx.quadraticCurveTo(0, my - 5, 12, my + 3); ctx.stroke(); }
    else if (m === 'bigsmile') { ctx.beginPath(); ctx.moveTo(-18, my - 6); ctx.quadraticCurveTo(0, my + 20, 18, my - 6); ctx.closePath(); L.fs(ctx, '#fff', 3.5); }
    else if (m === 'flat') { ctx.beginPath(); ctx.moveTo(-10, my); ctx.lineTo(10, my); ctx.stroke(); }
    else if (m === 'shh') { ctx.beginPath(); ctx.moveTo(-6, my); ctx.lineTo(6, my); ctx.stroke(); }
    if (o.tear) { L.ell(ctx, -r * 0.4, r * 0.22 + ((t * 40) % 30), 4, 6, '#8FD3FF', 2); }
    if (o.sweat) { L.ell(ctx, r * 0.8, -r * 0.5, 6, 9, '#8FD3FF', 2.5); }
    // front hair
    ctx.fillStyle = hair;
    if (hs === 'side') { ctx.beginPath(); ctx.moveTo(-r * 1.02, r * 0.05); ctx.quadraticCurveTo(-r * 1.15, -r * 1.25, r * 0.1, -r * 1.2); ctx.quadraticCurveTo(r * 1.15, -r * 1.15, r * 1.02, r * 0.05); ctx.quadraticCurveTo(r * 0.85, -r * 0.55, r * 0.2, -r * 0.65); ctx.quadraticCurveTo(-r * 0.4, -r * 0.45, -r * 0.62, -r * 0.65); ctx.quadraticCurveTo(-r * 0.9, -r * 0.4, -r * 1.02, r * 0.05); L.fs(ctx, hair, 4); }
    else if (hs === 'buzz' || hs === 'old') { ctx.beginPath(); ctx.ellipse(0, -r * 0.35, r * 1.0, r * 0.82, 0, Math.PI, TAU); ctx.quadraticCurveTo(0, -r * 0.6, -r, -r * 0.35); L.fs(ctx, hair, 4); }
    else if (hs === 'bowl') { ctx.beginPath(); ctx.moveTo(-r * 1.05, -r * 0.05); ctx.quadraticCurveTo(-r * 1.1, -r * 1.3, 0, -r * 1.22); ctx.quadraticCurveTo(r * 1.1, -r * 1.3, r * 1.05, -r * 0.05); ctx.lineTo(r * 0.8, -r * 0.35); ctx.lineTo(-r * 0.8, -r * 0.35); ctx.closePath(); L.fs(ctx, hair, 4); }
    else if (hs === 'puffs') { ctx.beginPath(); ctx.moveTo(-r * 1.02, r * 0.0); ctx.quadraticCurveTo(-r * 1.1, -r * 1.25, 0, -r * 1.2); ctx.quadraticCurveTo(r * 1.1, -r * 1.25, r * 1.02, r * 0.0); ctx.quadraticCurveTo(r * 0.8, -r * 0.6, r * 0.1, -r * 0.62); ctx.quadraticCurveTo(-r * 0.7, -r * 0.62, -r * 1.02, r * 0.0); L.fs(ctx, hair, 4); }
    else if (hs === 'bob' || hs === 'pigtails' || hs === 'long') { ctx.beginPath(); ctx.moveTo(-r * 1.1, r * 0.3); ctx.quadraticCurveTo(-r * 1.2, -r * 1.3, 0, -r * 1.22); ctx.quadraticCurveTo(r * 1.2, -r * 1.3, r * 1.1, r * 0.3); ctx.quadraticCurveTo(r * 0.75, -r * 0.4, r * 0.15, -r * 0.62); ctx.quadraticCurveTo(-r * 0.6, -r * 0.5, -r * 0.82, -r * 0.2); ctx.closePath(); L.fs(ctx, hair, 4); }
    else if (hs === 'perm') { ctx.beginPath(); for (let i = 0; i < 9; i++) { const a = Math.PI + (i / 8) * Math.PI; ctx.moveTo(Math.cos(a) * r * 0.95 + 22, Math.sin(a) * r * 1.05 - 6); ctx.arc(Math.cos(a) * r * 0.95, Math.sin(a) * r * 1.05 - 6, 22, 0, TAU); } L.fs(ctx, hair, 3.5); }
    else if (hs === 'bun') { L.circ(ctx, 0, -r * 1.25, r * 0.4, hair, 4); ctx.beginPath(); ctx.ellipse(0, -r * 0.35, r * 1.02, r * 0.85, 0, Math.PI, TAU); ctx.quadraticCurveTo(0, -r * 0.55, -r * 1.02, -r * 0.35); L.fs(ctx, hair, 4); }
    // hats
    if (o.hat === 'army' || o.hat === 'police') {
      const hc = o.hat === 'police' ? '#5A6B4C' : '#5D6B3E';
      ctx.beginPath(); ctx.ellipse(0, -r * 0.95, r * 1.45, r * 0.42, 0, 0, TAU); L.fs(ctx, hc, 4);
      L.box(ctx, -r * 0.95, -r * 0.98, r * 1.9, r * 0.32, '#C8312F', 3.5, 3);
      ctx.beginPath(); ctx.moveTo(-r * 0.95, -r * 0.92); ctx.quadraticCurveTo(-r * 0.95, -r * 1.6, 0, -r * 1.62); ctx.quadraticCurveTo(r * 0.95, -r * 1.6, r * 0.95, -r * 0.92); L.fs(ctx, hc, 4);
      ctx.beginPath(); ctx.ellipse(0, -r * 0.62, r * 0.95, r * 0.22, 0, 0, Math.PI); L.fs(ctx, '#2A2A22', 3.5);
      L.star(ctx, 0, -r * 1.2, 11, '#E8C04A', 2);
    } else if (o.hat === 'cap1950') {
      ctx.beginPath(); ctx.moveTo(-r * 1.05, -r * 0.45); ctx.quadraticCurveTo(-r, -r * 1.45, 0, -r * 1.42); ctx.quadraticCurveTo(r, -r * 1.45, r * 1.05, -r * 0.45); ctx.closePath(); L.fs(ctx, '#7C7A55', 4);
      L.star(ctx, 0, -r * 0.95, 10, '#C8312F', 2);
    } else if (o.hat === 'worker') {
      ctx.beginPath(); ctx.ellipse(0, -r * 0.75, r * 1.08, r * 0.62, 0, Math.PI, TAU); ctx.closePath(); L.fs(ctx, '#5C6470', 4);
      ctx.beginPath(); ctx.ellipse(r * 0.25, -r * 0.72, r * 0.95, r * 0.18, 0, 0, Math.PI); L.fs(ctx, '#474E58', 3.5);
    } else if (o.hat === 'cap') {
      ctx.beginPath(); ctx.ellipse(0, -r * 0.62, r * 1.06, r * 0.75, 0, Math.PI, TAU); ctx.closePath(); L.fs(ctx, o.capCol || '#F06292', 4);
      ctx.beginPath(); ctx.ellipse(r * 0.55, -r * 0.6, r * 0.75, r * 0.17, 0, 0, Math.PI); L.fs(ctx, L.shade(o.capCol || '#F06292', -0.15), 3.5);
      L.circ(ctx, 0, -r * 1.05, r * 0.2, '#fff', 3);
    } else if (o.hat === 'veil') {
      for (let i = 0; i < 7; i++) L.circ(ctx, -r * 0.9 + i * r * 0.3, -r * 1.02 - Math.sin(i * 0.5) * 4, 8, i % 2 ? '#F8BBD0' : '#FFFFFF', 2.5);
    } else if (o.hat === 'helmet') {
      ctx.beginPath(); ctx.ellipse(0, -r * 0.55, r * 1.25, r * 1.02, 0, Math.PI, TAU); ctx.closePath(); L.fs(ctx, '#5D6B3E', 4);
      L.star(ctx, 0, -r * 1.05, 10, '#C8312F', 2);
    }
  }

  // baby swaddled (origin = center)
  L.baby = (ctx, x, y, s, t, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 2) * 0.03);
    L.ell(ctx, 0, 30, 58, 78, o.blanket || '#9CC7F0', 4);
    L.line(ctx, [[-40, 10], [40, 40]], 'rgba(0,0,0,0.15)', 4);
    const bsk = o.skin || SKIN; L.circ(ctx, 0, -46, 44, L.rg(ctx, -10, -60, 5, 50, [L.shade(bsk, 0.08), bsk]), 4);
    ctx.beginPath(); ctx.ellipse(0, -60, 40, 28, 0, Math.PI, TAU); ctx.closePath(); L.fs(ctx, o.blanket || '#9CC7F0', 4);
    const bl = (t * 0.8) % 3 < 0.15;
    [-1, 1].forEach((sd) => { if ((bl && !o.mad) || o.sleep) L.line(ctx, [[sd * 15 - 6, -44], [sd * 15 + 6, -44]], OL, 3.5); else { L.circ(ctx, sd * 15, -44, 5, '#2A1E1A', 0); L.circ(ctx, sd * 15 + 1.5, -46, 1.6, '#fff', 0); } });
    if (o.mad) { [-1, 1].forEach((sd) => { L.line(ctx, [[sd * 24, -60], [sd * 7, -53]], OL, 4.5); }); ctx.beginPath(); ctx.moveTo(-8, -26); ctx.quadraticCurveTo(0, -32, 8, -26); ctx.strokeStyle = OL; ctx.lineWidth = 3.5; ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(0, -30, 7, 0.2, Math.PI - 0.2); ctx.strokeStyle = OL; ctx.lineWidth = 3.5; ctx.stroke(); }
    ctx.fillStyle = 'rgba(240,120,110,0.3)'; ctx.beginPath(); ctx.ellipse(-24, -34, 8, 5, 0, 0, TAU); ctx.ellipse(24, -34, 8, 5, 0, 0, TAU); ctx.fill();
    ctx.restore();
  };

  // ---------- props ----------
  L.prop = (ctx, p, hands, t, P) => {
    const R = hands[1], Lh = hands[-1];
    const mid = [(R[0] + Lh[0]) / 2, (R[1] + Lh[1]) / 2];
    switch (p) {
      case 'bowl': L.bowl(ctx, mid[0], mid[1] - 8, 0.8, 0.25); break;
      case 'bowlEmpty': L.bowl(ctx, mid[0], mid[1] - 8, 0.8, 0); break;
      case 'baby': L.baby(ctx, mid[0], mid[1] - 20, 0.75, t); break;
      case 'flag': L.box(ctx, R[0] - 3, R[1] - 150, 6, 170, '#C9A15A', 2.5); L.flag(ctx, (globalThis.SCORE && SCORE.COUNTRY && SCORE.COUNTRY.flag) || 'nk', R[0] + 3, R[1] - 148, 90, 45, t, { amp: 5, lw: 3 }); break;
      case 'flagL': L.box(ctx, Lh[0] - 3, Lh[1] - 150, 6, 170, '#C9A15A', 2.5); L.flag(ctx, (globalThis.SCORE && SCORE.COUNTRY && SCORE.COUNTRY.flag) || 'nk', Lh[0] + 3, Lh[1] - 148, 90, 45, t, { amp: 5, lw: 3 }); break;
      case 'flowers': for (let i = 0; i < 5; i++) L.circ(ctx, R[0] - 20 + i * 10, R[1] - 40 - (i % 2) * 14, 11, i % 2 ? '#F06292' : '#E91E63', 2.5); L.line(ctx, [[R[0], R[1]], [R[0], R[1] - 30]], '#3E8E41', 4); break;
      case 'notebook': L.box(ctx, mid[0] - 30, mid[1] - 46, 60, 74, '#F4EBD0', 3.5, 4); for (let i = 0; i < 4; i++) L.line(ctx, [[mid[0] - 20, mid[1] - 30 + i * 14], [mid[0] + 20, mid[1] - 30 + i * 14]], '#9AA', 2); break;
      case 'paper': L.box(ctx, R[0] - 30, R[1] - 70, 60, 80, '#FBF7EE', 3.5, 3); L.line(ctx, [[R[0] - 18, R[1] - 50], [R[0] + 18, R[1] - 50]], '#999', 2.5); L.line(ctx, [[R[0] - 18, R[1] - 36], [R[0] + 12, R[1] - 36]], '#999', 2.5); break;
      case 'usb': L.box(ctx, R[0] - 9, R[1] - 46, 18, 34, '#3D6FD8', 3, 4); L.box(ctx, R[0] - 6, R[1] - 58, 12, 14, '#C9CED6', 2.5); break;
      case 'flashlight': { L.box(ctx, R[0] - 10, R[1] - 12, 46, 20, '#333', 3, 4); break; }
      case 'rifle': L.box(ctx, R[0] - 5, R[1] - 150, 10, 210, '#4A3A2A', 3, 3); L.box(ctx, R[0] - 4, R[1] - 190, 7, 50, '#333', 2.5); break;
      case 'hoe': L.line(ctx, [[R[0] + 30, R[1] - 60], [Lh[0] - 40, Lh[1] + 80]], '#8A6440', 8); L.poly(ctx, [[Lh[0] - 40, Lh[1] + 80], [Lh[0] - 75, Lh[1] + 70], [Lh[0] - 70, Lh[1] + 95]]); L.fs(ctx, '#888', 3); break;
      case 'pick': L.line(ctx, [[R[0], R[1] + 20], [R[0], R[1] - 110]], '#8A6440', 8); ctx.beginPath(); ctx.moveTo(R[0] - 55, R[1] - 95); ctx.quadraticCurveTo(R[0], R[1] - 135, R[0] + 55, R[1] - 95); ctx.lineWidth = 12; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#999'; ctx.stroke(); break;
      case 'ballot': L.box(ctx, R[0] - 34, R[1] - 90, 68, 90, '#FBF7EE', 3.5, 3); L.line(ctx, [[R[0] - 20, R[1] - 60], [R[0] + 20, R[1] - 60]], '#666', 3); break;
      case 'scarf': L.poly(ctx, [[mid[0] - 50, mid[1] - 20], [mid[0] + 50, mid[1] - 20], [mid[0], mid[1] + 30]]); L.fs(ctx, '#E1252B', 3.5); break;
      case 'stamp': L.box(ctx, R[0] - 18, R[1] - 10, 36, 30, '#7A4A2A', 3, 4); L.box(ctx, R[0] - 24, R[1] + 18, 48, 12, '#C8312F', 3, 2); break;
      case 'candle': L.box(ctx, R[0] - 8, R[1] - 50, 16, 46, '#F4EBD0', 3, 2); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = L.rg(ctx, R[0], R[1] - 62, 2, 90, ['rgba(255,200,90,0.5)', 'rgba(255,200,90,0)']); ctx.fillRect(R[0] - 90, R[1] - 150, 180, 180); ctx.restore(); L.ell(ctx, R[0], R[1] - 62 + Math.sin(t * 20) * 1.5, 7, 13, '#FFC23D', 2); break;
      case 'suitcase': L.box(ctx, R[0] - 30, R[1] - 6, 60, 46, '#8A5A3A', 3.5, 6); L.box(ctx, R[0] - 10, R[1] - 14, 20, 10, null, 3, 3); break;
      case 'cards': { const k = Math.floor(t * 2.5) % 2; L.box(ctx, mid[0] - 40, mid[1] - 60, 80, 56, k ? '#E1252B' : '#F2C230', 3.5, 4); break; }
      case 'microphone': break;
      default: break;
    }
  };
  L.bowl = (ctx, x, y, s, rice = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (rice > 0) { ctx.beginPath(); ctx.ellipse(0, -2, 60, 26 * rice + 4, 0, Math.PI, TAU); L.fs(ctx, '#FFFDF5', 3.5); for (let i = 0; i < 9 * rice; i++) L.ell(ctx, -40 + i * 10, -6 - (i % 3) * 5 * rice, 4, 2.5, '#EDE6D6', 0); }
    ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(-64, 60, 0, 62); ctx.quadraticCurveTo(64, 60, 70, 0); ctx.closePath(); L.fs(ctx, L.lg(ctx, -70, 0, 70, 0, ['#EDEFF4', '#C4CCDA']), 4);
    L.line(ctx, [[-50, 22], [50, 22]], '#3A72C9', 5);
    L.ell(ctx, 0, 0, 70, 12, rice > 0 ? null : '#E6E1D3', 4);
    ctx.restore();
  };

  globalThis.L = L;
})();
