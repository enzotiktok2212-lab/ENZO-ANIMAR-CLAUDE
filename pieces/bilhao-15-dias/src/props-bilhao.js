// =====================================================================
//  "1 BILHÃO EM 15 DIAS" — cast, props and sets. A more serious look than the chibi kit: taller people
//  (~6 heads), jointed arms and legs (shoulder/elbow, hip/knee), smaller eyes and real brows, clean thin ink,
//  deeper colours (navy, charcoal, gold, money green), light from the upper left on every set.
// =====================================================================
const GOLD_C = '#f2c14e', INK = '#1d1a24', MONEY = '#3fbf7f', NAVY = '#1c2440';
const LW = 4.5;
const xs = (path, fill, o = {}) => cbShape(path, fill, { lw: LW, shade: 8, ...o });

// ---------------------------------------------------------------- the jointed figure
// exec(x, y, s, P): feet centre (x, y), scale s (1 = ~750 px tall).
// P = { skin, hair: { style: 'quiff'|'short'|'bun'|'long'|'bald'|'cap', color }, shirt, jacket, tie, pants, shoes,
//       face: 'neutral'|'smile'|'grin'|'shock'|'worried'|'smug'|'serious'|'sad'|'shout'|'talk',
//       arms: [L, R] (names or [upper, fore] angles: 0 = down, + = outwards, rad), legs: 'stand'|'wide'|'walk'|'jump'|'sit',
//       walk: phase (rad), shades: true, beard, lean, look (-1..1), hold: (hx, hy, side) => draw in a hand, focus, key }
const ARM = {
  down: [0.1, 0.04], hip: [0.62, -0.95], up: [2.45, 2.85], high: [2.95, 3.08], point: [1.5, 1.52], front: [0.28, -1.05],
  phone: [0.32, -2.55], chin: [0.3, -2.25], shrug: [0.75, 1.85], head: [2.2, -2.65], cross: [0.25, -1.45], fist: [2.55, 3.1],
  give: [0.9, 1.25], reach: [1.1, 0.85], show: [0.55, -0.35], wave: [2.3, 2.7], keys: [1.25, 0.6],
};
const armPose = (a, side, t) => {
  if (Array.isArray(a)) return a;
  const b = ARM[a] || ARM.down;
  if (a === 'wave') return [b[0], b[1] + Math.sin(t * 13) * 0.35];
  if (a === 'fist') return [b[0] + Math.sin(t * 9) * 0.12, b[1] + Math.sin(t * 9) * 0.12];
  return b;
};
function exec(x, y, s, P) {
  const key = P.key || 'p', t = TT;
  const breathe = Math.sin(t * TAU * 0.7 + key.length) * 2.5;
  const skin = P.skin || CB.skin.tan;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (!P.noShadow) cbFloorShadow(0, 0, 120, 20, 0.36);
  if (P.lean) ctx.rotate(P.lean);
  if (P.sq) ctx.scale(1 + P.sq, 1 - P.sq);
  // ---- legs
  const legs = P.legs || (P.walk != null ? 'walk' : 'stand'), hipY = -330 + (legs === 'sit' ? 120 : 0), hipX = 34;
  const pants = P.pants || '#2a2f45', shoes = P.shoes || '#16131a';
  const legPts = (side) => {
    const sx = side;
    if (legs === 'sit') return [[sx * hipX, hipY], [sx * (hipX + 60), hipY + 30], [sx * (hipX + 50), -10]];
    if (legs === 'wide') return [[sx * hipX, hipY], [sx * (hipX + 40), -170], [sx * (hipX + 72), -18]];
    if (legs === 'jump') return [[sx * hipX, hipY], [sx * (hipX + 34), -200], [sx * (hipX + 10), -70]];
    if (legs === 'walk') { const ph = (P.walk || 0) + (side < 0 ? 0 : Math.PI), lift = Math.max(0, Math.sin(ph)) * 46;
      return [[sx * hipX, hipY], [sx * (hipX + 6 + lift * 0.3), -172 - lift * 0.6], [sx * (hipX + 2), -18 - lift]]; }
    return [[sx * hipX, hipY], [sx * (hipX + 4), -172], [sx * (hipX + 6), -18]];
  };
  for (const side of [-1, 1]) {
    const [h, k, a] = legPts(side);
    xs(cbP.multi(cbP.cap(h[0], h[1], k[0], k[1], 29), cbP.cap(k[0], k[1], a[0], a[1], 25)), pants, { bb: [hipY, 0], shade: 6, outer: true, lw: LW });
    xs(cbP.ell(a[0] + side * 12, a[1] + 4, 38, 17), shoes, { bb: [a[1] - 17, a[1] + 17], shade: 4 });
  }
  // ---- torso
  const shY = -585 + breathe, shX = 82, wX = 62;
  const torso = cbP.smooth([[-shX, shY + 10], [-shX + 6, shY - 4], [0, shY - 12], [shX - 6, shY - 4], [shX, shY + 10], [wX + 6, hipY + 10], [wX + 4, hipY + 26], [0, hipY + 30], [-wX - 4, hipY + 26], [-wX - 6, hipY + 10]]);
  const top = P.jacket || P.shirt || '#e9ecf2';
  // arms first if behind? (no: both arms drawn after the torso, the jacket sleeves in its colour)
  xs(torso, top, { bb: [shY, hipY], shade: 10 });
  if (P.jacket) {   // shirt V, lapels, buttons, pocket square
    xs(cbP.poly([[-30, shY - 8], [30, shY - 8], [0, shY + 130]]), P.shirt || '#f4f5f8', { flat: true, shade: 0 });
    if (P.tie) xs(cbP.poly([[-10, shY + 4], [10, shY + 4], [15, shY + 105], [0, shY + 125], [-15, shY + 105]]), P.tie, { bb: [shY, shY + 125], shade: 3, lw: 3.5 });
    for (const sx of [-1, 1]) cbLine([[sx * 32, shY - 8], [sx * 50, shY + 60], [sx * 4, shY + 140]], { w: 4, c: cbTone(P.jacket, -0.45) });
    for (const by of [shY + 175, shY + 220]) { ctx.fillStyle = cbTone(P.jacket, -0.4); ctx.beginPath(); ctx.arc(0, by, 6, 0, TAU); ctx.fill(); }
    if (P.square) xs(cbP.poly([[38, shY + 70], [62, shY + 64], [58, shY + 82], [40, shY + 84]]), P.square, { flat: true, shade: 0, lw: 3 });
  } else {
    // collar + placket of a shirt / polo
    xs(cbP.multi(cbP.poly([[-30, shY - 8], [0, shY + 26], [-8, shY + 34], [-38, shY + 6]]), cbP.poly([[30, shY - 8], [0, shY + 26], [8, shY + 34], [38, shY + 6]])), cbTone(top, 0.12), { flat: true, shade: 0, lw: 3.5 });
    cbLine([[0, shY + 26], [0, shY + 150]], { w: 3.5, c: cbTone(top, -0.35) });
    for (const by of [shY + 62, shY + 104, shY + 146]) { ctx.fillStyle = cbTone(top, -0.3); ctx.beginPath(); ctx.arc(0, by, 4.5, 0, TAU); ctx.fill(); }
  }
  // belt
  if (!P.jacket) xs(cbP.rr(-wX - 6, hipY - 6, 2 * wX + 12, 22, 6), '#2b2228', { flat: true, shade: 0, lw: 3.5 });
  // ---- neck + head
  const headY = shY - 92 + breathe * 0.4, r = 64;
  xs(cbP.rr(-20, shY - 40, 40, 50, 12), cbTone(skin, -0.12), { flat: true, shade: 0, lw: 3.5 });
  const A = P.arms || ['down', 'down'];
  const hand = {};
  for (const side of [-1, 1]) {
    const [u, f] = armPose(A[side < 0 ? 0 : 1], side, t + side), sx = side;
    const s0 = [sx * (shX - 12), shY + 16], L1 = 128, L2 = 124;
    const e = [s0[0] + sx * Math.sin(u) * L1, s0[1] + Math.cos(u) * L1], hnd = [e[0] + sx * Math.sin(f) * L2, e[1] + Math.cos(f) * L2];
    hand[side] = hnd;
    const sleeve = P.jacket || top;
    const drawArm = () => {
      xs(cbP.multi(cbP.cap(s0[0], s0[1], e[0], e[1], 24), cbP.cap(e[0], e[1], hnd[0], hnd[1], 21)), sleeve, { bb: [shY, shY + 250], shade: 6, outer: true });
      if (P.jacket) { const cuff = [lerp(e[0], hnd[0], 0.86), lerp(e[1], hnd[1], 0.86)]; ctx.save(); ctx.lineWidth = 6; ctx.strokeStyle = P.shirt || '#f4f5f8'; ctx.beginPath(); ctx.arc(cuff[0], cuff[1], 19, 0, TAU); ctx.stroke(); ctx.restore(); }
      if (P.watch && side > 0) { const wp = [lerp(e[0], hnd[0], 0.8), lerp(e[1], hnd[1], 0.8)]; xs(cbP.ell(wp[0], wp[1], 16, 16), GOLD_C, { flat: true, shade: 0, lw: 3.5 }); }
      xs(cbP.ell(hnd[0], hnd[1], 22, 24), skin, { bb: [hnd[1] - 24, hnd[1] + 24], shade: 4 });
    };
    const late = Array.isArray(A[side < 0 ? 0 : 1]) ? false : ['phone', 'chin', 'head'].includes(A[side < 0 ? 0 : 1]);
    if (!late) drawArm(); else hand['late' + side] = drawArm;
  }
  // head
  const hair = P.hair || { style: 'quiff', color: '#2a1d18' };
  execHead(0, headY, r, P, skin, hair);
  for (const side of [-1, 1]) if (hand['late' + side]) hand['late' + side]();
  for (const side of [-1, 1]) if (P.hold && P.hold[side < 0 ? 0 : 1]) { ctx.save(); P.hold[side < 0 ? 0 : 1](hand[side][0], hand[side][1]); ctx.restore(); }
  ctx.restore();
  const head = [x + 0 * s, y + headY * s];
  if (globalThis.FOCUS && P.focus) { const m = ctx.getTransform(); FOCUS.push({ key: P.focus, x: m.a * head[0] + m.c * head[1] + m.e, y: m.b * head[0] + m.d * head[1] + m.f, r: r * 1.15 * s * Math.hypot(m.a, m.b) }); }
  return { head, r: r * s, hands: [[x + hand[-1][0] * s, y + hand[-1][1] * s], [x + hand[1][0] * s, y + hand[1][1] * s]], top: y + (headY - r * 1.3) * s, chest: y + (shY + 80) * s };
}
function execHead(x, y, r, P, skin, hair) {
  const look = (P.look || 0) * r * 0.1, F = P.face || 'neutral', key = P.key || 'p';
  // back hair
  if (hair.style === 'long') xs(cbP.smooth([[x - r * 0.95, y - r * 0.4], [x - r * 1.05, y + r * 0.9], [x - r * 0.7, y + r * 1.5], [x + r * 0.7, y + r * 1.5], [x + r * 1.05, y + r * 0.9], [x + r * 0.95, y - r * 0.4], [x, y - r * 1.1]]), hair.color, { bb: [y - r, y + r * 1.5], shade: 8 });
  if (hair.style === 'bun') xs(cbP.ell(x, y - r * 1.05, r * 0.42, r * 0.36), hair.color, { bb: [y - r * 1.4, y - r * 0.7], shade: 6 });
  // ears
  for (const sx of [-1, 1]) xs(cbP.ell(x + sx * r * 0.86, y + r * 0.1, r * 0.16, r * 0.22), cbTone(skin, -0.04), { flat: true, shade: 0, lw: 3.5 });
  // face: a slightly long oval with a jaw
  const face = cbP.smooth([[x - r * 0.86, y - r * 0.3], [x - r * 0.84, y + r * 0.45], [x - r * 0.5, y + r * 0.98], [x, y + r * 1.1], [x + r * 0.5, y + r * 0.98], [x + r * 0.84, y + r * 0.45], [x + r * 0.86, y - r * 0.3], [x + r * 0.6, y - r * 0.95], [x, y - r * 1.06], [x - r * 0.6, y - r * 0.95]]);
  let fc = skin; if (P.red) fc = cbMix(skin, '#ff5a4a', P.red * 0.5); if (P.pale) fc = cbMix(skin, '#cfe3d8', P.pale * 0.5);
  xs(face, fc, { bb: [y - r, y + r], shade: 10 });
  if (P.beard) { ctx.save(); ctx.beginPath(); face(); ctx.clip(); ctx.fillStyle = P.beard; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.ellipse(x, y + r * 0.85, r * 0.75, r * 0.42, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  // front hair
  const hc = hair.color || '#2a1d18';
  if (hair.style === 'quiff') xs(cbP.smooth([[x - r * 0.9, y - r * 0.1], [x - r * 0.95, y - r * 0.75], [x - r * 0.55, y - r * 1.25], [x + r * 0.2, y - r * 1.38], [x + r * 0.85, y - r * 1.12], [x + r * 0.95, y - r * 0.45], [x + r * 0.86, y - r * 0.12], [x + r * 0.7, y - r * 0.6], [x + r * 0.1, y - r * 0.72], [x - r * 0.55, y - r * 0.62], [x - r * 0.78, y - r * 0.3]]), hc, { bb: [y - r * 1.4, y], shade: 8 });
  else if (hair.style === 'short') xs(cbP.smooth([[x - r * 0.88, y - r * 0.15], [x - r * 0.9, y - r * 0.8], [x - r * 0.3, y - r * 1.12], [x + r * 0.4, y - r * 1.12], [x + r * 0.9, y - r * 0.8], [x + r * 0.88, y - r * 0.15], [x + r * 0.7, y - r * 0.55], [x, y - r * 0.7], [x - r * 0.7, y - r * 0.55]]), hc, { bb: [y - r * 1.2, y], shade: 7 });
  else if (hair.style === 'bald') { for (const sx of [-1, 1]) xs(cbP.ell(x + sx * r * 0.8, y - r * 0.3, r * 0.18, r * 0.34), hc, { flat: true, shade: 0, lw: 3 }); }
  else if (hair.style === 'long' || hair.style === 'bun') xs(cbP.smooth([[x - r * 0.92, y + r * 0.1], [x - r * 0.95, y - r * 0.7], [x - r * 0.4, y - r * 1.12], [x + r * 0.5, y - r * 1.1], [x + r * 0.95, y - r * 0.7], [x + r * 0.92, y + r * 0.1], [x + r * 0.75, y - r * 0.45], [x + r * 0.1, y - r * 0.66], [x - r * 0.2, y - r * 0.4], [x - r * 0.75, y - r * 0.5]]), hc, { bb: [y - r * 1.2, y], shade: 7 });
  else if (hair.style === 'cap') { xs(cbP.smooth([[x - r * 0.92, y - r * 0.25], [x - r * 0.9, y - r * 0.85], [x, y - r * 1.2], [x + r * 0.9, y - r * 0.85], [x + r * 0.92, y - r * 0.25]]), hair.cap || '#1d2a4a', { bb: [y - r * 1.2, y], shade: 6 }); xs(cbP.rr(x - r * 1.0, y - r * 0.38, r * 2.0, r * 0.2, 8), cbTone(hair.cap || '#1d2a4a', -0.2), { flat: true, shade: 0, lw: 3.5 }); if (hair.badge) cbText(hair.badge, x, y - r * 0.55, r * 0.32, { color: GOLD_C, stroke: 0 }); }
  // brows by expression
  const ey = y + r * 0.12, ex = r * 0.36;
  const BR = { neutral: [0, 0], smile: [0.1, 0], grin: [0.15, 0], shock: [0.5, 0.1], worried: [0.35, -0.5], smug: [-0.1, 0.35], serious: [-0.15, 0.45], sad: [0.2, -0.6], shout: [-0.1, 0.5], talk: [0.05, 0] }[F] || [0, 0];
  const blink = ((Math.floor(TT * FPS) + key.length * 17) % 97) < 3;
  for (const sx of [-1, 1]) {
    const cx = x + sx * ex + look;
    if (!P.shades) {
      if (blink || F === 'grin') cbLine([[cx - r * 0.12, ey + (F === 'grin' ? 2 : 0)], [cx, ey + (F === 'grin' ? -r * 0.08 : r * 0.04)], [cx + r * 0.12, ey + (F === 'grin' ? 2 : 0)]], { w: 5, curve: true, c: INK });
      else {
        const big = F === 'shock' ? 1.25 : 1, rx = r * 0.12 * big, ry = r * 0.14 * big;
        xs(cbP.ell(cx, ey, rx, ry), '#fbfbfd', { flat: true, shade: 0, lw: 3.5 });
        ctx.fillStyle = '#3b2a20'; ctx.beginPath(); ctx.ellipse(cx + look * 0.25, ey + ry * 0.1, rx * 0.62, ry * 0.66, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = '#0f0b0a'; ctx.beginPath(); ctx.ellipse(cx + look * 0.25, ey + ry * 0.12, rx * 0.3, ry * 0.32, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx - rx * 0.25 + look * 0.25, ey - ry * 0.3, rx * 0.22, 0, TAU); ctx.fill();
        if (F === 'smug' || F === 'serious') { ctx.save(); ctx.beginPath(); ctx.ellipse(cx, ey, rx * 1.05, ry * 1.05, 0, 0, TAU); ctx.clip(); ctx.fillStyle = cbTone(skin, -0.06); ctx.fillRect(cx - rx * 1.2, ey - ry * 1.3, rx * 2.4, ry * (F === 'smug' ? 1.05 : 0.8)); ctx.restore(); cbLine([[cx - rx, ey - ry * (F === 'smug' ? 0.25 : 0.5)], [cx + rx, ey - ry * (F === 'smug' ? 0.25 : 0.5)]], { w: 3.5, c: INK }); }
      }
    }
    const by = ey - r * 0.32 - BR[0] * r * 0.2;
    cbShape(cbP.cap(cx - r * 0.16, by + sx * BR[1] * r * 0.09, cx + r * 0.16, by - sx * BR[1] * r * 0.09, 5.5), cbTone(hc === '#e8e8e8' ? '#8a8a8a' : hc, -0.1), { flat: true, shade: 0, line: false });
  }
  if (P.shades) {   // aviator sunglasses with a glint
    for (const sx of [-1, 1]) { const cx = x + sx * ex + look; xs(cbP.smooth([[cx - r * 0.26, ey - r * 0.14], [cx + r * 0.26, ey - r * 0.14], [cx + r * 0.22, ey + r * 0.14], [cx, ey + r * 0.22], [cx - r * 0.22, ey + r * 0.14]]), '#14141c', { flat: true, shade: 0, lw: 4 });
      ctx.save(); ctx.globalAlpha = 0.55; cbLine([[cx - r * 0.14, ey - r * 0.04], [cx - r * 0.02, ey - r * 0.1]], { w: 5, c: '#9fb8ff' }); ctx.restore(); }
    cbLine([[x - ex + r * 0.26 + look, ey - r * 0.1], [x + ex - r * 0.26 + look, ey - r * 0.1]], { w: 4.5, c: INK });
  }
  // nose (a soft side shadow + tip)
  cbLine([[x + look + r * 0.04, ey + r * 0.06], [x + look + r * 0.1, ey + r * 0.36], [x + look - r * 0.04, ey + r * 0.4]], { w: 4, c: cbTone(skin, -0.4) });
  // mouth
  const my = y + r * 0.72, mx = x + look * 0.7;
  if (F === 'smile' || F === 'neutral' && false) cbLine([[mx - r * 0.2, my - 3], [mx, my + r * 0.1], [mx + r * 0.2, my - 3]], { w: 4.5, curve: true, c: INK });
  else if (F === 'grin') { xs(() => { ctx.moveTo(mx - r * 0.3, my - r * 0.06); ctx.quadraticCurveTo(mx, my + r * 0.4, mx + r * 0.3, my - r * 0.06); ctx.closePath(); }, '#5a1f22', { flat: true, shade: 0, lw: 4 }); ctx.save(); ctx.beginPath(); ctx.moveTo(mx - r * 0.3, my - r * 0.06); ctx.quadraticCurveTo(mx, my + r * 0.4, mx + r * 0.3, my - r * 0.06); ctx.closePath(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(mx - r * 0.3, my - r * 0.08, r * 0.6, r * 0.09); ctx.restore(); }
  else if (F === 'shock' || F === 'shout') xs(cbP.ell(mx, my + r * 0.06, r * (F === 'shout' ? 0.2 : 0.13), r * (F === 'shout' ? 0.17 : 0.2)), '#5a1f22', { flat: true, shade: 0, lw: 4 });
  else if (F === 'worried' || F === 'sad') cbLine([[mx - r * 0.18, my + r * 0.08], [mx, my - r * 0.04], [mx + r * 0.18, my + r * 0.08]], { w: 4.5, curve: true, c: INK });
  else if (F === 'smug') cbLine([[mx - r * 0.16, my + 2], [mx + r * 0.08, my + 2], [mx + r * 0.22, my - r * 0.08]], { w: 4.5, c: INK });
  else if (F === 'talk') { const o = 0.04 + 0.08 * Math.abs(Math.sin(TT * 18)); xs(cbP.ell(mx, my + r * 0.02, r * 0.14, r * o + 2), '#5a1f22', { flat: true, shade: 0, lw: 3.5 }); }
  else cbLine([[mx - r * 0.15, my + 2], [mx + r * 0.15, my + 2]], { w: 4.5, c: INK });
}
// ---- the cast
const LEO_SKIN = '#e9b08a';
const LEOP = (o = {}) => ({ key: 'leo', focus: 'leo', skin: LEO_SKIN, hair: { style: 'quiff', color: '#2b1d17' }, shirt: '#c8323a', pants: '#232838', shoes: '#141218', ...o });
const LEOR = (o = {}) => LEOP({ jacket: '#1f2233', shirt: '#f3f4f8', tie: null, square: GOLD_C, pants: '#1f2233', shoes: '#0e0c10', watch: true, ...o });
const PERSON = [
  { skin: '#8a5a3c', hair: { style: 'short', color: '#1a1412' }, shirt: '#3a6fd8', pants: '#2a2f45' },
  { skin: '#f0c6a4', hair: { style: 'bun', color: '#6a3a22' }, shirt: '#e8e2d6', jacket: '#3b4a6b', pants: '#2a2f45' },
  { skin: '#c48a62', hair: { style: 'long', color: '#1a1412' }, shirt: '#2f9a72', pants: '#2a2f45' },
  { skin: '#e9b896', hair: { style: 'bald', color: '#6a6060' }, shirt: '#f3f4f8', jacket: '#55555f', tie: '#7a1f2a', pants: '#3a3a44', beard: '#6a6060' },
  { skin: '#6e4530', hair: { style: 'short', color: '#121010' }, shirt: '#f3f4f8', jacket: '#111218', tie: '#111218', pants: '#111218' },
];
const NPC = (i, o = {}) => ({ key: 'npc' + i, ...PERSON[i % PERSON.length], ...o });
const BOSS = (o = {}) => ({ key: 'boss', skin: '#e9b896', hair: { style: 'bald', color: '#7a6a62' }, beard: '#7a6a62', shirt: '#f3f4f8', jacket: '#4a4f5f', tie: '#2a5ab8', pants: '#3a3d48', ...o });
const LAWYER = (o = {}) => ({ key: 'adv', skin: '#d9a27e', hair: { style: 'short', color: '#4a4a52' }, shirt: '#f3f4f8', jacket: '#15161d', tie: '#8a1c24', pants: '#15161d', ...o });

// ---------------------------------------------------------------- the HUD: balance + day (screen space, drawn by render.js)
// Balance keyframes [time, value]: the number counts between keys in 0.45 s; a drop flashes red, a gain green.
const BAL = [];
const DAYK = [];
function hudBuild() {
  const w = (s, from = 0) => { const n = (q) => q.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase(); const x = WORDS.find((q) => q.t0 >= from - 0.02 && n(q.w).startsWith(n(s))); return x ? x.t0 : 0; };
  const B = 1e9, M = 1e6;
  BAL.push([0, 0], [0.25, B]);
  const tf = w('Perde', 9); BAL.push([tf, 0], [w('Moleza', 15), B]);
  const tAcc = w('aperta', 30); BAL.push([tAcc, 0], [w('PIX', 34), B]);
  BAL.push([w('Embrulha', 48), B - 4 * M], [w('Embrulha', 50), B - 8 * M], [w('Põe', 51), B - 26 * M], [w('sessenta', 53), B - 60 * M]);
  BAL.push([w('setenta', 57), B - 135 * M], [w('Rolex', 64), B - 140 * M], [w('roupa', 65), B - 144 * M], [w('iPhone', 66), B - 150 * M]);
  BAL.push([w('trezentos', 95), B - 450 * M], [w('duzentos', 99), B - 700 * M], [w('vinte', 105), B - 720 * M]);
  DAYK.push([0, 0], [w('PIX', 34), 1], [w('segundo', 70), 2], [w('jatinho', 94), 3], [w('superiate', 97), 4], [w('cinco', 108), 5]);
}
function balAt(t) {
  let i = 0; for (let k = 0; k < BAL.length; k++) if (BAL[k][0] <= t) i = k;
  const [t0, v1] = BAL[i], v0 = i > 0 ? BAL[i - 1][1] : 0, u = EZ.o3(clamp((t - t0) / 0.45));
  return { v: v0 + (v1 - v0) * u, d: v1 - v0, since: t - t0 };
}
const dayAt = (t) => { let d = 0; for (const [t0, v] of DAYK) if (t >= t0) d = v; return d; };
const fmtBRL = (v) => 'R$ ' + Math.round(v).toLocaleString('pt-BR') + ',00';
function drawHud(t) {
  const b = balAt(t), str = fmtBRL(b.v), size = 50, w = Math.max(560, cbTextW(str, size) + 150), x = (W - w) / 2, y = 196;
  const fl = b.since < 0.6 && b.d !== 0 ? 1 - b.since / 0.6 : 0, col = b.d < 0 ? '#ff4d5a' : '#3fe08f';
  const pop = b.since < 0.3 && b.d !== 0 ? 1 + 0.08 * Math.sin(b.since / 0.3 * Math.PI) : 1;
  ctx.save(); ctx.translate(W / 2, y + 48); ctx.scale(pop, pop); ctx.translate(-W / 2, -(y + 48));
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
  const g = ctx.createLinearGradient(0, y, 0, y + 96); g.addColorStop(0, '#2a2547'); g.addColorStop(1, '#16132a');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x, y, w, 96, 26); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 4; ctx.strokeStyle = fl > 0 ? col : 'rgba(255,255,255,0.22)'; ctx.stroke();
  // the R$ badge
  ctx.fillStyle = '#7b5cff'; ctx.beginPath(); ctx.arc(x + 54, y + 48, 30, 0, TAU); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.stroke();
  cbText('R$', x + 54, y + 58, 26, { color: '#fff', stroke: 0 });
  cbText('SALDO', x + 120, y + 30, 18, { color: 'rgba(255,255,255,0.6)', stroke: 0, align: 'left' });
  ctx.save(); ctx.textAlign = 'left'; ctx.font = `900 ${size}px ${CB.font}`; ctx.fillStyle = fl > 0 ? cbMix('#ffffff', col, fl) : '#ffffff'; ctx.fillText(str, x + 104, y + 76); ctx.restore();
  // the green progress line = what is left of the billion
  const k = clamp(b.v / 1e9); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.roundRect(x + 104, y + 84, w - 140, 6, 3); ctx.fill();
  ctx.fillStyle = '#3fe08f'; ctx.beginPath(); ctx.roundRect(x + 104, y + 84, (w - 140) * k, 6, 3); ctx.fill();
  ctx.restore();
  if (fl > 0) { const dstr = (b.d < 0 ? '− ' : '+ ') + fmtShort(Math.abs(b.d)); ctx.save(); ctx.globalAlpha = Math.min(1, fl * 1.6); ctx.translate(W / 2 + w / 2 - 40, y + 130 + (1 - fl) * 30); cbText(dstr, 0, 0, 40, { color: col, stroke: 8 }); ctx.restore(); }
  const d = dayAt(t);
  if (d > 0) {
    const dw = 230, dx = (W - dw) / 2, dy = y + 108, since = t - DAYK.filter((q) => q[1] === d)[0][0], k2 = since < 0.35 ? EZ.back(clamp(since / 0.35)) : 1;
    ctx.save(); ctx.translate(W / 2, dy + 22); ctx.scale(k2, k2); ctx.translate(-W / 2, -(dy + 22));
    ctx.fillStyle = '#16132a'; ctx.beginPath(); ctx.roundRect(dx, dy, dw, 44, 22); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#3fe08f'; ctx.stroke();
    ctx.fillStyle = '#3fe08f'; ctx.beginPath(); ctx.arc(dx + 26, dy + 22, 9, 0, TAU); ctx.fill();
    cbText(`DIA ${d} DE 15`, W / 2 + 12, dy + 32, 26, { color: '#fff', stroke: 0 }); ctx.restore();
  }
}
const fmtShort = (v) => v >= 1e9 ? 'R$ ' + (v / 1e9).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' BI' : 'R$ ' + Math.round(v / 1e6) + ' MI';

// ---------------------------------------------------------------- generic graphic bits
// a round icon badge (the "aids" that pop in): disc + ring + a drawn glyph
function badge(x, y, r, k, glyph, o = {}) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0);
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  ctx.fillStyle = o.bg || '#1c1838'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = r * 0.09; ctx.strokeStyle = o.ring || '#8f7bff'; ctx.stroke();
  glyph(r); if (o.no) { ctx.lineWidth = r * 0.14; ctx.strokeStyle = '#ff3b4a'; ctx.beginPath(); ctx.arc(0, 0, r * 0.98, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r * 0.7, -r * 0.7); ctx.lineTo(r * 0.7, r * 0.7); ctx.stroke(); }
  if (o.ok) { const q = r * 0.42; ctx.save(); ctx.translate(r * 0.72, r * 0.72); ctx.fillStyle = '#2fd07a'; ctx.beginPath(); ctx.arc(0, 0, q, 0, TAU); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.lineWidth = q * 0.28; ctx.beginPath(); ctx.moveTo(-q * 0.45, 0); ctx.lineTo(-q * 0.1, q * 0.35); ctx.lineTo(q * 0.5, -q * 0.35); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
const GL = {   // glyphs drawn inside a badge of radius r
  house: (r) => { xs(cbP.poly([[-r * 0.5, -r * 0.02], [0, -r * 0.5], [r * 0.5, -r * 0.02]]), '#ff6b6b', { flat: true, shade: 0, lw: 3 }); xs(cbP.rr(-r * 0.38, -r * 0.05, r * 0.76, r * 0.5, 4), '#f3f0ff', { flat: true, shade: 0, lw: 3 }); xs(cbP.rr(-r * 0.1, r * 0.15, r * 0.2, r * 0.3, 3), '#7b5cff', { flat: true, shade: 0, lw: 2.5 }); },
  car: (r) => { xs(cbP.smooth([[-r * 0.6, r * 0.15], [-r * 0.5, -r * 0.08], [-r * 0.2, -r * 0.3], [r * 0.25, -r * 0.3], [r * 0.5, -r * 0.06], [r * 0.62, r * 0.15], [r * 0.6, r * 0.25], [-r * 0.6, r * 0.25]]), '#ff4d6d', { flat: true, shade: 0, lw: 3 }); for (const sx of [-1, 1]) xs(cbP.ell(sx * r * 0.33, r * 0.25, r * 0.13, r * 0.13), '#222', { flat: true, shade: 0, lw: 2.5 }); },
  phone: (r) => { xs(cbP.rr(-r * 0.25, -r * 0.45, r * 0.5, r * 0.9, 8), '#2b2b38', { flat: true, shade: 0, lw: 3 }); ctx.fillStyle = '#7fd4ff'; ctx.fillRect(-r * 0.18, -r * 0.36, r * 0.36, r * 0.64); },
  chart: (r) => { for (let i = 0; i < 3; i++) xs(cbP.rr(-r * 0.45 + i * r * 0.32, r * 0.35 - r * 0.25 * (i + 1), r * 0.22, r * 0.25 * (i + 1), 3), ['#3fe08f', '#ffd23f', '#5bc0ff'][i], { flat: true, shade: 0, lw: 2.5 }); cbLine([[-r * 0.5, r * 0.05], [-r * 0.1, -r * 0.2], [r * 0.15, -r * 0.05], [r * 0.5, -r * 0.45]], { w: 5, c: '#3fe08f' }); },
  gift: (r) => { xs(cbP.rr(-r * 0.42, -r * 0.15, r * 0.84, r * 0.58, 4), '#ff5f8f', { flat: true, shade: 0, lw: 3 }); xs(cbP.rr(-r * 0.48, -r * 0.32, r * 0.96, r * 0.2, 4), '#ff86a8', { flat: true, shade: 0, lw: 3 }); ctx.fillStyle = GOLD_C; ctx.fillRect(-r * 0.07, -r * 0.32, r * 0.14, r * 0.75); },
  pix: (r) => { ctx.save(); ctx.rotate(Math.PI / 4); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) xs(cbP.rr(a * r * 0.2 - r * 0.15, b * r * 0.2 - r * 0.15, r * 0.3, r * 0.3, r * 0.08), '#32bcad', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); },
  fire: (r) => { xs(cbP.smooth([[0, -r * 0.55], [r * 0.35, -r * 0.1], [r * 0.32, r * 0.3], [0, r * 0.5], [-r * 0.32, r * 0.3], [-r * 0.35, -r * 0.05], [-r * 0.12, -r * 0.2]]), '#ff8a2b', { flat: true, shade: 0, lw: 3 }); xs(cbP.ell(0, r * 0.2, r * 0.15, r * 0.22), '#ffd23f', { flat: true, shade: 0, lw: 2 }); },
  cart: (r) => { cbLine([[-r * 0.55, -r * 0.35], [-r * 0.38, -r * 0.35], [-r * 0.25, r * 0.2], [r * 0.4, r * 0.2], [r * 0.5, -r * 0.2], [-r * 0.32, -r * 0.2]], { w: 6, c: '#f3f0ff' }); for (const sx of [-1, 1]) xs(cbP.ell(sx * r * 0.2 + r * 0.07, r * 0.36, r * 0.09, r * 0.09), '#f3f0ff', { flat: true, shade: 0, lw: 2 }); cbText('?', r * 0.1, r * 0.05, r * 0.36, { color: '#ffd23f', stroke: 0 }); },
  cash: (r) => { xs(cbP.rr(-r * 0.5, -r * 0.28, r, r * 0.56, 6), MONEY, { flat: true, shade: 0, lw: 3 }); xs(cbP.ell(0, 0, r * 0.16, r * 0.16), '#bff0d4', { flat: true, shade: 0, lw: 2.5 }); },
  box: (r) => { xs(cbP.rr(-r * 0.45, -r * 0.35, r * 0.9, r * 0.7, 4), '#c98a4b', { flat: true, shade: 0, lw: 3 }); ctx.fillStyle = '#e8b878'; ctx.fillRect(-r * 0.08, -r * 0.35, r * 0.16, r * 0.7); },
  clock: (r) => { xs(cbP.ell(0, 0, r * 0.52, r * 0.52), '#f3f0ff', { flat: true, shade: 0, lw: 3 }); cbLine([[0, 0], [0, -r * 0.36]], { w: 6, c: INK }); cbLine([[0, 0], [r * 0.25 * Math.cos(TT * 3), r * 0.25 * Math.sin(TT * 3)]], { w: 6, c: '#ff4d5a' }); },
  coin: (r) => { xs(cbP.ell(0, 0, r * 0.5, r * 0.5), GOLD_C, { bb: [-r * 0.5, r * 0.5], shade: 4, lw: 3 }); cbText('1¢', 0, r * 0.15, r * 0.42, { color: '#8a5a12', stroke: 0 }); },
  hand: (r) => { cbText('🤝', 0, r * 0.2, r * 0.7, { stroke: 0 }); },
};
// a check / X stamp that slams
function slamX(x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * (1.6 - 0.6 * k), s * (1.6 - 0.6 * k)); ctx.globalAlpha = clamp(k * 2); ctx.lineCap = 'round'; ctx.lineWidth = 64; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(-180, -180); ctx.lineTo(180, 180); ctx.moveTo(180, -180); ctx.lineTo(-180, 180); ctx.stroke(); ctx.lineWidth = 46; ctx.strokeStyle = '#ff3b4a'; ctx.stroke(); ctx.restore(); }
// a pill label with an outline (top band / inline)
function pill(str, x, y, size, k, bg = '#16132a', fg = '#fff', o = {}) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0);
  const w = cbTextW(str, size) + size * 1.2, h = size * 1.55;
  ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8; ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 5; ctx.strokeStyle = o.ring || '#3fe08f'; ctx.stroke();
  cbText(str, 0, size * 0.36, size, { color: fg, stroke: 0 }); ctx.restore();
}
// the big money change card "− R$ 60 MI"
function moneyCard(str, x, y, k, neg = true, size = 92) { pill(str, x, y, size, k, neg ? '#2a0f18' : '#0f2a1c', neg ? '#ff5a68' : '#4cf0a0', { ring: neg ? '#ff5a68' : '#4cf0a0', rot: -0.03 }); }
// a gauge ring "R$ 150 MI · gastos em 2 dias"
function gauge(x, y, r, frac, big, small, k = 1, col = '#ffc94a') {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 30; ctx.fillStyle = '#16132a'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = r * 0.12; ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.beginPath(); ctx.arc(0, 0, r * 0.82, 0, TAU); ctx.stroke();
  ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(0, 0, r * 0.82, -Math.PI / 2, -Math.PI / 2 + TAU * frac); ctx.stroke();
  ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
  cbText(big, 0, r * 0.12, r * 0.34, { color: '#fff', stroke: 0 }); cbText(small, 0, r * 0.4, r * 0.15, { color: 'rgba(255,255,255,0.7)', stroke: 0 });
  ctx.restore();
}
// floating sparkles / money particles for "money" moments
function moneyBurst(x, y, lt, t0, n = 14, seed = 'mb') {
  if (lt < t0 || lt > t0 + 1.4) return; const u = (lt - t0) / 1.4, R = RNG(seed);
  for (let i = 0; i < n; i++) { const a = R.r(0, TAU), sp = R.r(380, 900), px = x + Math.cos(a) * sp * u, py = y + Math.sin(a) * sp * u * 0.8 + 700 * u * u;
    ctx.save(); ctx.globalAlpha = 1 - u; if (i % 3) cbReal(px, py, 0.45, [100, 200, 50][i % 3], a + u * 6); else cbCoin(px, py, 26, u * 20 + i); ctx.restore(); }
}

// ---------------------------------------------------------------- vehicles
// a low sports car, side view (facing right), wheel spin with lt; o: { color, kind: 'ferrari'|'lambo'|'bugatti'|'sedan' }
function sportsCar(x, y, s, lt, o = {}) {
  const c = o.color || '#d8222e', k = o.kind || 'ferrari';
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  cbFloorShadow(0, 4, 330, 26, 0.45);
  const body = k === 'lambo' ? [[-300, -40], [-290, -90], [-180, -112], [-40, -190], [90, -186], [250, -112], [312, -96], [318, -40], [300, -22], [-296, -22]]
    : k === 'bugatti' ? [[-300, -40], [-296, -104], [-170, -126], [-50, -196], [110, -192], [240, -126], [310, -108], [318, -44], [300, -22], [-296, -22]]
    : k === 'sedan' ? [[-300, -40], [-300, -110], [-210, -124], [-120, -214], [130, -214], [210, -128], [306, -112], [314, -44], [300, -22], [-296, -22]]
    : [[-300, -40], [-294, -100], [-200, -118], [-70, -186], [80, -184], [210, -120], [310, -104], [318, -42], [300, -22], [-296, -22]];
  xs(cbP.smooth(body), c, { bb: [-200, -20], shade: 12 });
  // glass
  const gl = k === 'sedan' ? [[-180, -126], [-112, -200], [120, -200], [178, -128]] : k === 'lambo' ? [[-150, -116], [-36, -178], [80, -174], [200, -116]] : [[-170, -122], [-62, -176], [72, -174], [180, -122]];
  const gg = ctx.createLinearGradient(0, -200, 0, -116); gg.addColorStop(0, '#2c3550'); gg.addColorStop(1, '#5c6f9a');
  xs(cbP.poly(gl), '#3a4766', { flat: true, shade: 0, lw: 4 }); ctx.save(); ctx.beginPath(); cbP.poly(gl)(); ctx.clip(); ctx.fillStyle = gg; ctx.fillRect(-300, -220, 600, 120); ctx.globalAlpha = 0.35; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-60, -200); ctx.lineTo(-10, -200); ctx.lineTo(-90, -110); ctx.lineTo(-140, -110); ctx.fill(); ctx.restore();
  cbLine([[0, -186], [6, -118]], { w: 4, c: INK });
  // side detailing
  if (k === 'ferrari') { xs(cbP.smooth([[-40, -96], [60, -104], [120, -84], [40, -70]]), cbTone(c, -0.25), { flat: true, shade: 0, lw: 3 }); xs(cbP.rr(-250, -78, 22, 14, 4), GOLD_C, { flat: true, shade: 0, lw: 2.5 }); }
  if (k === 'lambo') { xs(cbP.poly([[-60, -100], [70, -100], [40, -60], [-30, -60]]), cbTone(c, -0.3), { flat: true, shade: 0, lw: 3 }); }
  if (k === 'bugatti') { xs(cbP.smooth([[-130, -150], [-60, -120], [-80, -40], [-140, -40], [-150, -110]]), '#101218', { flat: true, shade: 0, lw: 3 }); }
  cbLine([[-290, -64], [310, -64]], { w: 3, c: cbTone(c, -0.35) });
  // lights
  xs(cbP.ell(300, -82, 16, 9), '#fff7c2', { flat: true, shade: 0, lw: 3 }); xs(cbP.rr(-306, -86, 14, 18, 4), '#ff3040', { flat: true, shade: 0, lw: 3 });
  // wheels
  for (const wx of [-190, 196]) {
    xs(cbP.ell(wx, -22, 64, 64), '#15151b', { flat: true, shade: 0, lw: 4 });
    xs(cbP.ell(wx, -22, 40, 40), o.rim || '#c8ccd6', { bb: [-62, 18], shade: 4, lw: 3 });
    ctx.save(); ctx.translate(wx, -22); ctx.rotate(lt * (o.spin ?? 0)); ctx.strokeStyle = '#6a6f7c'; ctx.lineWidth = 6; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 10, Math.sin(a) * 10); ctx.lineTo(Math.cos(a) * 36, Math.sin(a) * 36); ctx.stroke(); } ctx.restore();
    if (o.caliper) xs(cbP.ell(wx + 18, -36, 10, 16), o.caliper, { flat: true, shade: 0, lw: 2 });
  }
  // the reflection band
  ctx.save(); ctx.beginPath(); cbP.smooth(body)(); ctx.clip(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#fff'; ctx.fillRect(-320, -112, 640, 16); ctx.restore();
  if (o.badge) cbText(o.badge, -60, -40, 26, { color: '#fff', stroke: 0 });
  ctx.restore();
}
// private jet, side view facing right
function jet(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  if (o.ground) cbFloorShadow(0, 140, 520, 30, 0.4);
  // tail
  xs(cbP.poly([[-520, -10], [-600, -230], [-540, -232], [-400, -40]]), '#f4f5f8', { bb: [-230, -10], shade: 8 });
  xs(cbP.poly([[-600, -230], [-540, -232], [-520, -200], [-590, -200]]), '#c9a24a', { flat: true, shade: 0, lw: 3 });
  // fuselage
  const fus = [[-560, -10], [-420, -60], [300, -70], [430, -50], [520, 0], [430, 40], [300, 52], [-420, 40]];
  xs(cbP.smooth(fus), '#f7f8fb', { bb: [-70, 52], shade: 12 });
  ctx.save(); ctx.beginPath(); cbP.smooth(fus)(); ctx.clip(); ctx.fillStyle = '#1c2440'; ctx.fillRect(-600, 12, 1200, 12); ctx.fillStyle = GOLD_C; ctx.fillRect(-600, 26, 1200, 5); ctx.restore();
  for (let i = 0; i < 7; i++) xs(cbP.ell(-250 + i * 62, -22, 16, 20), '#2a3352', { flat: true, shade: 0, lw: 3 });
  xs(cbP.smooth([[390, -50], [470, -24], [440, -14], [380, -24]]), '#2a3352', { flat: true, shade: 0, lw: 3 });
  // engine
  xs(cbP.rr(-430, -110, 170, 54, 26), '#e6e8ee', { bb: [-110, -56], shade: 6 }); xs(cbP.ell(-260, -83, 10, 24), '#2a2a33', { flat: true, shade: 0, lw: 3 });
  // wing
  xs(cbP.poly([[-80, 20], [140, 20], [-40, 120], [-130, 120]]), '#e2e5ec', { bb: [20, 120], shade: 6 });
  if (o.gear !== false) for (const gx of [-180, 300]) { cbLine([[gx, 46], [gx, 110]], { w: 8, c: '#444' }); xs(cbP.ell(gx, 120, 22, 22), '#15151b', { flat: true, shade: 0, lw: 3 }); }
  if (o.door) { xs(cbP.rr(260, -50, 60, 90, 8), '#1c2440', { flat: true, shade: 0, lw: 3 }); }
  ctx.restore();
}
// superyacht, side view facing right
function yacht(x, y, s, lt, o = {}) {
  ctx.save(); ctx.translate(x, y + Math.sin(lt * 1.6) * 6 / s); ctx.scale(s, s); ctx.rotate(Math.sin(lt * 1.3) * 0.012);
  const hull = [[-560, -60], [520, -60], [600, -110], [560, 40], [-500, 40], [-560, -10]];
  xs(cbP.poly(hull), '#f7f8fb', { bb: [-110, 40], shade: 10 });
  ctx.save(); ctx.beginPath(); cbP.poly(hull)(); ctx.clip(); ctx.fillStyle = NAVY; ctx.fillRect(-620, 8, 1300, 40); ctx.fillStyle = GOLD_C; ctx.fillRect(-620, 0, 1300, 6); ctx.restore();
  // decks
  xs(cbP.poly([[-470, -60], [380, -60], [430, -150], [-430, -150]]), '#f2f3f7', { bb: [-150, -60], shade: 8 });
  for (let i = 0; i < 10; i++) xs(cbP.rr(-400 + i * 78, -128, 58, 40, 6), '#26304d', { flat: true, shade: 0, lw: 3 });
  xs(cbP.poly([[-330, -150], [250, -150], [290, -225], [-290, -225]]), '#eef0f5', { bb: [-225, -150], shade: 6 });
  xs(cbP.poly([[-230, -200], [210, -200], [180, -180], [-210, -180]]), '#26304d', { flat: true, shade: 0, lw: 3 });
  xs(cbP.poly([[-160, -225], [140, -225], [110, -280], [-130, -280]]), '#e8eaf0', { bb: [-280, -225], shade: 5 });
  cbLine([[-20, -280], [-20, -360]], { w: 6, c: '#888' }); xs(cbP.ell(-20, -360, 16, 16), '#ddd', { flat: true, shade: 0, lw: 3 });
  // name
  if (o.name) cbText(o.name, 380, -10, 30, { color: NAVY, stroke: 0 });
  ctx.restore();
}
// a phone (big, modern) with a screen callback (local coords 0..300 x 0..620)
function bigPhone(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14;
  ctx.fillStyle = o.case || '#111118'; ctx.beginPath(); ctx.roundRect(-170, -340, 340, 680, 52); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 4; ctx.strokeStyle = '#4a4a58'; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.roundRect(-152, -322, 304, 644, 40); ctx.clip();
  const g = ctx.createLinearGradient(0, -320, 0, 320); g.addColorStop(0, o.bg1 || '#1b1740'); g.addColorStop(1, o.bg2 || '#0c0b1c'); ctx.fillStyle = g; ctx.fillRect(-160, -330, 320, 660);
  ctx.translate(-150, -320); if (o.screen) o.screen(); ctx.restore();
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(-46, -312, 92, 24, 12); ctx.fill();
  ctx.restore();
}
// a notification card on a phone screen (local 300 wide)
function notifCard(y, k, title, line, amount, o = {}) {
  if (k <= 0) return; ctx.save(); ctx.translate(150, y); ctx.scale(k, k);
  ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.beginPath(); ctx.roundRect(-136, -62, 272, 124, 22); ctx.fill();
  ctx.fillStyle = o.c || '#7b5cff'; ctx.beginPath(); ctx.arc(-102, -30, 18, 0, TAU); ctx.fill(); cbText(o.ic || 'R$', -102, -23, 15, { color: '#fff', stroke: 0 });
  cbText(title, -76, -22, 20, { color: o.c || '#7b5cff', stroke: 0, align: 'left' });
  cbText(line, -120, 14, 19, { color: '#22202c', stroke: 0, align: 'left' });
  if (amount) cbText(amount, -120, 44, 22, { color: '#22202c', stroke: 0, align: 'left' });
  ctx.restore();
}

// ---------------------------------------------------------------- sets (backgrounds), each with depth and light
function bgGrad(c0, c1, c2) { const g = ctx.createLinearGradient(0, -400, 0, H + 400); g.addColorStop(0, c0); g.addColorStop(0.55, c1); g.addColorStop(1, c2 || c1); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600); }
// a perspective floor (tiles or planks) from y0 down
function perspFloor(y0, c, o = {}) {
  const g = ctx.createLinearGradient(0, y0, 0, H + 600); g.addColorStop(0, cbTone(c, -0.1)); g.addColorStop(1, cbTone(c, 0.12)); ctx.fillStyle = g; ctx.fillRect(-800, y0, W + 1600, H + 1200);
  ctx.save(); ctx.strokeStyle = o.line || 'rgba(0,0,0,0.12)'; ctx.lineWidth = 3;
  for (let i = -14; i <= 14; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 40, y0); ctx.lineTo(540 + i * 260, H + 600); ctx.stroke(); }
  for (let k = 1; k < 12; k++) { const yy = y0 + Math.pow(k / 12, 1.7) * (H + 600 - y0); ctx.beginPath(); ctx.moveTo(-800, yy); ctx.lineTo(W + 800, yy); ctx.stroke(); }
  ctx.restore();
  if (o.shine) { ctx.save(); ctx.globalAlpha = 0.18; cbGlow(540, y0 + 260, 520, '#ffffff', 0.7); ctx.restore(); }
}
// the night skyline of São Paulo (layers), with lit windows
function skyline(y, seed, o = {}) {
  const R = RNG('sky' + seed);
  for (const [layer, col, hmin, hmax, wmin, wmax] of [[0, o.far || '#3a3566', 260, 620, 90, 170], [1, o.near || '#252248', 160, 460, 120, 220]]) {
    let x = -400; while (x < W + 400) { const w = R.r(wmin, wmax), h = R.r(hmin, hmax);
      xs(cbP.rr(x, y - h + layer * 60, w, h + 400, 4), col, { flat: true, shade: 0, line: false });
      ctx.save(); ctx.globalAlpha = 0.85; for (let wy = y - h + layer * 60 + 24; wy < y + layer * 60; wy += 34) for (let wx = x + 14; wx < x + w - 18; wx += 28) if (R.r(0, 1) < (o.lit ?? 0.42)) { ctx.fillStyle = R.r(0, 1) < 0.5 ? '#ffd98a' : '#ffefc2'; ctx.fillRect(wx, wy, 12, 16); }
      ctx.restore();
      if (R.r(0, 1) < 0.25) { cbLine([[x + w / 2, y - h + layer * 60], [x + w / 2, y - h + layer * 60 - 60]], { w: 4, c: col }); ctx.fillStyle = '#ff4d5a'; ctx.beginPath(); ctx.arc(x + w / 2, y - h + layer * 60 - 60, 5, 0, TAU); ctx.fill(); }
      x += w + R.r(4, 26); }
  }
}
function setNightCity(lt, o = {}) {
  bgGrad('#0e0b2a', '#3a2466', '#7b3f7a');
  ctx.save(); ctx.globalAlpha = 0.9; for (let i = 0; i < 40; i++) { const R = RNG('st' + i); ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.3 + 0.5 * Math.abs(Math.sin(lt * 2 + i)); ctx.fillRect(R.r(-200, W + 200), R.r(-300, 500), 3, 3); } ctx.restore();
  cbGlow(540, 980, 900, '#ff7ac6', 0.25);
  cbCached('skyNC' + (o.seed || ''), -400, 0, W + 800, 1500, () => skyline(1240, o.seed || 'a'));
}
function setPlaza(lt, o = {}) {   // a luxury plaza at dusk: skyline, a gold-lit stage disc, palm silhouettes
  setNightCity(lt, o);
  perspFloor(1180, '#2a2350', { line: 'rgba(255,255,255,0.08)' });
  ctx.save(); ctx.translate(540, FEET + 10); ctx.scale(1, 0.26); cbGlow(0, 0, 560, '#ffcf6a', 0.55); ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(255,215,120,0.9)'; ctx.beginPath(); ctx.arc(0, 0, 430, 0, TAU); ctx.stroke(); ctx.restore();
}
function setOfficeB(lt) {   // a grey open office: window wall with the city, desks, a ceiling lamp line
  bgGrad('#c9d3e2', '#aeb9cc');
  cbCached('officeB', -400, -200, W + 800, H + 400, () => {
    for (let i = 0; i < 4; i++) { const x = -200 + i * 380; xs(cbP.rr(x, 380, 340, 640, 6), '#8fb3d9', { flat: true, shade: 0, lw: 6 }); ctx.save(); ctx.beginPath(); ctx.rect(x, 380, 340, 640); ctx.clip(); ctx.translate(0, -320); skyline(1300, 'off' + i, { far: '#7a97bd', near: '#6a86ad', lit: 0.1 }); ctx.restore(); }
    xs(cbP.rr(-400, 1020, W + 800, 40, 0), '#7d8aa0', { flat: true, shade: 0, lw: 5 });
    for (let k = 0; k < 3; k++) { const x = 60 + k * 340; xs(cbP.rr(x, 1080, 260, 30, 6), '#e8ecf2', { flat: true, shade: 0, lw: 4 }); xs(cbP.rr(x + 70, 960, 120, 100, 8), '#20232e', { flat: true, shade: 0, lw: 4 }); ctx.fillStyle = '#5bc0ff'; ctx.fillRect(x + 80, 970, 100, 76); }
  });
  perspFloor(1120, '#9aa3b2');
}
function setAvenue(lt, o = {}) {   // a São Paulo avenue in daylight with towers, a bus lane, trees
  bgGrad('#7fb7ff', '#cfe6ff');
  cbCached('ave' + (o.seed || ''), -400, -200, W + 800, H + 400, () => {
    const R = RNG('ave'); let x = -360;
    while (x < W + 360) { const w = R.r(160, 260), h = R.r(500, 1000), c = ['#c9d2de', '#a9b8cc', '#d8cfc2', '#8fa3bd'][Math.floor(R.r(0, 4))];
      xs(cbP.rr(x, 1150 - h, w, h, 4), c, { bb: [1150 - h, 1150], shade: 10, lw: 5 });
      ctx.save(); ctx.globalAlpha = 0.6; for (let wy = 1150 - h + 30; wy < 1110; wy += 46) for (let wx = x + 16; wx < x + w - 24; wx += 36) { ctx.fillStyle = '#6f8fb8'; ctx.fillRect(wx, wy, 22, 30); } ctx.restore();
      x += w + 10; }
    for (let i = 0; i < 6; i++) { const tx = -200 + i * 300; cbLine([[tx, 1180], [tx, 1060]], { w: 14, c: '#6b4a33' }); xs(cbP.ell(tx, 1020, 90, 80), '#3f8f4f', { bb: [940, 1100], shade: 8 }); }
  });
  ctx.fillStyle = '#4a4d58'; ctx.fillRect(-800, 1180, W + 1600, 900);
  ctx.fillStyle = '#bfc4cf'; ctx.fillRect(-800, 1160, W + 1600, 30);
  for (let i = -3; i < 8; i++) { ctx.fillStyle = '#f4f4f4'; ctx.fillRect(mod(i * 260 - lt * (o.speed || 0) * 600, W + 520) - 260, 1520, 150, 18); }
}
function setShowroom(lt) {   // a glass showroom with spotlights and a glossy floor
  bgGrad('#141826', '#2a3148');
  cbCached('show', -400, -200, W + 800, H + 400, () => {
    for (let i = 0; i < 7; i++) { const x = -260 + i * 240; xs(cbP.rr(x, 200, 16, 920, 2), '#4a5372', { flat: true, shade: 0, line: false }); }
    ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#7a8bc0'; ctx.fillRect(-400, 200, W + 800, 920); ctx.restore();
    xs(cbP.rr(190, 500, 700, 90, 14), '#0d0f18', { flat: true, shade: 0, lw: 4 });
    cbText('LUXO MOTORS · SÃO PAULO', 540, 562, 42, { color: GOLD_C, stroke: 0 });
  });
  perspFloor(1120, '#c8ccd8', { line: 'rgba(0,0,0,0.08)', shine: true });
  for (let i = 0; i < 3; i++) { const x = 220 + i * 320; ctx.save(); ctx.globalAlpha = 0.16 + 0.04 * Math.sin(lt * 3 + i); ctx.fillStyle = '#fff6d0'; ctx.beginPath(); ctx.moveTo(x - 30, 200); ctx.lineTo(x + 30, 200); ctx.lineTo(x + 230, 1400); ctx.lineTo(x - 230, 1400); ctx.fill(); ctx.restore(); }
}
function mansion(x, y, s, o = {}) {   // a modern mansion: white volumes, glass, wood panel, a pool edge in front
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  xs(cbP.rr(-560, -620, 640, 300, 6), '#f4f2ee', { bb: [-620, -320], shade: 12 });
  xs(cbP.rr(-120, -820, 640, 220, 6), '#f7f5f1', { bb: [-820, -600], shade: 12 });
  xs(cbP.rr(-150, -830, 700, 24, 4), '#d9d4cc', { flat: true, shade: 0, lw: 4 });
  xs(cbP.rr(-590, -630, 700, 22, 4), '#d9d4cc', { flat: true, shade: 0, lw: 4 });
  // glass walls with warm light
  for (const [gx, gy, gw, gh] of [[-520, -580, 260, 240], [-230, -580, 280, 240], [-80, -790, 280, 170], [230, -790, 250, 170], [120, -580, 380, 260]]) {
    xs(cbP.rr(gx, gy, gw, gh, 4), '#ffd58a', { flat: true, shade: 0, lw: 5 }); ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip(); cbGlow(gx + gw / 2, gy + gh, gw, '#fff1c8', 0.8); for (let k = 1; k < 3; k++) cbLine([[gx + gw * k / 3, gy], [gx + gw * k / 3, gy + gh]], { w: 4, c: '#3a3a44' }); ctx.restore(); }
  xs(cbP.rr(120, -330, 380, 20, 4), '#8a5a3a', { flat: true, shade: 0, lw: 4 });
  xs(cbP.rr(80, -600, 40, 290, 4), '#9a6a48', { flat: true, shade: 0, lw: 4 });
  // the base and the pool
  xs(cbP.rr(-640, -320, 1240, 40, 4), '#e3ded6', { flat: true, shade: 0, lw: 4 });
  if (o.pool !== false) { xs(cbP.rr(-560, -270, 1080, 120, 10), '#3ec5e8', { flat: true, shade: 0, lw: 5 }); ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 6; i++) cbLine([[-520 + i * 180 + Math.sin(TT * 2 + i) * 20, -230], [-440 + i * 180 + Math.sin(TT * 2 + i) * 20, -230]], { w: 5, c: '#c9f4ff' }); ctx.restore(); }
  ctx.restore();
}
function setMansionExt(lt) {
  bgGrad('#ffb37a', '#ffd9a8', '#a7d8a0');
  cbGlow(820, 380, 400, '#fff2c0', 0.8);
  cbCached('mansionX', -400, -200, W + 800, H + 400, () => {
    for (let i = 0; i < 5; i++) { const R = RNG('hill' + i); xs(cbP.ell(-200 + i * 380, 1060, 360, 170), cbMix('#6fae6a', '#4f8f5a', i % 2 ? 0.6 : 0), { flat: true, shade: 0, line: false }); }
    mansion(540, 1180, 1.0);
    for (const px of [-40, 1120]) { cbLine([[px, 1180], [px + 30, 600]], { w: 22, c: '#7a5a3a' }); for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * 0.5; xs(cbP.ell(px + 30 + Math.cos(a) * 110, 600 + Math.sin(a) * 50 + 40, 120, 26, a), '#3f8f4f', { flat: true, shade: 0, lw: 3 }); } }
  });
  ctx.fillStyle = '#7cc46e'; ctx.fillRect(-800, 1180, W + 1600, 900);
  xs(cbP.poly([[380, 1180], [700, 1180], [1100, 2100], [-20, 2100]]), '#e8e2d6', { flat: true, shade: 0, lw: 5 });
}
function setRoomLux(lt, wall, floor, o = {}) {   // an interior: wall with panels, a skirting, warm ceiling lights
  bgGrad(cbTone(wall, 0.08), wall);
  ctx.save(); ctx.globalAlpha = 0.5; for (let i = -2; i < 7; i++) xs(cbP.rr(i * 220 - 60, 420, 180, 640, 8), cbTone(wall, -0.06), { flat: true, shade: 0, lw: 3, line: cbTone(wall, -0.18) }); ctx.restore();
  for (let i = 0; i < 4; i++) { const x = 120 + i * 280; cbGlow(x, 300, 260, '#fff0c8', 0.4); xs(cbP.ell(x, 230, 40, 12), '#fff6dc', { flat: true, shade: 0, lw: 3 }); }
  perspFloor(1100, floor, { line: o.line || 'rgba(0,0,0,0.1)', shine: true });
  xs(cbP.rr(-800, 1080, W + 1600, 26, 0), cbTone(wall, -0.3), { flat: true, shade: 0, lw: 4 });
}
function setHangar(lt) {
  bgGrad('#5d6b82', '#8794a8');
  cbCached('hangar', -400, -200, W + 800, H + 400, () => {
    ctx.save(); ctx.lineWidth = 10; ctx.strokeStyle = '#3e4a5e'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(540, 1500, 900 + i * 0, Math.PI + i * 0.35 - 0.1, Math.PI + i * 0.35); ctx.stroke(); } ctx.restore();
    xs(cbP.rr(140, 360, 800, 760, 10), '#bcd9f5', { flat: true, shade: 0, lw: 8 }); ctx.save(); ctx.beginPath(); ctx.rect(140, 360, 800, 760); ctx.clip(); bgGradRect(140, 360, 800, 760, '#7fb7ff', '#e6f2ff'); ctx.fillStyle = '#9aa3ad'; ctx.fillRect(140, 1000, 800, 120); ctx.restore();
    for (let i = 0; i < 8; i++) cbLine([[140 + i * 100, 360], [140 + i * 100, 1120]], { w: 4, c: 'rgba(60,70,90,0.6)' });
  });
  perspFloor(1120, '#b8bdc6', { line: 'rgba(0,0,0,0.12)' });
  ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = '#ffd23f'; for (let i = 0; i < 6; i++) ctx.fillRect(500, 1200 + i * 160, 80, 60); ctx.restore();
}
function bgGradRect(x, y, w, h, c0, c1) { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); }
function setMarina(lt, o = {}) {
  bgGrad('#4aa8ff', '#bfe6ff');
  cbGlow(820, 360, 380, '#fff7d0', 0.9);
  cbCached('marinaBg', -400, 300, W + 800, 1000, () => { for (let i = 0; i < 5; i++) xs(cbP.ell(-300 + i * 420, 1020, 330, 140), '#6a9a8a', { flat: true, shade: 0, line: false }); });
  const sea = ctx.createLinearGradient(0, 1000, 0, H + 400); sea.addColorStop(0, '#1f7fc8'); sea.addColorStop(1, '#0d4f8a'); ctx.fillStyle = sea; ctx.fillRect(-800, 1000, W + 1600, H + 1200);
  ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 26; i++) { const R = RNG('wv' + i), y = R.r(1040, 1900), x = mod(R.r(0, W + 400) + lt * 40, W + 400) - 200; cbLine([[x, y], [x + 60, y]], { w: 5, c: '#bfe6ff' }); } ctx.restore();
  if (o.dock !== false) { xs(cbP.poly([[-400, 1500], [W + 400, 1500], [W + 400, 1620], [-400, 1620]]), '#9a6a48', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i < 14; i++) cbLine([[-300 + i * 120, 1500], [-300 + i * 120, 1620]], { w: 3, c: '#6a4428' }); }
}
function setBedLux(lt) {
  setRoomLux(lt, '#2d2756', '#5a4a7a', { line: 'rgba(255,255,255,0.06)' });
  // big window with night city
  xs(cbP.rr(330, 360, 420, 520, 10), '#141235', { flat: true, shade: 0, lw: 7 }); ctx.save(); ctx.beginPath(); ctx.rect(330, 360, 420, 520); ctx.clip(); ctx.translate(0, -360); skyline(1240, 'bedw', { far: '#2c2a60', near: '#201e4a' }); ctx.restore();
  cbLine([[540, 360], [540, 880]], { w: 6, c: INK });
}
function setSerious(lt) {   // dark red, a slow light sweep
  bgGrad('#1a0508', '#4a0d14', '#12030a');
  ctx.save(); ctx.globalAlpha = 0.18; ctx.translate(540, 900); ctx.rotate(lt * 0.3); for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.fillStyle = i % 2 ? '#ff4d5a' : '#000'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1600, -120); ctx.lineTo(1600, 120); ctx.fill(); } ctx.restore();
}
function setGraphic(c1, c2, lt) {   // a clean dark graphic set for icons and numbers (with a slowly turning grid)
  bgGrad(c1, c2);
  ctx.save(); ctx.globalAlpha = 0.09; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; const o = mod(lt * 40, 90); for (let x = -90; x < W + 90; x += 90) { ctx.beginPath(); ctx.moveTo(x + o, -400); ctx.lineTo(x + o, H + 400); ctx.stroke(); } for (let y = -90; y < H + 90; y += 90) { ctx.beginPath(); ctx.moveTo(-400, y + o); ctx.lineTo(W + 400, y + o); ctx.stroke(); } ctx.restore();
  cbGlow(540, 900, 700, '#8f7bff', 0.25);
}
// a pile of money stacks around (x, y)
function moneyPile(x, y, s, n = 9, seed = 'mp', k = 1) {
  const R = RNG(seed), m = Math.round(n * clamp(k));
  const P = []; for (let i = 0; i < n; i++) P.push([R.r(-1, 1), R.r(0, 1), Math.floor(R.r(2, 6))]);
  P.sort((a, b) => a[1] - b[1]).slice(0, m).forEach(([u, v, h], i) => cbMoneyStack(x + u * 330 * s, y + v * 90 * s, 0.6 * s, h, 1));
}
