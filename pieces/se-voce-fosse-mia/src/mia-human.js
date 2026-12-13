// mia-human.js — more human bodies for «Se você fosse Mia»: loaded after s5-body / n2-engine, so these
// declarations win. Smaller head, longer legs, a face with a jaw and a chin, a torso with shoulders,
// waist and hips (an hourglass for women: P.fem, or long hair / bun without a beard), lips and lashes,
// a side-parted long hairstyle (hair.side) and a fitted top + shorts outfit (cloth.type 'top', P.shorts).
Object.assign(SV_B, { head: 68, torso: 262, thigh: 192, shin: 186, upper: 136, fore: 126, sh: 76, hipW: 40, limb: 21 });

const isFem = (P) => P.fem ?? (!!P.hair && ['long', 'bun', 'grey-bun'].includes(P.hair.style) && !P.beard && !P.male);

// ---- the head: an egg with a jaw and a chin instead of a ball
function hmFacePath(x, y, r, fem) {
  const j = fem ? 0.78 : 0.86, c = fem ? 0.38 : 0.5;
  return cbP.smooth([[x - r * 0.94, y - r * 0.12], [x - r * 0.86, y - r * 0.7], [x - r * 0.42, y - r * 1.0], [x + r * 0.42, y - r * 1.0], [x + r * 0.86, y - r * 0.7], [x + r * 0.94, y - r * 0.12],
    [x + r * j, y + r * 0.52], [x + r * c, y + r * 0.92], [x, y + r * 1.06], [x - r * c, y + r * 0.92], [x - r * j, y + r * 0.52]]);
}
function cbHead(x, y, r, P) {
  const skin = P.skin || CB.skin.tan, hair = P.hair || { style: 'messy', color: CB.hair.brown }, fem = isFem(P);
  const look = (P.look || 0) * r * 0.08, key = P.key || 'p';
  cbHairBack(x, y, r, hair);
  for (const sx of [-1, 1]) cbShape(cbP.ell(x + sx * r * 0.93, y + r * 0.08, r * 0.16, r * 0.22), skin, { flat: true, shade: 4 });   // ears
  const red = P.red || 0; let face = red > 0 ? cbMix(skin, '#ff4436', red * 0.7) : skin;
  if (P.tint) face = cbMix(face, P.tint[0], P.tint[1]);
  cbShape(hmFacePath(x, y, r, fem), face, { bb: [y - r, y + r * 1.06], shade: 14 });
  // a soft jaw shadow and cheekbones
  ctx.save(); ctx.globalAlpha = 0.16; ctx.beginPath(); hmFacePath(x, y, r, fem)(); ctx.clip();
  ctx.fillStyle = cbTone(skin, -0.5); ctx.beginPath(); ctx.ellipse(x, y + r * 1.25, r * 0.9, r * 0.4, 0, 0, TAU); ctx.fill(); ctx.restore();
  if (P.beard) cbShape(cbP.smooth([[x - r * 0.9, y + r * 0.0], [x - r * 0.78, y + r * 0.62], [x - r * 0.32, y + r * 1.08], [x + r * 0.32, y + r * 1.08], [x + r * 0.78, y + r * 0.62], [x + r * 0.9, y + r * 0.0], [x + r * 0.48, y + r * 0.44], [x - r * 0.48, y + r * 0.44]]), P.beard, { bb: [y, y + r], shade: 8 });
  hmHairFront(x, y, r, hair);
  // eyes: smaller, almond, coloured iris; lashes for women
  const ey = y + r * 0.1, ex = r * 0.35, blink = ((Math.floor(TT * FPS) + key.length * 13) % 83) < 3;
  const eyes = blink && P.eyes !== 'happy' ? 'closed' : (P.eyes || 'open');
  for (const sx of [-1, 1]) {
    const cx = x + sx * ex + look;
    if (eyes === 'happy') cbLine([[cx - r * 0.13, ey + r * 0.04], [cx, ey - r * 0.08], [cx + r * 0.13, ey + r * 0.04]], { w: 5.5, curve: true });
    else if (eyes === 'closed') cbLine([[cx - r * 0.13, ey], [cx, ey + r * 0.06], [cx + r * 0.13, ey]], { w: 5.5, curve: true });
    else {
      const big = eyes === 'wide' ? 1.2 : 1, rx = r * 0.15 * big, ry = r * 0.13 * big;
      const almond = () => { ctx.moveTo(cx - rx, ey); ctx.quadraticCurveTo(cx, ey - ry * 1.9, cx + rx, ey); ctx.quadraticCurveTo(cx, ey + ry * 1.5, cx - rx, ey); ctx.closePath(); };
      cbShape(almond, '#fffdf8', { flat: true, shade: 0, lw: 3.5 });
      const ir = eyes === 'wide' ? 0.5 : 0.7, g = ctx.createLinearGradient(0, ey - ry, 0, ey + ry);
      g.addColorStop(0, '#2a170e'); g.addColorStop(1, P.iris || '#7a4a28');
      ctx.save(); ctx.beginPath(); almond(); ctx.clip();
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx + look * 0.3, ey, ry * 1.25 * ir, 0, TAU); ctx.fill();
      ctx.fillStyle = '#140b07'; ctx.beginPath(); ctx.arc(cx + look * 0.3, ey, ry * 0.55 * ir, 0, TAU); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx + look * 0.3 - rx * 0.25, ey - ry * 0.35, rx * 0.17, 0, TAU); ctx.fill();
      ctx.restore();
      cbLine([[cx - rx * 1.05, ey + 1], [cx, ey - ry * 1.0], [cx + rx * 1.05, ey + 1]], { w: fem ? 6 : 4.5, curve: true });   // upper lid
      if (fem) cbLine([[cx + sx * rx * 0.95, ey - ry * 0.1], [cx + sx * rx * 1.35, ey - ry * 0.6]], { w: 4.5 });   // lash flick
      if (eyes === 'teary') { ctx.fillStyle = 'rgba(120,200,255,0.85)'; ctx.beginPath(); ctx.ellipse(cx + sx * rx * 0.2, ey + ry * 1.6, 6, 11, 0, 0, TAU); ctx.fill(); }
    }
    // brows: a shaped arch, thick and dark for Mia (P.boldBrows)
    const by = ey - r * 0.3, br = P.brows || 0, bw = P.boldBrows ? 8.5 : fem ? 5.5 : 7;
    cbLine([[cx - sx * r * 0.15, by + 4 + sx * br * 5], [cx - sx * r * 0.02, by - 4], [cx + sx * r * 0.16, by + 2 - sx * br * 5]], { w: bw, c: cbTone(hair.color, -0.2), curve: true });
  }
  if (P.glasses) for (const sx of [-1, 1]) { ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(x + sx * ex + look, ey, r * 0.22, 0, TAU); ctx.stroke(); ctx.restore(); }
  if (P.glasses) cbLine([[x - ex + r * 0.22 + look, ey], [x + ex - r * 0.22 + look, ey]], { w: 5 });
  const bl = 0.25 + (P.blush || 0) * 0.5;
  for (const sx of [-1, 1]) cbGlow(x + sx * r * 0.5 + look * 0.5, y + r * 0.45, r * 0.2, '#ff6f7d', bl * 0.6);
  if (red > 0.6) for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) cbLine([[x + sx * r * (0.42 + i * 0.1), y + r * 0.38], [x + sx * r * (0.38 + i * 0.1), y + r * 0.48]], { w: 4, c: '#c8221d' });
  // nose: a bridge line and a soft tip
  cbLine([[x + look + 3, y + r * 0.16], [x + look + 6, y + r * 0.38]], { w: 3.5, c: cbTone(skin, -0.38) });
  cbLine([[x + look - 7, y + r * 0.42], [x + look, y + r * 0.47], [x + look + 7, y + r * 0.42]], { w: 4, c: cbTone(skin, -0.45), curve: true });
  // mouth (lips for women)
  const my = y + r * 0.68, mx = x + look * 0.6, M = P.mouth || 'smile', lip = P.lip || cbMix(skin, '#b8404c', 0.55);
  if (fem && (M === 'smile' || M === 'flat' || M === 'frown')) {
    const cy = M === 'frown' ? -1 : M === 'flat' ? 0 : 1, w = r * 0.17;
    cbShape(() => { ctx.moveTo(mx - w, my - cy * 3); ctx.quadraticCurveTo(mx, my + r * 0.2 * (0.6 + cy * 0.3), mx + w, my - cy * 3); ctx.quadraticCurveTo(mx, my + cy * r * 0.05, mx - w, my - cy * 3); ctx.closePath(); }, lip, { flat: true, shade: 0, lw: 0.01 });
    cbLine([[mx - w, my - cy * 3], [mx, my + cy * r * 0.06], [mx + w, my - cy * 3]], { w: 4.5, curve: true });
  } else if (M === 'smile') cbLine([[mx - r * 0.17, my - 4], [mx, my + r * 0.1], [mx + r * 0.17, my - 4]], { w: 5, curve: true });
  else if (M === 'flat') cbLine([[mx - r * 0.12, my + 2], [mx + r * 0.12, my + 2]], { w: 5 });
  else if (M === 'frown') cbLine([[mx - r * 0.15, my + 8], [mx, my - 2], [mx + r * 0.15, my + 8]], { w: 5, curve: true });
  else if (M === 'wavy') cbLine([[mx - r * 0.16, my + 4], [mx - r * 0.08, my - 3], [mx, my + 4], [mx + r * 0.08, my - 3], [mx + r * 0.16, my + 4]], { w: 4.5 });
  else if (M === 'o') cbShape(cbP.ell(mx, my + 3, r * 0.08, r * 0.1), '#7a2c2c', { flat: true, shade: 0, lw: 4 });
  else {
    const w = M === 'shout' ? r * 0.22 : r * 0.2, h = M === 'shout' ? r * 0.26 : r * 0.17;
    const path = () => { ctx.moveTo(mx - w, my - 4); ctx.quadraticCurveTo(mx, my - 9, mx + w, my - 4); ctx.quadraticCurveTo(mx + w * 0.9, my + h, mx, my + h); ctx.quadraticCurveTo(mx - w * 0.9, my + h, mx - w, my - 4); ctx.closePath(); };
    cbShape(path, '#7a2c2c', { flat: true, shade: 0, lw: 4 });
    ctx.save(); ctx.beginPath(); path(); ctx.clip();
    ctx.fillStyle = '#fff'; ctx.fillRect(mx - w, my - 12, w * 2, 13);
    ctx.fillStyle = '#ff7d7d'; ctx.beginPath(); ctx.ellipse(mx, my + h, w * 0.6, h * 0.45, 0, 0, TAU); ctx.fill();
    ctx.restore(); ctx.beginPath(); path(); ctx.lineWidth = 4; ctx.strokeStyle = fem ? lip : CB.line; ctx.stroke();
  }
}
// side-parted long hair (Mia): a deep part on her right, the fringe swept across, locks framing the face
function hmHairFront(x, y, r, h) {
  if (h.style === 'long' && h.side) {
    const c = h.color, bb = [y - r * 1.1, y + r];
    cbShape(cbP.smooth([[x - r * 1.0, y + r * 0.9], [x - r * 1.04, y - r * 0.5], [x - r * 0.55, y - r * 1.02], [x + r * 0.3, y - r * 1.08], [x + r * 0.9, y - r * 0.8], [x + r * 1.04, y - r * 0.1], [x + r * 1.0, y + r * 0.95],
      [x + r * 0.84, y + r * 0.6], [x + r * 0.78, y - r * 0.1], [x + r * 0.6, y - r * 0.5], [x + r * 0.15, y - r * 0.62], [x - r * 0.3, y - r * 0.5], [x - r * 0.55, y - r * 0.82], [x - r * 0.75, y - r * 0.35], [x - r * 0.84, y + r * 0.6]]), c, { bb, shade: 9 });
    ctx.save(); ctx.globalAlpha = 0.4; cbLine([[x - r * 0.5, y - r * 0.92], [x + r * 0.2, y - r * 0.8], [x + r * 0.75, y - r * 0.4]], { w: 3, c: cbTone(c, 0.35), curve: true }); ctx.restore();
    return;
  }
  return cbHairFront(x, y, r, h);
}

// ---- the body
function svHumanCore(x, y, s, P) {
  const B = SV_B, lt = TT, key = P.key || 'h', cl = P.cloth || { type: 'tunic', color: '#4f7fc2' }, fem = isFem(P);
  const skin = P.skin || CB.skin.tan, pants = P.shorts || P.pants || '#6b5440', boots = P.boots || '#5a3a26';
  const ph = P.walk ? lt * P.walk * TAU : 0, run = P.run ? 1.6 : 1;
  const bob = P.walk ? -Math.abs(Math.sin(ph)) * 14 * run : Math.sin(lt * TAU * 0.7 + key.length) * 3;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (!P.noShadow) cbFloorShadow(0, 0, 120, 24, 0.34);
  ctx.translate(0, (P.jump || 0) + bob);
  if (P.lean) ctx.rotate(P.lean);
  if (P.flip) ctx.scale(-1, 1);
  const hipY = -(B.thigh + B.shin) + 6, shY = hipY - B.torso, neckY = shY - 6, headY = neckY - B.head * 1.08;
  const long = cl.type === 'dress' || cl.type === 'robe', top = cl.type === 'top', bare = !!P.shorts;
  // silhouette widths: shoulders, waist, hips
  const SH = fem ? B.sh - 6 : B.sh + 6, WA = fem ? B.sh - 30 : B.sh - 10, HI = fem ? B.sh + 14 : B.sh - 6, waistY = shY + B.torso * 0.58;
  const hipW = fem ? B.hipW + 10 : B.hipW;
  // ---- legs
  for (const sd of [-1, 1]) {
    const a = P.walk ? Math.sin(ph + (sd > 0 ? 0 : Math.PI)) * 0.42 * run : sd * 0.045, kn = P.walk ? Math.max(0, -Math.cos(ph + (sd > 0 ? 0 : Math.PI))) * 0.75 * run : 0.02;
    const hx = sd * hipW, kx = hx + Math.sin(a) * B.thigh, ky = hipY + Math.cos(a) * B.thigh;
    const ax = kx + Math.sin(a - kn) * B.shin, ay = ky + Math.cos(a - kn) * B.shin;
    if (!long || P.walk) {
      const J = [[hx - sd * 4, hipY - 18], [kx, ky], [ax, ay - 14]];
      const Wd = fem ? [B.limb + 15, B.limb + 2, B.limb - 3] : [B.limb + 10, B.limb + 3, B.limb - 1];
      if (bare) {   // bare legs + the shorts' leg on the upper thigh
        s5Shape(s5Limb(J, Wd, { bulge: [2, 4] }), skin, { bb: [hipY, ay], shade: 7 });
        const kp = s5At(J, 0.5); ctx.save(); ctx.globalAlpha = 0.3; cbLine([[kp.x - 8, kp.y + 2], [kp.x + 6, kp.y + 4]], { w: 3, c: cbTone(skin, -0.4), curve: true }); ctx.restore();
        s5Shape(s5Limb(s5Cut(J, 0.3), [Wd[0] + 2, Wd[0] - 2]), pants, { bb: [hipY - 20, hipY + 60], shade: 6 });
        const hm = s5At(J, 0.3); ctx.save(); ctx.translate(hm.x, hm.y); ctx.rotate(hm.a); cbShape(cbP.rr(-6, -(Wd[0] + 3), 10, (Wd[0] + 3) * 2, 4), cbTone(pants, -0.12), { flat: true, shade: 0, lw: 3 }); ctx.restore();
      } else {
        s5Shape(s5Limb(J, Wd, { bulge: [3, 3] }), pants, { bb: [hipY, ay], shade: 7 });
        const kp = s5At(J, 0.5); ctx.save(); ctx.globalAlpha = 0.35; cbLine([[kp.x - 10, kp.y - 4], [kp.x + 8, kp.y + 4]], { w: 3, c: cbTone(pants, -0.4) }); ctx.restore();
        s5Shape(s5Limb([[ax, ay - 46], [ax, ay - 20]], [B.limb + 1, B.limb + 2]), cbTone(pants, -0.12), { flat: true, shade: 0, lw: 3.5 });
      }
    }
    if (bare) {   // sneakers
      cbShape(cbP.smooth([[ax - 24, ay - 30], [ax + 14, ay - 32], [ax + 24, ay - 12], [ax + 44 * (sd > 0 ? 1 : 0.6), ay - 6], [ax + 40, ay + 6], [ax - 28, ay + 6]]), boots, { bb: [ay - 32, ay + 6], shade: 5, lw: 4.5 });
      cbLine([[ax - 26, ay + 1], [ax + 40, ay + 1]], { w: 5, c: cbTone(boots, -0.25) });
    } else {
      cbShape(cbP.smooth([[ax - 26, ay - 34], [ax + 18, ay - 36], [ax + 22, ay - 10], [ax + 46 * (sd > 0 ? 1 : 0.6), ay - 4], [ax + 40, ay + 6], [ax - 30, ay + 6]]), boots, { bb: [ay - 36, ay + 6], shade: 5, lw: 4.5 });
      cbLine([[ax - 24, ay - 22], [ax + 16, ay - 24]], { w: 3, c: cbTone(boots, 0.35) });
    }
  }
  if (bare) {   // the shorts' seat over the hips
    cbShape(cbP.smooth([[-HI + 2, hipY - 56], [HI - 2, hipY - 56], [HI + 4, hipY + 8], [hipW + 24, hipY + 30], [10, hipY + 34], [0, hipY + 22], [-10, hipY + 34], [-hipW - 24, hipY + 30], [-HI - 4, hipY + 8]]), pants, { bb: [hipY - 56, hipY + 44], shade: 8 });
    ctx.save(); ctx.globalAlpha = 0.45; cbLine([[0, hipY - 50], [0, hipY + 8]], { w: 3, c: cbTone(pants, -0.4) }); ctx.restore();
  }
  if (cl.cape) { const sw = Math.sin(lt * 3 + key.length) * 10 + (P.walk ? -30 : 0) + (P._sw || 0) * 70 - (P._lift || 0) * 20;
    cbShape(cbP.smooth([[-B.sh, shY + 10], [B.sh, shY + 10], [B.sh + 40 + sw, hipY + 120], [0 + sw, hipY + 160], [-B.sh - 40 + sw, hipY + 120]]), cl.cape, { bb: [shY, hipY + 160], shade: 10 }); }
  // ---- arms
  const arms = P.arms || ['down', 'down'];
  const armPts = (sd) => {
    const [a, e] = svArmPose(arms[sd < 0 ? 0 : 1], sd, lt), sx = sd * (SH - 8), sy = shY + 24;
    const ex = sx + sd * Math.sin(a) * B.upper, ey = sy + Math.cos(a) * B.upper;
    const b = a + e, hx = ex + sd * Math.sin(b) * B.fore, hy = ey + Math.cos(b) * B.fore;
    return { sx, sy, ex, ey, hx, hy };
  };
  const sleeve = cl.type === 'armor' ? (cl.under || '#b8323a') : (top || cl.short ? cl.color : (cl.sleeve || cl.color));
  const shortSl = top || cl.short || (cl.sleeve && cl.sleeve === skin);
  const drawArm = (sd) => {
    const A = armPts(sd), J = [[A.sx - sd * 6, A.sy - 10], [A.ex, A.ey], [A.hx, A.hy]];
    const pose = arms[sd < 0 ? 0 : 1], fist = pose === 'hold' || pose === 'cross' || (sd > 0 ? !!P.hold : !!P.holdL) || P.fist || (P._fist && P._fist[sd < 0 ? 0 : 1]);
    const aw = fem ? [B.limb + 3, B.limb - 5, B.limb - 9] : [B.limb + 7, B.limb - 2, B.limb - 7];
    s5Shape(s5Limb(J, aw, { bulge: [2, 3] }), skin, { bb: [A.sy - 30, A.hy + 30], shade: 6 });
    if (cl.type === 'armor') {
      s5Shape(s5Limb(s5Cut(J, 0.5), [B.limb + 10, B.limb + 4]), '#c9cdd3', { bb: [A.sy - 30, A.ey + 30], shade: 7 });
      const w = s5At(J, 0.86); ctx.save(); ctx.translate(w.x, w.y); ctx.rotate(w.a); cbShape(cbP.rr(-26, -B.limb + 4, 46, (B.limb - 4) * 2, 6), '#7a4a2c', { flat: true, shade: 0, lw: 3.5 }); ctx.restore();
    } else {
      const reach = shortSl ? 0.3 : 0.86, SJ = s5Cut(J, reach), sw0 = fem ? B.limb + 3 : B.limb + 8;
      s5Shape(s5Limb(SJ, shortSl ? [sw0, sw0 - 3] : [sw0, B.limb + 3, B.limb + 1], { bulge: [4, 3] }), sleeve, { bb: [A.sy - 30, A.hy + 30], shade: 8 });
      const c = s5At(J, reach);
      ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.a); cbShape(cbP.rr(-12, -(sw0 - 2), 16, (sw0 - 2) * 2, 6), cl.trim || cbTone(sleeve, -0.15), { flat: true, shade: 0, lw: 3.5 }); ctx.restore();
      if (!shortSl) { const e = s5At(J, 0.5); ctx.save(); ctx.globalAlpha = 0.45; ctx.translate(e.x, e.y); ctx.rotate(e.a); cbLine([[-14, -8], [0, -2], [12, -9]], { w: 3, c: cbTone(sleeve, -0.45), curve: true }); ctx.restore(); }
    }
    const wr = s5At(J, 0.995);
    s5Hand(A.hx, A.hy, wr.a, skin, fist ? 'fist' : (P._wave ? (P._wave[sd < 0 ? 0 : 1] ? 'wave' : 'open') : (pose === 'wave' || pose === 'cheer' || pose === 'up' ? 'wave' : 'open')), sd > 0 ? -1 : 1, lt);
    A.hx += Math.cos(wr.a) * 20; A.hy += Math.sin(wr.a) * 20;
    return A;
  };
  const front = (sd) => { if (P._front) return P._front[sd < 0 ? 0 : 1]; const p = arms[sd < 0 ? 0 : 1]; return p === 'hold' || p === 'cross' || p === 'hip'; };
  const backSides = [-1, 1].filter((sd) => !front(sd)), frontSides = [-1, 1].filter((sd) => front(sd));
  const hands = {};
  for (const sd of backSides) hands[sd] = drawArm(sd);
  // ---- torso: shoulders → chest → waist → hips → hem
  const hem = long ? -20 : top ? hipY - 40 : cl.belt === false && cl.type === 'tunic' ? hipY + 36 : hipY + 110, hw = long ? (fem ? 150 : 132) : top ? HI - 4 : HI + 26;
  const HEM_SW = (P._sw || 0) * (long ? 34 : 14) + Math.sin(lt * 2.3 + key.length) * (long ? 6 : 2), HEM_LIFT = (P._lift || 0) * (long ? 22 : 8);
  const chest = fem ? SH + 2 : SH - 2;
  const body = cbP.smooth([[-SH, shY + 16], [-SH + 18, shY], [SH - 18, shY], [SH, shY + 16], [chest, shY + 80], [WA, waistY], [HI, hipY - 30], [hw + HEM_SW, hem - HEM_LIFT], [HEM_SW * 0.7, hem + (top ? 4 : 10) - HEM_LIFT * 0.5], [-hw + HEM_SW, hem - HEM_LIFT], [-HI, hipY - 30], [-WA, waistY], [-chest, shY + 80]]);
  if (cl.type === 'armor') {
    cbShape(cbP.poly([[-B.sh + 4, hipY - 10], [B.sh - 4, hipY - 10], [hw, hipY + 100], [-hw, hipY + 100]]), cl.under || '#b8323a', { bb: [hipY, hipY + 100], shade: 8 });
    for (let i = -3; i <= 3; i++) cbShape(cbP.rr(i * 30 - 13, hipY - 6, 26, 92, 6), '#8a5a36', { bb: [hipY, hipY + 86], shade: 3, lw: 3.5 });
    cbShape(cbP.rr(-SH, shY, SH * 2, hipY - shY + 4, [40, 40, 16, 16]), '#c9cdd3', { bb: [shY, hipY], shade: 12 });
    for (let k = 1; k < 6; k++) cbLine([[-SH + 6, shY + k * 44], [SH - 6, shY + k * 44]], { w: 3.5, c: '#7b828c' });
    for (const sd of [-1, 1]) cbShape(cbP.ell(sd * (SH - 6), shY + 22, 44, 30, sd * 0.4), '#d7dbe0', { bb: [shY - 8, shY + 52], shade: 6 });
  } else {
    cbShape(body, cl.color, { bb: [shY, hem], shade: 12 });
    if (cl.trim) { ctx.save(); ctx.beginPath(); body(); ctx.clip(); ctx.fillStyle = cl.trim; ctx.fillRect(-300, hem - (top ? 14 : 22), 600, top ? 12 : 16); ctx.beginPath(); ctx.ellipse(0, shY, 40, 26, 0, 0, TAU); ctx.fill(); ctx.restore(); }
    // neckline: a scoop for women, a V for men
    if (fem) cbShape(() => { ctx.moveTo(-34, shY); ctx.quadraticCurveTo(0, shY + 62, 34, shY); ctx.closePath(); }, cbTone(skin, -0.04), { flat: true, shade: 0, lw: 4 });
    else cbShape(cbP.poly([[-28, shY], [0, shY + 48], [28, shY]]), cbTone(skin, -0.04), { flat: true, shade: 0, lw: 4 });
    if (cl.lace) { cbLine([[-12, shY + 20], [12, shY + 30]], { w: 3, c: '#e8dcc0' }); cbLine([[12, shY + 20], [-12, shY + 30]], { w: 3, c: '#e8dcc0' }); }
    // structure: chest line and waist folds
    ctx.save(); ctx.globalAlpha = 0.3;
    if (fem) for (const sd of [-1, 1]) cbLine([[sd * (SH - 26), shY + 96], [sd * 10, shY + 112]], { w: 3, c: cbTone(cl.color, -0.4), curve: true });
    else cbLine([[-SH + 24, shY + 100], [0, shY + 108], [SH - 24, shY + 100]], { w: 3, c: cbTone(cl.color, -0.4), curve: true });
    for (const sd of [-1, 1]) cbLine([[sd * (WA - 4), waistY - 26], [sd * (WA - 14), waistY + 10], [sd * (HI - 12), hipY - 40]], { w: 3, c: cbTone(cl.color, -0.4), curve: true });
    if (!top) for (const fx of [-0.45, 0.1, 0.55]) cbLine([[fx * hw * 0.7, hipY], [fx * hw, hem - 26]], { w: 3.5, c: cbTone(cl.color, -0.35) });
    ctx.restore();
    if (cl.apron) {
      const ta = hipY - 50, bot = long ? hipY + 170 : hipY + 105, aw = long ? 70 : 60;
      cbShape(cbP.smooth([[-aw + 8, ta], [aw - 8, ta], [aw + 6, bot - 16], [aw - 4, bot], [-aw + 4, bot], [-aw - 6, bot - 16]]), cl.apron, { bb: [ta, bot], shade: 7 });
      if (cl.apronBib) cbShape(cbP.smooth([[-44, shY + 46], [44, shY + 46], [50, ta + 4], [-50, ta + 4]]), cl.apron, { bb: [shY, ta], shade: 6 });
      cbShape(cbP.rr(-28, ta + 40, 56, 40, 8), cbTone(cl.apron, -0.08), { flat: true, shade: 0, lw: 3.5 });
    }
    if (cl.sash) cbShape(cbP.poly([[-SH + 4, shY + 14], [-SH + 40, shY + 4], [SH - 4, hipY - 40], [SH - 40, hipY - 30]]), cl.sash, { bb: [shY, hipY], shade: 4, lw: 4 });
  }
  if (cl.belt !== false && !top) {
    const by = long ? waistY - 10 : hipY - 40, bw = long ? WA + 2 : HI;
    cbShape(cbP.rr(-bw, by, bw * 2, 20, 8), cl.belt || '#5a3a26', { flat: true, shade: 0, lw: 4 });
    cbShape(cbP.rr(-13, by - 2, 26, 24, 4), '#d9b44a', { flat: true, shade: 0, lw: 3.5 });
    if (cl.pouch) cbShape(cbP.rr(HI - 44, by + 18, 34, 40, 10), '#7a4e2e', { bb: [by, by + 60], shade: 4, lw: 3.5 });
  }
  if (cl.hood) cbShape(cbP.smooth([[-SH - 6, shY + 34], [-SH + 10, shY - 10], [SH - 10, shY - 10], [SH + 6, shY + 34], [40, shY + 90], [0, shY + 104], [-40, shY + 90]]), cl.hood, { bb: [shY - 10, shY + 104], shade: 8 });
  // neck: a real neck, with a shadow under the jaw
  cbShape(cbP.rr(fem ? -17 : -21, neckY - 50, fem ? 34 : 42, 62, 12), cbTone(skin, -0.06), { flat: true, shade: 0, lw: 4 });
  if (P.hat === 'hood') cbShape(cbP.smooth([[-B.head * 1.25, headY + B.head * 0.9], [-B.head * 1.3, headY - B.head * 0.4], [-B.head * 0.7, headY - B.head * 1.3], [0, headY - B.head * 1.45], [B.head * 0.7, headY - B.head * 1.3], [B.head * 1.3, headY - B.head * 0.4], [B.head * 1.25, headY + B.head * 0.9]]), P.hatC || cl.hood || '#6b4b33', { bb: [headY - B.head * 1.4, headY + B.head], shade: 10 });
  if (P.hat === 'wolf') svWolfHood(0, headY, B.head, 'back');
  // ---- head
  const head = { ...P, skin, focus: P.focus };
  HAIR_SW = P._sw || 0; HAIR_LIFT = P._lift || 0;
  ctx.save(); ctx.translate(0, neckY); ctx.rotate(P._tilt || 0); ctx.translate(0, -neckY);
  cbHead(0, headY, B.head, head);
  svHat(P.hat, 0, headY, B.head, P);
  ctx.restore(); HAIR_SW = 0; HAIR_LIFT = 0;
  for (const sd of frontSides) hands[sd] = drawArm(sd);
  if (P.hold) { const A = hands[1] || armPts(1); ctx.save(); P.hold(A.hx, A.hy, A); ctx.restore(); }
  if (P.holdL) { const A = hands[-1] || armPts(-1); ctx.save(); P.holdL(A.hx, A.hy, A); ctx.restore(); }
  const m = ctx.getTransform();
  ctx.restore();
  const r = B.head * s;
  return { head: [x, y + (headY + (P.jump || 0) + bob) * s], r, top: y + (headY - B.head * 1.2) * s, hand: (sd = 1) => { const A = hands[sd] || armPts(sd); return [m.a * A.hx + m.c * A.hy + m.e, m.b * A.hx + m.d * A.hy + m.f]; } };
}
