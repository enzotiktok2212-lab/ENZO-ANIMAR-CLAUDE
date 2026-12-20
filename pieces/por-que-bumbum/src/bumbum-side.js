// =====================================================================
//  SIDE VIEW (profile) for the chibi cast: the shape of the body reads — the lower-back curve, the hips, the size of
//  the glutes (P.curvy), a belly (o.belly). Same ink outline, cel shade and rim as the front figures; walk cycle with
//  hip bob, arm swing and hair that swings. Always dressed. Origin = feet on the ground, facing f (+1 right / -1 left).
// =====================================================================
function bmSide(x, y, s, P, o = {}) {
  const lt = TT, f = o.f || 1, fem = isFem(P) && !P.child, c = fem ? (typeof P.curvy === 'number' ? P.curvy : P.curvy ? 1.2 : 0.8) : 0;
  const bum = o.bum ?? (fem ? 16 + 30 * c : 8), skin = P.skin || '#d9a27a', top = (P.cloth && P.cloth.color) || '#4f7fc2', pants = P.pants || '#2f4a7a', shoe = P.boots || '#f4f4f2';
  const ph = (o.walk ? lt * o.walk * TAU : 0) + (o.phase || 0), run = o.run ? 1.5 : 1, amp = (o.walk ? 0.42 : 0) * run;
  const bob = o.walk ? -Math.abs(Math.sin(ph)) * 12 * run : Math.sin(lt * 2.2 + x * 0.01) * 2;
  const dk = (col) => cbTone(col, -0.18);
  ctx.save(); ctx.translate(x, y); ctx.scale(s * f, s);
  if (!o.noShadow) cbFloorShadow(10, 0, 130, 22, 0.34);
  const Hp = [0, -360 + bob + (o.jump || 0)];
  const leg = (a, k) => { const kn = [Hp[0] + Math.sin(a) * 175, Hp[1] + Math.cos(a) * 175]; const an = [kn[0] + Math.sin(a - k) * 167, kn[1] + Math.cos(a - k) * 167]; return { kn, an }; };
  const sA = Math.sin(ph), cA = Math.cos(ph);
  const LF = leg(amp * sA + (o.legF || 0), Math.max(0, -cA) * 0.75 * run * (o.walk ? 1 : 0) + 0.04 + (o.kneeF || 0)), LB = leg(-amp * sA + (o.legB || 0), Math.max(0, cA) * 0.75 * run * (o.walk ? 1 : 0) + 0.04 + (o.kneeB || 0));
  const lean = (o.lean || 0) + (o.run ? 0.14 : 0), rot = (px, py) => { const cs = Math.cos(lean), sn = Math.sin(lean); return [Hp[0] + px * cs - py * sn, Hp[1] + px * sn + py * cs]; };
  const Sh = rot(2, -248), neck = rot(8, -272), hc = rot(16 + (o.headDx || 0), -345);
  const arm = (a0, e0) => { const el = [Sh[0] + Math.sin(a0 + lean) * 128, Sh[1] + Math.cos(a0 + lean) * 128]; const wr = [el[0] + Math.sin(a0 + e0 + lean) * 112, el[1] + Math.cos(a0 + e0 + lean) * 112]; return { el, wr }; };
  const sw = o.walk ? 0.55 * run : 0;
  const AB = o.arms ? arm(...o.arms[0]) : arm(-sw * sA - 0.05, 0.25), AF = o.arms ? arm(...o.arms[1]) : arm(sw * sA + 0.05, 0.3);
  const hairC = (P.hair && P.hair.color) || '#2a1a12', hs = (P.hair && P.hair.style) || 'short', r = 82;
  const hairSw = (o.walk ? -Math.sin(ph * 2) * 6 - 10 * run : Math.sin(lt * 1.7) * 4) + (o.hairWind || 0);
  // ---- back hair (behind everything)
  if (hs === 'long' && !P.child) cbShape(cbP.smooth([[hc[0] + r * 0.2, hc[1] - r * 0.95], [hc[0] - r * 0.9, hc[1] - r * 0.6], [hc[0] - r * 1.05 + hairSw * 0.4, hc[1] + r * 0.6], [hc[0] - r * 0.95 + hairSw, hc[1] + r * 1.9], [hc[0] - r * 0.45 + hairSw, hc[1] + r * 2.05], [hc[0] - r * 0.2, hc[1] + r * 0.9], [hc[0] + r * 0.1, hc[1] + r * 0.1]]), hairC, { bb: [hc[1] - r, hc[1] + r * 2], shade: 8 });
  if (hs === 'curly') cbShape(cbP.ell(hc[0] - r * 0.25, hc[1] - r * 0.1, r * 1.3, r * 1.2), hairC, { bb: [hc[1] - r, hc[1] + r], shade: 8 });
  // ---- ONE continuous body: helpers for smooth tapered outlines (no jointed capsules)
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k], nrm2 = (v) => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
  const fwd = (d) => [-d[1] * -1 * 0 + d[1], -d[0]];   // the "forward" normal of a downward axis d (d=(0,1) -> (1,0))
  const sleeveShort = P.cloth && (P.cloth.short || P.cloth.type === 'top'), shorts = P.shorts || P.pants === P.skin;
  const halfFill = (pt, n, col) => { ctx.beginPath(); const t = [-n[1], n[0]]; const a = add(pt, t, 3000), b = add(pt, t, -3000); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); const b2 = add(b, n, 3000), a2 = add(a, n, 3000); ctx.lineTo(b2[0], b2[1]); ctx.lineTo(a2[0], a2[1]); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  // a whole arm as one tapered shape (shoulder → elbow → wrist → hand), sleeve clipped on top
  const armShape = (A, far) => {
    const d1 = nrm2(sub(A.el, Sh)), d2 = nrm2(sub(A.wr, A.el)), n1 = fwd(d1), n2 = fwd(d2), nm = nrm2(add(n1, n2)), r1 = fem ? 22 : 26, r2 = fem ? 16 : 19, r3 = fem ? 12 : 14;
    const pts = [add(Sh, d1, -r1 * 0.9), add(Sh, n1, r1), add(add(Sh, d1, 64), n1, r1 * 0.95), add(A.el, nm, r2), add(add(A.el, d2, 60), n2, r2 * 0.95), add(A.wr, n2, r3), add(add(A.wr, d2, 26), n2, 15), add(A.wr, d2, 46), add(add(A.wr, d2, 26), n2, -15), add(A.wr, n2, -r3), add(add(A.el, d2, 60), n2, -r2 * 0.95), add(A.el, nm, -r2), add(add(Sh, d1, 64), n1, -r1 * 0.95), add(Sh, n1, -r1)];
    const path = cbP.smooth(pts), tone = (col) => (far ? dk(col) : col);
    cbShape(path, tone(skin), { flat: true, shade: 0, line: false });
    ctx.save(); ctx.beginPath(); path(); ctx.clip();
    halfFill(sleeveShort ? add(Sh, d1, 70) : add(A.wr, d2, -10), sleeveShort ? [-d1[0], -d1[1]] : [-d2[0], -d2[1]], tone(top));
    const g = ctx.createLinearGradient(Sh[0] - 30, 0, Sh[0] + 30, 0); g.addColorStop(0, 'rgba(0,0,0,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0.08)'); ctx.fillStyle = g; ctx.fillRect(-600, -900, 1200, 1400);
    ctx.restore();
    ctx.save(); ctx.beginPath(); path(); ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
  };
  // a leg outline (thigh → knee → calf → ankle → foot), returned as back points (top→heel) and front points (toe→top)
  const legPts = (Lg, thR) => {
    const d1 = nrm2(sub(Lg.kn, Hp)), d2 = nrm2(sub(Lg.an, Lg.kn)), n1 = fwd(d1), n2 = fwd(d2), nk = nrm2(add(n1, n2)), kR = fem ? 22 : 24;
    const back = [add(add(Hp, d1, 70), n1, -thR), add(add(Hp, d1, 130), n1, -thR * 0.72), add(Lg.kn, nk, -kR), add(add(Lg.kn, d2, 55), n2, -(kR + 6)), add(add(Lg.kn, d2, 120), n2, -14), add(Lg.an, [-1, 0], 18), [Lg.an[0] - 22, Lg.an[1] + 20]];
    const front = [[Lg.an[0] + 64, Lg.an[1] + 20], [Lg.an[0] + 60, Lg.an[1] + 2], add(Lg.an, n2, 14), add(add(Lg.kn, d2, 70), n2, kR * 0.8), add(Lg.kn, nk, kR + 2), add(add(Hp, d1, 120), n1, thR * 0.8), add(add(Hp, d1, 50), n1, thR * 0.95)];
    return { back, front, d1, d2 };
  };
  const clothLeg = (path, Lg, d2, far) => {   // fill a leg/body path: pants, skin below the knee for shorts, shoes at the foot
    const tone = (col) => (far ? dk(col) : col);
    ctx.save(); ctx.beginPath(); path(); ctx.clip();
    if (shorts) halfFill(add(Lg.kn, d2, -30), d2, tone(skin));
    halfFill(add(Lg.an, d2, -6), d2, tone(shoe));
    ctx.restore();
  };
  // ---- far arm and far leg (behind, darker)
  armShape(AB, true);
  { const lp = legPts(LB, fem ? 34 + c * 6 : 34), path = cbP.smooth([add(Hp, [1, 0], -30), ...lp.back, ...lp.front, add(Hp, [1, 0], 34)]);
    cbShape(path, dk(pants), { bb: [Hp[1], 0], shade: 6, line: false }); clothLeg(path, LB, lp.d2, true); ctx.save(); ctx.beginPath(); path(); ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore(); }
  // ---- the body silhouette: neck, chest, belly, front of the near leg, foot, back of the leg, the glute curve, lumbar, back
  const bel = (o.belly || 0) * 78, X = 1.25;
  const tor = (px, py) => rot(px * X, py);
  const lpF = legPts(LF, fem ? 36 + c * 8 : 34);
  const backTop = [tor(-12, -300), tor(-14, -268), tor(-38, -226), tor(-40, -170), tor(-24, -112), tor(-18 - bum * 0.55, -78), tor(-22 - bum * 0.92, -44), tor(-24 - bum, -14), tor(-20 - bum * 0.9, 14), tor(-10 - bum * 0.55, 36)];
  const frontTop = [tor(22, 0), tor(30 + bel * 0.15, -16), tor(34 + bel * 0.55, -44), tor(38 + bel * 0.9, -78), tor(40 + bel, -112), tor(38 + bel * 0.8, -146), tor(36 + bel * 0.3, -170), fem ? tor(54 + c * 6, -178) : tor(48, -180), fem ? tor(48 + c * 4, -224) : tor(44, -232), tor(20, -268), tor(18, -300)];
  const bodyPts = [...backTop, ...lpF.back, ...lpF.front, ...frontTop];
  const body = cbP.smooth(bodyPts), hem = o.hem ?? (P.cloth && P.cloth.type === 'top' ? -96 : -40);
  cbShape(body, pants, { bb: [Hp[1] - 260, 0], shade: 10 });
  ctx.save(); ctx.beginPath(); body(); ctx.clip();
  clothLeg(() => body(), LF, lpF.d2, false);
  ctx.translate(Hp[0], Hp[1]); ctx.rotate(lean);
  const isTop = P.cloth && P.cloth.type === 'top' && fem;
  cbShape(cbP.rr(-300, -420, 600, 420 + hem, 0), top, { bb: [-300, hem], shade: 10, line: false });
  cbShape(cbP.rr(-300, -420, 600, 120, 0), skin, { flat: true, shade: 0, line: false });   // the neck above the collar
  if (isTop) cbShape(cbP.rr(-300, hem, 600, 36, 0), skin, { flat: true, shade: 0, line: false });
  cbLine([[-300, hem + (isTop ? 36 : 0)], [300, hem + (isTop ? 36 : 0)]], { w: 4.5 }); cbLine([[-300, -300], [300, -300]], { w: 4 });
  // soft volume: a light on the curve of the glutes and a shadow under it
  ctx.save(); ctx.globalAlpha = 0.22; const gg = ctx.createRadialGradient((-12 - bum * 0.7) * X, -30, 4, (-12 - bum * 0.7) * X, -30, 70 + bum); gg.addColorStop(0, '#ffffff'); gg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gg; ctx.fillRect(-300, -200, 600, 400); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.beginPath(); body(); ctx.lineWidth = CB.lw; ctx.strokeStyle = CB.line; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
  // a soft fold where the glute meets the thigh (no hard line)
  { const a = tor(-16 - bum * 0.75, 22), b = tor(-4 - bum * 0.3, 40); ctx.save(); ctx.globalAlpha = 0.5; cbLine([a, tor(-10 - bum * 0.55, 38), b], { w: 3.5, c: cbTone(pants, -0.4), curve: true }); ctx.restore(); }
  // ---- head (profile)
  ctx.save(); ctx.translate(hc[0], hc[1]); ctx.rotate(lean * 0.6 + (o.tilt || 0));
  const face = cbP.smooth([[-r * 0.95, -r * 0.15], [-r * 0.78, -r * 0.8], [-r * 0.1, -r * 1.02], [r * 0.55, -r * 0.86], [r * 0.9, -r * 0.42], [r * 0.95, -r * 0.08], [r * 1.14, r * 0.14], [r * 0.96, r * 0.3], [r * 0.95, r * 0.5], [r * 0.74, r * 0.84], [r * 0.25, r * 0.92], [-r * 0.35, r * 0.62]]);
  cbShape(face, skin, { bb: [-r, r], shade: 10 });
  cbShape(cbP.ell(-r * 0.12, r * 0.1, r * 0.16, r * 0.22), cbTone(skin, -0.06), { flat: true, shade: 0, lw: 4 });
  if (P.beard) cbShape(cbP.smooth([[-r * 0.3, r * 0.3], [r * 0.2, r * 0.45], [r * 0.9, r * 0.48], [r * 0.78, r * 0.88], [r * 0.2, r * 0.98], [-r * 0.4, r * 0.66]]), P.beard, { flat: true, shade: 0, lw: 4 });
  const eyes = o.eyes || 'open', ex = r * 0.55, ey = -r * 0.02;
  if (eyes === 'closed' || eyes === 'happy') cbLine([[ex - r * 0.12, ey], [ex, ey + (eyes === 'happy' ? -r * 0.08 : r * 0.06)], [ex + r * 0.12, ey]], { w: 5, curve: true });
  else { cbShape(cbP.ell(ex, ey, r * 0.1 * (eyes === 'wide' ? 1.3 : 1), r * 0.15 * (eyes === 'wide' ? 1.3 : 1)), '#ffffff', { flat: true, shade: 0, lw: 3.5 }); cbShape(cbP.ell(ex + r * 0.04, ey + 2, r * 0.07, r * 0.1), P.iris || '#3a2416', { flat: true, shade: 0, line: false }); cbShape(cbP.ell(ex + r * 0.06, ey - 3, 3, 3), '#ffffff', { flat: true, shade: 0, line: false }); if (fem) cbLine([[ex - r * 0.1, ey - r * 0.12], [ex + r * 0.12, ey - r * 0.16], [ex + r * 0.2, ey - r * 0.24]], { w: 4.5 }); }
  cbLine([[ex - r * 0.12, ey - r * 0.28 - (eyes === 'wide' ? 6 : 0)], [ex + r * 0.16, ey - r * 0.3 - (eyes === 'wide' ? 6 : 0)]], { w: fem ? 4 : 6, c: P.browC || cbTone(hairC, -0.2) });
  const m = o.mouth || 'smile';
  if (m === 'o') cbShape(cbP.ell(r * 0.86, r * 0.56, r * 0.07, r * 0.1), '#7a2a2a', { flat: true, shade: 0, lw: 3 });
  else cbLine([[r * 0.7, r * 0.54], [r * 0.82, r * (m === 'smile' || m === 'grin' ? 0.6 : m === 'frown' ? 0.5 : 0.56)], [r * 0.92, r * 0.52]], { w: 4, c: P.lip || '#8a3a3a', curve: true });
  if (fem || P.blush) { ctx.save(); ctx.globalAlpha = 0.25; cbShape(cbP.ell(r * 0.45, r * 0.3, r * 0.16, r * 0.1), '#ff7a7a', { flat: true, shade: 0, line: false }); ctx.restore(); }
  // hair cap
  if (hs === 'bun') { cbShape(cbP.ell(-r * 0.75, -r * 0.7, r * 0.42, r * 0.38), hairC, { bb: [-r * 1.1, -r * 0.3], shade: 6 }); }
  if (hs !== 'bald') cbShape(cbP.smooth(hs === 'short' || hs === 'messy' ? [[-r * 1.0, r * 0.2], [-r * 0.95, -r * 0.7], [-r * 0.2, -r * 1.12], [r * 0.6, -r * 0.95], [r * 0.82, -r * 0.55], [r * 0.4, -r * 0.62], [-r * 0.3, -r * 0.45], [-r * 0.55, r * 0.0]]
    : [[-r * 1.02, r * 0.5], [-r * 1.0, -r * 0.7], [-r * 0.2, -r * 1.14], [r * 0.6, -r * 1.0], [r * 0.9, -r * 0.55], [r * 0.6, -r * 0.62], [r * 0.2, -r * 0.5], [-r * 0.35, -r * 0.3], [-r * 0.5, r * 0.3]]), hairC, { bb: [-r * 1.1, r * 0.5], shade: 6 });
  ctx.restore();
  // ---- near arm on top
  armShape(AF, false);
  if (o.hold) o.hold(AF.wr[0], AF.wr[1]);
  ctx.restore();
  if (globalThis.FOCUS && o.focus !== null) focusAt(x + hc[0] * s * f, y + hc[1] * s, r * s, o.focus || P.focus || 'side');
  return { head: [x + hc[0] * s * f, y + hc[1] * s], r: r * s, hip: [x, y + Hp[1] * s] };
}
// ---- depth: blurred foreground pieces (near the lens) and a haze over the far background
function bmFore(kind, lt, o = {}) {
  ctx.save(); ctx.filter = `blur(${o.blur ?? 7}px)`;
  if (kind === 'palm') { for (const [x, y, rt, sc] of [[-60, 360, 0.4, 1.6], [1140, 1700, -2.6, 1.5]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(rt + Math.sin(lt * 1.3) * 0.05); ctx.scale(sc, sc); for (let i = 0; i < 5; i++) { ctx.save(); ctx.rotate(i * 0.35 - 0.7); cbShape(cbP.ell(160, 0, 170, 36), i % 2 ? '#3a9a5a' : '#2f8a4a', { flat: true, shade: 0, lw: 4 }); ctx.restore(); } ctx.restore(); } }
  else if (kind === 'grass') { for (let i = 0; i < 9; i++) { const x = -80 + i * 150, h = 160 + (i % 3) * 70; ctx.save(); ctx.translate(x, 1960); ctx.rotate(Math.sin(lt * 1.6 + i) * 0.06); for (let k = -2; k <= 2; k++) cbShape(cbP.smooth([[k * 18 - 8, 0], [k * 30, -h], [k * 18 + 8, 0]]), i % 2 ? '#7a8a3a' : '#5a6a2a', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } }
  else if (kind === 'pole') { cbShape(cbP.rr(930, -300, 70, 2600, 20), '#3a4050', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.ell(110, 1900, 260, 160), '#3a6a3a', { flat: true, shade: 0, lw: 6 }); }
  else if (kind === 'gym') { cbShape(cbP.rr(-100, 1700, 560, 70, 20), '#1b1b20', { flat: true, shade: 0, lw: 6 }); n2Dumbbell(900, 1780, 2.4, 0.2); }
  else if (kind === 'plant') { for (const [x, sc] of [[40, 1.5], [1060, 1.3]]) { ctx.save(); ctx.translate(x, 1920); ctx.scale(sc, sc); for (let i = 0; i < 7; i++) { ctx.save(); ctx.rotate(-1.2 + i * 0.4 + Math.sin(lt + i) * 0.04); cbShape(cbP.ell(0, -140, 34, 140), i % 2 ? '#3f7a52' : '#2f6a44', { flat: true, shade: 0, lw: 4 }); ctx.restore(); } ctx.restore(); } }
  else if (kind === 'rock') { cbShape(cbP.smooth([[-120, 1980], [-60, 1720], [160, 1680], [300, 1800], [320, 1980]]), '#6a5a4a', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.smooth([[820, 1980], [880, 1760], [1060, 1740], [1200, 1980]]), '#5a4a3a', { flat: true, shade: 0, lw: 6 }); }
  else if (kind === 'crowd') { for (let i = 0; i < 7; i++) { const x = -40 + i * 190, j = Math.abs(Math.sin(lt * 5 + i)) * 16; cbShape(cbP.ell(x, 1720 - j, 70, 80), '#14101e', { flat: true, shade: 0, line: false }); cbShape(cbP.rr(x - 110, 1790 - j, 220, 400, 80), '#14101e', { flat: true, shade: 0, line: false }); } }
  ctx.restore();
}
function bmHaze(y0, y1, col = 'rgba(255,255,255,0.35)') { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, col); ctx.fillStyle = g; ctx.fillRect(-900, y0, W + 1800, y1 - y0); }
