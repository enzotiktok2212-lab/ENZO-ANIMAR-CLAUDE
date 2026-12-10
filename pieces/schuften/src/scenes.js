// SCENES — "O que o seu sobrenome queria dizer" (see the header further down)
const SCENES = {}, SCENE_CAM = {};
function scene(name, cam, fn) { SCENE_CAM[name] = cam || {}; SCENES[name] = (p) => fn(p, TT - p.base, p.end - p.base); }
const nrm = (s) => s.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
function cue(p, w, from = 0) { const x = WORDS.find((q) => q.t0 >= p.base + from - 0.02 && nrm(q.w).startsWith(nrm(w))); return x ? x.t0 - p.base : 0; }
const sparkRing = (x, y, r, n = 8, s = 20) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + TT * 1.5; cbSparkle(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, s + 8 * Math.sin(TT * 7 + i)); } };
const bigText = (str, x, y, size, k, o = {}) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowOffsetY = 10; cbText(str, 0, size * 0.36, size, { color: o.color || CB.yellow, stroke: o.stroke ?? Math.max(12, size * 0.14) }); ctx.restore(); };
const bigTextS = (str, x, y, size, k, o = {}) => cbDefer(() => bigText(str, x, y, size, k, o));   // in screen space (top band)
const flashOver = (lt, t0, d = 0.25, a = 0.9, c = '255,255,255') => { const u = (lt - t0) / d; if (u >= 0 && u < 1) cbDefer(() => { ctx.save(); ctx.fillStyle = `rgba(${c},${a * (1 - u)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }); };
const shake = (lt, t0, a = 14, d = 6) => (lt > t0 ? Math.sin(lt * 80) * a * Math.exp(-(lt - t0) * d) : 0);
const labelW = (str, x, y, size, k, bg = CB.yellow, fg = CB.line, rot = -0.04) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot); const w = cbTextW(str, size) + 70; cbShape(cbP.rr(-w / 2, -size * 0.75, w, size * 1.5, size * 0.6), bg, { flat: true, shade: 0, lw: 7 }); cbText(str, 0, size * 0.36, size, { color: fg }); ctx.restore(); };
const label = (str, x, y, size, k, bg = CB.yellow, fg = CB.line, rot = -0.04) => cbDefer(() => labelW(str, x, y, size, k, bg, fg, rot));
const say = (str, lt, t0, o = {}) => { if (lt > t0 - 0.05) cbBubble(str, o.x ?? 540, o.y ?? 520, o.tx ?? 540, o.ty ?? 700, { size: o.size || 60, t: TT - lt + t0 - 0.05 }); };
const AMIGO = (i, o = {}) => ({ age: 'teen', pants: '#3b5f9e', ...[
  { skin: CB.skin.dark, hair: { style: 'short', color: CB.hair.black }, top: { type: 'hoodie', color: '#9be37a' } },
  { skin: CB.skin.light, hair: { style: 'long', color: CB.hair.auburn }, top: { type: 'hoodie', color: '#ff9fb5' } },
  { skin: CB.skin.brown, hair: { style: 'puffs', color: CB.hair.black, tie: '#5bc0ff' }, top: { type: 'hoodie', color: '#b89cff' } },
  { skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.blond }, top: { type: 'hoodie', color: '#ff9f43' } },
][i % 4], key: 'am' + i, ...o });
const drip = (x, y, lt, seed = 0) => { const u = mod(lt * 1.3 + seed, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(x, y + u * 90, 8, 12), '#9fd4ff', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); };
const AMIGO_V = (i, o = {}) => AMIGO(i, o);


// ---------------------------------------------------------------- shared bits of this piece
const fvTitle = (a, b, lt, ta = 0, tb = 0.3, ca = '#fff', cb = CB.yellow, size = 84) => cbDefer(() => {
  bigText(a, 540, 430, size, inK(lt, ta, 0.25), { color: ca, rot: -0.03 });
  if (b) bigText(b, 540 + shake(lt, tb, 6), 540, size, inK(lt, tb, 0.25), { color: cb, rot: 0.02 });
});
const cardIn = (lt, t0) => inK(lt, t0, 0.3);
const dustPuff = (x, y, lt, t0, n = 5) => { if (lt < t0 || lt > t0 + 0.6) return; const u = (lt - t0) / 0.6; for (let i = 0; i < n; i++) { const a = Math.PI + i / (n - 1) * Math.PI; ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(x + Math.cos(a) * 140 * u, y + Math.sin(a) * 40 * u, 30 + 30 * u, 22 + 20 * u), '#e8e0d2', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } };
const runX = (lt, a, b, d = 1.2, t0 = 0) => lerp(a, b, EZ.io(clamp((lt - t0) / d)));


// =====================================================================
//  SCENES — "O que o seu sobrenome queria dizer" (PT-BR). One function per action (a surname); p.setup (1..n) changes
//  the composition of each ~1.1 s shot inside the action, so consecutive shots never look the same. Every surname
//  has its carved wooden sign hanging from chains at the top (svHangSign) and drawn in the world when it fits.
// =====================================================================
const G = SV_GROUND;
const sign = (name, sub, lt, t0, o = {}) => cbDefer(() => svHangSign(540 + (o.dx || 0), o.y ?? 300, name, sub, inK(lt, t0, 0.4), { seed: name.length, ...o }));
const fx = (fn) => cbDefer(fn);   // screen-space effect
const hitK = (lt, t0, d = 0.25) => (lt > t0 && lt < t0 + d ? 1 - (lt - t0) / d : 0);
const forearmAng = (A) => Math.atan2(A.hy - A.ey, A.hx - A.ex) + Math.PI / 2;
// ---- the cast (taller, medieval clothes)
const CAST = {
  silvaDad: { skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.brown }, beard: CB.hair.brown, cloth: { type: 'tunic', color: '#4f8a3a', trim: '#e0a42a', pouch: true }, pants: '#6b5440', key: 'sd' },
  silvaMom: { skin: CB.skin.light, hair: { style: 'long', color: CB.hair.auburn }, cloth: { type: 'dress', color: '#c4553a', apron: '#f2e6c8', trim: '#f2e6c8', belt: '#8a5a36' }, key: 'sm' },
  silvaKid: { skin: CB.skin.tan, hair: { style: 'curly', color: CB.hair.brown }, cloth: { type: 'tunic', color: '#e0a42a', trim: '#4f8a3a' }, pants: '#5a4a3a', key: 'sk' },
  scholar: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.grey }, beard: CB.hair.grey, cloth: { type: 'robe', color: '#f2ece0', sash: '#b8323a', belt: false }, key: 'sch' },
  smith: { skin: CB.skin.brown, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'tunic', color: '#8a6a4a', sleeve: CB.skin.brown, apron: '#5a3a26', apronBib: true, trim: false }, pants: '#4a3a30', key: 'smith' },
  guard: { skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.brown }, cloth: { type: 'tunic', color: '#3f6b3a', hood: '#2f5a2f', trim: '#c8a24a', pouch: true }, hat: 'hood', hatC: '#2f5a2f', pants: '#5a4a32', key: 'guard' },
  noble: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.blond }, cloth: { type: 'tunic', color: '#6a3aa8', trim: '#e8c14a', cape: '#c4302a' }, hat: 'cap', hatC: '#2f2f5a', pants: '#e8e0d0', boots: '#2b2b30', key: 'noble' },
  coelho: { skin: CB.skin.light, hair: { style: 'bun', color: CB.hair.blond }, cloth: { type: 'dress', color: '#7fb0e0', apron: '#ffffff', trim: '#ffffff' }, hat: 'ears', key: 'coe' },
  coelhoKid: { skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.blond }, cloth: { type: 'tunic', color: '#ff9fb5', trim: '#ffffff' }, hat: 'ears', key: 'coek' },
  bezerra: { skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.brown }, beard: CB.hair.brown, cloth: { type: 'tunic', color: '#b8843a', trim: '#5a3a26' }, hat: 'horns', key: 'bez' },
  scribe: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.grey }, glasses: true, cloth: { type: 'robe', color: '#3a4a7a', trim: '#e8c14a', belt: '#2b2b30' }, key: 'scribe' },
  goatherd: { skin: CB.skin.brown, hair: { style: 'curly', color: CB.hair.black }, cloth: { type: 'tunic', color: '#d8a24a', trim: '#7a4a2c' }, hat: 'straw', pants: '#6b5440', key: 'goat' },
  cabral: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'tunic', color: '#2b3a6a', trim: '#e8c14a', cape: '#8a1a2a', sash: '#e8c14a' }, hat: 'bicorne', pants: '#e8e0d0', boots: '#2b2b30', key: 'cabral' },
  woodcutter: { skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.auburn }, beard: CB.hair.auburn, cloth: { type: 'tunic', color: '#b8323a', trim: '#2b2b30', sleeve: '#b8323a' }, hat: 'kerchief', hatC: '#2b2b30', pants: '#4a5a6a', key: 'wood' },
  reis: { skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.black }, cloth: { type: 'tunic', color: '#6a3aa8', trim: '#e8c14a', cape: '#c4302a' }, hat: 'paper', pants: '#5a4a3a', key: 'reis' },
  roman: (i) => ({ skin: [CB.skin.tan, CB.skin.light, CB.skin.brown][i % 3], hair: { style: 'short', color: CB.hair.black }, cloth: { type: 'armor', under: '#b8323a', cape: '#a8282f', belt: '#5a3a26' }, hat: 'helmet', pants: '#b8323a', boots: '#7a4a2c', key: 'rom' + i }),
  lopes: { skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'tunic', color: '#4a5a7a', trim: '#c8c0b0', hood: '#5d5f66' }, hat: 'wolf', pants: '#4a3a30', key: 'lopes' },
  lopesKid: { skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.black }, cloth: { type: 'tunic', color: '#7a9ac8', trim: '#c8c0b0' }, hat: 'wolf', pants: '#4a3a30', key: 'lopesk' },
  mother: { skin: CB.skin.brown, hair: { style: 'bun', color: CB.hair.black }, cloth: { type: 'dress', color: '#3f8f5a', apron: '#f2e6c8', trim: '#e8c14a' }, hat: 'kerchief', hatC: '#e8c14a', key: 'mae' },
  father: (i) => [{ skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'tunic', color: '#c4553a', trim: '#e8c14a' }, key: 'rod' },
    { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.blond }, beard: CB.hair.blond, cloth: { type: 'tunic', color: '#2f6fb3', trim: '#ffffff', cape: '#e0a42a' }, key: 'fer' },
    { skin: CB.skin.dark, hair: { style: 'curly', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'tunic', color: '#3f8f5a', trim: '#e0a42a' }, hat: 'straw', key: 'gon' }][i],
  son: (i) => [{ skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.black }, cloth: { type: 'tunic', color: '#e8a04a', trim: '#c4553a' }, key: 'rods' },
    { skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.blond }, cloth: { type: 'tunic', color: '#7fc0ff', trim: '#ffffff' }, key: 'fers' },
    { skin: CB.skin.dark, hair: { style: 'curly', color: CB.hair.black }, cloth: { type: 'tunic', color: '#9be37a', trim: '#3f8f5a' }, key: 'gons' }][i],
};
const P_ = (base, o = {}) => ({ ...base, ...o, cloth: { ...base.cloth, ...(o.cloth || {}) } });

// ---------------------------------------------------------------- 1 SILVA (hook): the family of the woods
// s1 the father bursts out of the bushes (leaves fly); s2 the mother and the kid push the ferns apart; s3 the whole
// family waves with leaves stuck on their heads; s4 a close-up of the kid with a bird landing on his head
function leafBurst(x, y, lt, t0, n = 12) { const u = lt - t0; if (u < 0 || u > 1.0) return; const R = RNG('lb' + x); for (let i = 0; i < n; i++) { const a = -Math.PI * R.r(0.05, 0.95), v = R.r(300, 650); ctx.save(); ctx.translate(x + Math.cos(a) * v * u, y + Math.sin(a) * v * u + 500 * u * u); ctx.rotate(u * 8 + i); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(0, 0, 18, 9), i % 2 ? '#6fb43a' : '#4f8f34', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); } }
function leafOnHead(g, c = '#6fb43a', rot = 0.4) { const [hx, hy] = g.head; ctx.save(); ctx.translate(hx + g.r * 0.4, hy - g.r * 0.95); ctx.rotate(rot); cbShape(cbP.ell(0, 0, g.r * 0.32, g.r * 0.14), c, { flat: true, shade: 0, lw: 3 }); cbLine([[-g.r * 0.3, 0], [g.r * 0.3, 0]], { w: 2.5, c: '#3f7f2c' }); ctx.restore(); }
function svBird(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const f = Math.sin(lt * 18) * 0.6; cbShape(cbP.ell(0, 0, 34, 26), '#5bc0ff', { bb: [-26, 26], shade: 5, lw: 4 }); ctx.save(); ctx.rotate(-f); cbShape(cbP.ell(-10, -20, 30, 12, -0.5), '#3a9ad8', { flat: true, shade: 0, lw: 3.5 }); ctx.restore(); cbShape(cbP.poly([[30, -4], [50, 2], [30, 8]]), '#ffb02e', { flat: true, shade: 0, lw: 3 }); ctx.fillStyle = CB.line; ctx.beginPath(); ctx.arc(14, -6, 4, 0, TAU); ctx.fill(); ctx.restore(); }
scene('silva', { z1: 0.95, z2: 1.3, ty: 820 }, (p, lt) => {
  setForest(lt);
  const S = p.setup, sh = TT - p.st;
  if (S === 1 || S === 3 && false) {
    const pop = EZ.back(clamp((sh - 0.05) / 0.35));
    const g = hum(540, G + 30 + (1 - pop) * 380, 1.0, P_(CAST.silvaDad, { focus: 'sd', eyes: 'wide', mouth: 'grin', arms: ['up', 'up'], blush: 0.4 }));
    leafOnHead(g); leafBurst(540, G - 500, sh, 0.1, 16);
    for (const [bx, s] of [[300, 1.4], [780, 1.5], [540, 1.2]]) svBush(bx, G + 90, s, '#4f8f34', 'sv' + bx);
    for (const fx2 of [180, 900]) svFern(fx2, G + 80, 1.2, fx2);
  } else if (S === 2) {
    for (const [fx2, s] of [[260, 1.3], [820, 1.3]]) { ctx.save(); ctx.translate(fx2, 0); ctx.rotate((fx2 < 540 ? -1 : 1) * EZ.o3(clamp(sh / 0.5)) * 0.35); ctx.translate(-fx2, 0); svFern(fx2, G + 60, s, fx2); ctx.restore(); }
    const gm = hum(400, G + 10, 0.95, P_(CAST.silvaMom, { focus: 'sm', eyes: 'happy', mouth: 'smile', arms: ['wave', 'hip'], walk: 0.9 }));
    const gk = hum(700, G + 20, 0.68, P_(CAST.silvaKid, { focus: 'sk', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'], jump: hop(sh, 2, 40) }));
    leafOnHead(gm, '#8fc44a', -0.4); leafOnHead(gk);
    svBush(540, G + 120, 1.6, '#3f7f2c', 'front');
  } else if (S === 3) {
    svBush(150, G - 10, 1.1, '#4f8f34', 'b1'); svBush(950, G - 20, 1.2, '#4f8f34', 'b2');
    const gd = hum(330, G, 0.92, P_(CAST.silvaDad, { focus: 'sd', eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'] }));
    const gm = hum(560, G + 10, 0.86, P_(CAST.silvaMom, { focus: 'sm', eyes: 'happy', mouth: 'smile', arms: ['hold', 'wave'] }));
    const gk = hum(770, G + 20, 0.62, P_(CAST.silvaKid, { focus: 'sk', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'], jump: hop(sh, 2.4, 35) }));
    leafOnHead(gd); leafOnHead(gm, '#8fc44a', -0.5); leafOnHead(gk, '#6fb43a', 0.9);
    svBird(200 + sh * 500, 500 - sh * 120, 0.9, lt);
  } else {
    svFern(180, G + 40, 1.4, 1); svFern(900, G + 40, 1.4, 2);
    const gk = hum(540, G + 40, 1.0, P_(CAST.silvaKid, { focus: 'sk', eyes: sh > 0.5 ? 'wide' : 'happy', mouth: sh > 0.5 ? 'o' : 'grin', arms: ['hip', 'wave'] }));
    const u = EZ.o3(clamp(sh / 0.5)); svBird(lerp(1100, gk.head[0] + 20, u), lerp(300, gk.head[1] - gk.r * 1.25, u), 0.8, lt);
    leafOnHead(gk);
  }
  svForeground('silva');
  sign('SILVA', '= SELVA', lt, cue(p, 'Silva') - 0.1);
});
// ---------------------------------------------------------------- 2 "Em latim, silva quer dizer selva": a Roman scholar unrolls a scroll
scene('latim', { z1: 1.0, z2: 1.25, ty: 900 }, (p, lt) => {
  svSky('warm');
  // a Roman portico: columns
  svCached('portico', -400, 200, W + 800, 1400, () => {
    cbShape(cbP.rr(-400, 1150, W + 800, 500, 0), '#e8dcc4', { flat: true, shade: 0, lw: 5 });
    for (let i = 0; i < 6; i++) { const x = -120 + i * 260; cbShape(cbP.rr(x - 50, 420, 100, 730, 6), '#f4eee0', { bb: [420, 1150], shade: 12 }); for (let k = -2; k <= 2; k++) cbLine([[x + k * 16, 440], [x + k * 16, 1130]], { w: 3, c: 'rgba(120,100,70,0.3)' }); cbShape(cbP.rr(x - 70, 380, 140, 50, 6), '#e8dcc4', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(x - 70, 1120, 140, 40, 6), '#e8dcc4', { flat: true, shade: 0, lw: 4 }); }
    cbShape(cbP.rr(-400, 300, W + 800, 90, 0), '#e8dcc4', { bb: [300, 390], shade: 6 });
    ctx.save(); ctx.font = `60px Lilita, ${CB.font}`; ctx.textAlign = 'center'; ctx.fillStyle = '#b8a888'; ctx.fillText('SPQR', 540, 365); ctx.restore();
  });
  const S = p.setup, sh = TT - p.st, k = EZ.o3(clamp((lt - 0.15) / 0.5));
  const g = hum(S === 1 ? 300 : 260, G, 0.92, P_(CAST.scholar, { focus: 'sch', eyes: S === 1 ? 'open' : 'happy', mouth: S === 1 ? 'o' : 'grin', arms: ['hold', 'point'], look: 0.6 }));
  svScroll(690, 900, 480, 520, k, (cx, cy) => {
    const ts = cue(p, 'selva');
    ctx.save(); ctx.font = `86px Lilita, ${CB.font}`; ctx.textAlign = 'center'; ctx.fillStyle = '#5a3a26'; ctx.fillText('SILVA', cx, cy - 140);
    cbText('latim', cx, cy - 90, 34, { color: '#8a6a50', stroke: 0, weight: 800 });
    const ak = inK(lt, ts - 0.4, 0.3); if (ak > 0) { ctx.save(); ctx.translate(cx, cy - 20); ctx.scale(ak, ak); cbShape(cbP.poly([[-20, -40], [20, -40], [20, 0], [44, 0], [0, 50], [-44, 0], [-20, 0]]), '#c4553a', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
    const sk = inK(lt, ts - 0.1, 0.3); if (sk > 0) { ctx.save(); ctx.translate(cx, cy + 120); ctx.scale(sk, sk); ctx.fillStyle = '#2f7f3a'; ctx.fillText('SELVA', 0, 0); ctx.restore(); svTree(cx + 170, cy + 140, 0.22 * sk, 'mini'); svTree(cx - 170, cy + 140, 0.18 * sk, 'mini2'); }
    ctx.restore();
  });
  focusAt(690, 900, 200, 'scroll');
  void g; void sh;
});
// ---------------------------------------------------------------- 3 FERREIRA: the smith hammers the glowing iron, sparks on every hit
function smithAt(x, y, s, lt, o = {}) {
  const rate = o.rate || 2.6, u = mod(lt * rate, 1), down = u > 0.62, a = down ? lerp(2.9, 0.55, EZ.i3((u - 0.62) / 0.38)) : lerp(0.55, 2.9, EZ.o3(u / 0.62));
  const g = hum(x, y, s, P_(CAST.smith, { focus: 'smith', eyes: o.eyes || 'open', mouth: o.mouth || (down ? 'grin' : 'flat'), brows: 0.6, arms: ['hold', [a, -0.25]], red: 0.15,
    hold: (hx, hy, A) => svHammer(hx, hy, forearmAng(A), 0.9), holdL: (hx, hy) => { cbLine([[hx, hy], [hx + 150, hy + 90]], { w: 10, c: '#3a3a40' }); } }));
  return { g, hitT: Math.floor(lt * rate) / rate };
}
scene('ferreira', { z1: 0.95, z2: 1.3, ty: 840, closeKey: 'smith' }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  // the smithy: stone walls, tools on the wall, the forge
  svCached('smithy', -400, 100, W + 800, 1600, () => {
    cbShape(cbP.rr(-400, 100, W + 800, 1100, 0), '#a89a88', { flat: true, shade: 0, line: false });
    const R = RNG('sw'); ctx.save(); ctx.strokeStyle = 'rgba(60,45,35,0.35)'; ctx.lineWidth = 4; for (let r = 0; r < 12; r++) for (let c = -2; c < 10; c++) { ctx.beginPath(); ctx.roundRect(c * 150 + (r % 2) * 75 + R.n(8), 120 + r * 90, 140, 82, 14); ctx.stroke(); } ctx.restore();
    for (let i = 0; i < 6; i++) { const tx = 640 + i * 70; cbLine([[tx, 360], [tx, 520 + (i % 2) * 40]], { w: 10, c: '#4a4e57' }); }
    cbShape(cbP.rr(-400, 1150, W + 800, 600, 0), '#6a5a4a', { flat: true, shade: 0, lw: 5 });
  });
  svForge(200, 1160, lt);
  const { g } = smithAt(S === 2 ? 470 : 520, G, S === 2 ? 1.05 : 0.95, lt);
  svAnvil(760, G - 10, 1.0);
  const rate = 2.6, u = mod(lt * rate, 1), hitT = lt - u / rate + 1 / rate;
  svHotIron(790, G - 250, 200, 0.9);
  const lastHit = lt - mod(lt - 0.62 / rate + 1, 1 / rate);   // time of the last hammer impact (u = 1)
  svSparks(780, G - 255, lt, Math.floor(lt * rate) / rate, 16, 1);
  cbGlow(200, 950, 500, '#ff8a2a', 0.3 + 0.1 * Math.sin(lt * 9));
  void g; void hitT; void lastHit; void sh;
  sign('FERREIRA', '= FERRO', lt, cue(p, 'Ferreira') - 0.1);
  if (S === 2) { label('DE SOL A SOL', 540, 1230, 54, inK(lt, cue(p, 'sol') - 0.1), '#ffd23f', CB.line, -0.04); svSunMoon(900, 720, lt); }
});
function svSunMoon(x, y, lt) { const a = lt * 2.2; ctx.save(); ctx.translate(x, y); ctx.rotate(a); cbShape(cbP.ell(0, -90, 40, 40), '#ffd23f', { bb: [-130, -50], shade: 5 }); cbShape(cbP.ell(0, 90, 34, 34), '#e8e4f8', { bb: [56, 124], shade: 5 }); ctx.restore(); }
// ---------------------------------------------------------------- 4 TRAMONTINA: every hit, a pan / pot / knife pops out and lands on the table
scene('tramontina', { z1: 0.95, z2: 1.25, ty: 840, closeKey: 'smith' }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  svCached('smithy2', -400, 100, W + 800, 1600, () => {
    cbShape(cbP.rr(-400, 100, W + 800, 1100, 0), '#b8a690', { flat: true, shade: 0, line: false });
    ctx.save(); ctx.strokeStyle = 'rgba(60,45,35,0.3)'; ctx.lineWidth = 4; for (let r = 0; r < 12; r++) for (let c = -2; c < 10; c++) { ctx.beginPath(); ctx.roundRect(c * 150 + (r % 2) * 75, 120 + r * 90, 140, 82, 14); ctx.stroke(); } ctx.restore();
    cbShape(cbP.rr(-400, 1150, W + 800, 600, 0), '#6a5a4a', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.rr(-60, 760, 1200, 36, 8), '#8a5a36', { bb: [760, 796], shade: 5 });   // shelf
  });
  // shelf fills up with cookware, one per hammer hit
  const rate = 2.6, n = Math.min(7, Math.floor(lt * rate));
  for (let i = 0; i < n; i++) { const x = 40 + i * 150, age = lt - (i + 1) / rate, k = EZ.back(clamp(age / 0.3)); ctx.save(); ctx.translate(x, 760); ctx.scale(k, k);
    if (i % 3 === 0) svPan(0, -60, 0.45, -0.2); else if (i % 3 === 1) svPot(0, -40, 0.42); else svKnife(0, -10, 0.55, 0.15); ctx.restore(); }
  if (S === 1) { smithAt(520, G, 0.95, lt); svAnvil(780, G - 10, 1.0); svHotIron(810, G - 250, 180, 0.8); svSparks(800, G - 255, lt, Math.floor(lt * rate) / rate, 14, 2);
    // a pan flies off the anvil
    const u = mod(lt * rate, 1); svPan(820 - u * 600, G - 300 - Math.sin(u * Math.PI) * 400, 0.5, u * 6); }
  else if (S === 2) { const tb = cue(p, 'Tramontina'); svBrandBox(540, G - 60, inK(lt, tb - 0.15, 0.35), lt); focusAt(540, G - 260, 170, 'box'); sparkRing(540, G - 200, 300, 8, 22);
    const gs = hum(200, G + 40, 0.8, P_(CAST.smith, { focus: undefined, eyes: 'happy', mouth: 'grin', arms: ['hip', 'point'] })); void gs; }
  else { const tm = cue(p, 'marretada'); const big = lt > tm; smithAt(500, G, 1.0, lt, { rate: 2.0, mouth: big ? 'shout' : 'grin', eyes: big ? 'wide' : 'open' }); svAnvil(770, G - 10, 1.05); svHotIron(800, G - 255, 200, 1);
    svSparks(790, G - 260, lt, tm, 24, 3); if (big) fx(() => bigText('PÁ!', 760 + shake(lt, tm, 10), 820, 130, inK(lt, tm - 0.02, 0.2), { color: '#ff9f2e', rot: 0.08 }));
    flashOver(lt, tm, 0.18, 0.5, '255,200,120'); }
  void sh;
  sign('FERREIRA', null, lt, -1);
});
// ---------------------------------------------------------------- 5 MONTEIRO: the guard of the hills chases a boar for the noble's hunt
function setHill(lt, o = {}) {
  svSky('day'); cbClouds(-100 + mod(lt * 20, 200), 150, 560, 120, 'mc');
  svCached('hill-far', -500, 300, W + 1000, 1100, () => { svHills(760); for (let i = 0; i < 7; i++) svTree(-300 + i * 260, 1150, 0.55, 'hf' + i, ['#3f7f3a', '#4f8f3f'][i % 2]); });
  const g = ctx.createLinearGradient(0, 1150, 0, H); g.addColorStop(0, '#8fbf58'); g.addColorStop(1, '#6a9a3e'); ctx.fillStyle = g; ctx.fillRect(-700, 1150, W + 1400, H + 300); cbLine([[-700, 1150], [W + 700, 1150]], { w: 5 });
  const R = RNG('grs' + (o.seed || '')); for (let i = 0; i < 30; i++) { const x = R.r(-500, W + 500), y = R.r(1180, H + 100); cbLine([[x, y], [x - 6, y - 26]], { w: 4, c: '#5f8f34' }); cbLine([[x + 8, y], [x + 12, y - 22]], { w: 4, c: '#5f8f34' }); }
}
scene('monteiro', { z1: 0.95, z2: 1.25, ty: 840, closeKey: 'guard' }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setHill(lt, { seed: S });
  if (S === 1) {
    const g = hum(540, G, 1.0, P_(CAST.guard, { focus: 'guard', eyes: 'open', mouth: 'smile', arms: ['hip', [0.5, -0.6]], brows: -0.3, hold: (hx, hy) => svSpear(hx, hy + 40, 0.05, 1.1) }));
    svHorn(g.head[0] - 220, G - 420, 0.8); void g;
    svTree(120, G - 20, 0.9, 'mt1'); svTree(980, G - 10, 0.85, 'mt2');
  } else if (S === 2 || S === 4) {
    const run = lt * 260; const bx = 760 + Math.sin(lt * 3) * 20;
    svBoar(bx + 120, G - 10, 0.8, lt, { run: true });
    hum(380, G, 0.92, P_(CAST.guard, { focus: 'guard', eyes: 'open', mouth: 'grin', arms: ['swing', [1.2, -0.5]], walk: 2.2, run: true, lean: 0.12, hold: (hx, hy) => svSpear(hx, hy, 1.2, 1.0) }));
    for (let i = 0; i < 3; i++) { const x = mod(-run * 1.5 + i * 500, 1600) - 300; svBush(x, G + 160, 1.3, '#4f8f34', 'mf' + i); }
    dustPuff(300, G, mod(lt * 3, 1), 0, 4);
  } else {
    // the noble on a hill blows his hunting horn, pointing
    const g = hum(540, G, 1.0, P_(CAST.noble, { focus: 'noble', eyes: 'closed', mouth: 'o', red: 0.3, arms: ['hip', [2.2, -1.9]], hold: (hx, hy) => svHorn(hx - 30, hy + 20, 0.9) }));
    for (let i = 0; i < 3; i++) { const u = mod(lt * 1.5 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.lineWidth = 7; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(g.head[0] + 200, g.head[1] - 60, 40 + u * 160, -0.7, 0.7); ctx.stroke(); ctx.restore(); }
    cbNotes(g.head[0] + 260, g.head[1] - 100, lt, 4, '#ffd23f');
  }
  sign('MONTEIRO', '= GUARDA DO MONTE', lt, cue(p, 'Monteiro') - 0.1, { w: 560 });
  if (S >= 2 && S !== 3) label('JAVALI!', 760, 760, 56, inK(lt, cue(p, 'javali') - 0.1), '#5a4638', '#fff', 0.06);
  void sh;
});
// ---------------------------------------------------------------- 6 "E o javali… nem sempre fugia": the boar turns; now it chases the guard
scene('javali', { z1: 0.95, z2: 1.2, ty: 860 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setHill(lt, { seed: 'jv' });
  if (S === 1) {
    const turn = lt > 0.45;
    svBoar(620, G - 10, 1.0, lt, { flip: turn, angry: turn });
    focusAt(470, G - 300, 160, 'boar');
    if (turn) { fx(() => cbExcl(560, 700, 1.4, lt, 0.45)); for (let i = 0; i < 2; i++) { const u = mod(lt * 2 + i / 2, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(420 - u * 80, G - 140 - u * 60, 20 + u * 20, 14 + u * 10), '#f0ece6', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); } }
    const gg = hum(250, G + 30, 0.85, P_(CAST.guard, { eyes: turn ? 'wide' : 'open', mouth: turn ? 'o' : 'smile', arms: turn ? ['up', 'up'] : ['down', 'hold'], hold: (hx, hy) => svSpear(hx, hy, turn ? 0.5 : 0.1, 0.9) })); void gg;
  } else {
    hum(560, G + 40, 1.0, P_(CAST.guard, { focus: 'guard', eyes: 'wide', mouth: 'shout', red: 0.4, arms: ['up', 'up'], walk: 2.6, run: true, lean: -0.08 }));
    svBoar(560 + 240, G - 20 + Math.abs(Math.sin(lt * 14)) * -10, 0.75, lt, { run: true, angry: true, flip: true });
    cbSweat([560, G - 830], 60, lt); fx(() => bigText('SOCORRO!', 540 + shake(lt, 0, 6), 620, 90, inK(sh, 0.05, 0.2), { color: '#ff6b5a', rot: -0.05 }));
  }
  sign('MONTEIRO', null, lt, -1);
});
// ---------------------------------------------------------------- 7 COELHO: a family with bunny ears; a real rabbit hops in front
scene('coelho', { z1: 0.95, z2: 1.2, ty: 860 }, (p, lt) => {
  setVillage(lt, { seed: 'c' });
  const g1 = hum(400, G, 0.95, P_(CAST.coelho, { focus: 'coe', eyes: 'happy', mouth: 'smile', arms: ['hip', 'wave'] }));
  const g2 = hum(690, G + 20, 0.66, P_(CAST.coelhoKid, { focus: 'coek', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'], jump: hop(lt, 2.5, 50) }));
  svRabbit(lerp(80, 980, mod(lt * 0.7, 1)), G + 120, 1.0, lt, hop(lt, 3, 70));
  void g1; void g2;
  sign('COELHO', '= COELHO', lt, 0.05);
});
// ---------------------------------------------------------------- 8 BEZERRA: a man with a calf hat; the calf moos
scene('bezerra', { z1: 0.95, z2: 1.2, ty: 860 }, (p, lt) => {
  setHill(lt, { seed: 'bz' });
  svCached('fence', -400, 900, W + 800, 500, () => { for (let x = -380; x < W + 400; x += 140) cbShape(cbP.rr(x, 1010, 26, 160, 6), '#a8743f', { bb: [1010, 1170], shade: 3, lw: 4 }); for (const y of [1040, 1110]) cbShape(cbP.rr(-400, y, W + 800, 22, 6), '#b8844a', { flat: true, shade: 0, lw: 4 }); });
  const moo = lt > cue(p, 'bezerro') - 0.05;
  svCalf(680, G + 20, 0.95, lt, { moo, flip: true });
  hum(330, G, 0.95, P_(CAST.bezerra, { focus: 'bez', eyes: moo ? 'wide' : 'happy', mouth: moo ? 'o' : 'grin', arms: ['hip', 'point'] }));
  if (moo) fx(() => bigText('MUUU!', 700 + shake(lt, cue(p, 'bezerro'), 6), 760, 100, inK(lt, cue(p, 'bezerro') - 0.05, 0.2), { color: '#fff', rot: 0.06 }));
  sign('BEZERRA', '= BEZERRO', lt, 0.05);
});
// ---------------------------------------------------------------- 9 "Alguém em Portugal estava distribuindo apelido": a scribe stamps nicknames on a grumpy queue
scene('apelido', { z1: 0.95, z2: 1.25, ty: 860, closeKey: 'scribe' }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setVillage(lt, { seed: 'ap' });
  // the scribe at a desk under an awning
  cbShape(cbP.poly([[120, 560], [960, 560], [1010, 680], [70, 680]]), '#c4302a', { bb: [560, 680], shade: 6 });
  ctx.save(); ctx.beginPath(); ctx.moveTo(70, 680); ctx.lineTo(1010, 680); ctx.lineTo(960, 560); ctx.lineTo(120, 560); ctx.clip(); for (let i = 0; i < 10; i++) { ctx.fillStyle = '#f6ead0'; ctx.fillRect(100 + i * 100, 540, 50, 160); } ctx.restore();
  const stamps = [0.25, 0.75, 1.25, 1.75, 2.2], si = stamps.filter((t) => lt > t).length, down = Math.max(0, ...stamps.map((t) => hitK(lt, t, 0.2)));
  if (S === 1) {
    hum(360, G - 60, 0.85, P_(CAST.scribe, { focus: 'scribe', eyes: 'happy', mouth: 'grin', arms: ['hold', [down > 0 ? 0.6 : 1.6, -0.9]] }));
    cbShape(cbP.rr(150, G - 360, 560, 340, 14), '#8a5a36', { bb: [G - 360, G - 20], shade: 10 });   // desk
    cbShape(cbP.rr(260, G - 390, 220, 40, 4), '#f2e3bd', { flat: true, shade: 0, lw: 4 });
    svStamp(470, G - 370, 0.9, down);
    const names = ['COELHO', 'BEZERRA', 'PINTO', 'CARNEIRO', 'COELHO'];
    for (let i = 0; i < 3; i++) { const g = hum(800 + i * 170, G + 10, 0.8, P_(CAST.father(i), { key: 'q' + i, eyes: 'open', mouth: 'frown', brows: 0.8, red: 0.25, arms: ['cross', 'cross'] })); void g; }
    if (si > 0) fx(() => svInkMark(560, 800, names[(si - 1) % names.length], inK(lt, stamps[si - 1], 0.18)));
  } else {
    // close: the villager reads his new name and is offended
    const g = hum(540, G + 20, 1.05, P_(CAST.father(0), { focus: 'rod', eyes: 'wide', mouth: 'frown', brows: 1, red: 0.5, arms: ['hold', 'hip'],
      holdL: (hx, hy) => { cbShape(cbP.rr(hx - 120, hy - 150, 240, 150, 10), '#f2e3bd', { bb: [hy - 150, hy], shade: 5 }); svInkMark(hx, hy - 75, 'PINTO', 1, '#c4302a', -0.1, 44); } }));
    fx(() => cbExcl(g.head[0] + 140, g.head[1] - 120, 1.2, sh, 0.1));
  }
  void sh;
});
// ---------------------------------------------------------------- 10 CABRAL: a hillside full of goats
scene('cabral', { z1: 0.95, z2: 1.2, ty: 860 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setHill(lt, { seed: 'cb' });
  const R = RNG('goats');
  for (let i = 0; i < 9; i++) { const x = R.r(-60, 1140), y = R.r(1180, 1360), s = 0.4 + (y - 1180) / 600; svGoat(x + Math.sin(lt + i) * 10, y, s, lt + i, { flip: i % 2, eat: i % 3 === 0, c: i % 4 === 1 ? '#5a4638' : '#f2ece0' }); }
  if (S === 1) hum(540, G + 60, 0.95, P_(CAST.goatherd, { focus: 'goat', eyes: 'happy', mouth: 'grin', arms: ['wave', [0.4, -0.2]], hold: (hx, hy) => { cbShape(cbP.cap(hx, hy + 120, hx + 10, hy - 330, 9), '#9a6a3a', { bb: [hy - 330, hy + 120], shade: 3, lw: 3.5 }); ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = '#9a6a3a'; ctx.beginPath(); ctx.arc(hx + 40, hy - 330, 30, Math.PI, 0); ctx.stroke(); ctx.restore(); } }));
  else { svGoat(540, G + 40, 1.3, lt, { eat: false }); focusAt(680, G - 280, 130, 'goat'); fx(() => bigText('BÉÉÉ!', 600, 700, 90, inK(sh, 0.15, 0.2), { color: '#fff', rot: -0.06 })); }
  sign('CABRAL', '= LUGAR DAS CABRAS', lt, 0.05, { w: 580 });
});
// ---------------------------------------------------------------- 11 "Sim, aquele Cabral": Pedro Álvares Cabral on his caravel, 1500
scene('caravela', { z1: 0.9, z2: 1.15, ty: 840 }, (p, lt) => {
  svSky('warm'); cbClouds(-80 + mod(lt * 30, 200), 160, 600, 130, 'cv');
  svSea(1050);
  // the green coast of Brazil far away with palms
  cbShape(cbP.smooth([[600, 1060], [760, 990], [900, 970], [1300, 1000], [1300, 1060]]), '#4f9a4a', { flat: true, shade: 0, lw: 4 });
  svCaravel(540, 1260, 1.1, lt);
  const g = hum(470, 1180, 0.62, P_(CAST.cabral, { focus: 'cabral', eyes: 'happy', mouth: 'grin', arms: ['point', 'hip'], noShadow: true })); void g;
  label('1500', 860, 640, 80, inK(lt, 0.15), '#ffd23f', CB.line, 0.08);
  fx(() => { const k = inK(lt, 0.3, 0.3); if (k > 0) { ctx.save(); ctx.translate(780, 820); ctx.scale(k, k); cbFlagBR(0, 0, 0.6); ctx.restore(); } });
  sign('CABRAL', null, lt, -1);
});
// ---------------------------------------------------------------- 12 MACHADO: the woodcutter chops; the tree falls at "derrubava"
scene('machado', { z1: 0.95, z2: 1.25, ty: 840, closeKey: 'wood' }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setHill(lt, { seed: 'mc' });
  const tf = cue(p, 'derrubava'), fall = clamp((lt - tf) / 0.7), ang = EZ.i3(fall) * 1.45;
  const rate = 2.2, u = mod(lt * rate, 1), a = u < 0.6 ? lerp(0.6, 2.6, EZ.o3(u / 0.6)) : lerp(2.6, 0.6, EZ.i3((u - 0.6) / 0.4));
  // the tree (rotates about its base when cut)
  const tx = S === 2 ? 760 : 720;
  ctx.save(); ctx.translate(tx, G); ctx.rotate(ang); ctx.translate(-tx, -G); svTree(tx, G, 1.0, 'cut', '#4f9a3a'); ctx.restore();
  if (fall >= 1) dustPuff(tx + 500, G, lt, tf + 0.7, 8);
  if (fall >= 1 && lt < tf + 1.0) fx(() => bigText('TIMBER!', 540 + shake(lt, tf + 0.7, 12), 700, 110, inK(lt, tf + 0.65, 0.2), { color: '#ffd23f', rot: -0.05 }));
  const chop = lt < tf;
  const g = hum(tx - 300, G, S === 2 ? 1.1 : 0.98, P_(CAST.woodcutter, { focus: 'wood', eyes: chop ? 'open' : 'happy', mouth: chop ? 'flat' : 'grin', brows: chop ? 0.5 : 0, arms: chop ? ['hold', [a, -0.2]] : ['cheer', 'cheer'],
    hold: chop ? (hx, hy, A) => svAxe(hx, hy, forearmAng(A), 1.0) : undefined }));
  void g;
  if (chop) { const hit = Math.floor(lt * rate) / rate + 0.95 / rate; const R = RNG('chip' + Math.floor(lt * rate)); const uu = lt - (Math.floor(lt * rate) / rate); if (uu < 0.3) for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(tx - 40 + R.n(20) - uu * 400 * R.r(0.3, 1), G - 160 - uu * 300 * R.r(0.2, 1) + uu * uu * 900); ctx.rotate(uu * 10 + i); cbShape(cbP.rr(-10, -6, 20, 12, 3), '#e8c48a', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); } void hit; }
  sign('MACHADO', '= O CARA DO MACHADO', lt, cue(p, 'Machado') - 0.1, { w: 600 });
  void sh;
});
// ---------------------------------------------------------------- 13 REIS: a crown on a nobody → "desculpa" → born on the Day of Kings (bolo-rei)
scene('reis', { z1: 0.95, z2: 1.25, ty: 860 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  if (S <= 2) {
    setVillage(lt, { seed: 'rs' });
    const sorry = lt > cue(p, 'Desculpa') - 0.05;
    cbShape(cbP.rr(380, G - 230, 320, 230, 20), '#8a5a36', { bb: [G - 230, G], shade: 8 });   // a barrel "throne"
    for (const yy of [G - 170, G - 60]) cbLine([[384, yy], [696, yy]], { w: 6, c: '#4a4e57' });
    const g = hum(540, G - 226, 0.92, P_(CAST.reis, { focus: 'reis', eyes: sorry ? 'teary' : 'happy', mouth: sorry ? 'frown' : 'grin', arms: sorry ? ['down', 'down'] : ['cheer', 'hip'], hat: sorry && S === 2 && sh > 0.4 ? null : 'paper', noShadow: true }));
    if (sorry && S === 2 && sh > 0.4) { const u = clamp((sh - 0.4) / 0.5); ctx.save(); ctx.translate(g.head[0] + u * 160, g.head[1] - g.r * 1.1 + u * u * 700); ctx.rotate(u * 3); svHat('paper', 0, 0, g.r, {}); ctx.restore(); }
    if (!sorry) sparkRing(g.head[0], g.head[1] - g.r, g.r * 1.8, 6, 18);
    if (sorry) fx(() => { label('NÃO ERA REI', 540, 760, 62, inK(lt, cue(p, 'rei') - 0.1), '#e0403a', '#fff', -0.05); });
  } else {
    svSky('night');
    svCached('reis-night', -400, 300, W + 800, 1100, () => { const R = RNG('rn'); let x = -400; while (x < W + 400) { const w = R.r(300, 420); svHouse(x, 1150, w, R.r(430, 540), { night: true, chimney: false }); x += w + 30; } });
    svCobbles(1150, { c1: '#6a6070', c2: '#4e4656' });
    svStarBig(860, 420, 70, lt);
    hum(380, G, 0.9, P_(CAST.reis, { focus: 'reis', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'], jump: hop(lt, 2, 30) }));
    cbShape(cbP.rr(150, G - 40, 470, 40, 10), '#8a5a36', { bb: [G - 40, G], shade: 5 });
    svBoloRei(385, G - 70, 1.0);
    fx(() => { const k = inK(lt, cue(p, 'Dia') - 0.15, 0.3); if (k > 0) { ctx.save(); ctx.translate(760, 1000); ctx.scale(k * 0.9, k * 0.9); svCalendarPage(0, 0, 1, 'JANEIRO', '6', 'DIA DE REIS', { rot: 0.06 }); ctx.restore(); } });
  }
  sign('REIS', S <= 2 ? '≠ REI' : '= DIA DE REIS', lt, 0.05);
  void sh;
});
// ---------------------------------------------------------------- 14 LIMA não é a fruta: a lime, a big red X
scene('lima', { z1: 1.0, z2: 1.2, ty: 900 }, (p, lt) => {
  setRadial('#7cc44a', '#a8e070');
  const wob = Math.sin(lt * 8) * 0.05;
  ctx.save(); ctx.translate(540, 1000); ctx.rotate(wob); svLime(-130, 0, 1.4); svLime(170, 60, 1.0, true); ctx.restore();
  focusAt(540, 1000, 220, 'lime');
  fx(() => svBigX(540, 1000, 300, inK(lt, cue(p, 'fruta') - 0.15, 0.25)));
  sign('LIMA', '≠ FRUTA', lt, 0.05);
});
// ---------------------------------------------------------------- 15 "É um rio que os soldados romanos juravam que fazia esquecer tudo"
scene('rio', { z1: 0.95, z2: 1.25, ty: 860, closeKey: 'rom0' }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  svSky('mist');
  svCached('lima-far', -500, 300, W + 1000, 900, () => { svHills(820, { c1: '#9ab8a0', c2: '#87a88c' }); });
  svRiver(1020, 260, lt, 1);
  const bank = ctx.createLinearGradient(0, 1250, 0, H); bank.addColorStop(0, '#9ab86a'); bank.addColorStop(1, '#7a9a4e'); ctx.fillStyle = bank; ctx.fillRect(-700, 1260, W + 1400, H); cbLine([[-700, 1260], [W + 700, 1260]], { w: 5 });
  if (S === 1) {   // the river with fog: a wide shot, the label
    for (let i = 0; i < 3; i++) hum(300 + i * 240, G + 80, 0.7, P_(CAST.roman(i), { focus: i === 1 ? 'rom1' : undefined, eyes: 'open', mouth: 'flat', arms: ['down', [0.3, -0.4]], hold: (hx, hy) => svSpear(hx, hy + 60, 0, 0.8) }));
    label('RIO LIMA', 540, 900, 64, inK(lt, cue(p, 'rio') - 0.1), '#4f8fa8', '#fff', -0.04);
  } else if (S === 2) {   // a soldier looks at the water, his thought bubble empties ("esquecer")
    const g = hum(540, G + 60, 1.0, P_(CAST.roman(0), { focus: 'rom0', eyes: 'wide', mouth: 'o', arms: ['cheek', 'down'] }));
    const te = cue(p, 'esquecer'), u = clamp((lt - te + 0.3) / 0.6);
    cbThought(g.head[0] + 230, g.head[1] - 230, 150, () => { ctx.save(); ctx.globalAlpha = 1 - u; cbText('MÃE', 0, -20, 48, { color: CB.line, stroke: 0 }); cbText('CASA', 0, 40, 48, { color: CB.line, stroke: 0 }); ctx.restore(); if (u > 0.6) cbText('???', 0, 20, 80, { color: '#4f8fa8', stroke: 0 }); });
  } else {
    for (let i = 0; i < 4; i++) hum(200 + i * 230, G + 60 - (i % 2) * 20, 0.8, P_(CAST.roman(i), { focus: i === 1 || i === 2 ? 'rom' + i : undefined, eyes: 'wide', mouth: i % 2 ? 'o' : 'wavy', arms: ['up', 'cheek'], lean: -0.06 }));
    fx(() => bigText('ESQUECER TUDO?!', 540, 760, 80, inK(sh, 0.1, 0.25), { color: '#fff', rot: -0.04 }));
  }
  sign('LIMA', '= RIO DO ESQUECIMENTO', lt, -1, { w: 640 });
  void sh;
});
// ---------------------------------------------------------------- 16 "Eles se recusaram a atravessar": NO! — shields down, they back away
scene('recusa', { z1: 0.95, z2: 1.25, ty: 860 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  svSky('mist');
  svCached('lima-far', -500, 300, W + 1000, 900, () => { svHills(820, { c1: '#9ab8a0', c2: '#87a88c' }); });
  svRiver(1020, 260, lt, 1);
  const bank = ctx.createLinearGradient(0, 1250, 0, H); bank.addColorStop(0, '#9ab86a'); bank.addColorStop(1, '#7a9a4e'); ctx.fillStyle = bank; ctx.fillRect(-700, 1260, W + 1400, H); cbLine([[-700, 1260], [W + 700, 1260]], { w: 5 });
  if (S === 1) {
    const g = hum(540, G + 60, 1.05, P_(CAST.roman(2), { focus: 'rom2', eyes: 'closed', mouth: 'shout', brows: 0.8, red: 0.3, arms: ['cross', 'cross'], lean: Math.sin(lt * 14) * 0.04 }));
    fx(() => bigText('NÃO!', 540 + shake(lt, 0.1, 10), 720, 150, inK(lt, 0.05, 0.2), { color: '#ff6b5a', rot: -0.06 }));
    void g;
  } else {
    // they all walk backwards, a shield drops
    for (let i = 0; i < 3; i++) hum(320 + i * 220, G + 80, 0.8, P_(CAST.roman(i), { focus: 'rom' + i, eyes: 'wide', mouth: 'o', arms: ['up', 'up'], walk: 1.5, lean: -0.1, flip: false }));
    const u = clamp(sh / 0.5); ctx.save(); ctx.translate(560, G - 200 + EZ.i2(u) * 280); ctx.rotate(u * 1.4); cbShape(cbP.rr(-80, -110, 160, 220, 30), '#c4302a', { bb: [-110, 110], shade: 8 }); cbShape(cbP.ell(0, 0, 34, 34), '#e8c14a', { flat: true, shade: 0, lw: 4 }); ctx.restore();
    if (u >= 1) dustPuff(560, G + 80, sh, 0.5, 5);
  }
  sign('LIMA', null, lt, -1);
});
// ---------------------------------------------------------------- 17 LOPES: son of Lopo; and Lopo... was a wolf: wolf hoods, a howl, a real wolf
scene('lopes', { z1: 0.95, z2: 1.25, ty: 860, closeKey: 'lopes' }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  const tl = cue(p, 'lobo'), wolf = lt > tl - 0.1;
  if (S === 3 || wolf) { svSky('dusk'); svCached('hills-dusk2', -500, 300, W + 1000, 1000, () => svHills(760, { c1: '#8a7a8a', c2: '#6f6478' })); const mg = ctx.createLinearGradient(0, 1150, 0, H); mg.addColorStop(0, '#6a7a4a'); mg.addColorStop(1, '#4e5a36'); ctx.fillStyle = mg; ctx.fillRect(-700, 1150, W + 1400, H + 300); cbLine([[-700, 1150], [W + 700, 1150]], { w: 5 });
    cbGlow(820, 380, 260, '#fff6d8', 0.5); cbShape(cbP.ell(820, 380, 90, 90), '#fbf6e4', { bb: [290, 470], shade: 8 }); }
  else setVillage(lt, { seed: 'lp' });
  const howl = wolf;
  const g = hum(S === 2 ? 540 : 420, G, S === 2 ? 1.05 : 0.95, P_(CAST.lopes, { focus: 'lopes', eyes: howl ? 'closed' : 'happy', mouth: howl ? 'shout' : 'grin', arms: howl ? ['cheer', 'cheer'] : ['hip', 'point'], lean: howl ? -0.08 : 0 }));
  if (S !== 2) hum(720, G + 20, 0.66, P_(CAST.lopesKid, { focus: 'lopesk', eyes: howl ? 'closed' : 'happy', mouth: howl ? 'shout' : 'grin', arms: howl ? ['cheer', 'cheer'] : ['wave', 'hip'], jump: howl ? 0 : hop(lt, 2, 30) }));
  if (howl) { fx(() => bigText('AUUUU!', 540 + shake(lt, tl, 6), 780, 110, inK(lt, tl - 0.05, 0.2), { color: '#fff6d8', rot: -0.05 })); svWolf(S === 2 ? 860 : 950, G + 80, 0.75, lt, { howl: true, flip: true }); }
  void g; void sh;
  sign('LOPES', wolf ? '= FILHO DO LOBO' : '= FILHO DO LOPO', lt, 0.05, { w: 520 });
});
// ---------------------------------------------------------------- 18 SANTOS: a baby born on All Saints' Day, a halo pops
scene('santos', { z1: 0.95, z2: 1.25, ty: 880 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setVillage(lt, { seed: 'st' });
  if (S === 1) {
    const g = hum(420, G, 0.95, P_(CAST.mother, { focus: 'mae', eyes: 'happy', mouth: 'smile', arms: ['hold', 'hold'], hold: (hx, hy) => { cbBaby(hx - 40, hy - 40, 0.9, { blanket: '#fff2c8', eyes: 'happy', mouth: 'smile' }); svHat('halo', hx - 40, hy - 74, 52 * 0.9, {}); } }));
    void g;
    fx(() => { const k = inK(lt, cue(p, 'Dia') - 0.1, 0.3); if (k > 0) { ctx.save(); ctx.translate(780, 980); ctx.scale(k * 0.85, k * 0.85); svCalendarPage(0, 0, 1, 'NOVEMBRO', '1', 'TODOS OS SANTOS', { c: '#2f6fb3', rot: 0.05, circle: clamp((lt - cue(p, 'Santos', 0.5)) / 0.5) }); ctx.restore(); } });
  } else {
    // a procession of little saints statues with halos on the church steps
    for (let i = 0; i < 4; i++) { const g = hum(200 + i * 230, G + (i % 2) * 20, 0.7, P_(CAST.son(i % 3), { focus: i === 1 || i === 2 ? 'sa' + i : undefined, key: 'sa' + i, eyes: 'closed', mouth: 'smile', arms: ['hold', 'hold'], hat: 'halo', cloth: { type: 'robe', color: ['#f2ece0', '#e8d8f8', '#d8ecf8', '#f8e8d0'][i], belt: '#e8c14a' } })); void g; }
    sparkRing(540, 820, 360, 10, 20);
  }
  sign('SANTOS', '= DIA DE TODOS OS SANTOS', lt, 0.05, { w: 680 });
  void sh;
});
// ---------------------------------------------------------------- 19 NASCIMENTO: born on Christmas: night, star, manger, snow
scene('natal', { z1: 0.95, z2: 1.2, ty: 880 }, (p, lt) => {
  svSky('night');
  svCached('reis-night', -400, 300, W + 800, 1100, () => { const R = RNG('rn'); let x = -400; while (x < W + 400) { const w = R.r(300, 420); svHouse(x, 1150, w, R.r(430, 540), { night: true, chimney: false }); x += w + 30; } });
  svCobbles(1150, { c1: '#6a6070', c2: '#4e4656' });
  svStarBig(540, 440, 80, lt);
  svManger(540, G - 80, 1.1);
  cbBaby(540, G - 200, 1.0, { blanket: '#fff6e0', eyes: 'closed', mouth: 'smile', focus: 'baby' });
  hum(250, G + 20, 0.85, P_(CAST.mother, { eyes: 'happy', mouth: 'smile', arms: ['hold', 'hold'], hat: 'kerchief', hatC: '#2f6fb3' }));
  hum(840, G + 20, 0.9, P_(CAST.father(1), { eyes: 'happy', mouth: 'grin', arms: ['hip', 'wave'] }));
  const R = RNG('snow'); for (let i = 0; i < 40; i++) { const sx = mod(R.r(0, 1400) + Math.sin(lt + i) * 30, 1400) - 160, sy = mod(R.r(0, 1600) + lt * 120, 1600) - 100; cbFlake(sx, sy, R.r(6, 12)); }
  label('25 DE DEZEMBRO', 540, 1180, 50, inK(lt, cue(p, 'Natal') - 0.1), '#e0403a', '#fff', -0.04);
  sign('NASCIMENTO', '= NATAL', lt, 0.05, { w: 640 });
});
// ---------------------------------------------------------------- 20 "E os grandes?": the camera pulls back over a square with three huge signs
scene('grandes', { z1: 0.9, z2: 1.0, ty: 880 }, (p, lt) => {
  setVillage(lt, { seed: 'gr' });
  const names = ['RODRIGUES', 'FERNANDES', 'GONÇALVES'];
  names.forEach((n, i) => { const k = inK(lt, 0.1 + i * 0.15, 0.3); svPostSign(200 + i * 340, G + 40 + (i % 2) * 30, n, null, k, { post: 560 - (i % 2) * 40, w: 330, seed: i }); });
  for (let i = 0; i < 8; i++) svCrowdDot(80 + i * 130, G + 140 + (i % 2) * 30, 0.9, i);
  focusAt(540, 900, 260, 'signs');
  fx(() => bigText('E OS GRANDES?', 540, 560, 100, inK(lt, 0.0, 0.25), { color: CB.yellow, rot: -0.04 }));
});
// ---------------------------------------------------------------- 21-23 X: filho de Y — father and son side by side, the son points at dad, an arrow
function fatherSon(p, lt, i, name, dad) {
  const S = p.setup, sh = TT - p.st;
  setVillage(lt, { seed: 'fs' + i });
  const tf = cue(p, 'filho');
  const gd = hum(S === 2 ? 640 : 380, G, 1.0, P_(CAST.father(i), { focus: 'f' + i, key: 'f' + i, eyes: 'happy', mouth: 'grin', arms: ['hip', 'wave'] }));
  const gs = hum(S === 2 ? 340 : 700, G + 20, 0.68, P_(CAST.son(i), { focus: 's' + i, key: 's' + i, eyes: 'happy', mouth: 'grin', arms: S === 2 ? ['hip', 'point'] : ['point', 'hip'], flip: false, jump: hop(lt, 2, 30) }));
  // name tags over their heads
  fx(() => { const k = inK(lt, tf - 0.1, 0.3); if (k <= 0) return; });
  label(dad.toUpperCase(), gd.head[0], gd.head[1] - gd.r * 2.1, 46, inK(lt, cue(p, dad) - 0.15), '#ffd23f', CB.line, -0.04);
  label('FILHO', gs.head[0], gs.head[1] - gs.r * 2.2, 40, inK(lt, tf - 0.1), '#fffaf0', CB.line, 0.05);
  // the arrow son → father
  const ak = EZ.o3(clamp((lt - tf) / 0.4)); if (ak > 0) { const [x0, y0] = gs.head, [x1, y1] = gd.head; const mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 220; ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = '#ff9f2e'; ctx.lineCap = 'round'; ctx.setLineDash([24, 16]); ctx.beginPath(); ctx.moveTo(x0, y0 - gs.r * 1.3);
    const steps = 20; for (let k = 1; k <= steps * ak; k++) { const t = k / steps; ctx.lineTo((1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * x1, (1 - t) * (1 - t) * (y0 - gs.r * 1.3) + 2 * (1 - t) * t * my + t * t * (y1 - gd.r * 1.3)); } ctx.stroke(); ctx.restore();
    if (ak >= 1) cbHeart(x1 + (x1 > x0 ? -40 : 40), y1 - gd.r * 1.4, 26, '#ff5f7f'); }
  sign(name, '= FILHO DE ' + dad.toUpperCase(), lt, 0.05, { w: 620 });
  void sh;
}
scene('rodrigues', { z1: 0.95, z2: 1.2, ty: 880 }, (p, lt) => fatherSon(p, lt, 0, 'RODRIGUES', 'Rodrigo'));
scene('fernandes', { z1: 0.95, z2: 1.2, ty: 880 }, (p, lt) => fatherSon(p, lt, 1, 'FERNANDES', 'Fernando'));
scene('goncalves', { z1: 0.95, z2: 1.2, ty: 880 }, (p, lt) => fatherSon(p, lt, 2, 'GONÇALVES', 'Gonçalo'));
// ---------------------------------------------------------------- 24 "Esse -es no final queria dizer filho de": the endings light up, the stamp
scene('es', { z1: 1.0, z2: 1.15, ty: 900 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setVillage(lt, { seed: 'es' });
  ctx.save(); ctx.fillStyle = 'rgba(30,20,15,0.35)'; ctx.fillRect(-700, -700, W + 1400, H + 1400); ctx.restore();
  if (S === 1) {
    const names = [['RODRIGU', 'ES'], ['FERNAND', 'ES'], ['GONÇALV', 'ES']];
    names.forEach(([a, b], i) => { const y = 760 + i * 210, k = inK(lt, 0.05 + i * 0.12, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, y); ctx.scale(k, k);
      cbShape(cbP.rr(-400, -80, 800, 160, 24), '#7a4a2c', { bb: [-80, 80], shade: 8 });
      ctx.font = `100px Lilita, ${CB.font}`; ctx.textAlign = 'left'; ctx.lineJoin = 'round'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width, x0 = -(wa + wb) / 2;
      ctx.lineWidth = 12; ctx.strokeStyle = '#3a2214'; ctx.strokeText(a, x0, 36); ctx.fillStyle = '#ffe7a8'; ctx.fillText(a, x0, 36);
      const hl = lt > cue(p, 'es') - 0.1; const bump = hl ? 1 + 0.2 * Math.exp(-(lt - cue(p, 'es')) * 6) : 1;
      ctx.save(); ctx.translate(x0 + wa + wb / 2, 0); ctx.scale(bump, bump); ctx.textAlign = 'center'; ctx.strokeText(b, 0, 36); ctx.fillStyle = hl ? '#ff9f2e' : '#ffe7a8'; ctx.fillText(b, 0, 36); ctx.restore();
      if (hl) { ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = '#ff9f2e'; ctx.beginPath(); ctx.ellipse(x0 + wa + wb / 2, 0, wb * 0.75, 70, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
      ctx.restore(); });
    focusAt(540, 970, 280, 'names');
  } else {
    const td = TT - p.st;
    svBigSuffix(540, 980, inK(td, 0.1, 0.25));
    focusAt(540, 980, 260, 'suffix');
    if (td > 0.1 && td < 0.3) fx(() => { ctx.save(); ctx.fillStyle = `rgba(255,255,255,${0.5 * (1 - (td - 0.1) / 0.2)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); });
    sparkRing(540, 980, 420, 10, 22);
  }
  void sh;
});
// ---------------------------------------------------------------- 25 "Então milhões de brasileiros são só filho de alguém": a huge crowd, a counter
scene('milhoes', { z1: 0.95, z2: 1.15, ty: 900 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setVillage(lt, { seed: 'mi' });
  const rows = 6;
  for (let r = 0; r < rows; r++) { const y = 1150 + r * 70, s = 0.5 + r * 0.12; for (let i = 0; i < 9; i++) { const x = -40 + i * 140 + (r % 2) * 70; svCrowdDot(x, y + hop(lt + i * 0.3 + r, 1.6, 12), s, i + r * 3); } }
  focusAt(540, 1000, 260, 'crowd');
  fx(() => { const k = inK(lt, 0.05, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 640); ctx.scale(k, k); ctx.rotate(-0.03); cbShape(cbP.rr(-330, -110, 660, 220, 36), '#fffaf0', { bb: [-110, 110], shade: 8, lw: 7 }); cbText('MILHÕES', 0, 30, 110, { color: '#ff9f2e', stroke: 12 }); cbText('de "filho de alguém"', 0, 86, 34, { color: '#6a5a50', stroke: 0 }); ctx.restore(); });
  if (S >= 2) cbConfetti('mi' + S, 30, -100);
  void sh;
});
// ---------------------------------------------------------------- 26 "E outros milhões… moram no mato": back to the Silva family in the woods
scene('mato', { z1: 0.95, z2: 1.2, ty: 840 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setForest(lt);
  const tm = cue(p, 'mato');
  if (S === 1) {
    svBush(540, G + 120, 2.0, '#3f7f2c', 'end');
    const pop = EZ.back(clamp((lt - 0.3) / 0.35));
    const gd = hum(330, G + 40 + (1 - pop) * 500, 0.9, P_(CAST.silvaDad, { focus: 'sd', eyes: 'happy', mouth: 'grin', arms: ['wave', 'up'] }));
    const gm = hum(560, G + 40 + (1 - EZ.back(clamp((lt - 0.45) / 0.35))) * 500, 0.85, P_(CAST.silvaMom, { focus: 'sm', eyes: 'happy', mouth: 'smile', arms: ['up', 'wave'] }));
    const gk = hum(770, G + 40 + (1 - EZ.back(clamp((lt - 0.6) / 0.35))) * 500, 0.62, P_(CAST.silvaKid, { focus: 'sk', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'] }));
    leafOnHead(gd); leafOnHead(gm, '#8fc44a', -0.4); leafOnHead(gk);
    svBush(540, G + 260, 2.4, '#356a26', 'end2');
    leafBurst(540, G - 300, lt, 0.35, 18);
  } else {
    const gk = hum(540, G + 40, 1.0, P_(CAST.silvaDad, { focus: 'sd', eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'] }));
    leafOnHead(gk); svBird(gk.head[0] - 30, gk.head[1] - gk.r * 1.25 + Math.sin(lt * 4) * 4, 0.8, lt);
    for (const fx2 of [160, 920]) svFern(fx2, G + 80, 1.4, fx2);
  }
  svForeground('mato');
  sign('SILVA', '= SELVA', lt, -1);
  if (lt > tm - 0.1) fx(() => bigText('DO MATO!', 540, 760, 110, inK(lt, tm - 0.1, 0.25), { color: '#9be37a', rot: -0.05 }));
  void sh;
});
