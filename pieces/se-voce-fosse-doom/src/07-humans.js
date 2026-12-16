// ===================== humans: semi-realistic heads & clothed bodies =====================
// spec: { prop, skin, hair:{style,c,gray}, brow, eye, beard:{style,c}, top:{kind,c,c2,trim}, legs:{kind,c}, shoes, scar, age }
function headQ(J) { const hs = J.R.head * J.s * 1.08, c = J.headC, a = J.headA * 0.7, f = J.f; return (x, y) => add(c, rot([x * hs * f, y * hs], a)); }
function drawEye(Q, x, y, k, sp, p, far) {
  const hs = 1, w = 0.075 * k, h = 0.038, e = p.expr, bl = p.blink;
  const C = Q(x, y);
  const lidDrop = e === 'angry' ? 0.35 : e === 'sad' ? 0.25 : e === 'tired' || e === 'dying' ? 0.55 : e === 'shock' ? -0.25 : 0;
  if (bl || e === 'dead' || e === 'closed') { ctx.strokeStyle = rgba('#1a0e0a', 0.85); ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(...Q(x - w, y)); ctx.quadraticCurveTo(...Q(x, y + h * 0.7), ...Q(x + w, y)); ctx.stroke(); return; }
  const top = (u) => Q(x + (u - 0.5) * 2 * w, y - h * Math.sin(Math.PI * u) * (1 - Math.max(0, lidDrop) * 0.6) * (1 - lidDrop * 0.3) * (1 + Math.max(0, -lidDrop)));
  const bot = (u) => Q(x + (u - 0.5) * 2 * w, y + h * 0.75 * Math.sin(Math.PI * u));
  const shape = () => { ctx.beginPath(); ctx.moveTo(...top(0)); for (let i = 1; i <= 10; i++) ctx.lineTo(...top(i / 10)); for (let i = 9; i >= 0; i--) ctx.lineTo(...bot(i / 10)); ctx.closePath(); };
  shape(); ctx.fillStyle = '#efe6e0'; ctx.fill();
  ctx.save(); shape(); ctx.clip();
  const lk = p.look || [1, 0], ir = Q(x + lk[0] * w * 0.28, y + lk[1] * h * 0.4 + 0.004), R = Math.hypot(...sub(Q(0, 0), Q(0.034, 0)));
  ell(ir[0], ir[1], R * (far ? 0.8 : 1), R); ctx.fillStyle = rg(ir[0], ir[1], 0, R, [[0, shade(sp.eye || '#5a3a22', 0.25)], [0.7, sp.eye || '#5a3a22'], [1, shade(sp.eye || '#5a3a22', -0.5)]]); ctx.fill();
  ell(ir[0], ir[1], R * 0.45, R * 0.45); ctx.fillStyle = '#0b0706'; ctx.fill();
  ell(ir[0] - R * 0.3, ir[1] - R * 0.35, R * 0.22, R * 0.22); ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fill();
  // lid shadow on the eyeball
  ctx.fillStyle = 'rgba(60,30,20,0.28)'; ctx.fillRect(C[0] - 200, C[1] - 200, 400, 200 - Math.hypot(...sub(Q(0, 0), Q(0, h * 0.1))));
  ctx.restore();
  // upper lid line & lashes
  ctx.strokeStyle = '#1a0e0a'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...top(0)); for (let i = 1; i <= 10; i++) ctx.lineTo(...top(i / 10)); ctx.stroke();
  ctx.strokeStyle = 'rgba(70,35,25,0.45)'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(...bot(0.15)); for (let i = 2; i <= 9; i++) ctx.lineTo(...bot(i / 10)); ctx.stroke();
  // crease
  ctx.strokeStyle = 'rgba(80,40,30,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(...Q(x - w * 0.8, y - h * 1.5)); ctx.quadraticCurveTo(...Q(x, y - h * 2.3), ...Q(x + w * 0.9, y - h * 1.3)); ctx.stroke();
}
function drawBrow(Q, x, y, k, p, c, inner) {   // inner = +1 if the inner end is toward +x
  const e = p.expr, w = 0.085 * k;
  const di = e === 'angry' || e === 'determined' ? 0.035 : e === 'sad' || e === 'worry' || e === 'dying' ? -0.03 : e === 'shock' ? -0.04 : 0;
  const lift = e === 'shock' ? -0.03 : 0;
  const a = Q(x - w * inner, y + lift - 0.005), b = Q(x + w * inner, y + lift + di);
  const m = Q(x, y + lift - 0.022 + di * 0.3);
  ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.lineWidth = 7.5 * k + 2; ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo(...m, ...b); ctx.stroke();
}
function drawMouth(Q, sp, p) {
  const e = p.expr, mo = clamp(p.mouth || 0), x = 0.12, y = 0.27, w = 0.1;
  const lip = sp.lip || mixc(sp.skin, '#8a3a3a', 0.45);
  const curve = e === 'smile' || e === 'happy' ? 0.03 : e === 'sad' || e === 'angry' || e === 'dying' ? -0.025 : e === 'smirk' ? 0.015 : 0;
  const open = Math.max(mo * 0.06, e === 'shock' ? 0.06 : e === 'shout' ? 0.08 : e === 'happy' ? 0.03 : 0);
  const L = Q(x - w, y - curve), Rr = Q(x + w * 0.75, y - curve * (e === 'smirk' ? 2.5 : 1)), Ct = Q(x, y - open * 0.25), Cb = Q(x, y + open + 0.012);
  if (open > 0.01) { ctx.beginPath(); ctx.moveTo(...L); ctx.quadraticCurveTo(...Ct, ...Rr); ctx.quadraticCurveTo(...Cb, ...L); ctx.fillStyle = '#3a1014'; ctx.fill(); if (e === 'happy' || e === 'smile') { ctx.save(); ctx.clip(); ctx.fillStyle = '#f4efe8'; ctx.fillRect(Ct[0] - 60, Ct[1] - 4, 120, 10); ctx.restore(); } }
  ctx.strokeStyle = shade(lip, -0.35); ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...L); ctx.quadraticCurveTo(...Q(x, y + (open > 0.01 ? -open * 0.25 : curve * 0.4)), ...Rr); ctx.stroke();
  // lower lip volume
  ctx.fillStyle = rgba(lip, 0.55); ctx.beginPath(); ctx.moveTo(...Q(x - w * 0.6, y + open + 0.012)); ctx.quadraticCurveTo(...Q(x, y + open + 0.05), ...Q(x + w * 0.5, y + open + 0.012)); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(80,40,30,0.18)'; ell(...Q(x, y + open + 0.07), 14, 5); ctx.fill();
}
const HAIR = {
  // each returns the outline points (head units) of the hair mass; back = behind the head
  short: (Q) => [Q(-0.36, -0.05), Q(-0.4, -0.28), Q(-0.28, -0.5), Q(0.0, -0.6), Q(0.3, -0.52), Q(0.42, -0.3), Q(0.38, -0.12), Q(0.3, -0.3), Q(0.12, -0.38), Q(-0.1, -0.34), Q(-0.26, -0.25), Q(-0.3, -0.05)],
  slick: (Q) => [Q(-0.36, -0.02), Q(-0.4, -0.3), Q(-0.24, -0.52), Q(0.05, -0.58), Q(0.32, -0.5), Q(0.42, -0.3), Q(0.37, -0.18), Q(0.2, -0.36), Q(-0.05, -0.38), Q(-0.24, -0.3), Q(-0.3, -0.06)],
  curly: (Q) => { const pts = []; for (let i = 0; i <= 16; i++) { const t = Math.PI * 1.05 + (i / 16) * Math.PI * 0.95, r = 0.5 + (i % 2 ? 0.06 : 0); pts.push(Q(Math.cos(t) * r * 0.86 + 0.02, Math.sin(t) * r * 0.95 - 0.06)); } pts.push(Q(0.38, -0.14), Q(0.25, -0.3), Q(0.08, -0.33), Q(-0.12, -0.3), Q(-0.28, -0.2), Q(-0.34, 0.05)); return pts; },
  long: (Q) => [Q(-0.38, 0.1), Q(-0.42, -0.3), Q(-0.26, -0.52), Q(0.04, -0.58), Q(0.32, -0.5), Q(0.43, -0.26), Q(0.4, -0.05), Q(0.32, -0.25), Q(0.14, -0.4), Q(0.02, -0.34), Q(-0.18, -0.3), Q(-0.3, -0.1)],
  longBack: (Q) => [Q(-0.42, -0.25), Q(-0.3, -0.52), Q(0.05, -0.58), Q(0.36, -0.48), Q(0.47, -0.2), Q(0.5, 0.4), Q(0.56, 0.95), Q(0.3, 1.05), Q(0.0, 0.95), Q(-0.3, 1.05), Q(-0.55, 0.95), Q(-0.5, 0.4)],
  bun: (Q) => [Q(-0.36, -0.02), Q(-0.4, -0.3), Q(-0.24, -0.52), Q(0.05, -0.57), Q(0.32, -0.5), Q(0.42, -0.3), Q(0.38, -0.12), Q(0.24, -0.34), Q(0.0, -0.4), Q(-0.24, -0.3), Q(-0.3, -0.06)],
  strange: (Q) => [Q(-0.37, -0.02), Q(-0.42, -0.32), Q(-0.22, -0.55), Q(0.1, -0.62), Q(0.36, -0.52), Q(0.43, -0.32), Q(0.39, -0.16), Q(0.28, -0.4), Q(0.0, -0.42), Q(-0.22, -0.32), Q(-0.3, -0.05)],
  bald: null,
  hooded: null,
};
function drawHead(ch, J, sp) {
  const Q = headQ(J), p = J.p, f = J.f, skin = sp.skin || '#d9a582', hc = sp.hair?.c || '#2a1c14';
  const female = J.R === PROP.woman, child = J.R === PROP.child;
  // hair mass behind the head (long hair)
  if (sp.hair?.style === 'long' || sp.hair?.back) mat(HAIR.longBack(Q), shade(hc, -0.12), 'hair', { smooth: 0.9, lw: 2.4 });
  if (sp.hood) mat([Q(-0.5, 0.3), Q(-0.55, -0.3), Q(-0.3, -0.66), Q(0.1, -0.72), Q(0.45, -0.55), Q(0.56, -0.15), Q(0.55, 0.35), Q(0.3, 0.6), Q(-0.2, 0.62)], sp.hood, 'cloth', { smooth: 0.9, lw: 2.6 });
  // ear (near side)
  mat([Q(-0.3, -0.08), Q(-0.4, -0.1), Q(-0.43, 0.0), Q(-0.39, 0.12), Q(-0.3, 0.15)], shade(skin, -0.05), 'skin', { smooth: 0.9, lw: 2 });
  // face / skull
  const jw = female ? 0.9 : child ? 0.92 : 1;
  const face = [Q(-0.34, -0.1), Q(-0.33, -0.32), Q(-0.18, -0.49), Q(0.06, -0.52), Q(0.27, -0.44), Q(0.36, -0.24), Q(0.39, -0.04), Q(0.37, 0.1 * jw), Q(0.32 * jw, 0.27), Q(0.2 * jw, 0.42), Q(0.08, 0.49 * (child ? 0.94 : 1)), Q(-0.08, 0.46), Q(-0.24 * jw, 0.33), Q(-0.32, 0.15)];
  mat(face, skin, 'skin', { smooth: 0.8, lw: 2.6, tex: (bb) => {
    // far-side plane, cheekbone, temple shading
    ctx.fillStyle = lg(...Q(0.18, 0), ...Q(0.42, 0), [[0, 'rgba(90,40,30,0)'], [1, 'rgba(90,40,30,0.32)']]); ctx.fillRect(bb[0], bb[1], bb[2] - bb[0], bb[3] - bb[1]);
    ctx.fillStyle = rgba('#c0584a', female || child ? 0.22 : 0.12); const hp = dist(Q(0, 0), Q(0, 1)); ell(...Q(0.26, 0.12), hp * 0.09, hp * 0.06); ctx.fill(); ell(...Q(-0.18, 0.12), hp * 0.08, hp * 0.055); ctx.fill();
    ctx.fillStyle = rg(...Q(0.04, 0.06), 0, hp * 0.09, [[0, 'rgba(90,40,30,0.16)'], [1, 'rgba(90,40,30,0)']]); ell(...Q(0.04, 0.06), hp * 0.09, hp * 0.12); ctx.fill();
    if (sp.stubble) { ctx.fillStyle = rgba(sp.stubble, 0.35); P([Q(-0.3, 0.1), Q(-0.1, 0.2), Q(0.3, 0.16), Q(0.36, 0.1), Q(0.3, 0.3), Q(0.1, 0.5), Q(-0.12, 0.45), Q(-0.3, 0.3)]); ctx.fill(); }
    if (sp.pale) { ctx.fillStyle = rgba('#b8c8c0', sp.pale); ctx.fillRect(bb[0], bb[1], bb[2] - bb[0], bb[3] - bb[1]); }
  } });
  const ek = child ? 1.15 : female ? 1.05 : 1, ey = child ? 0.02 : -0.02;
  // brows, eyes, nose, mouth
  const browC = sp.brow || shade(hc, -0.1);
  drawEye(Q, -0.09, ey, ek, sp, p, false); drawEye(Q, 0.25, ey, ek * 0.72, sp, p, true);
  drawBrow(Q, -0.09, ey - 0.11, ek, p, browC, 1); drawBrow(Q, 0.25, ey - 0.11, ek * 0.72, p, browC, -1);
  // nose
  ctx.strokeStyle = 'rgba(90,40,30,0.55)'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...Q(0.06, -0.02)); ctx.quadraticCurveTo(...Q(0.16, 0.08), ...Q(child ? 0.15 : 0.18, 0.15)); ctx.quadraticCurveTo(...Q(0.13, 0.19), ...Q(0.07, 0.17)); ctx.stroke();
  ctx.fillStyle = 'rgba(70,30,22,0.5)'; ell(...Q(0.1, 0.17), 5, 3); ctx.fill();
  ctx.fillStyle = 'rgba(255,240,225,0.35)'; ell(...Q(0.12, 0.1), 4, 9); ctx.fill();
  if (sp.age) { ctx.strokeStyle = 'rgba(90,40,30,0.3)'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(...Q(0.0, 0.18)); ctx.quadraticCurveTo(...Q(-0.04, 0.26), ...Q(-0.01, 0.33)); ctx.stroke(); ctx.beginPath(); ctx.moveTo(...Q(-0.18, -0.2)); ctx.lineTo(...Q(0.05, -0.22)); ctx.stroke(); }
  drawMouth(Q, sp, p);
  if (sp.scar) { ctx.strokeStyle = 'rgba(120,30,30,0.85)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(...Q(0.2, -0.12)); ctx.lineTo(...Q(0.3, 0.05)); ctx.lineTo(...Q(0.26, 0.2)); ctx.stroke(); ctx.strokeStyle = 'rgba(255,200,190,0.5)'; ctx.lineWidth = 1.5; ctx.stroke(); }
  if (sp.makeup) { ctx.fillStyle = rgba(sp.makeup, 0.35); ell(...Q(-0.09, ey - 0.045), 22, 8); ctx.fill(); }
  // beard / mustache
  if (sp.beard) {
    const bc = sp.beard.c || hc;
    if (sp.beard.style === 'full') mat([Q(-0.33, 0.05), Q(-0.24, 0.2), Q(0.0, 0.2), Q(0.12, 0.22), Q(0.3, 0.18), Q(0.38, 0.05), Q(0.34, 0.3), Q(0.2, 0.52), Q(0.06, 0.62), Q(-0.12, 0.54), Q(-0.27, 0.36)], bc, 'hair', { smooth: 0.8, lw: 2.2, tex: () => { ctx.fillStyle = '#3a1014'; ell(...Q(0.12, 0.3), 16, 6); ctx.fill(); } });
    if (sp.beard.style === 'goatee') mat([Q(0.02, 0.36), Q(0.22, 0.36), Q(0.18, 0.56), Q(0.08, 0.6), Q(-0.02, 0.54)], bc, 'hair', { smooth: 0.8, lw: 2 });
    if (sp.beard.style !== 'none') mat([Q(-0.04, 0.215), Q(0.12, 0.2), Q(0.28, 0.22), Q(0.3, 0.28), Q(0.12, 0.25), Q(-0.04, 0.28)], bc, 'hair', { smooth: 0.6, lw: 2 });
  }
  // hair front
  const hs = sp.hair?.style;
  if (hs && HAIR[hs]) {
    mat(HAIR[hs](Q), hc, 'hair', { smooth: hs === 'curly' ? 0.6 : 0.9, lw: 2.6, rimA: 0.35, tex: (bb) => {
      ctx.strokeStyle = rgba(shade(hc, 0.35), 0.4); ctx.lineWidth = 2;
      const r = RNG(7); for (let i = 0; i < 14; i++) { const a = Q(-0.3 + r() * 0.6, -0.5 + r() * 0.2), b = Q(-0.3 + r() * 0.7, -0.25 + r() * 0.1); ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo(a[0] + 10, (a[1] + b[1]) / 2, ...b); ctx.stroke(); }
      if (hs === 'curly') { ctx.fillStyle = rgba(shade(hc, 0.25), 0.35); for (let i = 0; i < 18; i++) { const c = Q(-0.32 + r() * 0.7, -0.52 + r() * 0.3); ell(c[0], c[1], 9, 9); ctx.fill(); } }
      if (sp.hair.gray) { ctx.fillStyle = rgba('#d8d8d8', 0.75); ell(...Q(-0.3, -0.15), 16, 34); ctx.fill(); ell(...Q(0.36, -0.2), 10, 26); ctx.fill(); }
    } });
  }
  if (sp.crown) { const c = Q(0.02, -0.6); mat([[c[0] - 50, c[1] + 18], [c[0] - 52, c[1] - 30], [c[0] - 26, c[1] - 6], [c[0], c[1] - 40], [c[0] + 26, c[1] - 6], [c[0] + 52, c[1] - 30], [c[0] + 50, c[1] + 18]], '#d4a83a', 'gold', { lw: 2.4 }); }
  if (sp.cap) { const c = Q(0.02, -0.45); mat([[c[0] - 90, c[1] + 30], [c[0] - 80, c[1] - 40], [c[0] + 70, c[1] - 50], [c[0] + 95, c[1] + 25], [c[0] + 140 * f, c[1] + 40]], sp.cap, 'cloth', { smooth: 0.5, lw: 2.4 }); }
  if (sp.horns) for (const s0 of [-1, 1]) { const b = Q(s0 * 0.28 + 0.04, -0.45); mat([[b[0] - 14, b[1] + 6], [b[0] + s0 * 40, b[1] - 60], [b[0] + s0 * 30, b[1] - 120], [b[0] + 16, b[1]]], '#1a0a0a', 'leather', { smooth: 0.6, lw: 2 }); }
  if (sp.glowEyes) for (const x of [-0.09, 0.25]) { const c = Q(x, ey); glow(c[0], c[1], 40, sp.glowEyes, 0.8); }
}
// ---------- clothed body ----------
function limb(a, b, prof, c, kind, bulge = 0, o = {}) { mat(limbPoly(a, b, prof, bulge), c, kind, Object.assign({ lw: 2.4 }, o)); }
function drawLegsH(J, sp) {
  const s = J.s, R = J.R, L = sp.legs || { kind: 'pants', c: '#3a3a44' }, k = R.limb;
  for (const far of [true, false]) {
    const hp = far ? J.hpF : J.hpN, kn = far ? J.knF : J.knN, an = far ? J.anF : J.anN, dk = far ? -0.2 : 0;
    const c = L.kind === 'bare' ? sp.skin : shade(L.c, dk);
    if (L.kind !== 'longskirt') {
      limb(hp, kn, [0.05 * s * k, 0.05 * s * k, 0.038 * s * k], c, L.kind === 'bare' ? 'skin' : 'cloth', 0.06);
      limb(kn, an, [0.038 * s * k, 0.036 * s * k, 0.027 * s * k], c, L.kind === 'bare' ? 'skin' : 'cloth', 0.03 * J.f);
      if (L.kind !== 'bare') crease([mix2(hp, kn, 0.85), add(kn, [J.f * 6, 4]), mix2(kn, an, 0.15)], 0.3, 2.5);
    }
    // shoe / boot
    const sc = shade(sp.shoes || '#1d1716', dk), toe = [an[0] + J.f * 0.07 * s, J.ground];
    mat([[an[0] - J.f * 0.03 * s, an[1] - (sp.boots ? 0.07 * s : 0.01 * s)], [an[0] + J.f * 0.025 * s, an[1] - (sp.boots ? 0.07 * s : 0.008 * s)], [toe[0] - J.f * 0.02 * s, J.ground - 0.03 * s], [toe[0], J.ground - 0.004 * s], [an[0] - J.f * 0.035 * s, J.ground]], sc, 'leather', { smooth: 0.5, lw: 2.4 });
  }
}
function torsoPts(J, sp) {
  const fem = J.R === PROP.woman, ch = J.R === PROP.child, k = J.R.sh / 0.125;
  const w = (u) => u * k;
  if (fem) return [BP(J, -0.045, 0.3), BP(J, w(-0.12), 0.27), BP(J, w(-0.13), 0.2), BP(J, -0.105, 0.12), BP(J, -0.085, 0.06), BP(J, -0.105, 0.0), BP(J, -0.115, -0.04), BP(J, 0.115, -0.04), BP(J, 0.105, 0.0), BP(J, 0.085, 0.06), BP(J, 0.105, 0.12), BP(J, w(0.13), 0.2), BP(J, w(0.12), 0.27), BP(J, 0.045, 0.3)];
  return [BP(J, -0.05, 0.315), BP(J, w(-0.125), 0.285), BP(J, w(-0.14), 0.24), BP(J, w(-0.135), 0.2), BP(J, w(-0.12), 0.12), BP(J, w(-0.105), 0.05), BP(J, w(-0.1), -0.03), BP(J, w(0.1), -0.03), BP(J, w(0.105), 0.05), BP(J, w(0.12), 0.12), BP(J, w(0.135), 0.2), BP(J, w(0.14), 0.24), BP(J, w(0.125), 0.285), BP(J, 0.05, 0.315)];
}
function drawTorsoH(J, sp) {
  const s = J.s, t = sp.top || { kind: 'shirt', c: '#d8d2c4' }, c = t.c;
  // long garments (coat, robe, dress) first: the skirt part reaching down
  if (['coat', 'robe', 'dress', 'longcoat', 'labcoat', 'gown'].includes(t.kind)) {
    const len = t.kind === 'coat' || t.kind === 'labcoat' ? -0.26 : t.kind === 'longcoat' ? -0.38 : -0.47, fl = t.kind === 'dress' || t.kind === 'gown' ? 0.2 : 0.14;
    const sw = noise1(T * 0.8, 5) * 0.01;
    const sk = [BP(J, -0.11, 0.06), BP(J, 0.11, 0.06), BP(J, fl + sw, len), BP(J, fl * 0.4 + sw, len - 0.015), BP(J, 0 + sw, len + 0.01), BP(J, -fl * 0.4 + sw, len - 0.015), BP(J, -fl + sw, len)];
    mat(sk, t.kind === 'robe' || t.kind === 'dress' || t.kind === 'gown' ? c : (t.c2 || c), 'cloth', { smooth: 0.4, lw: 2.6, tex: () => { for (const u of [-0.08, 0.0, 0.08]) crease([BP(J, u * 0.5, 0.0), BP(J, u, len * 0.5), BP(J, u * 1.3, len)], 0.3, 4); if (t.kind === 'coat' || t.kind === 'longcoat' || t.kind === 'labcoat') crease([BP(J, 0.005, 0.0), BP(J, 0.005, len)], 0.55, 3); } });
  }
  const pts = torsoPts(J, sp);
  mat(pts, c, 'cloth', { smooth: 0.45, lw: 2.6, tex: () => {
    if (t.kind === 'vest' || t.c2) { ctx.fillStyle = t.c2 || '#6a2a1a'; P([BP(J, -0.13, 0.27), BP(J, -0.03, 0.25), BP(J, -0.02, -0.03), BP(J, -0.12, -0.03)]); ctx.fill(); P([BP(J, 0.13, 0.27), BP(J, 0.04, 0.25), BP(J, 0.03, -0.03), BP(J, 0.12, -0.03)]); ctx.fill(); }
    if (t.kind === 'suit' || t.kind === 'uniform' || t.kind === 'labcoat') { ctx.fillStyle = t.shirt || '#e8e4dc'; P([BP(J, -0.035, 0.285), BP(J, 0.035, 0.285), BP(J, 0.0, 0.16)]); ctx.fill(); if (t.tie) { ctx.fillStyle = t.tie; P([BP(J, -0.01, 0.27), BP(J, 0.01, 0.27), BP(J, 0.015, 0.14), BP(J, 0, 0.12), BP(J, -0.015, 0.14)]); ctx.fill(); } crease([BP(J, -0.04, 0.28), BP(J, -0.0, 0.16), BP(J, -0.01, -0.02)], 0.5, 3); }
    if (t.kind === 'uniform') { ctx.fillStyle = '#d4a83a'; for (let i = 0; i < 4; i++) { const q = BP(J, 0.03, 0.22 - i * 0.06); ell(q[0], q[1], 5, 5); ctx.fill(); } }
    if (t.kind === 'hero' && t.emblem) { const q = BP(J, 0.0, 0.2); ctx.fillStyle = '#f2f2f2'; ell(q[0], q[1], 0.03 * s, 0.03 * s); ctx.fill(); ctx.fillStyle = t.c; ctx.font = `900 ${Math.round(0.04 * s)}px Arch`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t.emblem, q[0], q[1] + 2); }
    if (t.belt) { ctx.fillStyle = t.belt; P([BP(J, -0.11, 0.03), BP(J, 0.11, 0.03), BP(J, 0.105, -0.0), BP(J, -0.105, -0.0)]); ctx.fill(); }
    crease([BP(J, -0.08, 0.18), BP(J, -0.03, 0.12), BP(J, 0.05, 0.14)], 0.22, 3);
    crease([BP(J, -0.07, 0.07), BP(J, 0.0, 0.04), BP(J, 0.07, 0.07)], 0.2, 3);
  } });
  if (t.trim) { ctx.strokeStyle = t.trim; ctx.lineWidth = 5; P([BP(J, -0.035, 0.29), BP(J, 0.0, 0.2), BP(J, 0.035, 0.29)], false); ctx.stroke(); }
  if (t.epaulettes) for (const sh of [J.shN, J.shF]) { mat(() => ell(sh[0], sh[1] - 4, 0.045 * s, 0.018 * s), '#d4a83a', 'gold', { bb: [sh[0] - 0.045 * s, sh[1] - 0.025 * s, sh[0] + 0.045 * s, sh[1] + 0.02 * s] }); }
}
function drawArmH(J, sp, far) {
  const s = J.s, k = J.R.limb, t = sp.top || {}, sh = far ? J.shF : J.shN, el = far ? J.elF : J.elN, wr = far ? J.wrF : J.wrN, dk = far ? -0.2 : 0;
  const sleeve = t.sleeve === 'none' ? null : shade(t.sleeveC || t.c || '#888', dk);
  if (sleeve) { const d = norm2(sub(el, sh)); mat(() => ell(...add(sh, mul(d, 0.012 * s)), 0.05 * s * k, 0.045 * s * k, Math.atan2(d[1], d[0])), sleeve, 'cloth', { bb: [sh[0] - 0.05 * s, sh[1] - 0.05 * s, sh[0] + 0.05 * s, sh[1] + 0.05 * s], lw: 2.4 });
    limb(sh, el, [0.042 * s * k, 0.038 * s * k, 0.032 * s * k], sleeve, 'cloth', 0.08); limb(el, wr, [0.032 * s * k, 0.03 * s * k, 0.028 * s * k], sleeve, 'cloth', 0.04); crease([mix2(sh, el, 0.8), el, mix2(el, wr, 0.2)], 0.3, 2.5); }
  else { limb(sh, el, [0.036 * s * k, 0.032 * s * k, 0.026 * s * k], shade(sp.skin, dk), 'skin', 0.1); limb(el, wr, [0.026 * s * k, 0.025 * s * k, 0.02 * s * k], shade(sp.skin, dk), 'skin', 0.05); }
  drawHand(wr, el, J, shade(sp.glove || sp.skin, dk), sp.glove ? 'leather' : 'skin', J.p.hand);
}
function drawCapeH(J, sp) {
  if (!sp.cape) return; const s = J.s, g = J.ground, c = sp.cape.c, sw = noise1(T * 0.7, 11) * 0.03 + J.lean * 0.5;
  const tN = BP(J, -0.15, 0.29), tF = BP(J, 0.15, 0.29), len = sp.cape.len ?? 0.02;
  const bN = [tN[0] - J.f * (0.09 + sw * 0.5) * s, g - len * s], bF = [tF[0] + J.f * (0.08 - sw * 0.4) * s, g - (len + 0.02) * s];
  mat([tF, [lerp(tF[0], bF[0], 0.5) + J.f * 0.02 * s, lerp(tF[1], bF[1], 0.5)], bF, [lerp(bF[0], bN[0], 0.5), Math.max(bF[1], bN[1]) + 0.01 * s], bN, [lerp(tN[0], bN[0], 0.5) - J.f * 0.02 * s, lerp(tN[1], bN[1], 0.5)], tN], c, 'cloth', { smooth: 0.8, lw: 2.6, tex: () => { for (let k = 0; k < 6; k++) { const u = (k + 0.5) / 6; crease([mix2(tF, tN, u), mix2(mix2(tF, tN, u), mix2(bF, bN, u), 0.5), mix2(bF, bN, u)], 0.3, 5); } } });
}
function drawCollarH(J, sp) {   // Strange's high collar / sorcerer cloak collar
  if (!sp.collar) return; const s = J.s, n = J.neck;
  mat([BP(J, -0.14, 0.27), [n[0] - J.f * 0.1 * s, n[1] - 0.1 * s], [n[0] - J.f * 0.03 * s, n[1] - 0.075 * s], [n[0] + J.f * 0.05 * s, n[1] - 0.08 * s], [n[0] + J.f * 0.1 * s, n[1] - 0.11 * s], BP(J, 0.14, 0.27)], sp.collar, 'cloth', { smooth: 0.5, lw: 2.4 });
}
function drawHuman(ch, J) {
  const sp = ch.sp, s = J.s;
  if (!ch.noShadow) groundShadow(J.hip[0], J.ground, 0.16 * s);
  drawCapeH(J, sp);
  if (sp.hair?.style === 'long' && sp.top?.kind !== 'robe') { /* back hair is drawn with the head */ }
  drawArmH(J, sp, true);
  drawLegsH(J, sp);
  drawTorsoH(J, sp);
  // neck
  const nk = J.neck, hs = J.R.head * s;
  limb(add(nk, [0, 0.01 * s]), add(J.headC, rot([0, 0.25 * hs], J.headA * 0.7)), [0.035 * s * (J.R === PROP.woman ? 0.8 : 1), 0.033 * s], sp.skin, 'skin', 0, { lw: 2 });
  drawCollarH(J, sp);
  drawHead(ch, J, sp);
  if (ch.hold) ch.hold(J);
  drawArmH(J, sp, false);
  if (ch.holdFront) ch.holdFront(J);
}
// ---------- life: real walk cycles, walk-ins and gesture beats so nobody stands still like a robot ----------
const WALKS = { walk1: 'walk', walk2: 'walk', run1: 'run', run2: 'run' };
const STILL = { stand: 1, proud: 1, cross: 1 };
const GEST = {
  doom: ['point', 'fistsUp', 'cast', 'armsOpen', 'proud'],
  hero: ['cast', 'fistsUp', 'point'],
  villain: ['point', 'armsOpen', 'proud', 'cross'],
  civ: ['wave', 'armsOpen', 'shrug', 'point', 'think', 'reach'],
  guard: ['point', 'cross', 'proud', 'shrug'],
};
function gestKind(ch) { if (ch.sp === 'doom') return 'doom'; const k = Object.keys(CAST).find((n) => CAST[n] === ch.sp) || ''; if (/hero|reed|sue|johnny|thing|strange/.test(k)) return 'hero'; if (/baron|mephisto|vampire/.test(k)) return 'villain'; if (/guard|leader/.test(k)) return 'guard'; return 'civ'; }
// procedural gait at phase ph (radians); k = stride (walk 1, run 1.6)
function gaitPose(ph, run, base) {
  const k = run ? 1.6 : 1, sN = Math.sin(ph), cN = Math.cos(ph);
  const p = Object.assign({}, base);
  p.fN = [sN * 0.13 * k, -Math.max(0, cN) * 0.06 * k]; p.fF = [-sN * 0.13 * k, -Math.max(0, -cN) * 0.06 * k];
  if (!base.holding) { p.hN = [-sN * 0.11 * k + (run ? 0.06 : 0), run ? 0.18 : 0.3]; p.hF = [sN * 0.11 * k + (run ? 0.06 : 0), run ? 0.18 : 0.3]; p.hand = run ? 'fist' : 'relax'; }
  p.hip = [base.hip ? base.hip[0] : 0, (base.hip ? base.hip[1] : 0) + Math.abs(Math.sin(ph)) * -0.012 * k + 0.012 * k];
  p.lean = (base.lean || 0) + (run ? 0.18 : 0.06); p.head = (base.head || 0) + Math.sin(ph * 2) * 0.03;
  return p;
}
function planLife(ch) {
  if (ch._life) return ch._life;
  const keys = ch.keys || [[0, ch.pose || 'stand', ch.px]], L = { walkEnd: -1, run: false, x0: 0, keys };
  // explicit walk/run keys → a real gait over that span, moving in the facing direction
  let wEnd = -1; for (const kk of keys) { if (WALKS[kk[1]]) { L.run = L.run || WALKS[kk[1]] === 'run'; } }
  const firstStill = keys.findIndex((kk) => !WALKS[kk[1]]);
  if (keys.some((kk) => WALKS[kk[1]])) { wEnd = firstStill < 0 ? 99 : keys[firstStill][0]; if (firstStill === 0) wEnd = -1; }
  const lying = ch.rotate != null || (keys[0][1] && /sit|slump|kneel|throne|cradle|grieve/.test(keys[0][1])) || ['sad', 'dead', 'closed', 'dying', 'tired'].includes(keys[0][2] && keys[0][2].expr);
  const r = RNG(Math.round(ch.x * 13 + ch.s));
  if (wEnd > 0) { L.walkEnd = wEnd; L.base = Object.assign({}, POSE0, keys[0][2] || {}, ch.px || {}); L.base.holding = !!(ch.px && (ch.px.hN || ch.px.hF)); }
  else if (!lying && keys.length <= 2 && STILL[keys[0][1]] && !ch.noLife && !ch.carried) {
    // a short walk-in, then gesture beats
    if (r() < 0.55 && keys.length === 1) { L.walkEnd = 0.55 + r() * 0.25; L.walkIn = true; L.base = Object.assign({}, POSE0, keys[0][2] || {}); }
    const g = GEST[gestKind(ch)], ex = keys[0][2] || {}, k2 = keys.slice();
    let t = (L.walkEnd > 0 ? L.walkEnd + 0.15 : 0.35) + r() * 0.2; const last = keys[keys.length - 1];
    while (t < 4.5) { if (!keys.some((kk) => Math.abs(kk[0] - t) < 0.35)) { k2.push([t, g[Math.floor(r() * g.length)], Object.assign({}, ex)]); k2.push([t + 0.55 + r() * 0.2, last[1], Object.assign({}, last[2] || {})]); } t += 1.0 + r() * 0.5; }
    L.keys = k2.sort((a, b) => a[0] - b[0]);
  }
  ch._life = L; return L;
}
function charX(ch) {   // where a (possibly walking) character is now
  if (ch.poseFn) return ch.x; const L = planLife(ch); if (!(L.walkEnd > 0)) return ch.x;
  const sp = (L.run ? 0.9 : 0.4) * ch.s, half = Math.min(L.walkEnd, SHOT ? (SHOT.dur || 2) : 2) / 2;
  if (L.walkIn) return ST < L.walkEnd ? ch.x - ch.face * sp * (L.walkEnd - ST) : ch.x;
  return ch.x + ch.face * sp * (Math.min(ST, L.walkEnd) - half);
}
function drawChar(ch) {
  const L = ch.poseFn ? null : planLife(ch);
  let ps, x = ch.x;
  if (ch.poseFn) ps = ch.poseFn();
  else if (L.walkEnd > 0 && ST < L.walkEnd) {
    const ph = ST * (L.run ? 13 : 8.5) + (ch.seed || 0);
    ps = gaitPose(ph, L.run, L.base); ps.blink = 0; ps.expr = L.base.expr || 'neutral';
    // walk-ins arrive at ch.x; explicit walks pass through ch.x at mid-walk
    x = charX(ch);
  } else {
    const keys = L.walkEnd > 0 && !L.walkIn ? L.keys.filter((kk) => !WALKS[kk[1]]) : L.keys.filter((kk) => !WALKS[kk[1]] || kk[0] > 50);
    ps = animPose(keys.length ? keys : [[0, 'stand']], ch.seed || 1);
    x = charX(ch);
  }
  if (ch.px && ch.keys) Object.assign(ps, ch.px.holding ? {} : ch.px);
  const c2 = Object.assign({}, ch, { x }); const J = skeleton(c2, ps);
  ctx.save();
  if (ch.alpha != null) ctx.globalAlpha = ch.alpha;
  if (ch.rotate) { ctx.translate(x, ch.y); ctx.rotate(ch.rotate); ctx.translate(-x, -ch.y); }
  if (ch.sp === 'doom') drawDoom(c2, J); else drawHuman(c2, J);
  ctx.restore();
  return J;
}
