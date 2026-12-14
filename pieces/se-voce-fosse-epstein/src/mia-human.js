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
  if (!P._hairDone) cbHairBack(x, y, r, hair);
  for (const sx of [-1, 1]) cbShape(cbP.ell(x + sx * r * 0.93, y + r * 0.08, r * 0.16, r * 0.22), skin, { flat: true, shade: 4 });   // ears
  const red = P.red || 0; let face = red > 0 ? cbMix(skin, '#ff4436', red * 0.7) : skin;
  if (P.tint) face = cbMix(face, P.tint[0], P.tint[1]);
  cbShape(hmFacePath(x, y, r, fem), face, { bb: [y - r, y + r * 1.06], shade: 14 });
  // a soft jaw shadow and cheekbones
  ctx.save(); ctx.globalAlpha = 0.16; ctx.beginPath(); hmFacePath(x, y, r, fem)(); ctx.clip();
  ctx.fillStyle = cbTone(skin, -0.5); ctx.beginPath(); ctx.ellipse(x, y + r * 1.25, r * 0.9, r * 0.4, 0, 0, TAU); ctx.fill(); ctx.restore();
  { ctx.save(); ctx.beginPath(); hmFacePath(x, y, r, fem)(); ctx.clip(); const g = ctx.createLinearGradient(x - r, 0, x + r, 0);
    g.addColorStop(0, 'rgba(255,255,255,0.12)'); g.addColorStop(0.55, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(70,30,20,0.16)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2.2); ctx.restore(); }
  if (P.beard) cbShape(cbP.smooth([[x - r * 0.9, y + r * 0.0], [x - r * 0.78, y + r * 0.62], [x - r * 0.32, y + r * 1.08], [x + r * 0.32, y + r * 1.08], [x + r * 0.78, y + r * 0.62], [x + r * 0.9, y + r * 0.0], [x + r * 0.48, y + r * 0.44], [x - r * 0.48, y + r * 0.44]]), P.beard, { bb: [y, y + r], shade: 8 });
  hmHairFront(x, y, r, hair);
  // eyes: almond, big iris with two highlights, a heavy upper lash line, a crease and a lower lid
  const ey = y + r * 0.14, ex = r * 0.36, blink = ((Math.floor(TT * FPS) + key.length * 13) % 83) < 3;
  const eyes = blink && P.eyes !== 'happy' ? 'closed' : (P.eyes || 'open');
  for (const sx of [-1, 1]) {
    const cx = x + sx * ex + look, lashW = fem ? 6.5 : 4.5;
    if (eyes === 'happy') { cbLine([[cx - r * 0.15, ey + r * 0.04], [cx, ey - r * 0.07], [cx + r * 0.15, ey + r * 0.04]], { w: lashW, curve: true }); if (fem) cbLine([[cx + sx * r * 0.15, ey + r * 0.04], [cx + sx * r * 0.21, ey - r * 0.01]], { w: 4 }); }
    else if (eyes === 'closed') { cbLine([[cx - r * 0.15, ey], [cx, ey + r * 0.06], [cx + r * 0.15, ey]], { w: lashW, curve: true }); if (fem) cbLine([[cx + sx * r * 0.15, ey], [cx + sx * r * 0.2, ey + r * 0.05]], { w: 4 }); }
    else {
      const big = eyes === 'wide' ? 1.2 : 1, rx = r * 0.18 * big, ry = r * 0.15 * big * (P.narrow && eyes !== 'wide' ? 0.72 : 1);
      const o = sx;   // outer corner a little higher (a lifted, almond eye)
      const top = (c) => { c.moveTo(cx - o * rx, ey + ry * 0.12); c.bezierCurveTo(cx - o * rx * 0.5, ey - ry * 1.25, cx + o * rx * 0.45, ey - ry * 1.3, cx + o * rx * 1.02, ey - ry * 0.15); };
      const almond = () => { top(ctx); ctx.bezierCurveTo(cx + o * rx * 0.55, ey + ry * 0.95, cx - o * rx * 0.5, ey + ry * 0.95, cx - o * rx, ey + ry * 0.12); ctx.closePath(); };
      cbShape(almond, '#fffaf3', { flat: true, shade: 0, lw: 2 });
      ctx.save(); ctx.beginPath(); almond(); ctx.clip();
      const icx = cx + look * 0.3, icy = ey + ry * 0.05, ir = ry * (eyes === 'wide' ? 0.8 : 1.0);
      const g = ctx.createRadialGradient(icx, icy + ir * 0.3, ir * 0.1, icx, icy, ir);
      g.addColorStop(0, P.iris ? cbTone(P.iris, 0.35) : '#a8703c'); g.addColorStop(0.7, P.iris || '#6a4020'); g.addColorStop(1, '#22140c');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(icx, icy, ir, 0, TAU); ctx.fill();
      ctx.fillStyle = '#0f0805'; ctx.beginPath(); ctx.arc(icx, icy, ir * 0.42, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(60,30,20,0.25)'; ctx.fillRect(cx - rx * 1.2, ey - ry * 1.4, rx * 2.4, ry * 0.7);   // lid shadow on the eyeball
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(icx - ir * 0.35, icy - ir * 0.35, ir * 0.24, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(icx + ir * 0.3, icy + ir * 0.35, ir * 0.1, 0, TAU); ctx.fill();
      ctx.restore();
      ctx.save(); ctx.beginPath(); top(ctx); ctx.lineWidth = lashW; ctx.lineCap = 'round'; ctx.strokeStyle = '#1a0f0a'; ctx.stroke(); ctx.restore();
      if (fem) for (let k = 0; k < 2; k++) cbLine([[cx + o * rx * (0.98 - k * 0.3), ey - ry * (0.15 + k * 0.55)], [cx + o * rx * (1.3 - k * 0.3), ey - ry * (0.55 + k * 0.6)]], { w: 3.5, c: '#1a0f0a' });
      ctx.save(); ctx.globalAlpha = 0.35; cbLine([[cx - o * rx * 0.7, ey - ry * 1.05], [cx + o * rx * 0.1, ey - ry * 1.45], [cx + o * rx * 0.85, ey - ry * 0.95]], { w: 2.5, c: cbTone(skin, -0.55), curve: true });   // crease
      cbLine([[cx - o * rx * 0.75, ey + ry * 0.6], [cx, ey + ry * 0.95], [cx + o * rx * 0.8, ey + ry * 0.45]], { w: 2.2, c: cbTone(skin, -0.55), curve: true }); ctx.restore();   // lower lid
      if (eyes === 'teary') { ctx.fillStyle = 'rgba(120,200,255,0.85)'; ctx.beginPath(); ctx.ellipse(cx + sx * rx * 0.2, ey + ry * 1.7, 6, 11, 0, 0, TAU); ctx.fill(); }
    }
    // brows: a tapered arch (thick and dark for Mia)
    const by = ey - r * 0.32, br = P.brows || 0, bw = P.boldBrows ? 9 : fem ? 5.5 : 7.5, bc = P.browC || cbTone(hair.color, -0.2);
    cbLine([[cx - sx * r * 0.16, by + 5 + sx * br * 5], [cx - sx * r * 0.0, by - 4], [cx + sx * r * 0.18, by + 3 - sx * br * 5]], { w: bw, c: bc, curve: true });
    cbLine([[cx + sx * r * 0.08, by - 1], [cx + sx * r * 0.2, by + 5 - sx * br * 5]], { w: bw * 0.55, c: bc });
  }
  if (P.glasses) for (const sx of [-1, 1]) { ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(x + sx * ex + look, ey, r * 0.22, 0, TAU); ctx.stroke(); ctx.restore(); }
  if (P.glasses) cbLine([[x - ex + r * 0.22 + look, ey], [x + ex - r * 0.22 + look, ey]], { w: 5 });
  const bl = 0.25 + (P.blush || 0) * 0.5;
  for (const sx of [-1, 1]) cbGlow(x + sx * r * 0.5 + look * 0.5, y + r * 0.45, r * 0.2, '#ff6f7d', bl * 0.6);
  if (red > 0.6) for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) cbLine([[x + sx * r * (0.42 + i * 0.1), y + r * 0.38], [x + sx * r * (0.38 + i * 0.1), y + r * 0.48]], { w: 4, c: '#c8221d' });
  // nose: a shaded side (light from the left), nostrils and a tip highlight
  { const nx = x + look; ctx.save(); ctx.globalAlpha = 0.5;
    cbLine([[nx + r * 0.05, y + r * 0.2], [nx + r * 0.1, y + r * 0.42], [nx + r * 0.03, y + r * 0.5]], { w: 3.2, c: cbTone(skin, -0.42), curve: true }); ctx.restore();
    for (const sx of [-1, 1]) cbLine([[nx + sx * r * 0.09, y + r * 0.46], [nx + sx * r * 0.04, y + r * 0.5]], { w: 3, c: cbTone(skin, -0.5), curve: true });
    ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(nx - r * 0.02, y + r * 0.4, r * 0.03, r * 0.02, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  // mouth (lips for women)
  const my = y + r * 0.68, mx = x + look * 0.6, M = P.mouth || 'smile', lip = P.lip || cbMix(skin, '#b8404c', P.child ? 0.25 : 0.55);
  if (fem && (M === 'smile' || M === 'flat' || M === 'frown')) {
    const cy = M === 'frown' ? -1 : M === 'flat' ? 0 : 1, w = r * 0.2, cyY = my - cy * r * 0.045;
    // lower lip (fuller), upper lip with a cupid's bow, the line between, a highlight
    cbShape(() => { ctx.moveTo(mx - w * 0.9, cyY + 1); ctx.bezierCurveTo(mx - w * 0.6, my + r * 0.16, mx + w * 0.6, my + r * 0.16, mx + w * 0.9, cyY + 1); ctx.quadraticCurveTo(mx, my + cy * r * 0.03 + 2, mx - w * 0.9, cyY + 1); ctx.closePath(); }, cbTone(lip, 0.08), { flat: true, shade: 0, lw: 2.5 });
    cbShape(() => { ctx.moveTo(mx - w, cyY); ctx.quadraticCurveTo(mx - w * 0.45, my - r * 0.09, mx - w * 0.1, my - r * 0.065); ctx.quadraticCurveTo(mx, my - r * 0.04, mx + w * 0.1, my - r * 0.065); ctx.quadraticCurveTo(mx + w * 0.45, my - r * 0.09, mx + w, cyY); ctx.quadraticCurveTo(mx, my + cy * r * 0.03, mx - w, cyY); ctx.closePath(); }, lip, { flat: true, shade: 0, lw: 2.5 });
    cbLine([[mx - w, cyY], [mx, my + cy * r * 0.03], [mx + w, cyY]], { w: 3.5, c: '#4a1e22', curve: true });
    ctx.save(); ctx.globalAlpha = 0.55; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(mx - w * 0.15, my + r * 0.085, w * 0.22, r * 0.022, 0, 0, TAU); ctx.fill(); ctx.restore();
  } else if (M === 'smirk') { cbLine([[mx - r * 0.17, my + 1], [mx + r * 0.02, my + r * 0.07], [mx + r * 0.2, my - r * 0.05]], { w: 5, curve: true }); cbLine([[mx + r * 0.18, my - r * 0.08], [mx + r * 0.23, my - r * 0.02]], { w: 3.5 }); }
  else if (M === 'smile') cbLine([[mx - r * 0.17, my - 4], [mx, my + r * 0.1], [mx + r * 0.17, my - 4]], { w: 5, curve: true });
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
const SHORT_HEM = {};
function svHumanCore(x, y, s, P) {
  const B = SV_B, lt = TT, key = P.key || 'h', cl = P.cloth || { type: 'tunic', color: '#4f7fc2' }, fem = isFem(P) && !P.child, curvy = fem && !!P.curvy, cv = typeof P.curvy === 'number' ? P.curvy : 1, HR = P.child ? B.head * 1.22 : B.head;
  const skin = P.skin || CB.skin.tan, pants = P.shorts || P.pants || '#6b5440', boots = P.boots || '#5a3a26';
  const ph = P.walk ? lt * P.walk * TAU : 0, run = P.run ? 1.6 : 1;
  const bob = P.walk ? -Math.abs(Math.sin(ph)) * 14 * run : Math.sin(lt * TAU * 0.7 + key.length) * 3;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (!P.noShadow) cbFloorShadow(0, 0, 120, 24, 0.34);
  ctx.translate(0, (P.jump || 0) + bob);
  if (P.lean) ctx.rotate(P.lean);
  if (P.flip) ctx.scale(-1, 1);
  const hipY = -(B.thigh + B.shin) + 6, shY = hipY - B.torso, neckY = shY - 6, headY = neckY - HR * 1.08;
  const long = cl.type === 'dress' || cl.type === 'robe', top = cl.type === 'top', bare = !!P.shorts;
  // silhouette widths: shoulders, waist, hips
  const SH = fem ? B.sh - 6 : B.sh + 6, WA = fem ? B.sh - 30 - (curvy ? (cv - 1) * 16 : 0) : B.sh - 10, HI = fem ? B.sh + 14 + (curvy ? (cv - 1) * 14 : 0) : B.sh - 6, waistY = shY + B.torso * 0.58;
  const hipW = fem ? B.hipW + 10 : B.hipW;
  // ---- legs
  for (const sd of [-1, 1]) {
    const a = P.walk ? Math.sin(ph + (sd > 0 ? 0 : Math.PI)) * 0.42 * run : fem ? (sd > 0 ? 0.13 : 0.0) : sd * 0.045, kn = P.walk ? Math.max(0, -Math.cos(ph + (sd > 0 ? 0 : Math.PI))) * 0.75 * run : fem && sd > 0 ? 0.16 : 0.02;
    const hx = sd * hipW, kx = hx + Math.sin(a) * B.thigh, ky = hipY + Math.cos(a) * B.thigh;
    const ax = kx + Math.sin(a - kn) * B.shin, ay = ky + Math.cos(a - kn) * B.shin;
    if (!long || P.walk) {
      const cfx = kx + (ax - kx) * 0.32 + sd * 3, cfy = ky + (ay - ky) * 0.32;
      const J = [[hx - sd * 4, hipY - 18], [kx, ky], [cfx, cfy], [ax, ay - 14]];
      const Wd = fem ? [B.limb + 15, B.limb - 1, B.limb + 1, B.limb - 6] : [B.limb + 10, B.limb + 2, B.limb + 3, B.limb - 2];
      if (bare) {   // bare legs + the shorts' leg on the upper thigh
        s5Shape(s5Limb(J, Wd, { bulge: [2, 4] }), skin, { bb: [hipY, ay], shade: 7 });
        const kp = s5At(J, 0.5); ctx.save(); ctx.globalAlpha = 0.3; cbLine([[kp.x - 8, kp.y + 2], [kp.x + 6, kp.y + 4]], { w: 3, c: cbTone(skin, -0.4), curve: true }); ctx.restore();
        { const hm = s5At(J, 0.22), w = Wd[0] + 1, nx = -Math.sin(hm.a), ny = Math.cos(hm.a); SHORT_HEM[sd] = { o: [hm.x - nx * sd * w, hm.y - ny * sd * w], i: [hm.x + nx * sd * w, hm.y + ny * sd * w] }; }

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
  if (bare) {   // the shorts: one fitted piece from the waistband to the upper thigh, with turned-up hems
    const R = SHORT_HEM[1], Lh = SHORT_HEM[-1];
    const sh = cbP.poly([[-WA - 14, hipY - 62], [WA + 14, hipY - 62], [HI - 2, hipY - 34], [HI + 6, hipY - 6], R.o, R.i, [0, hipY + 26], Lh.i, Lh.o, [-HI - 6, hipY - 6], [-HI + 2, hipY - 34]]);
    cbShape(sh, pants, { bb: [hipY - 58, Math.max(R.o[1], Lh.o[1])], shade: 8, lw: 4.5 });
    ctx.save(); ctx.beginPath(); sh(); ctx.clip(); ctx.globalAlpha = 0.45;
    cbLine([[0, hipY - 50], [0, hipY + 22]], { w: 3, c: cbTone(pants, -0.4) });
    for (const H of [R, Lh]) cbLine([[H.o[0], H.o[1] - 12], [H.i[0], H.i[1] - 12]], { w: 3, c: cbTone(pants, -0.35) });
    ctx.globalAlpha = 1; ctx.fillStyle = cbTone(pants, -0.12); ctx.fillRect(-200, hipY - 60, 400, 14); ctx.restore();
  }

  if (cl.cape) { const sw = Math.sin(lt * 3 + key.length) * 10 + (P.walk ? -30 : 0) + (P._sw || 0) * 70 - (P._lift || 0) * 20;
    cbShape(cbP.smooth([[-B.sh, shY + 10], [B.sh, shY + 10], [B.sh + 40 + sw, hipY + 120], [0 + sw, hipY + 160], [-B.sh - 40 + sw, hipY + 120]]), cl.cape, { bb: [shY, hipY + 160], shade: 10 }); }
  // ---- arms
  const arms = P.arms || ['down', 'down'];
  const armPts = (sd) => {
    const [a, e] = svArmPose(arms[sd < 0 ? 0 : 1], sd, lt), sx = sd * (SH - (fem ? 14 : 8)), sy = shY + (fem ? 30 : 24);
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
  // the back of the hair goes behind the whole body, so the neck and shoulders sit in front of it
  if (P.hair && P.hat !== 'hood' && P.hat !== 'wolf') { HAIR_SW = P._sw || 0; HAIR_LIFT = P._lift || 0; ctx.save(); ctx.translate(0, neckY); ctx.rotate(P._tilt || 0); ctx.translate(0, -neckY); cbHairBack(0, headY, HR, P.hair); ctx.restore(); }
  for (const sd of backSides) hands[sd] = drawArm(sd);
  // ---- torso: shoulders → chest → waist → hips → hem
  const hem = long ? -20 : top ? hipY - 40 : cl.tucked ? hipY + 6 : cl.belt === false && cl.type === 'tunic' ? hipY + 36 : hipY + 110, hw = long ? (fem ? 150 : 132) : top ? WA + 16 : HI + 26;
  const HEM_SW = (P._sw || 0) * (long ? 34 : 14) + Math.sin(lt * 2.3 + key.length) * (long ? 6 : 2), HEM_LIFT = (P._lift || 0) * (long ? 22 : 8);
  const chest = fem ? SH + 2 : SH - 2, BU = shY + 104;
  const body = fem ? cbP.smooth([[-SH + 2, shY + 24], [-30, shY - 4], [30, shY - 4], [SH - 2, shY + 24], [SH - 2, shY + 66], [SH + (curvy ? 8 * cv : 2), BU], [WA + (curvy ? 8 * cv : 12), BU + 46], [WA, waistY], [top ? WA + 10 : HI, hipY - (top ? 60 : 30)],
      [hw + HEM_SW, hem - HEM_LIFT], [HEM_SW * 0.7, hem + (top ? 2 : 10) - HEM_LIFT * 0.5], [-hw + HEM_SW, hem - HEM_LIFT], [-(top ? WA + 10 : HI), hipY - (top ? 60 : 30)], [-WA, waistY], [-WA - (curvy ? 8 * cv : 12), BU + 46], [-SH - (curvy ? 8 * cv : 2), BU], [-SH + 2, shY + 66]])
    : cbP.smooth([[-SH, shY + 16], [-SH + 18, shY], [SH - 18, shY], [SH, shY + 16], [chest, shY + 80], [WA, waistY], [HI, hipY - 30], [hw + HEM_SW, hem - HEM_LIFT], [HEM_SW * 0.7, hem + (top ? 4 : 10) - HEM_LIFT * 0.5], [-hw + HEM_SW, hem - HEM_LIFT], [-HI, hipY - 30], [-WA, waistY], [-chest, shY + 80]]);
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
    // structure: bust (women), chest line and waist folds
    if (curvy) { ctx.save(); ctx.beginPath(); body(); ctx.clip();
      for (const sd of [-1, 1]) { const bx = sd * (SH * 0.48), g = ctx.createRadialGradient(bx - 10, BU - 22, 4, bx, BU - 8, 52);
        g.addColorStop(0, 'rgba(255,255,255,0.32)'); g.addColorStop(0.55, 'rgba(255,255,255,0.06)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, BU - 8, 56 * cv, 0, TAU); ctx.fill();
        ctx.globalAlpha = 0.42; cbLine([[sd * (SH + 2), BU + 2], [sd * SH * 0.5, BU + 34], [sd * 6, BU + 14]], { w: 3.5, c: cbTone(cl.color, -0.45), curve: true }); ctx.globalAlpha = 1;
        ctx.fillStyle = 'rgba(20,30,60,0.14)'; ctx.beginPath(); ctx.ellipse(sd * SH * 0.48, BU + 34, 40, 12, 0, 0, TAU); ctx.fill(); }
      ctx.restore(); }
    ctx.save(); ctx.globalAlpha = 0.3;
    if (!fem) cbLine([[-SH + 24, shY + 100], [0, shY + 108], [SH - 24, shY + 100]], { w: 3, c: cbTone(cl.color, -0.4), curve: true });
    for (const sd of [-1, 1]) cbLine([[sd * (WA - 4), waistY - 26], [sd * (WA - 14), waistY + 10], top ? [sd * (WA + 2), hem - 8] : [sd * (HI - 12), hipY - 40]], { w: 3, c: cbTone(cl.color, -0.4), curve: true });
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
    const by = long ? waistY - 10 : cl.tucked ? hipY - 24 : hipY - 40, bw = long ? WA + 2 : HI;
    cbShape(cbP.rr(-bw, by, bw * 2, 20, 8), cl.belt || '#5a3a26', { flat: true, shade: 0, lw: 4 });
    cbShape(cbP.rr(-13, by - 2, 26, 24, 4), '#d9b44a', { flat: true, shade: 0, lw: 3.5 });
    if (cl.pouch) cbShape(cbP.rr(HI - 44, by + 18, 34, 40, 10), '#7a4e2e', { bb: [by, by + 60], shade: 4, lw: 3.5 });
  }
  if (cl.hood) cbShape(cbP.smooth([[-SH - 6, shY + 34], [-SH + 10, shY - 10], [SH - 10, shY - 10], [SH + 6, shY + 34], [40, shY + 90], [0, shY + 104], [-40, shY + 90]]), cl.hood, { bb: [shY - 10, shY + 104], shade: 8 });
  // neck: a real neck, with a shadow under the jaw
  cbShape(cbP.rr(fem ? -17 : -21, neckY - 50, fem ? 34 : 42, 62, 12), cbTone(skin, -0.06), { flat: true, shade: 0, lw: 4 });
  if (P.outfit && typeof epOutfit === 'function') epOutfit(P, cl, { shY, SH, hipY, waistY, hem, WA, HI, neckY, skin });
  if (P.necklace) {   // Lana's trademark: a thin gold chain with a «LANA» nameplate
    ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = '#e8b830'; ctx.beginPath(); ctx.moveTo(-30, shY + 2); ctx.quadraticCurveTo(0, shY + 64, 30, shY + 2); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(0, shY + 46); ctx.rotate(Math.sin(lt * 2 + 1) * 0.05);
    cbShape(cbP.rr(-46, -4, 92, 34, 12), '#f2c440', { bb: [-4, 30], shade: 6, lw: 3.5 }); cbText(P.necklace, 0, 22, 25, { color: '#7a5210', stroke: 0 }); ctx.restore(); }
  if (P.hair && P.hair.side && P.hat !== 'hood') { const hr = HR, hy = headY, sw = (P._sw || 0) * 14;
    cbShape(cbP.smooth([[hr * 0.62, hy + hr * 0.2], [hr * 1.02, hy + hr * 0.3], [hr * 1.05 + sw, shY + 30], [SH * 0.95 + sw, shY + 110], [SH * 0.62 + sw, shY + 150], [SH * 0.55 + sw, shY + 96], [hr * 0.7 + sw * 0.5, shY + 10]]), P.hair.color, { bb: [hy, shY + 150], shade: 9 });
    ctx.save(); ctx.globalAlpha = 0.35; cbLine([[hr * 0.85, hy + hr * 0.6], [hr * 0.92 + sw, shY + 40], [SH * 0.75 + sw, shY + 126]], { w: 3, c: cbTone(P.hair.color, 0.4), curve: true }); ctx.restore(); }
  if (P.hat === 'hood') cbShape(cbP.smooth([[-HR * 1.25, headY + HR * 0.9], [-HR * 1.3, headY - HR * 0.4], [-HR * 0.7, headY - HR * 1.3], [0, headY - HR * 1.45], [HR * 0.7, headY - HR * 1.3], [HR * 1.3, headY - HR * 0.4], [HR * 1.25, headY + HR * 0.9]]), P.hatC || cl.hood || '#6b4b33', { bb: [headY - HR * 1.4, headY + HR], shade: 10 });
  if (P.hat === 'wolf') svWolfHood(0, headY, HR, 'back');
  // ---- head
  const head = { ...P, skin, focus: P.focus, _hairDone: !!P.hair && P.hat !== 'hood' && P.hat !== 'wolf' };
  HAIR_SW = P._sw || 0; HAIR_LIFT = P._lift || 0;
  ctx.save(); ctx.translate(0, neckY); ctx.rotate(P._tilt || 0); ctx.translate(0, -neckY);
  cbHead(0, headY, HR, head);
  svHat(P.hat, 0, headY, HR, P);
  if (P.hoops) for (const sd of [-1, 1]) { ctx.save(); ctx.lineWidth = 6; ctx.strokeStyle = '#3a2a10'; ctx.beginPath(); ctx.arc(sd * HR * 0.95, headY + HR * 0.42, HR * 0.17, 0, TAU); ctx.stroke(); ctx.lineWidth = 3.5; ctx.strokeStyle = '#f2c440'; ctx.stroke(); ctx.restore(); }
  ctx.restore(); HAIR_SW = 0; HAIR_LIFT = 0;
  for (const sd of frontSides) hands[sd] = drawArm(sd);
  if (P.hold) { const A = hands[1] || armPts(1); ctx.save(); P.hold(A.hx, A.hy, A); ctx.restore(); }
  if (P.holdL) { const A = hands[-1] || armPts(-1); ctx.save(); P.holdL(A.hx, A.hy, A); ctx.restore(); }
  const m = ctx.getTransform();
  ctx.restore();
  const r = HR * s;
  return { head: [x, y + (headY + (P.jump || 0) + bob) * s], r, top: y + (headY - HR * 1.2) * s, hand: (sd = 1) => { const A = hands[sd] || armPts(sd); return [m.a * A.hx + m.c * A.hy + m.e, m.b * A.hx + m.d * A.hy + m.f]; } };
}
