// =====================================================================
//  LOOK 2.5D for "Nascer em Áries" — loaded right after the chibi kit, it replaces how every shape and every person
//  is painted: a layered illustration with depth instead of flat cels.
//   - every shape: a three-stop volume gradient, a soft core shadow (lower-right), ambient occlusion along the
//     edge, a soft rim light (upper-left), a gloss spot, and a coloured outline (the fill's own dark, not black)
//   - people: new detailed bodies (sleeve folds, cuffs, seams, soles + laces, thumbs, neck shadow), faces (iris
//     rings, two catchlights, lashes, lids, nose shading, ear detail, freckles), new hair styles with sheen and
//     strands, accessories (headband, earrings, cap, stethoscope, bow tie), new tops (coat, tee, jacket, cardigan)
//   - depth: L25(depth, fn) draws a set layer with parallax against the camera move and depth-of-field blur;
//     FG25 draws blurred foreground occluders; haze25 adds atmospheric perspective
// =====================================================================
const C25 = { line: '#3a2430', warm: '255,236,200', cool: '70,60,120' };
const _ol = (c) => cbMix(cbTone(c, -0.55), C25.line, 0.45);   // a coloured outline

function cbShape(path, fill, o = {}) {
  ctx.save();
  if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  const lw = (o.lw ?? CB.lw) * 0.9, line = o.line === false ? null : (o.line || (typeof fill === 'string' && fill[0] === '#' ? _ol(fill) : C25.line));
  if (o.outer && line) { ctx.beginPath(); path(); ctx.lineWidth = lw * 2; ctx.strokeStyle = line; ctx.lineJoin = 'round'; ctx.stroke(); }
  ctx.beginPath(); path();
  const isHex = typeof fill === 'string' && fill[0] === '#' && fill.length === 7;
  if (o.flat || !o.bb || !isHex) ctx.fillStyle = fill;
  else { const g = ctx.createLinearGradient(0, o.bb[0], 0, o.bb[1]); g.addColorStop(0, cbTone(fill, 0.16)); g.addColorStop(0.5, fill); g.addColorStop(1, cbTone(fill, -0.14)); ctx.fillStyle = g; }
  ctx.fill();
  const sh = o.shade ?? 10;
  if (sh && isHex) {
    ctx.save(); ctx.beginPath(); path(); ctx.clip();
    // soft core shadow: the shape offset up-left, inverted, blurred
    ctx.save(); ctx.filter = `blur(${Math.max(2, sh * 0.55).toFixed(1)}px)`;
    ctx.beginPath(); ctx.rect(-5e3, -5e3, 1e4, 1e4); ctx.save(); ctx.translate(-sh * 1.1, -sh); path(); ctx.restore();
    ctx.fillStyle = cbMix(cbTone(fill, -0.3), '#4a3a7a', 0.25); ctx.globalAlpha *= 0.55; ctx.fill('evenodd'); ctx.restore();
    // ambient occlusion along the edge
    if (sh >= 5) { ctx.save(); ctx.filter = `blur(${(sh * 0.6).toFixed(1)}px)`; ctx.beginPath(); path(); ctx.lineWidth = sh * 1.6; ctx.strokeStyle = `rgba(${C25.cool},0.16)`; ctx.stroke(); ctx.restore(); }
    // soft rim light up-left
    if (o.rim !== false) { ctx.save(); ctx.filter = `blur(${(sh * 0.35).toFixed(1)}px)`; ctx.beginPath(); ctx.rect(-5e3, -5e3, 1e4, 1e4); ctx.save(); ctx.translate(sh * 0.55, sh * 0.55); path(); ctx.restore();
      ctx.fillStyle = cbTone(fill, 0.5); ctx.globalAlpha = 0.55 * (o.alpha ?? 1); ctx.fill('evenodd'); ctx.restore(); }
    ctx.restore();
  }
  if (line && o.line !== false && (o.lw ?? 1) > 0) { ctx.beginPath(); path(); ctx.lineWidth = lw; ctx.strokeStyle = line; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
  ctx.restore();
}
// a gloss spot (a soft highlight) on a round surface
function gloss25(x, y, rx, ry, a = 0.45) { ctx.save(); ctx.globalAlpha = a; const g = ctx.createRadialGradient(x, y, 0, x, y, rx); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, -0.4, 0, TAU); ctx.fill(); ctx.restore(); }
const ln25 = (P, w, c, o = {}) => cbLine(P, { w, c, ...o });

// ---------------------------------------------------------------- depth: parallax + depth of field
let CAM25 = { dx: 0, dy: 0, z: 1 };
function L25(depth, fn, blur = 0, key) {   // depth 0 = far … 1 = the subject plane … >1 = foreground
  const k = (1 - depth) * 0.55;
  ctx.save(); ctx.translate(-CAM25.dx * k, -CAM25.dy * k);
  if (blur > 0) cbBlurred(blur, fn, key || ('L' + depth)); else fn();
  ctx.restore();
}
function haze25(y0, y1, a = 0.25, c = '255,244,230') { ctx.save(); const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g; ctx.fillRect(-400, y0, W + 800, y1 - y0); ctx.restore(); }
function shafts25(x, y, ang = 0.45, n = 4, a = 0.16) {   // soft god-rays from a window
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.filter = 'blur(14px)';
  for (let i = 0; i < n; i++) { const w = 70 + (i % 2) * 50, ox = i * 120; ctx.fillStyle = `rgba(${C25.warm},${a * (1 - i * 0.12)})`; ctx.beginPath(); ctx.moveTo(x + ox, y); ctx.lineTo(x + ox + w, y); ctx.lineTo(x + ox + w + Math.tan(ang) * 1400, y + 1400); ctx.lineTo(x + ox + Math.tan(ang) * 1400, y + 1400); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
function dust25(x0, y0, w, h, lt, n = 24, seed = 'd') { const R = RNG('dust' + seed); ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < n; i++) { const x = x0 + mod(R.r(0, w) + lt * R.r(4, 18), w), y = y0 + mod(R.r(0, h) - lt * R.r(6, 20), h), r = R.r(1.5, 4); ctx.fillStyle = `rgba(255,240,210,${0.25 + 0.35 * Math.sin(lt * 2 + i) ** 2})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); } ctx.restore(); }

// ---------------------------------------------------------------- the people
function cbPerson(x, y, s, P) {
  const D = CB_BODY[P.age || 'adult'], key = P.key || 'p';
  const bob = Math.sin(TT * TAU * 0.8 + key.length) * 3;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (!P.noShadow) { cbFloorShadow(0, 0, D.torsoW * 0.95, 26, 0.38); cbFloorShadow(0, 0, D.torsoW * 0.45, 12, 0.35); }
  if (P.lean) ctx.rotate(P.lean);
  if (P.sq) ctx.scale(1 + P.sq, 1 - P.sq);
  const hipY = -D.leg, shY = hipY - D.torsoH + 18 + bob, headY = shY - D.head * 0.78 + bob * 0.5;
  const top = P.top || { type: 'hoodie', color: CB.coral };
  const pants = P.pants || '#3b5f9e', shoes = P.shoes || '#f4f1ec', skin = P.skin || CB.skin.tan;
  const skirt = top.type === 'dress' || top.type === 'gown';
  // legs: trousers with a crease and a hem, or bare legs under a dress
  for (const sx of [-1, 1]) {
    const lx = sx * D.torsoW * 0.22;
    if (!skirt) { cbShape(cbP.rr(lx - D.legW, hipY - 10, D.legW * 2, D.leg + 4, D.legW * 0.6), pants, { bb: [hipY, 0], shade: 7 }); ln25([[lx + sx * 4, hipY + 12], [lx + sx * 6, -14]], 2.5, cbTone(pants, -0.25)); cbShape(cbP.rr(lx - D.legW - 1, -24, D.legW * 2 + 2, 10, 4), cbTone(pants, -0.12), { flat: true, shade: 0, lw: 3 }); }
    else cbShape(cbP.rr(lx - D.legW * 0.7, hipY, D.legW * 1.4, D.leg - 4, 10), skin, { bb: [hipY, 0], shade: 5 });
  }
  // shoes: sole, toe cap, laces
  for (const sx of [-1, 1]) {
    const fx = sx * D.torsoW * 0.24;
    cbShape(cbP.rr(fx - D.legW * 1.4, -8, D.legW * 2.8, 12, 6), '#f2ece4', { flat: true, shade: 0, lw: 3.5 });
    cbShape(cbP.smooth([[fx - D.legW * 1.35, -6], [fx - D.legW * 1.2, -26], [fx, -32], [fx + D.legW * 1.2, -26], [fx + D.legW * 1.38, -6]]), shoes, { bb: [-32, -4], shade: 5 });
    for (let i = 0; i < 2; i++) ln25([[fx - 8, -26 + i * 7], [fx + 8, -24 + i * 7]], 2.5, cbTone(shoes, -0.4));
    gloss25(fx - D.legW * 0.6, -24, 10, 5, 0.5);
  }
  const arms = P.arms || ['down', 'down'];
  const armR = D.torsoW * 0.13, shX = D.torsoW * 0.47;
  const handPos = (side, pose) => {
    const sx = side < 0 ? -1 : 1, t = TT;
    switch (pose) {
      case 'up': return [sx * (shX + 70), shY - 150];
      case 'high': return [sx * D.head * 1.08, shY - D.head * 2.0];
      case 'hip': return [sx * (shX + 34), hipY - 20];
      case 'front': return [sx * 46, shY + 95];
      case 'wave': return [sx * (shX + 70), shY - 140 + Math.sin(t * TAU * 2.5) * 22];
      case 'cheek': return [sx * D.head * 0.55, headY + D.head * 0.35];
      case 'point': return [sx * (shX + 150), shY + 10];
      case 'chin': return [sx * 30, headY + D.head * 0.85];
      case 'reach': return [sx * 60, shY + 40];
      case 'hug': return [-sx * 40, shY + 70];
      default: return [sx * (shX + 16), hipY - 6];
    }
  };
  const sleeveC = top.type === 'gown' ? top.color : top.type === 'dress' ? skin : top.type === 'tee' ? skin : top.color;
  const drawArm = (side, part = 'both') => {
    const sx = side < 0 ? -1 : 1, [hx, hy] = handPos(side, arms[side < 0 ? 0 : 1]);
    const ax = sx * (shX - 14), ay = shY + 22;
    if (part !== 'hand') {
      cbShape(cbP.cap(ax, ay, hx, hy, armR), sleeveC, { bb: [Math.min(ay, hy) - armR, Math.max(ay, hy) + armR], shade: 7 });
      if (top.type === 'tee') cbShape(cbP.cap(ax, ay, ax + (hx - ax) * 0.38, ay + (hy - ay) * 0.38, armR * 1.12), top.color, { bb: [ay - armR, ay + armR * 2], shade: 5 });
      else if (top.type !== 'dress') {   // cuff + a fold
        const cx = ax + (hx - ax) * 0.8, cy = ay + (hy - ay) * 0.8, a = Math.atan2(hy - ay, hx - ax);
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); cbShape(cbP.rr(-6, -armR * 1.05, 16, armR * 2.1, 6), cbTone(sleeveC, -0.12), { flat: true, shade: 0, lw: 3 }); ctx.restore();
        const mx = ax + (hx - ax) * 0.45, my = ay + (hy - ay) * 0.45; ctx.save(); ctx.translate(mx, my); ctx.rotate(a); ln25([[-6, -armR * 0.5], [4, -armR * 0.1]], 2.5, cbTone(sleeveC, -0.28)); ctx.restore();
      }
    }
    if (part !== 'arm') {
      cbShape(cbP.ell(hx, hy, armR * 1.12, armR * 1.08), skin, { bb: [hy - armR, hy + armR], shade: 5 });
      cbShape(cbP.ell(hx - sx * armR * 0.7, hy - armR * 0.35, armR * 0.42, armR * 0.3, sx * 0.6), skin, { flat: true, shade: 0, lw: 3 });   // thumb
    }
  };
  // torso
  const tw = D.torsoW, tP = cbP.rr(-tw / 2, shY, tw, hipY - shY + 6, [tw * 0.32, tw * 0.32, 18, 18]);
  if (top.type === 'dress') cbShape(cbP.smooth([[-tw * 0.42, shY + 6], [tw * 0.42, shY + 6], [tw * 0.5, (shY + hipY) / 2], [tw * 0.66, hipY + D.leg * 0.55], [0, hipY + D.leg * 0.62], [-tw * 0.66, hipY + D.leg * 0.55], [-tw * 0.5, (shY + hipY) / 2]]), top.color, { bb: [shY, hipY + D.leg * 0.6], shade: 11 });
  else if (top.type === 'gown' || top.type === 'coat') cbShape(cbP.poly([[-tw * 0.47, shY + 10], [tw * 0.47, shY + 10], [tw * 0.58, hipY + D.leg * (top.type === 'coat' ? 0.45 : 0.6)], [-tw * 0.58, hipY + D.leg * (top.type === 'coat' ? 0.45 : 0.6)]]), top.color, { bb: [shY, hipY], shade: 11 });
  else cbShape(tP, top.color, { bb: [shY, hipY], shade: 12 });
  topDetail25(top, tw, shY, hipY, D, P);
  // neck shadow
  ctx.save(); ctx.filter = 'blur(6px)'; ctx.fillStyle = 'rgba(60,30,50,0.28)'; ctx.beginPath(); ctx.ellipse(0, shY + 10, D.head * 0.5, 16, 0, 0, TAU); ctx.fill(); ctx.restore();
  const late = (side) => ['cheek', 'chin'].includes(arms[side < 0 ? 0 : 1]);
  for (const side of [-1, 1]) drawArm(side, late(side) ? 'arm' : 'both');
  cbHead(0, headY, D.head, P);
  for (const side of [-1, 1]) if (late(side)) drawArm(side, 'hand');
  if (P.hold) { ctx.save(); P.hold(0, shY); ctx.restore(); }
  ctx.restore();
  return { head: [x, y + headY * s], chest: y + (shY + 60) * s, top: y + (headY - D.head) * s, hands: y + (shY - D.head * 2.0) * s };
}
function topDetail25(top, tw, shY, hipY, D, P) {
  const c = top.color, dk = cbTone(c, -0.25);
  const seam = (P0) => ln25(P0, 2.5, dk, { curve: true });
  if (top.type === 'hoodie') {
    cbShape(cbP.smooth([[-tw * 0.34, shY + 4], [0, shY - 12], [tw * 0.34, shY + 4], [tw * 0.2, shY + 30], [-tw * 0.2, shY + 30]]), cbTone(c, -0.1), { bb: [shY - 12, shY + 30], shade: 5 });   // hood
    for (const sx of [-1, 1]) { ln25([[sx * 12, shY + 26], [sx * 15, shY + 78]], 4, '#fff6e8'); cbShape(cbP.rr(sx * 15 - 4, shY + 76, 8, 12, 3), '#d8d2c8', { flat: true, shade: 0, lw: 2 }); }
    cbShape(cbP.rr(-tw * 0.28, hipY - (hipY - shY) * 0.42, tw * 0.56, (hipY - shY) * 0.28, 16), cbTone(c, -0.06), { bb: [hipY - (hipY - shY) * 0.42, hipY], shade: 4, lw: 3.5 });   // pocket
    cbShape(cbP.rr(-tw / 2 + 4, hipY - 14, tw - 8, 18, 8), cbTone(c, -0.12), { flat: true, shade: 0, lw: 3 });   // waistband
    for (let i = 0; i < 9; i++) ln25([[-tw / 2 + 14 + i * (tw - 28) / 8, hipY - 10], [-tw / 2 + 14 + i * (tw - 28) / 8, hipY]], 1.8, cbTone(c, -0.3));
    if (top.patch) top.patch(tw * 0.22, shY + 56); else cbStar(tw * 0.22, shY + 56, 13, CB.yellow);
  } else if (top.type === 'tee') {
    seam([[-tw * 0.22, shY + 4], [0, shY + 22], [tw * 0.22, shY + 4]]);
    if (top.print) top.print(0, (shY + hipY) / 2 + 6);
  } else if (top.type === 'jacket') {
    cbShape(cbP.poly([[-tw * 0.16, shY + 2], [0, shY + 40], [tw * 0.16, shY + 2]]), top.inner || '#ffffff', { flat: true, shade: 0, lw: 3 });
    ln25([[0, shY + 40], [0, hipY]], 3.5, '#c9c4bd'); for (let y = shY + 52; y < hipY - 6; y += 16) ln25([[-4, y], [4, y]], 2, '#a8a29a');
    for (const sx of [-1, 1]) cbShape(cbP.poly([[sx * tw * 0.16, shY + 2], [sx * tw * 0.36, shY + 10], [sx * tw * 0.1, shY + 70]]), cbTone(c, -0.08), { flat: true, shade: 0, lw: 3 });
    for (const sx of [-1, 1]) cbShape(cbP.rr(sx * tw * 0.3 - 18, hipY - 60, 36, 8, 3), dk, { flat: true, shade: 0, lw: 2 });
  } else if (top.type === 'coat') {   // the doctor's coat: lapels, buttons, pocket with pens, a stethoscope
    cbShape(cbP.poly([[-tw * 0.18, shY + 4], [0, shY + 60], [tw * 0.18, shY + 4]]), top.inner || '#7cc6d9', { flat: true, shade: 0, lw: 3 });
    for (const sx of [-1, 1]) cbShape(cbP.poly([[sx * tw * 0.18, shY + 4], [sx * tw * 0.4, shY + 14], [sx * tw * 0.08, shY + 96]]), cbTone(c, -0.06), { flat: true, shade: 0, lw: 3 });
    for (let i = 0; i < 3; i++) cbShape(cbP.ell(tw * 0.05, shY + 110 + i * 40, 5, 5), '#d8d2c8', { flat: true, shade: 0, lw: 2 });
    cbShape(cbP.rr(-tw * 0.38, shY + 70, 50, 40, 6), cbTone(c, -0.04), { flat: true, shade: 0, lw: 2.5 }); ln25([[-tw * 0.38 + 12, shY + 72], [-tw * 0.38 + 12, shY + 56]], 4, '#3f6fd0'); ln25([[-tw * 0.38 + 24, shY + 72], [-tw * 0.38 + 24, shY + 58]], 4, '#e0403a');
    if (top.steth) { ctx.save(); ctx.lineWidth = 6; ctx.strokeStyle = '#3a3f4a'; ctx.beginPath(); ctx.moveTo(-34, shY + 6); ctx.quadraticCurveTo(-40, shY + 120, 10, shY + 130); ctx.quadraticCurveTo(48, shY + 120, 34, shY + 6); ctx.stroke(); ctx.restore(); cbShape(cbP.ell(14, shY + 134, 14, 14), '#c9ccd4', { bb: [shY + 120, shY + 148], shade: 4 }); }
  } else if (top.type === 'cardigan') {
    cbShape(cbP.poly([[-tw * 0.2, shY + 4], [0, shY + 90], [tw * 0.2, shY + 4]]), top.inner || '#fff3e0', { flat: true, shade: 0, lw: 3 });
    for (let i = 0; i < 4; i++) cbShape(cbP.ell(tw * 0.08, shY + 100 + i * 30, 5, 5), cbTone(c, 0.4), { flat: true, shade: 0, lw: 2 });
    for (let yy = shY + 40; yy < hipY - 8; yy += 18) { ln25([[-tw * 0.44, yy], [-tw * 0.26, yy + 4]], 1.8, cbTone(c, -0.2)); ln25([[tw * 0.3, yy + 4], [tw * 0.44, yy]], 1.8, cbTone(c, -0.2)); }
  } else if (top.type === 'shirt') {
    for (const sx of [-1, 1]) cbShape(cbP.poly([[0, shY + 30], [sx * 32, shY + 2], [sx * 10, shY - 2]]), '#fffaf0', { flat: true, shade: 0, lw: 3 });
    ln25([[0, shY + 30], [0, hipY]], 2.5, dk); for (let i = 0; i < 4; i++) cbShape(cbP.ell(6, shY + 50 + i * 34, 4, 4), '#fffaf0', { flat: true, shade: 0, lw: 2 });
    if (top.tie) cbShape(cbP.poly([[-8, shY + 26], [8, shY + 26], [12, shY + 110], [0, shY + 126], [-12, shY + 110]]), top.tie, { bb: [shY + 26, shY + 126], shade: 4, lw: 3 });
  } else if (top.type === 'dress') {
    cbShape(cbP.rr(-tw * 0.46, (shY + hipY) / 2 + 6, tw * 0.92, 16, 8), cbTone(c, -0.18), { flat: true, shade: 0, lw: 3 });
    for (let i = 0; i < 5; i++) ln25([[-tw * 0.4 + i * tw * 0.2, (shY + hipY) / 2 + 30], [-tw * 0.5 + i * tw * 0.25, hipY + 40]], 2, cbTone(c, -0.18));
    seam([[-tw * 0.2, shY + 8], [0, shY + 26], [tw * 0.2, shY + 8]]);
  }
}
// ---------------------------------------------------------------- heads
function cbHead(x, y, r, P) {
  const skin = P.skin || CB.skin.tan, hair = P.hair || { style: 'messy', color: CB.hair.brown };
  const look = (P.look || 0) * r * 0.08, key = P.key || 'p';
  cbHairBack(x, y, r, hair);
  for (const sx of [-1, 1]) { cbShape(cbP.ell(x + sx * r * 0.98, y + r * 0.12, r * 0.2, r * 0.25), skin, { bb: [y - r * 0.1, y + r * 0.4], shade: 4 }); ln25([[x + sx * r * 0.96, y + r * 0.02], [x + sx * r * 1.02, y + r * 0.14], [x + sx * r * 0.96, y + r * 0.24]], 2.5, cbTone(skin, -0.3), { curve: true }); if (P.earrings) cbShape(cbP.ell(x + sx * r * 0.99, y + r * 0.42, r * 0.07, r * 0.07), P.earrings, { bb: [y + r * 0.35, y + r * 0.5], shade: 2, lw: 2.5 }); }
  const red = P.red || 0; let face = red > 0 ? cbMix(skin, '#ff4436', red * 0.7) : skin;
  if (P.tint) face = cbMix(face, P.tint[0], P.tint[1]);
  cbShape(cbP.ell(x, y, r, r * 0.93), face, { bb: [y - r, y + r], shade: 15 });
  gloss25(x - r * 0.42, y - r * 0.38, r * 0.32, r * 0.2, 0.35);
  if (P.beard) cbShape(cbP.smooth([[x - r * 0.92, y + r * 0.05], [x - r * 0.8, y + r * 0.7], [x - r * 0.3, y + r * 1.04], [x + r * 0.3, y + r * 1.04], [x + r * 0.8, y + r * 0.7], [x + r * 0.92, y + r * 0.05], [x + r * 0.5, y + r * 0.42], [x - r * 0.5, y + r * 0.42]]), P.beard, { bb: [y, y + r], shade: 8 });
  if (P.mustache) cbShape(cbP.smooth([[x - r * 0.3, y + r * 0.5], [x - r * 0.12, y + r * 0.4], [x, y + r * 0.45], [x + r * 0.12, y + r * 0.4], [x + r * 0.3, y + r * 0.5], [x, y + r * 0.54]]), P.mustache, { bb: [y + r * 0.4, y + r * 0.54], shade: 3, lw: 3 });
  // a soft shadow under the fringe
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.93, 0, 0, TAU); ctx.clip(); ctx.filter = 'blur(8px)'; ctx.fillStyle = 'rgba(80,40,60,0.22)'; ctx.beginPath(); ctx.ellipse(x, y - r * 0.62, r * 0.95, r * 0.36, 0, 0, TAU); ctx.fill(); ctx.restore();
  cbHairFront(x, y, r, hair);
  // eyes: lids, lashes, iris rings, two catchlights
  const ey = y + r * 0.08, ex = r * 0.36, blink = ((Math.floor(TT * FPS) + key.length * 13) % 83) < 3;
  const eyes = blink && P.eyes !== 'happy' ? 'closed' : (P.eyes || 'open');
  const iris = P.iris || '#6b3f22';
  for (const sx of [-1, 1]) {
    const cx = x + sx * ex + look;
    if (eyes === 'happy') { ln25([[cx - r * 0.14, ey + r * 0.05], [cx, ey - r * 0.11], [cx + r * 0.14, ey + r * 0.05]], 6.5, C25.line, { curve: true }); if (P.lashes) ln25([[cx + sx * r * 0.13, ey + r * 0.03], [cx + sx * r * 0.2, ey - r * 0.03]], 3.5, C25.line); }
    else if (eyes === 'closed') ln25([[cx - r * 0.14, ey], [cx, ey + r * 0.08], [cx + r * 0.14, ey]], 6, C25.line, { curve: true });
    else {
      const big = eyes === 'wide' ? 1.2 : 1, rx = r * 0.16 * big, ry = r * 0.2 * big;
      cbShape(cbP.ell(cx, ey, rx, ry), '#fffdf8', { flat: true, shade: 0, lw: 3.5, line: C25.line });
      ctx.save(); ctx.beginPath(); ctx.ellipse(cx, ey, rx, ry, 0, 0, TAU); ctx.clip();
      ctx.fillStyle = 'rgba(120,110,170,0.25)'; ctx.fillRect(cx - rx, ey - ry, rx * 2, ry * 0.5);   // lid shadow on the white
      const ir = eyes === 'wide' ? 0.56 : 0.84, ix = cx + look * 0.3, iy = ey + ry * 0.1;
      const g = ctx.createRadialGradient(ix, iy + ry * 0.3, 1, ix, iy, rx * ir); g.addColorStop(0, cbTone(iris, 0.45)); g.addColorStop(0.7, iris); g.addColorStop(1, cbTone(iris, -0.5));
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(ix, iy, rx * ir, ry * ir, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#1b0f0b'; ctx.beginPath(); ctx.ellipse(ix, iy, rx * ir * 0.45, ry * ir * 0.45, 0, 0, TAU); ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(cx - rx * 0.28, ey - ry * 0.32, rx * 0.3, ry * 0.25, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + rx * 0.3, ey + ry * 0.32, rx * 0.12, 0, TAU); ctx.fill();
      ln25([[cx - rx * 1.1, ey - ry * 0.7], [cx, ey - ry * 1.2], [cx + rx * 1.1, ey - ry * 0.7]], 5, C25.line, { curve: true });
      if (P.lashes) for (let i = 0; i < 2; i++) ln25([[cx + sx * rx * (0.75 + i * 0.25), ey - ry * (0.9 - i * 0.25)], [cx + sx * rx * (1.05 + i * 0.25), ey - ry * (1.2 - i * 0.25)]], 3.5, C25.line);
      if (eyes === 'teary') { ctx.fillStyle = 'rgba(120,200,255,0.85)'; ctx.beginPath(); ctx.ellipse(cx + sx * rx * 0.2, ey + ry * 1.3, 7, 12, 0, 0, TAU); ctx.fill(); }
    }
    const by = ey - r * 0.36, br = P.brows || 0;
    cbShape(cbP.smooth([[cx - r * 0.16, by + sx * br * 6 + 3], [cx, by - 4 + (sx * br * 0)], [cx + r * 0.16, by - sx * br * 6 + 3], [cx, by + 3]]), cbTone(hair.color, -0.2), { flat: true, shade: 0, lw: 2.5 });
  }
  if (P.glasses) { const gc = typeof P.glasses === 'string' ? P.glasses : C25.line; for (const sx of [-1, 1]) { ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = gc; ctx.beginPath(); ctx.roundRect(x + sx * ex + look - r * 0.24, ey - r * 0.19, r * 0.48, r * 0.38, r * 0.12); ctx.stroke(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.restore(); } ln25([[x - ex + r * 0.24 + look, ey], [x + ex - r * 0.24 + look, ey]], 5, gc); }
  // freckles, cheeks
  if (P.freckles) { ctx.fillStyle = cbTone(skin, -0.32); for (const sx of [-1, 1]) for (const [fx, fy] of [[0.5, 0.3], [0.6, 0.36], [0.44, 0.4], [0.56, 0.44]]) { ctx.beginPath(); ctx.arc(x + sx * r * fx + look * 0.5, y + r * fy, 3.2, 0, TAU); ctx.fill(); } }
  const bl = 0.45 + (P.blush || 0) * 0.5;
  for (const sx of [-1, 1]) cbGlow(x + sx * r * 0.56 + look * 0.5, y + r * 0.42, r * 0.26, '#ff6f7d', bl * 0.65);
  if (red > 0.6) for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) ln25([[x + sx * r * (0.42 + i * 0.1), y + r * 0.34], [x + sx * r * (0.38 + i * 0.1), y + r * 0.44]], 4, '#c8221d');
  // nose: a soft shadow + a highlight
  ctx.save(); ctx.filter = 'blur(3px)'; ctx.fillStyle = cbTone(skin, -0.25); ctx.beginPath(); ctx.ellipse(x + look + 4, y + r * 0.37, r * 0.08, r * 0.05, 0, 0, TAU); ctx.fill(); ctx.restore();
  ln25([[x + look - 7, y + r * 0.34], [x + look, y + r * 0.4], [x + look + 7, y + r * 0.34]], 3.5, cbTone(skin, -0.45), { curve: true });
  gloss25(x + look - 3, y + r * 0.28, 6, 4, 0.6);
  // mouth
  const my = y + r * 0.58 + (P.beard ? -r * 0.02 : 0), mx = x + look * 0.6, M = P.mouth || 'smile', LC = cbMix(C25.line, '#7a2c2c', 0.4);
  if (M === 'smile') ln25([[mx - r * 0.17, my - 4], [mx, my + r * 0.12], [mx + r * 0.17, my - 4]], 5, LC, { curve: true });
  else if (M === 'flat') ln25([[mx - r * 0.12, my + 4], [mx + r * 0.12, my + 4]], 5, LC);
  else if (M === 'frown') ln25([[mx - r * 0.15, my + 10], [mx, my - 2], [mx + r * 0.15, my + 10]], 5, LC, { curve: true });
  else if (M === 'wavy') ln25([[mx - r * 0.16, my + 4], [mx - r * 0.08, my - 3], [mx, my + 4], [mx + r * 0.08, my - 3], [mx + r * 0.16, my + 4]], 4.5, LC);
  else if (M === 'o') { cbShape(cbP.ell(mx, my + 4, r * 0.08, r * 0.1), '#6a2430', { flat: true, shade: 0, lw: 4, line: LC }); ctx.fillStyle = '#ff8a8a'; ctx.beginPath(); ctx.ellipse(mx, my + 4 + r * 0.05, r * 0.05, r * 0.03, 0, 0, TAU); ctx.fill(); }
  else if (M === 'baby') ln25([[mx - r * 0.1, my], [mx, my + r * 0.06], [mx + r * 0.1, my]], 4, LC, { curve: true });
  else {
    const w = M === 'shout' ? r * 0.24 : r * 0.21, h = M === 'shout' ? r * 0.28 : r * 0.2;
    const path = () => { ctx.moveTo(mx - w, my - 4); ctx.quadraticCurveTo(mx, my - 10, mx + w, my - 4); ctx.quadraticCurveTo(mx + w * 0.9, my + h, mx, my + h); ctx.quadraticCurveTo(mx - w * 0.9, my + h, mx - w, my - 4); ctx.closePath(); };
    ctx.save(); ctx.beginPath(); path(); ctx.fillStyle = '#5a1f2a'; ctx.fill(); ctx.clip();
    ctx.fillStyle = '#fff'; ctx.fillRect(mx - w, my - 12, w * 2, 14); ctx.fillStyle = '#e8e2dc'; ctx.fillRect(mx - w, my + 1, w * 2, 2);
    ctx.fillStyle = '#ff7d8a'; ctx.beginPath(); ctx.ellipse(mx, my + h, w * 0.6, h * 0.48, 0, 0, TAU); ctx.fill();
    ctx.restore(); ctx.beginPath(); path(); ctx.lineWidth = 4; ctx.strokeStyle = LC; ctx.stroke();
  }
  if (P.headband) { ctx.save(); ctx.beginPath(); ctx.ellipse(x, y - r * 0.05, r * 1.04, r * 0.98, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.lineWidth = r * 0.16; ctx.strokeStyle = _ol(P.headband); ctx.stroke(); ctx.lineWidth = r * 0.11; ctx.strokeStyle = P.headband; ctx.stroke(); ctx.restore(); }
  if (P.cap) { cbShape(cbP.smooth([[x - r * 1.02, y - r * 0.38], [x - r * 0.9, y - r * 0.95], [x, y - r * 1.2], [x + r * 0.9, y - r * 0.95], [x + r * 1.02, y - r * 0.38]]), P.cap, { bb: [y - r * 1.2, y - r * 0.38], shade: 8 }); cbShape(cbP.smooth([[x - r * 0.2, y - r * 0.42], [x + r * 0.6, y - r * 0.5], [x + r * 1.35, y - r * 0.36], [x + r * 0.6, y - r * 0.3]]), cbTone(P.cap, -0.15), { bb: [y - r * 0.5, y - r * 0.3], shade: 3 }); cbShape(cbP.ell(x, y - r * 1.18, r * 0.09, r * 0.06), cbTone(P.cap, -0.2), { flat: true, shade: 0, lw: 2 }); }
}
// ---------------------------------------------------------------- hair: back and front layers, sheen, strands
function hairSheen(x, y, r, c) { ctx.save(); ctx.globalAlpha = 0.5; ctx.lineCap = 'round'; ctx.strokeStyle = cbTone(c, 0.45); ctx.lineWidth = r * 0.07; ctx.beginPath(); ctx.arc(x - r * 0.1, y - r * 0.15, r * 0.8, Math.PI * 1.18, Math.PI * 1.42); ctx.stroke(); ctx.lineWidth = r * 0.04; ctx.beginPath(); ctx.arc(x - r * 0.1, y - r * 0.15, r * 0.8, Math.PI * 1.48, Math.PI * 1.56); ctx.stroke(); ctx.restore(); }
function cbHairBack(x, y, r, h) {
  const c = h.color, s = h.style;
  if (s === 'curly' || s === 'afro') { const k = s === 'afro' ? 1.5 : 1.38; const pts = []; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; pts.push(cbP.ell(x + Math.cos(a) * r * k * 0.88, y - r * 0.12 + Math.sin(a) * r * k * 0.8, r * 0.34, r * 0.32)); } cbShape(cbP.multi(...pts), c, { bb: [y - r * 1.5, y + r], shade: 9, outer: true }); }
  else if (s === 'long' || s === 'wavy') { cbShape(cbP.smooth([[x - r * 1.1, y - r * 0.6], [x - r * 1.2, y + r * 0.6], [x - r * 1.05, y + r * 1.45], [x - r * 0.5, y + r * 1.3], [x + r * 0.5, y + r * 1.3], [x + r * 1.05, y + r * 1.45], [x + r * 1.2, y + r * 0.6], [x + r * 1.1, y - r * 0.6], [x, y - r * 1.1]]), c, { bb: [y - r, y + r * 1.4], shade: 10 }); if (s === 'wavy') for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) ln25([[x + sx * r * 1.0, y + r * (0.1 + i * 0.4)], [x + sx * r * 1.12, y + r * (0.3 + i * 0.4)], [x + sx * r * 0.98, y + r * (0.5 + i * 0.4)]], 3, cbTone(c, -0.3), { curve: true }); }
  else if (s === 'bob') cbShape(cbP.rr(x - r * 1.12, y - r * 0.75, r * 2.24, r * 1.55, [r * 0.9, r * 0.9, r * 0.3, r * 0.3]), c, { bb: [y - r, y + r * 0.8], shade: 10 });
  else if (s === 'ponytail') { const sw = Math.sin(TT * 5) * r * 0.08; cbShape(cbP.smooth([[x + r * 0.7, y - r * 0.7], [x + r * 1.35 + sw, y - r * 0.4], [x + r * 1.45 + sw, y + r * 0.4], [x + r * 1.2 + sw, y + r * 0.9], [x + r * 1.0, y + r * 0.2], [x + r * 0.85, y - r * 0.3]]), c, { bb: [y - r * 0.7, y + r * 0.9], shade: 7 }); }
  else if (s === 'braids') for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) cbShape(cbP.ell(x + sx * r * 1.0, y + r * (0.15 + i * 0.32), r * 0.2, r * 0.19), c, { bb: [y, y + r * 1.4], shade: 4 });
  else if (s === 'bun' || s === 'grey-bun' || s === 'flowerbun') { cbShape(cbP.rr(x - r * 1.08, y - r * 0.7, r * 2.16, r * 1.2, r * 0.7), c, { bb: [y - r, y + r], shade: 10 }); cbShape(cbP.ell(x, y - r * 1.12, r * 0.44, r * 0.37), c, { bb: [y - r * 1.5, y - r * 0.8], shade: 8 }); ln25([[x - r * 0.3, y - r * 1.12], [x + r * 0.3, y - r * 1.08]], 3, cbTone(c, -0.3), { curve: true }); if (s === 'flowerbun') { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; cbShape(cbP.ell(x + r * 0.42 + Math.cos(a) * r * 0.12, y - r * 1.25 + Math.sin(a) * r * 0.12, r * 0.1, r * 0.1), '#ff8fb0', { flat: true, shade: 0, lw: 2 }); } cbShape(cbP.ell(x + r * 0.42, y - r * 1.25, r * 0.06, r * 0.06), '#ffd23f', { flat: true, shade: 0, lw: 2 }); } }
}
function cbHairFront(x, y, r, h) {
  const c = h.color, bb = [y - r * 1.2, y], s = h.style;
  if (s === 'spiky') {   // the hero: tall spikes swept to one side, one coloured streak
    const P = [[x - r * 1.02, y + r * 0.02], [x - r * 1.08, y - r * 0.6], [x - r * 0.95, y - r * 1.05], [x - r * 0.6, y - r * 1.5], [x - r * 0.35, y - r * 1.12], [x - r * 0.05, y - r * 1.62], [x + r * 0.2, y - r * 1.15], [x + r * 0.55, y - r * 1.55], [x + r * 0.62, y - r * 1.05], [x + r * 1.05, y - r * 1.2], [x + r * 0.98, y - r * 0.62], [x + r * 1.04, y + r * 0.02], [x + r * 0.82, y - r * 0.38], [x + r * 0.45, y - r * 0.6], [x + r * 0.1, y - r * 0.45], [x - r * 0.25, y - r * 0.66], [x - r * 0.62, y - r * 0.48], [x - r * 0.85, y - r * 0.32]];
    cbShape(cbP.poly(P), c, { bb: [y - r * 1.6, y], shade: 9 });
    if (h.streak) cbShape(cbP.poly([[x - r * 0.05, y - r * 1.62], [x + r * 0.2, y - r * 1.15], [x + r * 0.1, y - r * 0.45], [x - r * 0.08, y - r * 0.6]]), h.streak, { flat: true, shade: 0, lw: 3 });
    for (const [a, b] of [[[x - r * 0.6, y - r * 1.35], [x - r * 0.5, y - r * 0.8]], [[x + r * 0.5, y - r * 1.35], [x + r * 0.35, y - r * 0.8]], [[x - r * 0.9, y - r * 0.8], [x - r * 0.75, y - r * 0.45]]]) ln25([a, b], 3, cbTone(c, 0.35));
  } else if (s === 'messy') {
    cbShape(cbP.smooth([[x - r * 1.0, y + r * 0.05], [x - r * 1.04, y - r * 0.62], [x - r * 0.55, y - r * 1.05], [x + r * 0.1, y - r * 1.12], [x + r * 0.7, y - r * 0.95], [x + r * 1.05, y - r * 0.5], [x + r * 1.0, y + r * 0.05], [x + r * 0.8, y - r * 0.4], [x + r * 0.35, y - r * 0.55], [x - r * 0.1, y - r * 0.4], [x - r * 0.55, y - r * 0.55], [x - r * 0.85, y - r * 0.35]]), c, { bb, shade: 8 });
  } else if (s === 'short' || s === 'buzz') {
    if (s === 'buzz') { ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.93, 0, Math.PI, TAU); ctx.lineTo(x + r, y - r * 0.25); ctx.closePath(); ctx.restore(); cbShape(cbP.smooth([[x - r * 1.0, y - r * 0.1], [x - r * 0.95, y - r * 0.7], [x - r * 0.4, y - r * 0.98], [x + r * 0.4, y - r * 0.98], [x + r * 0.95, y - r * 0.7], [x + r * 1.0, y - r * 0.1], [x + r * 0.7, y - r * 0.6], [x - r * 0.7, y - r * 0.6]]), c, { bb, shade: 5, lw: 3 }); ctx.save(); ctx.fillStyle = cbTone(c, 0.25); const R = RNG('buzz'); for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.arc(x + R.r(-0.8, 0.8) * r, y - r * R.r(0.65, 0.92), 1.8, 0, TAU); ctx.fill(); } ctx.restore(); }
    else cbShape(cbP.smooth([[x - r * 1.0, y - r * 0.05], [x - r * 0.98, y - r * 0.7], [x - r * 0.4, y - r * 1.06], [x + r * 0.4, y - r * 1.06], [x + r * 0.98, y - r * 0.7], [x + r * 1.0, y - r * 0.05], [x + r * 0.84, y - r * 0.5], [x + r * 0.3, y - r * 0.62], [x - r * 0.4, y - r * 0.55], [x - r * 0.84, y - r * 0.5]]), c, { bb, shade: 8 });
  } else if (s === 'curly' || s === 'afro') {
    const pts = []; for (let i = 0; i < 8; i++) pts.push(cbP.ell(x - r * 0.84 + i * r * 0.24, y - r * 0.74 + Math.abs(i - 3.5) * r * 0.06, r * 0.22, r * 0.2));
    cbShape(cbP.multi(...pts), c, { bb, shade: 6, outer: true });
    ctx.save(); ctx.globalAlpha = 0.4; ctx.strokeStyle = cbTone(c, 0.4); ctx.lineWidth = 3; const R = RNG('cur' + s); for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.arc(x + R.r(-0.9, 0.9) * r, y - r * R.r(0.75, 1.3), r * 0.08, 3.6, 5.6); ctx.stroke(); } ctx.restore();
  } else if (s === 'bob') {
    cbShape(cbP.smooth([[x - r * 1.05, y + r * 0.2], [x - r * 1.0, y - r * 0.75], [x - r * 0.3, y - r * 1.08], [x + r * 0.5, y - r * 1.02], [x + r * 1.02, y - r * 0.7], [x + r * 1.05, y + r * 0.2], [x + r * 0.8, y - r * 0.45], [x + r * 0.2, y - r * 0.4], [x - r * 0.3, y - r * 0.42], [x - r * 0.8, y - r * 0.45]]), c, { bb, shade: 8 });
    for (let i = 0; i < 5; i++) ln25([[x - r * 0.6 + i * r * 0.3, y - r * 0.95], [x - r * 0.62 + i * r * 0.3, y - r * 0.5]], 2.5, cbTone(c, -0.3));
  } else if (s === 'ponytail' || s === 'braids') {
    cbShape(cbP.smooth([[x - r * 1.02, y + r * 0.0], [x - r * 0.98, y - r * 0.72], [x - r * 0.35, y - r * 1.06], [x + r * 0.45, y - r * 1.02], [x + r * 1.0, y - r * 0.66], [x + r * 1.02, y + r * 0.0], [x + r * 0.7, y - r * 0.6], [x - r * 0.0, y - r * 0.75], [x - r * 0.7, y - r * 0.6]]), c, { bb, shade: 8 });
    ln25([[x, y - r * 1.05], [x - r * 0.05, y - r * 0.72]], 3, cbTone(c, -0.3));   // the parting
    if (s === 'ponytail') cbShape(cbP.ell(x + r * 0.82, y - r * 0.62, r * 0.12, r * 0.1), h.tie || '#ff5f8f', { flat: true, shade: 0, lw: 2.5 });
  } else if (s === 'long' || s === 'wavy' || s === 'bun' || s === 'grey-bun' || s === 'flowerbun') {
    cbShape(cbP.smooth([[x - r * 1.02, y + r * 0.1], [x - r * 0.95, y - r * 0.7], [x - r * 0.3, y - r * 1.04], [x + r * 0.5, y - r * 1.0], [x + r * 1.0, y - r * 0.6], [x + r * 1.02, y + r * 0.1], [x + r * 0.7, y - r * 0.4], [x + r * 0.1, y - r * 0.62], [x - r * 0.5, y - r * 0.5]]), c, { bb, shade: 8 });
    ln25([[x - r * 0.3, y - r * 1.0], [x - r * 0.6, y - r * 0.5]], 2.5, cbTone(c, -0.3), { curve: true }); ln25([[x + r * 0.3, y - r * 0.98], [x + r * 0.6, y - r * 0.45]], 2.5, cbTone(c, -0.3), { curve: true });
  } else if (s === 'tuft') {
    cbShape(cbP.smooth([[x - r * 0.12, y - r * 0.88], [x - r * 0.06, y - r * 1.2], [x + r * 0.2, y - r * 1.28], [x + r * 0.1, y - r * 1.06], [x + r * 0.12, y - r * 0.88]]), c, { bb, shade: 3 });
  } else if (s === 'bald') { gloss25(x - r * 0.3, y - r * 0.6, r * 0.3, r * 0.16, 0.5); for (const sx of [-1, 1]) cbShape(cbP.smooth([[x + sx * r * 0.98, y + r * 0.1], [x + sx * r * 1.02, y - r * 0.4], [x + sx * r * 0.8, y - r * 0.5], [x + sx * r * 0.85, y]]), c, { bb: [y - r * 0.5, y + r * 0.1], shade: 4, lw: 3 }); return; }
  if (s !== 'tuft' && s !== 'buzz') hairSheen(x, y, r, c);
}
// a tiny ♈ patch for the hero's hoodie
const ARI_PATCH = (px, py) => { cbShape(cbP.ell(px, py, 20, 20), '#fff4e0', { flat: true, shade: 0, lw: 3 }); cbAriesGlyph(px, py + 2, 0.22, '#e0403a', 4.5); };
