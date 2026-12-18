// SCENES — "Was dein Nachname bedeutet" (see the header further down)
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
//  SCENES — "Was dein Nachname bedeutet" (DE). One function per action (a surname); p.setup (1..n) changes
//  the composition of each ~1.1 s shot inside the action, so consecutive shots never look the same. Every surname
//  has its carved wooden sign hanging from chains at the top (svHangSign) and drawn in the world when it fits.
// =====================================================================
const G = SV_GROUND;
const sign = (name, sub, lt, t0, o = {}) => cbDefer(() => svHangSign(540 + (o.dx || 0), o.y ?? 300, name, sub, inK(lt, t0, 0.4), { seed: name.length, ...o }));
const fx = (fn) => cbDefer(fn);   // screen-space effect
const hitK = (lt, t0, d = 0.25) => (lt > t0 && lt < t0 + d ? 1 - (lt - t0) / d : 0);
const forearmAng = (A) => Math.atan2(A.hy - A.ey, A.hx - A.ex) + Math.PI / 2;
// ---- the cast (taller, medieval clothes) — German village
const CAST = {
  mueller: { skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.brown }, beard: CB.hair.brown, cloth: { type: 'tunic', color: '#c8b48a', trim: '#7a5a3a', apron: '#f4efe2', pouch: true }, hat: 'cap', hatC: '#f4efe2', pants: '#6b5440', key: 'mu' },
  muellerin: { skin: CB.skin.light, hair: { style: 'long', color: CB.hair.blond }, cloth: { type: 'dress', color: '#3f6fa8', apron: '#f2e6c8', trim: '#f2e6c8', belt: '#8a5a36' }, hat: 'kerchief', hatC: '#d84a5a', key: 'mm' },
  muellerKid: { skin: CB.skin.light, hair: { style: 'curly', color: CB.hair.auburn }, cloth: { type: 'tunic', color: '#e0a42a', trim: '#3f6fa8' }, pants: '#5a4a3a', key: 'mk' },
  smith: { skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'tunic', color: '#8a6a4a', sleeve: CB.skin.tan, apron: '#5a3a26', apronBib: true, trim: false }, pants: '#4a3a30', key: 'smith' },
  guard: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.blond }, beard: CB.hair.blond, cloth: { type: 'tunic', color: '#3f6b3a', hood: '#2f5a2f', trim: '#c8a24a', pouch: true }, hat: 'cap', hatC: '#2f5a2f', pants: '#5a4a32', key: 'guard' },
  graf: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.grey }, beard: CB.hair.grey, cloth: { type: 'tunic', color: '#6a3aa8', trim: '#e8c14a', cape: '#c4302a' }, hat: 'cap', hatC: '#2f2f5a', pants: '#e8e0d0', boots: '#2b2b30', key: 'graf' },
  fuchs: { skin: CB.skin.light, hair: { style: 'bun', color: CB.hair.auburn }, cloth: { type: 'dress', color: '#e8782a', apron: '#fff4e8', trim: '#fff4e8' }, hat: 'fox', key: 'fu' },
  fuchsKid: { skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.auburn }, cloth: { type: 'tunic', color: '#ffb36a', trim: '#ffffff' }, hat: 'fox', key: 'fuk' },
  hahn: { skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.brown }, beard: CB.hair.brown, cloth: { type: 'tunic', color: '#c4553a', trim: '#e8c14a' }, hat: 'comb', key: 'ha' },
  vogel: { skin: CB.skin.light, hair: { style: 'long', color: CB.hair.brown }, cloth: { type: 'dress', color: '#5bc0ff', apron: '#ffffff', trim: '#ffffff' }, hat: 'nest', key: 'vo' },
  scribe: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.grey }, glasses: true, cloth: { type: 'robe', color: '#3a4a7a', trim: '#e8c14a', belt: '#2b2b30' }, key: 'scribe' },
  bachFam: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.blond }, cloth: { type: 'tunic', color: '#2f6fb3', trim: '#ffffff' }, hat: 'straw', pants: '#5a4a3a', key: 'bf' },
  bachKid: { skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.blond }, cloth: { type: 'tunic', color: '#9be37a', trim: '#3f8f5a' }, pants: '#5a4a3a', key: 'bk' },
  jsbach: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.grey }, cloth: { type: 'robe', color: '#2b2b3a', trim: '#e8c14a', belt: false }, hat: 'wig', key: 'jsb' },
  zimmer: { skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.auburn }, beard: CB.hair.auburn, cloth: { type: 'tunic', color: '#2b2b30', trim: '#e8c14a', sleeve: '#f4efe2' }, hat: 'straw', hatC: '#2b2b30', pants: '#2b2b30', key: 'zim' },
  koenig: { skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.brown }, cloth: { type: 'tunic', color: '#6a3aa8', trim: '#e8c14a', cape: '#c4302a' }, hat: 'paper', pants: '#5a4a3a', key: 'kg' },
  schuetze: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.blond }, beard: CB.hair.blond, cloth: { type: 'tunic', color: '#2f6a3a', trim: '#e8c14a', sash: '#ffffff' }, hat: 'tricorn', hatC: '#2f4a2f', pants: '#e8e0d0', boots: '#2b2b30', key: 'sch' },
  herrmann: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.blond }, beard: CB.hair.blond, cloth: { type: 'tunic', color: '#4f8a3a', trim: '#e0a42a' }, pants: '#6b5440', key: 'her' },
  krieger: { skin: CB.skin.light, hair: { style: 'long', color: CB.hair.blond }, beard: CB.hair.blond, cloth: { type: 'tunic', color: '#7a5a3a', trim: '#c8a24a', cape: '#3f6b3a', belt: '#5a3a26' }, hat: 'wings', pants: '#5a4a3a', key: 'krg' },
  germane: (i) => ({ skin: [CB.skin.light, CB.skin.tan, CB.skin.light][i % 3], hair: { style: ['long', 'messy', 'short'][i % 3], color: [CB.hair.blond, CB.hair.auburn, CB.hair.brown][i % 3] }, beard: [CB.hair.blond, CB.hair.auburn, CB.hair.brown][i % 3], cloth: { type: 'tunic', color: ['#6a5a3a', '#4a5a3a', '#7a4a3a'][i % 3], trim: '#c8a24a', cape: ['#2f5a2f', '#5a3a26', '#3a4a6a'][i % 3] }, pants: '#5a4a3a', key: 'ger' + i }),
  roman: (i) => ({ skin: [CB.skin.tan, CB.skin.light, CB.skin.brown][i % 3], hair: { style: 'short', color: CB.hair.black }, cloth: { type: 'armor', under: '#b8323a', cape: '#a8282f', belt: '#5a3a26' }, hat: 'helmet', pants: '#b8323a', boots: '#7a4a2c', key: 'rom' + i }),
  wolf: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'tunic', color: '#4a5a7a', trim: '#c8c0b0', hood: '#5d5f66' }, hat: 'wolf', pants: '#4a3a30', key: 'wolf' },
  wolfKid: { skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.black }, cloth: { type: 'tunic', color: '#7a9ac8', trim: '#c8c0b0' }, hat: 'wolf', pants: '#4a3a30', key: 'wolfk' },
  mother: { skin: CB.skin.light, hair: { style: 'bun', color: CB.hair.blond }, cloth: { type: 'dress', color: '#3f8f5a', apron: '#f2e6c8', trim: '#e8c14a' }, hat: 'kerchief', hatC: '#e8c14a', key: 'mae' },
  mother2: { skin: CB.skin.tan, hair: { style: 'long', color: CB.hair.brown }, cloth: { type: 'dress', color: '#8a5aa8', apron: '#f2e6c8', trim: '#e8c14a' }, key: 'mae2' },
  meyer: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.brown }, beard: CB.hair.brown, glasses: true, cloth: { type: 'tunic', color: '#3a4a7a', trim: '#e8c14a', belt: '#5a3a26', pouch: true }, hat: 'cap', hatC: '#5a3a26', pants: '#5a4a3a', key: 'mey' },
  weber: { skin: CB.skin.light, hair: { style: 'bun', color: CB.hair.auburn }, cloth: { type: 'dress', color: '#d23a33', apron: '#f2e6c8', trim: '#2f6fb3' }, key: 'web' },
  father: (i) => [{ skin: CB.skin.light, hair: { style: 'short', color: CB.hair.blond }, beard: CB.hair.blond, cloth: { type: 'tunic', color: '#2f6fb3', trim: '#ffffff' }, hat: 'cap', hatC: '#2b3a5a', key: 'han' },
    { skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.auburn }, beard: CB.hair.auburn, cloth: { type: 'tunic', color: '#c4553a', trim: '#e8c14a' }, key: 'jan' },
    { skin: CB.skin.light, hair: { style: 'curly', color: CB.hair.brown }, beard: CB.hair.brown, cloth: { type: 'tunic', color: '#3f8f5a', trim: '#e0a42a' }, hat: 'straw', key: 'pet' }][i],
  son: (i) => [{ skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.blond }, cloth: { type: 'tunic', color: '#7fc0ff', trim: '#ffffff' }, key: 'hans' },
    { skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.auburn }, cloth: { type: 'tunic', color: '#e8a04a', trim: '#c4553a' }, key: 'jans' },
    { skin: CB.skin.light, hair: { style: 'curly', color: CB.hair.brown }, cloth: { type: 'tunic', color: '#9be37a', trim: '#3f8f5a' }, key: 'pets' }][i],
};
const P_ = (base, o = {}) => ({ ...base, ...o, cloth: { ...base.cloth, ...(o.cloth || {}) } });

// ---------------------------------------------------------------- shared helpers kept from the Brazilian piece
function leafOnHead(g, c = '#6fb43a', rot = 0.4) { const [hx, hy] = g.head; ctx.save(); ctx.translate(hx + g.r * 0.4, hy - g.r * 0.95); ctx.rotate(rot); cbShape(cbP.ell(0, 0, g.r * 0.32, g.r * 0.14), c, { flat: true, shade: 0, lw: 3 }); cbLine([[-g.r * 0.3, 0], [g.r * 0.3, 0]], { w: 2.5, c: '#3f7f2c' }); ctx.restore(); }
function smithAt(x, y, s, lt, o = {}) {
  const rate = o.rate || 2.6, u = mod(lt * rate, 1), down = u > 0.62, a = down ? lerp(2.9, 0.55, EZ.i3((u - 0.62) / 0.38)) : lerp(0.55, 2.9, EZ.o3(u / 0.62));
  const g = hum(x, y, s, P_(CAST.smith, { focus: 'smith', eyes: o.eyes || 'open', mouth: o.mouth || (down ? 'grin' : 'flat'), brows: 0.6, arms: ['hold', [a, -0.25]], red: 0.15,
    hold: (hx, hy, A) => svHammer(hx, hy, forearmAng(A), 0.9), holdL: (hx, hy) => { cbLine([[hx, hy], [hx + 150, hy + 90]], { w: 10, c: '#3a3a40' }); } }));
  return { g, hitT: Math.floor(lt * rate) / rate };
}
function svSunMoon(x, y, lt) { const a = lt * 2.2; ctx.save(); ctx.translate(x, y); ctx.rotate(a); cbShape(cbP.ell(0, -90, 40, 40), '#ffd23f', { bb: [-130, -50], shade: 5 }); cbShape(cbP.ell(0, 90, 34, 34), '#e8e4f8', { bb: [56, 124], shade: 5 }); ctx.restore(); }
function setHill(lt, o = {}) {
  svSky('day'); cbClouds(-100 + mod(lt * 20, 200), 150, 560, 120, 'mc');
  svCached('hill-far', -500, 300, W + 1000, 1100, () => { svHills(760); for (let i = 0; i < 7; i++) svTree(-300 + i * 260, 1150, 0.55, 'hf' + i, ['#3f7f3a', '#4f8f3f'][i % 2]); });
  const g = ctx.createLinearGradient(0, 1150, 0, H); g.addColorStop(0, '#8fbf58'); g.addColorStop(1, '#6a9a3e'); ctx.fillStyle = g; ctx.fillRect(-700, 1150, W + 1400, H + 300); cbLine([[-700, 1150], [W + 700, 1150]], { w: 5 });
  const R = RNG('grs' + (o.seed || '')); for (let i = 0; i < 30; i++) { const x = R.r(-500, W + 500), y = R.r(1180, H + 100); cbLine([[x, y], [x - 6, y - 26]], { w: 4, c: '#5f8f34' }); cbLine([[x + 8, y], [x + 12, y - 22]], { w: 4, c: '#5f8f34' }); }
}
// a dark German forest (the Teutoburg forest): fir trees, mist
function svFir(x, y, s, c = '#2f5a3a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-18, -120, 36, 120, 6), '#5a3a26', { flat: true, shade: 0, lw: 4 }); for (let k = 0; k < 4; k++) cbShape(cbP.poly([[-170 + k * 30, -100 - k * 150], [0, -330 - k * 150], [170 - k * 30, -100 - k * 150]]), c, { bb: [-330 - k * 150, -100 - k * 150], shade: 6, lw: 4 }); ctx.restore(); }
function setDarkForest(lt) {
  svSky('mist');
  svCached('fir-back', -500, -300, W + 1000, 1600, () => { for (let i = 0; i < 9; i++) svFir(-420 + i * 230, 1120 + (i % 2) * 30, 0.95, ['#2f5a3a', '#294f33', '#33603f'][i % 3]); });
  const fg = ctx.createLinearGradient(0, 1150, 0, H); fg.addColorStop(0, '#4e6e3a'); fg.addColorStop(1, '#3a5028'); ctx.fillStyle = fg; ctx.fillRect(-700, 1150, W + 1400, H + 400); cbLine([[-700, 1150], [W + 700, 1150]], { w: 5 });
  ctx.save(); for (let i = 0; i < 4; i++) { ctx.globalAlpha = 0.25; cbShape(cbP.ell(mod(i * 400 + lt * 40, 1800) - 400, 1150 + i * 40, 420, 60), '#e6eef0', { flat: true, shade: 0, line: false }); } ctx.restore();
}
function setMillYard(lt, o = {}) {
  setVillage(lt, { seed: o.seed || 'mill' });
  svRiver(1240, 140, lt, 0);
}

// ---------------------------------------------------------------- 1 MÜLLER (hook): the family that stood all day in the mill
scene('mueller', { z1: 0.95, z2: 1.3, ty: 840, closeKey: 'mu' }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setVillage(lt, { seed: 'mu' });
  if (S === 1) {
    svMill(60, G - 60, 0.95, lt);
    const pop = EZ.back(clamp((sh - 0.05) / 0.35));
    const g = hum(300, G + 30 + (1 - pop) * 60, 0.95, P_(CAST.mueller, { focus: 'mu', eyes: 'happy', mouth: 'grin', arms: ['wave', 'hold'], hold: (hx, hy) => svSack(hx + 20, hy + 120, 0.6) }));
    flourOn(g, 0.5, 'a');
    flourPuff(300, G - 300, sh, 0.1, 9, 260);
  } else if (S === 2) {
    svMill(-260, G - 60, 1.0, lt);
    const gm = hum(560, G + 10, 0.95, P_(CAST.muellerin, { focus: 'mm', eyes: 'happy', mouth: 'smile', arms: ['hold', 'wave'], hold: (hx, hy) => svSack(hx + 10, hy + 100, 0.5, null) }));
    const gk = hum(820, G + 20, 0.66, P_(CAST.muellerKid, { focus: 'mk', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'], jump: hop(sh, 2, 40) }));
    flourOn(gm, 0.6, 'b'); flourOn(gk, 0.6, 'c');
  } else {
    svMill(-420, G - 60, 1.05, lt, { fast: true });
    const gd = hum(560, G + 30, 1.0, P_(CAST.mueller, { focus: 'mu', eyes: 'happy', mouth: 'grin', arms: ['hip', 'point'] }));
    flourOn(gd, 0.8, 'd');
    for (let i = 0; i < 3; i++) svSack(820 + i * 90, G + 60, 0.55 - i * 0.05, i ? null : 'MEHL', { rot: (i - 1) * 0.08 });
  }
  svFallingFlour(lt, 0.5);
  sign('MÜLLER', '= MÜHLE', lt, cue(p, 'Müller') - 0.1);
});
// ---------------------------------------------------------------- 2 "Von oben bis unten voller Mehl": a sack bursts over the family
scene('mehl', { z1: 0.95, z2: 1.25, ty: 860, closeKey: 'mu' }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  // inside the mill: wooden beams, millstones
  svCached('millin', -400, -400, W + 800, 2800, () => {
    cbShape(cbP.rr(-400, -400, W + 800, 1600, 0), '#c8a882', { flat: true, shade: 0, line: false });
    ctx.save(); ctx.strokeStyle = 'rgba(80,50,30,0.35)'; ctx.lineWidth = 5; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.moveTo(-400 + i * 120, 100); ctx.lineTo(-400 + i * 120, 1200); ctx.stroke(); } ctx.restore();
    for (const by of [300, 640]) cbShape(cbP.rr(-400, by, W + 800, 46, 0), '#6b4430', { flat: true, shade: 0, lw: 4 });
    cbShape(cbP.rr(-400, 1150, W + 800, 1200, 0), '#9a7a5a', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.ell(860, 1080, 190, 60), '#b9b2a6', { bb: [1020, 1140], shade: 8 }); cbShape(cbP.rr(670, 1080, 380, 70, 10), '#a8a196', { flat: true, shade: 0, lw: 4 });
  });
  const tb = cue(p, 'oben') - 0.05, burst = lt > tb;
  const gd = hum(S === 2 ? 540 : 380, G, S === 2 ? 1.05 : 0.95, P_(CAST.mueller, { focus: 'mu', eyes: burst ? 'closed' : 'open', mouth: burst ? 'o' : 'smile', arms: burst ? ['up', 'up'] : ['hip', 'wave'] }));
  let gk = null; if (S !== 2) gk = hum(720, G + 20, 0.66, P_(CAST.muellerKid, { focus: 'mk', eyes: burst ? 'closed' : 'happy', mouth: burst ? 'o' : 'grin', arms: ['cheer', 'cheer'] }));
  // the sack swinging on a rope above, then the flour rains
  const sx = gd.head[0] + 60; cbLine([[sx, 100], [sx, gd.head[1] - 520]], { w: 6, c: '#8a6a4a' });
  if (!burst) svSack(sx, gd.head[1] - 300 + Math.sin(lt * 6) * 8, 0.7, 'MEHL', { rot: Math.sin(lt * 3) * 0.1 });
  else { flourPuff(sx, gd.head[1] - 360, lt, tb, 14, 420, 1.2); const amt = clamp((lt - tb) / 0.4); flourOn(gd, 1.6 * amt + 0.1, 'm1'); if (gk) flourOn(gk, 1.6 * amt + 0.1, 'm2'); }
  svFallingFlour(lt, burst ? 1 : 0.4);
  if (lt > cue(p, 'Mehl') - 0.1) fx(() => bigText('VOLLER MEHL!', 540 + shake(lt, cue(p, 'Mehl'), 6), 720, 100, inK(lt, cue(p, 'Mehl') - 0.1, 0.2), { color: '#fff', rot: -0.04 }));
  sign('MÜLLER', null, lt, -1);
  void sh;
});
// ---------------------------------------------------------------- 3 SCHMIDT: the smith hammers the glowing iron, from early till late
scene('schmidt', { z1: 0.95, z2: 1.3, ty: 840, closeKey: 'smith' }, (p, lt) => {
  const S = p.setup;
  svCached('smithy', -400, -400, W + 800, 2800, () => {
    cbShape(cbP.rr(-400, -400, W + 800, 1600, 0), '#a89a88', { flat: true, shade: 0, line: false });
    const R = RNG('sw'); ctx.save(); ctx.strokeStyle = 'rgba(60,45,35,0.35)'; ctx.lineWidth = 4; for (let r = -5; r < 12; r++) for (let c = -2; c < 10; c++) { ctx.beginPath(); ctx.roundRect(c * 150 + (r % 2) * 75 + R.n(8), 120 + r * 90, 140, 82, 14); ctx.stroke(); } ctx.restore();
    for (let i = 0; i < 6; i++) { const tx = 640 + i * 70; cbLine([[tx, 360], [tx, 520 + (i % 2) * 40]], { w: 10, c: '#4a4e57' }); }
    cbShape(cbP.rr(-400, 1150, W + 800, 1200, 0), '#6a5a4a', { flat: true, shade: 0, lw: 5 });
  });
  svForge(200, 1160, lt);
  smithAt(S === 2 ? 470 : 520, G, S === 2 ? 1.05 : 0.95, lt);
  svAnvil(760, G - 10, 1.0);
  const rate = 2.6;
  svHotIron(790, G - 250, 200, 0.9);
  svSparks(780, G - 255, lt, Math.floor(lt * rate) / rate, 16, 1);
  cbGlow(200, 950, 500, '#ff8a2a', 0.3 + 0.1 * Math.sin(lt * 9));
  sign('SCHMIDT', '= SCHMIED', lt, cue(p, 'Schmidt') - 0.1);
  if (S >= 2) { label('VON FRÜH BIS SPÄT', 540, 1230, 54, inK(lt, cue(p, 'früh') - 0.1), '#ffd23f', CB.line, -0.04); svSunMoon(900, 720, lt); }
});
// ---------------------------------------------------------------- 4 WMF: every hit, a pan / pot / knife pops out; the boxed set; the hammer
scene('wmf', { z1: 0.95, z2: 1.25, ty: 840, closeKey: 'smith' }, (p, lt) => {
  const S = p.setup;
  svCached('smithy2', -400, -400, W + 800, 2800, () => {
    cbShape(cbP.rr(-400, -400, W + 800, 1600, 0), '#b8a690', { flat: true, shade: 0, line: false });
    ctx.save(); ctx.strokeStyle = 'rgba(60,45,35,0.3)'; ctx.lineWidth = 4; for (let r = -5; r < 12; r++) for (let c = -2; c < 10; c++) { ctx.beginPath(); ctx.roundRect(c * 150 + (r % 2) * 75, 120 + r * 90, 140, 82, 14); ctx.stroke(); } ctx.restore();
    cbShape(cbP.rr(-400, 1150, W + 800, 1200, 0), '#6a5a4a', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.rr(-60, 760, 1200, 36, 8), '#8a5a36', { bb: [760, 796], shade: 5 });
  });
  const rate = 2.6, n = Math.min(7, Math.floor(lt * rate));
  for (let i = 0; i < n; i++) { const x = 40 + i * 150, age = lt - (i + 1) / rate, k = EZ.back(clamp(age / 0.3)); ctx.save(); ctx.translate(x, 760); ctx.scale(k, k);
    if (i % 3 === 0) svPan(0, -60, 0.45, -0.2); else if (i % 3 === 1) svPot(0, -40, 0.42); else svKnife(0, -10, 0.55, 0.15); ctx.restore(); }
  const tw = cue(p, 'WMF'), th = cue(p, 'Hammer');
  if (S === 1 && lt < tw + 0.6) { smithAt(520, G, 0.95, lt); svAnvil(780, G - 10, 1.0); svHotIron(810, G - 250, 180, 0.8); svSparks(800, G - 255, lt, Math.floor(lt * rate) / rate, 14, 2);
    const u = mod(lt * rate, 1); svPan(820 - u * 600, G - 300 - Math.sin(u * Math.PI) * 400, 0.5, u * 6); }
  else if (lt < th - 0.1) { svBrandBox(540, G - 60, inK(lt, tw - 0.15, 0.35), lt); focusAt(540, G - 260, 170, 'box'); sparkRing(540, G - 200, 300, 8, 22);
    hum(200, G + 40, 0.8, P_(CAST.smith, { eyes: 'happy', mouth: 'grin', arms: ['hip', 'point'] })); }
  else { const big = lt > th; smithAt(500, G, 1.0, lt, { rate: 2.0, mouth: big ? 'shout' : 'grin', eyes: big ? 'wide' : 'open' }); svAnvil(770, G - 10, 1.05); svHotIron(800, G - 255, 200, 1);
    svSparks(790, G - 260, lt, th, 24, 3); if (big) fx(() => bigText('PÄNG!', 760 + shake(lt, th, 10), 820, 130, inK(lt, th - 0.02, 0.2), { color: '#ff9f2e', rot: 0.08 }));
    flashOver(lt, th, 0.18, 0.5, '255,200,120'); }
  sign('SCHMIDT', null, lt, -1);
});
// ---------------------------------------------------------------- 5 JÄGER: all day in the forest after wild boars for the count's hunt
scene('jaeger', { z1: 0.95, z2: 1.25, ty: 840, closeKey: 'guard' }, (p, lt) => {
  const S = p.setup;
  const tg = cue(p, 'Graf');
  if (lt > tg - 0.1 && S >= 2) {
    setHill(lt, { seed: 'gf' });
    const g = hum(540, G, 1.0, P_(CAST.graf, { focus: 'graf', eyes: 'closed', mouth: 'o', red: 0.3, arms: ['hip', [2.2, -1.9]], hold: (hx, hy) => svHorn(hx - 30, hy + 20, 0.9) }));
    for (let i = 0; i < 3; i++) { const u = mod(lt * 1.5 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.lineWidth = 7; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(g.head[0] + 200, g.head[1] - 60, 40 + u * 160, -0.7, 0.7); ctx.stroke(); ctx.restore(); }
    cbNotes(g.head[0] + 260, g.head[1] - 100, lt, 4, '#ffd23f');
    label('DER GRAF', 540, 1230, 56, inK(lt, tg - 0.1), '#6a3aa8', '#fff', -0.04);
  } else {
    setDarkForest(lt);
    if (S === 1) {
      const g = hum(540, G, 1.0, P_(CAST.guard, { focus: 'guard', eyes: 'open', mouth: 'smile', arms: ['hip', [0.5, -0.6]], brows: -0.3, hold: (hx, hy) => svSpear(hx, hy + 40, 0.05, 1.1) }));
      svHorn(g.head[0] - 220, G - 420, 0.8);
    } else {
      const run = lt * 260;
      svBoar(880 + Math.sin(lt * 3) * 20, G - 10, 0.8, lt, { run: true });
      hum(380, G, 0.92, P_(CAST.guard, { focus: 'guard', eyes: 'open', mouth: 'grin', arms: ['swing', [1.2, -0.5]], walk: 2.2, run: true, lean: 0.12, hold: (hx, hy) => svSpear(hx, hy, 1.2, 1.0) }));
      for (let i = 0; i < 3; i++) { const x = mod(-run * 1.5 + i * 500, 1600) - 300; svBush(x, G + 160, 1.3, '#3f6f34', 'mf' + i); }
      dustPuff(300, G, mod(lt * 3, 1), 0, 4);
      label('WILDSCHWEIN!', 760, 760, 56, inK(lt, cue(p, 'Wildschweinen') - 0.1), '#5a4638', '#fff', 0.06);
    }
  }
  sign('JÄGER', '= JAGT FÜR DEN GRAFEN', lt, cue(p, 'Jäger') - 0.1, { w: 600 });
});
// ---------------------------------------------------------------- 6 "Und das Wildschwein… lief nicht immer weg": the boar turns, now it chases the hunter
scene('wildschwein', { z1: 0.95, z2: 1.2, ty: 860 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setDarkForest(lt);
  if (S === 1) {
    const turn = lt > cue(p, 'lief') - 0.1;
    svBoar(620, G - 10, 1.0, lt, { flip: turn, angry: turn });
    focusAt(470, G - 300, 160, 'boar');
    if (turn) { fx(() => cbExcl(560, 700, 1.4, lt, cue(p, 'lief'))); for (let i = 0; i < 2; i++) { const u = mod(lt * 2 + i / 2, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(420 - u * 80, G - 140 - u * 60, 20 + u * 20, 14 + u * 10), '#f0ece6', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); } }
    hum(250, G + 30, 0.85, P_(CAST.guard, { eyes: turn ? 'wide' : 'open', mouth: turn ? 'o' : 'smile', arms: turn ? ['up', 'up'] : ['down', 'hold'], hold: (hx, hy) => svSpear(hx, hy, turn ? 0.5 : 0.1, 0.9) }));
  } else {
    hum(560, G + 40, 1.0, P_(CAST.guard, { focus: 'guard', eyes: 'wide', mouth: 'shout', red: 0.4, arms: ['up', 'up'], walk: 2.6, run: true, lean: -0.08 }));
    svBoar(800, G - 20 + Math.abs(Math.sin(lt * 14)) * -10, 0.75, lt, { run: true, angry: true, flip: true });
    cbSweat([560, G - 830], 60, lt); fx(() => bigText('HILFE!', 540 + shake(lt, 0, 6), 620, 110, inK(sh, 0.05, 0.2), { color: '#ff6b5a', rot: -0.05 }));
  }
  sign('JÄGER', null, lt, -1);
});
// ---------------------------------------------------------------- 7-9 FUCHS / HAHN / VOGEL: nicknames from animals
scene('fuchs', { z1: 0.95, z2: 1.2, ty: 860 }, (p, lt) => {
  setVillage(lt, { seed: 'fx' });
  hum(400, G, 0.95, P_(CAST.fuchs, { focus: 'fu', eyes: 'happy', mouth: 'smile', arms: ['hip', 'wave'] }));
  hum(690, G + 20, 0.66, P_(CAST.fuchsKid, { focus: 'fuk', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'], jump: hop(lt, 2.5, 50) }));
  svFox(lerp(-150, 1250, mod(lt * 0.55, 1)), G + 140, 0.8, lt, { run: true });
  sign('FUCHS', '= FUCHS', lt, 0.05);
});
scene('hahn', { z1: 0.95, z2: 1.2, ty: 860 }, (p, lt) => {
  setHill(lt, { seed: 'hn' });
  svCached('fence', -400, 900, W + 800, 500, () => { for (let x = -380; x < W + 400; x += 140) cbShape(cbP.rr(x, 1010, 26, 160, 6), '#a8743f', { bb: [1010, 1170], shade: 3, lw: 4 }); for (const y of [1040, 1110]) cbShape(cbP.rr(-400, y, W + 800, 22, 6), '#b8844a', { flat: true, shade: 0, lw: 4 }); });
  const tc = cue(p, 'Hahn', 0.3), crow = lt > tc - 0.05;
  svRooster(720, G + 30, 1.2, lt, { crow, flip: true });
  hum(330, G, 0.95, P_(CAST.hahn, { focus: 'ha', eyes: crow ? 'closed' : 'happy', mouth: crow ? 'shout' : 'grin', arms: crow ? ['cheer', 'cheer'] : ['hip', 'point'], lean: crow ? -0.06 : 0 }));
  if (crow) fx(() => bigText('KIKERIKI!', 640 + shake(lt, tc, 6), 760, 100, inK(lt, tc - 0.05, 0.2), { color: '#fff', rot: 0.06 }));
  sign('HAHN', '= HAHN', lt, 0.05);
});
scene('vogel', { z1: 0.95, z2: 1.2, ty: 860 }, (p, lt) => {
  setVillage(lt, { seed: 'vg' });
  hum(540, G + 10, 1.0, P_(CAST.vogel, { focus: 'vo', eyes: 'happy', mouth: 'smile', arms: ['wave', 'hold'] }));
  for (let i = 0; i < 4; i++) { const u = mod(lt * 0.5 + i / 4, 1); svBirdC(-100 + u * 1300, 500 + i * 90 + Math.sin(lt * 4 + i) * 30, 0.8, lt + i, ['#5bc0ff', '#ffd23f', '#ff8fa8', '#9be37a'][i], { fly: true }); }
  cbNotes(700, 640, lt, 4, '#2f6fb3');
  sign('VOGEL', '= VOGEL', lt, 0.05);
});
// ---------------------------------------------------------------- 10 "Irgendwer in Deutschland hat Spitznamen verteilt": a scribe stamps nicknames on a grumpy queue
scene('spitznamen', { z1: 0.95, z2: 1.25, ty: 860, closeKey: 'scribe' }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setVillage(lt, { seed: 'ap' });
  cbShape(cbP.poly([[120, 560], [960, 560], [1010, 680], [70, 680]]), '#c4302a', { bb: [560, 680], shade: 6 });
  ctx.save(); ctx.beginPath(); ctx.moveTo(70, 680); ctx.lineTo(1010, 680); ctx.lineTo(960, 560); ctx.lineTo(120, 560); ctx.clip(); for (let i = 0; i < 10; i++) { ctx.fillStyle = '#f6ead0'; ctx.fillRect(100 + i * 100, 540, 50, 160); } ctx.restore();
  const stamps = [0.25, 0.75, 1.25, 1.75, 2.2], si = stamps.filter((t) => lt > t).length, down = Math.max(0, ...stamps.map((t) => hitK(lt, t, 0.2)));
  if (S === 1) {
    hum(360, G - 60, 0.85, P_(CAST.scribe, { focus: 'scribe', eyes: 'happy', mouth: 'grin', arms: ['hold', [down > 0 ? 0.6 : 1.6, -0.9]] }));
    cbShape(cbP.rr(150, G - 360, 560, 340, 14), '#8a5a36', { bb: [G - 360, G - 20], shade: 10 });
    cbShape(cbP.rr(260, G - 390, 220, 40, 4), '#f2e3bd', { flat: true, shade: 0, lw: 4 });
    svStamp(470, G - 370, 0.9, down);
    const names = ['FUCHS', 'HAHN', 'VOGEL', 'HASE', 'KUH'];
    for (let i = 0; i < 3; i++) hum(800 + i * 170, G + 10, 0.8, P_(CAST.father(i), { key: 'q' + i, eyes: 'open', mouth: 'frown', brows: 0.8, red: 0.25, arms: ['cross', 'cross'] }));
    if (si > 0) fx(() => svInkMark(560, 800, names[(si - 1) % names.length], inK(lt, stamps[si - 1], 0.18)));
  } else {
    const g = hum(540, G + 20, 1.05, P_(CAST.father(1), { focus: 'jan', eyes: 'wide', mouth: 'frown', brows: 1, red: 0.5, arms: ['hold', 'hip'],
      holdL: (hx, hy) => { cbShape(cbP.rr(hx - 120, hy - 150, 240, 150, 10), '#f2e3bd', { bb: [hy - 150, hy], shade: 5 }); svInkMark(hx, hy - 75, 'OCHS', 1, '#c4302a', -0.1, 50); } }));
    fx(() => cbExcl(g.head[0] + 140, g.head[1] - 120, 1.2, sh, 0.1));
  }
});
// ---------------------------------------------------------------- 11 BACH: the family who lived by the stream
scene('bach', { z1: 0.95, z2: 1.2, ty: 860 }, (p, lt) => {
  const S = p.setup;
  setHill(lt, { seed: 'bc' });
  svRiver(1250, 200, lt, 0);
  svHouse(-80, 1150, 400, 480, { win: 1 });
  svTree(980, 1160, 0.8, 'bachT');
  if (S === 1) {
    hum(440, G + 80, 0.9, P_(CAST.bachFam, { focus: 'bf', eyes: 'happy', mouth: 'grin', arms: ['wave', 'hold'], hold: (hx, hy) => { cbShape(cbP.rr(hx - 40, hy, 80, 70, 8), '#8a8e96', { bb: [hy, hy + 70], shade: 4, lw: 3.5 }); } }));
    hum(720, G + 100, 0.64, P_(CAST.bachKid, { focus: 'bk', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'point'], jump: hop(lt, 2.2, 30) }));
  } else {
    // splash: the kid jumps into the stream
    const u = clamp((lt - 0.2) / 0.6);
    hum(400, G + 80, 0.9, P_(CAST.bachFam, { focus: 'bf', eyes: u >= 1 ? 'wide' : 'happy', mouth: u >= 1 ? 'o' : 'grin', arms: ['hip', 'point'] }));
    hum(700, G + 100 - Math.sin(u * Math.PI) * 260, 0.64, P_(CAST.bachKid, { focus: 'bk', eyes: 'closed', mouth: 'grin', arms: ['up', 'up'] }));
    if (u >= 1) { for (let i = 0; i < 8; i++) { const a = -Math.PI * (0.1 + i * 0.1), w = clamp((lt - 0.8) / 0.5); ctx.save(); ctx.globalAlpha = 1 - w; cbShape(cbP.ell(700 + Math.cos(a) * 200 * w, G + 40 + Math.sin(a) * 200 * w + w * w * 200, 16, 22), '#9fd4ff', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); }
      fx(() => bigText('PLATSCH!', 700, 760, 100, inK(lt, 0.8, 0.2), { color: '#9fd4ff', rot: 0.05 })); }
  }
  sign('BACH', '= AM BACH', lt, cue(p, 'Bach') - 0.1);
});
// ---------------------------------------------------------------- 12 "Ja, genau der Bach": Johann Sebastian at the organ
scene('bachkomp', { z1: 0.95, z2: 1.2, ty: 840, closeKey: 'jsb' }, (p, lt) => {
  const S = p.setup;
  // a church: stone walls, a tall window with light
  svCached('church', -400, -400, W + 800, 2800, () => {
    cbShape(cbP.rr(-400, -400, W + 800, 1600, 0), '#d8cdb8', { flat: true, shade: 0, line: false });
    ctx.save(); ctx.strokeStyle = 'rgba(80,60,40,0.25)'; ctx.lineWidth = 4; for (let r = 0; r < 14; r++) for (let c = -2; c < 10; c++) { ctx.beginPath(); ctx.roundRect(c * 160 + (r % 2) * 80, 20 + r * 86, 150, 78, 8); ctx.stroke(); } ctx.restore();
    cbShape(cbP.rr(-400, 1150, W + 800, 1200, 0), '#8a6a50', { flat: true, shade: 0, lw: 5 });
  });
  svOrgan(S === 2 ? 600 : 700, 1150, S === 2 ? 1.0 : 0.95, lt);
  const g = hum(S === 2 ? 330 : 300, G + 20, 0.95, P_(CAST.jsbach, { focus: 'jsb', eyes: S === 2 ? 'closed' : 'happy', mouth: S === 2 ? 'smile' : 'grin', arms: [[1.2 + Math.sin(lt * 14) * 0.15, -0.3], [1.2 + Math.sin(lt * 14 + 2) * 0.15, -0.3]], look: 0.5 }));
  cbNotes(g.head[0] + 300, g.head[1] - 200, lt, 7, '#2b2b3a');
  cbGlow(640, 400, 500, '#fff2c8', 0.35);
  label('J. S. BACH · 1685', 540, 1230, 56, inK(lt, cue(p, 'genau') - 0.1), '#ffd23f', CB.line, -0.04);
  sign('BACH', null, lt, -1);
});
// ---------------------------------------------------------------- 13 ZIMMERMANN: the man with the axe; the tree falls
scene('zimmermann', { z1: 0.95, z2: 1.25, ty: 840, closeKey: 'zim' }, (p, lt) => {
  const S = p.setup;
  setHill(lt, { seed: 'zm' });
  const tf = cue(p, 'Axt') + 0.25, fall = clamp((lt - tf) / 0.7), ang = EZ.i3(fall) * 1.45;
  const rate = 2.2, u = mod(lt * rate, 1), a = u < 0.6 ? lerp(0.6, 2.6, EZ.o3(u / 0.6)) : lerp(2.6, 0.6, EZ.i3((u - 0.6) / 0.4));
  const tx = S === 2 ? 760 : 720;
  ctx.save(); ctx.translate(tx, G); ctx.rotate(ang); ctx.translate(-tx, -G); svTree(tx, G, 1.0, 'cut', '#4f9a3a'); ctx.restore();
  if (fall >= 1) dustPuff(tx + 500, G, lt, tf + 0.7, 8);
  if (fall >= 1 && lt < tf + 1.0) fx(() => bigText('BAUM FÄLLT!', 540 + shake(lt, tf + 0.7, 12), 700, 100, inK(lt, tf + 0.65, 0.2), { color: '#ffd23f', rot: -0.05 }));
  const chop = lt < tf;
  hum(tx - 300, G, S === 2 ? 1.1 : 0.98, P_(CAST.zimmer, { focus: 'zim', eyes: chop ? 'open' : 'happy', mouth: chop ? 'flat' : 'grin', brows: chop ? 0.5 : 0, arms: chop ? ['hold', [a, -0.2]] : ['cheer', 'cheer'],
    hold: chop ? (hx, hy, A) => svAxe(hx, hy, forearmAng(A), 1.0) : undefined }));
  if (chop) { const R = RNG('chip' + Math.floor(lt * rate)); const uu = lt - (Math.floor(lt * rate) / rate); if (uu < 0.3) for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(tx - 40 + R.n(20) - uu * 400 * R.r(0.3, 1), G - 160 - uu * 300 * R.r(0.2, 1) + uu * uu * 900); ctx.rotate(uu * 10 + i); cbShape(cbP.rr(-10, -6, 20, 12, 3), '#e8c48a', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); } }
  sign('ZIMMERMANN', '= MANN MIT DER AXT', lt, cue(p, 'Zimmermann') - 0.1, { w: 640 });
});
// ---------------------------------------------------------------- 14 "Er hat die Häuser im Dorf gezimmert": the timber frame goes up beam by beam
scene('zimmern', { z1: 0.92, z2: 1.2, ty: 860, closeKey: 'zim' }, (p, lt) => {
  const S = p.setup;
  setVillage(lt, { seed: 'zr' });
  const k = clamp((lt - 0.1) / 1.6);
  svFrame(380, G - 60, 420, 420, k);
  const hr = 3, hu = mod(lt * hr, 1), ha = hu < 0.6 ? lerp(0.6, 2.6, EZ.o3(hu / 0.6)) : lerp(2.6, 0.6, EZ.i3((hu - 0.6) / 0.4));
  hum(S === 2 ? 860 : 250, G + 40, 0.9, P_(CAST.zimmer, { focus: 'zim', eyes: 'happy', mouth: 'grin', arms: ['hold', [ha, -0.2]], flip: S === 2, hold: (hx, hy, A) => svHammer(hx, hy, forearmAng(A), 0.8) }));
  if (hu > 0.95 || hu < 0.1) fx(() => bigText('TOCK!', S === 2 ? 700 : 420, 720, 80, 1, { color: '#fff', rot: 0.05 }));
  if (lt > cue(p, 'Dorf') - 0.1) label('FACHWERK', 590, 1240, 56, inK(lt, cue(p, 'Dorf') - 0.1), '#ffd23f', CB.line, -0.04);
  sign('ZIMMERMANN', null, lt, -1);
});
// ---------------------------------------------------------------- 15 KÖNIG: a crown on a nobody → "sorry"
scene('koenig', { z1: 0.95, z2: 1.25, ty: 860 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setVillage(lt, { seed: 'kg' });
  const sorry = lt > cue(p, 'sorry') - 0.05;
  cbShape(cbP.rr(380, G - 230, 320, 230, 20), '#8a5a36', { bb: [G - 230, G], shade: 8 });
  for (const yy of [G - 170, G - 60]) cbLine([[384, yy], [696, yy]], { w: 6, c: '#4a4e57' });
  const lose = sorry && sh > 0.35;
  const g = hum(540, G - 226, 0.92, P_(CAST.koenig, { focus: 'kg', eyes: sorry ? 'teary' : 'happy', mouth: sorry ? 'frown' : 'grin', arms: sorry ? ['down', 'down'] : ['cheer', 'hip'], hat: lose ? null : 'paper', noShadow: true }));
  if (lose) { const u = clamp((sh - 0.35) / 0.5); ctx.save(); ctx.translate(g.head[0] + u * 160, g.head[1] - g.r * 1.1 + u * u * 700); ctx.rotate(u * 3); svHat('paper', 0, 0, g.r, {}); ctx.restore(); }
  if (!sorry) sparkRing(g.head[0], g.head[1] - g.r, g.r * 1.8, 6, 18);
  if (sorry) label('KEIN KÖNIG', 540, 760, 62, inK(lt, cue(p, 'niemand') - 0.1), '#e0403a', '#fff', -0.05);
  sign('KÖNIG', sorry ? '≠ KÖNIG' : null, lt, 0.05);
});
// ---------------------------------------------------------------- 16 "…beim Schützenfest am besten geschossen": the shooting match, the chain, the crown
scene('schuetzen', { z1: 0.95, z2: 1.2, ty: 860, closeKey: 'sch' }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setVillage(lt, { seed: 'sf' });
  cbBunting(-60, 520, W + 120, 'party');
  const ts = cue(p, 'geschossen'), shot = lt > ts - 0.05;
  if (S === 1) {
    svTarget(800, 820, 1.0, shot ? clamp((lt - ts) / 0.4) : 0);
    hum(330, G, 0.95, P_(CAST.schuetze, { focus: 'sch', eyes: 'closed', mouth: 'flat', brows: 0.5, arms: [[1.55, -0.1], [1.4, -0.9]], hold: (hx, hy) => svMusket(hx - 60, hy - 30, -0.05, 1.0) }));
    for (let i = 0; i < 5; i++) svCrowdDot(-20 + i * 120, G + 220, 0.8, i);
  } else {
    // the winner: chain, crown, the crowd cheers
    const g = hum(540, G + 20, 1.0, P_(CAST.schuetze, { focus: 'sch', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'hold'], hat: shot ? 'crown' : 'tricorn', hold: (hx, hy) => svMusket(hx - 20, hy + 40, -1.3, 0.8) }));
    svChain(g);
    for (let i = 0; i < 7; i++) svCrowdDot(-30 + i * 180, G + 220 + hop(lt + i * 0.3, 2, 18), 0.9, i + 2);
    cbConfetti('sf' + S, 30, -100);
    if (shot) label('SCHÜTZENKÖNIG', 540, 760, 60, inK(lt, ts - 0.05), '#ffd23f', CB.line, -0.04);
  }
  if (S === 1 && shot) fx(() => bigText('PENG!', 600 + shake(lt, ts, 10), 640, 120, inK(lt, ts - 0.02, 0.15), { color: '#ff9f2e', rot: -0.08 }));
  flashOver(lt, ts, 0.15, 0.5);
  sign('KÖNIG', '= SCHÜTZENKÖNIG', lt, -1, { w: 600 });
  void sh;
});
// ---------------------------------------------------------------- 17 "Herrmann ist nicht nur der nette Nachbar": the nice neighbour over the fence
scene('nachbar', { z1: 0.95, z2: 1.25, ty: 860, closeKey: 'her' }, (p, lt) => {
  const S = p.setup;
  setVillage(lt, { seed: 'nb' });
  const g = hum(S === 2 ? 540 : 440, G + 30, S === 2 ? 1.05 : 0.95, P_(CAST.herrmann, { focus: 'her', eyes: 'happy', mouth: 'smile', arms: ['wave', 'hold'], hold: (hx, hy) => { cbShape(cbP.rr(hx - 10, hy - 20, 20, 240, 6), '#a8743f', { flat: true, shade: 0, lw: 3.5 }); cbShape(cbP.poly([[hx - 60, hy + 210], [hx + 60, hy + 210], [hx + 40, hy + 260], [hx - 40, hy + 260]]), '#5a5e67', { flat: true, shade: 0, lw: 3.5 }); } }));
  svCached('picket', -400, 1200, W + 800, 400, () => cbFence(1420));
  if (S !== 2) { svBirdC(820, 1150 + Math.sin(lt * 4) * 8, 0.8, lt, '#ffd23f'); cbHearts(g.head[0] + 160, g.head[1] - 80, lt, 3); }
  label('NETTER NACHBAR?', 540, 1240, 54, inK(lt, cue(p, 'nette') - 0.1), '#fffaf0', CB.line, 0.04);
  sign('HERRMANN', null, lt, 0.05);
});
// ---------------------------------------------------------------- 18 "Herrmann heißt: Mann des Heeres": poof, he is a Germanic warrior with an army behind
scene('heer', { z1: 0.95, z2: 1.25, ty: 860, closeKey: 'krg' }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setDarkForest(lt);
  for (let i = 0; i < 6; i++) hum(60 + i * 190, G - 120 + (i % 2) * 20, 0.55, P_(CAST.germane(i), { key: 'g' + i, eyes: 'open', mouth: i % 2 ? 'shout' : 'grin', arms: ['cheer', [0.4, -0.3]], hold: (hx, hy) => svSpear(hx, hy + 40, 0.1, 0.8), jump: hop(lt + i * 0.3, 2, 16) }));
  const pop = EZ.back(clamp(sh / 0.3));
  hum(540, G + 60, (S === 2 ? 1.1 : 1.0) * (0.8 + 0.2 * pop), P_(CAST.krieger, { focus: 'krg', eyes: 'open', mouth: 'grin', brows: 0.6, arms: ['hip', [2.6, 0.1]], hold: (hx, hy) => svSpear(hx, hy + 60, 0.0, 1.1) }));
  if (sh < 0.3) flourPuff(540, G - 400, sh, 0, 8, 260, 0.4);
  sign('HERRMANN', '= MANN DES HEERES', lt, -1, { w: 600 });
});
// ---------------------------------------------------------------- 19 "Und ein Hermann hat drei römische Legionen vernichtet": Teutoburg forest, 9 AD
scene('legionen', { z1: 0.95, z2: 1.25, ty: 860, closeKey: 'rom0' }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setDarkForest(lt);
  if (S === 1) {
    for (let i = 0; i < 3; i++) { const x = 270 + i * 270; svAquila(x, G - 120, 0.8, Math.sin(lt * 2 + i) * 0.05); hum(x, G + 60, 0.7, P_(CAST.roman(i), { focus: i === 1 ? 'rom1' : undefined, eyes: 'open', mouth: 'flat', arms: ['down', [0.3, -0.4]], walk: 1.1 })); }
    label('III LEGIONEN', 540, 1260, 60, inK(lt, cue(p, 'drei') - 0.1), '#c4302a', '#fff', -0.04);
  } else {
    const tv = cue(p, 'vernichtet');
    for (let i = 0; i < 4; i++) hum(200 + i * 230, G + 60 - (i % 2) * 20, 0.8, P_(CAST.roman(i), { focus: i === 1 || i === 2 ? 'rom' + i : undefined, eyes: 'wide', mouth: i % 2 ? 'o' : 'wavy', arms: ['up', 'cheek'], lean: -0.06 }));
    // the Germanic warriors burst out of the trees
    const u = clamp((lt - tv + 0.4) / 0.5); for (const sd of [-1, 1]) hum(540 + sd * (900 - 300 * EZ.back(u)), G + 120, 0.75, P_(CAST.germane(sd > 0 ? 1 : 0), { eyes: 'open', mouth: 'shout', arms: ['cheer', 'up'], flip: sd > 0 }));
    if (lt > tv) fx(() => bigText('9 n. Chr.', 540, 760, 90, inK(lt, tv, 0.2), { color: '#fff', rot: -0.04 }));
  }
  label('TEUTOBURGER WALD', 540, 520, 50, inK(sh, 0.05), '#2f5a3a', '#fff', 0.03);
  sign('HERMANN', null, lt, -1);
});
// ---------------------------------------------------------------- 20 "Danach haben die Römer aufgegeben, Germanien zu erobern": the Romans retreat over the Rhine
scene('rueckzug', { z1: 0.95, z2: 1.25, ty: 860 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  svSky('mist');
  svCached('rhein-far', -500, 300, W + 1000, 900, () => { svHills(820, { c1: '#9ab8a0', c2: '#87a88c' }); });
  svRiver(1020, 260, lt, 1);
  const bank = ctx.createLinearGradient(0, 1250, 0, H); bank.addColorStop(0, '#9ab86a'); bank.addColorStop(1, '#7a9a4e'); ctx.fillStyle = bank; ctx.fillRect(-700, 1260, W + 1400, H); cbLine([[-700, 1260], [W + 700, 1260]], { w: 5 });
  if (S === 1) {
    const g = hum(540, G + 60, 1.05, P_(CAST.roman(2), { focus: 'rom2', eyes: 'closed', mouth: 'shout', brows: 0.8, red: 0.3, arms: ['up', 'up'], lean: Math.sin(lt * 14) * 0.04 }));
    fx(() => bigText('RÜCKZUG!', 540 + shake(lt, 0.1, 10), 720, 130, inK(lt, 0.05, 0.2), { color: '#ff6b5a', rot: -0.06 })); void g;
  } else {
    for (let i = 0; i < 3; i++) hum(320 + i * 220, G + 80, 0.8, P_(CAST.roman(i), { focus: 'rom' + i, eyes: 'wide', mouth: 'o', arms: ['up', 'up'], walk: 1.8, lean: -0.1, flip: true }));
    dustPuff(320, G + 80, mod(sh * 2, 1), 0, 4);
    label('GERMANIEN: NEIN DANKE', 540, 1300, 48, inK(lt, cue(p, 'Germanien') - 0.1), '#fffaf0', CB.line, 0.03);
  }
  label('RHEIN', 860, 1000, 48, inK(sh, 0.1), '#4f8fa8', '#fff', -0.04);
  sign('HERMANN', null, lt, -1);
});
// ---------------------------------------------------------------- 21 WOLF: short for Wolfram — wolf hoods in the village
scene('wolf', { z1: 0.95, z2: 1.25, ty: 860, closeKey: 'wolf' }, (p, lt) => {
  const S = p.setup;
  setVillage(lt, { seed: 'wf' });
  hum(S === 2 ? 540 : 420, G, S === 2 ? 1.05 : 0.95, P_(CAST.wolf, { focus: 'wolf', eyes: 'happy', mouth: 'grin', arms: ['hip', 'point'] }));
  if (S !== 2) hum(720, G + 20, 0.66, P_(CAST.wolfKid, { focus: 'wolfk', eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], jump: hop(lt, 2, 30) }));
  sign('WOLF', '= KURZ FÜR WOLFRAM', lt, 0.05, { w: 600 });
});
// ---------------------------------------------------------------- 22 "Und Wolfram heißt… Wolf und Rabe": night, a howl, a raven lands
scene('wolfram', { z1: 0.95, z2: 1.25, ty: 860, closeKey: 'wolf' }, (p, lt) => {
  const S = p.setup;
  svSky('dusk'); svCached('hills-dusk2', -500, 300, W + 1000, 1000, () => svHills(760, { c1: '#8a7a8a', c2: '#6f6478' }));
  const mg = ctx.createLinearGradient(0, 1150, 0, H); mg.addColorStop(0, '#6a7a4a'); mg.addColorStop(1, '#4e5a36'); ctx.fillStyle = mg; ctx.fillRect(-700, 1150, W + 1400, H + 300); cbLine([[-700, 1150], [W + 700, 1150]], { w: 5 });
  cbGlow(820, 380, 260, '#fff6d8', 0.5); cbShape(cbP.ell(820, 380, 90, 90), '#fbf6e4', { bb: [290, 470], shade: 8 });
  const tw = cue(p, 'Wolf', 0.3), tr = cue(p, 'Rabe'), howl = lt > tw - 0.1, raven = lt > tr - 0.15;
  const g = hum(S === 2 ? 540 : 420, G, S === 2 ? 1.05 : 0.95, P_(CAST.wolf, { focus: 'wolf', eyes: howl ? 'closed' : 'open', mouth: howl ? 'shout' : 'o', arms: howl ? ['cheer', 'cheer'] : ['hip', 'point'], lean: howl ? -0.08 : 0 }));
  if (howl) { fx(() => bigText('AUUUU!', 540 + shake(lt, tw, 6), 780, 110, inK(lt, tw - 0.05, 0.2), { color: '#fff6d8', rot: -0.05 })); svWolf(S === 2 ? 880 : 860, G + 80, 0.75, lt, { howl: true, flip: true }); }
  if (raven) { const u = EZ.o3(clamp((lt - tr + 0.15) / 0.45)); svBirdC(lerp(1200, g.head[0] + 10, u), lerp(250, g.head[1] - g.r * 1.45, u), 1.1, lt, '#2b2d33', { fly: u < 1, beak: '#5a5e67', flip: true });
    if (u >= 1) fx(() => bigText('KRAH!', g.head[0] + 220, g.head[1] - 260, 80, inK(lt, tr + 0.3, 0.2), { color: '#fff', rot: 0.08 })); }
  sign('WOLFRAM', raven ? '= WOLF + RABE' : null, lt, 0.05, { w: 560 });
});
// ---------------------------------------------------------------- 23-24 SONNTAG / FREITAG: born on that day
function weekdayScene(p, lt, day, short, sub, cast, o = {}) {
  const S = p.setup;
  setVillage(lt, { seed: 'wd' + short });
  if (o.bells) { for (let i = 0; i < 2; i++) { const u = mod(lt * 1.2 + i / 2, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(250, 380, 30 + u * 140, -2.6, -0.5); ctx.stroke(); ctx.restore(); } }
  if (S === 1 || S === 3) {
    hum(380, G, 0.95, P_(cast, { focus: cast.key, eyes: 'happy', mouth: 'smile', arms: ['hold', 'hold'], hold: (hx, hy) => cbBaby(hx - 40, hy - 40, 0.9, { blanket: o.blanket || '#fff2c8', eyes: 'happy', mouth: 'smile' }) }));
    fx(() => { const k = inK(lt, cue(p, day) - 0.15, 0.3); if (k > 0) { ctx.save(); ctx.translate(780, 980); ctx.scale(k * 0.85, k * 0.85); svCalendarPage(0, 0, 1, day.toUpperCase(), short, sub, { c: o.c || '#2f6fb3', rot: 0.05, circle: clamp((lt - cue(p, day) - 0.2) / 0.5) }); ctx.restore(); } });
  } else {
    const g = hum(540, G + 30, 1.05, P_(cast, { focus: cast.key, eyes: 'happy', mouth: 'grin', arms: ['hold', 'wave'], hold: (hx, hy) => cbBaby(hx - 30, hy - 40, 1.0, { blanket: o.blanket || '#fff2c8', eyes: 'closed', mouth: 'smile' }) }));
    cbHearts(g.head[0], g.head[1] - g.r * 1.6, lt, 4);
  }
  sign(day.toUpperCase(), o.signSub, lt, 0.05, { w: 600 });
}
scene('sonntag', { z1: 0.95, z2: 1.25, ty: 880 }, (p, lt) => weekdayScene(p, lt, 'Sonntag', 'SO', 'GEBOREN!', CAST.mother, { bells: true, c: '#c4302a', signSub: '= AM SONNTAG GEBOREN' }));
scene('freitag', { z1: 0.95, z2: 1.25, ty: 880 }, (p, lt) => weekdayScene(p, lt, 'Freitag', 'FR', 'GEBOREN!', CAST.mother2, { c: '#3f8f5a', blanket: '#d8ecf8', signSub: '= AM FREITAG' }));
// ---------------------------------------------------------------- 25 "Und die ganz Großen?": four big signs over the square
scene('grossen', { z1: 0.9, z2: 1.0, ty: 880 }, (p, lt) => {
  setVillage(lt, { seed: 'gr' });
  const names = ['MÜLLER', 'SCHMIDT', 'MEYER', 'WEBER'];
  names.forEach((n, i) => { const k = inK(lt, 0.1 + i * 0.12, 0.3); svPostSign(140 + i * 265, G + 40 + (i % 2) * 30, n, null, k, { post: 560 - (i % 2) * 40, w: 270, seed: i }); });
  for (let i = 0; i < 8; i++) svCrowdDot(80 + i * 130, G + 160 + (i % 2) * 30, 0.9, i);
  focusAt(540, 900, 260, 'signs');
  fx(() => bigText('UND DIE GANZ GROSSEN?', 540, 560, 80, inK(lt, 0.0, 0.25), { color: CB.yellow, rot: -0.04 }));
});
// ---------------------------------------------------------------- 26-30 the job montage: Müller, Schmidt, Meyer, Weber → "alles Berufe"
function jobShot(p, lt, kind) {
  setVillage(lt, { seed: 'job' + kind });
  const R = { mueller: ['MÜLLER', '#c8b48a'], schmidt: ['SCHMIDT', '#ff9f2e'], meyer: ['MEYER', '#3a4a7a'], weber: ['WEBER', '#d23a33'] }[kind];
  if (kind === 'mueller') { svMill(-300, G - 60, 0.95, lt, { fast: true }); const g = hum(620, G + 30, 1.0, P_(CAST.mueller, { focus: 'mu', eyes: 'happy', mouth: 'grin', arms: ['hold', 'wave'], hold: (hx, hy) => svSack(hx + 20, hy + 120, 0.6) })); flourOn(g, 0.6, 'j'); }
  else if (kind === 'schmidt') { svForge(160, 1160, lt); smithAt(500, G, 1.0, lt); svAnvil(780, G - 10, 1.0); svHotIron(810, G - 250, 180, 0.9); svSparks(800, G - 255, lt, Math.floor(lt * 2.6) / 2.6, 14, 4); }
  else if (kind === 'meyer') { svHouse(560, 1150, 520, 520, { win: 2 }); hum(380, G + 30, 1.0, P_(CAST.meyer, { focus: 'mey', eyes: 'open', mouth: 'smile', arms: ['hold', 'point'], hold: (hx, hy) => svLedger(hx + 30, hy - 40, 0.6, clamp(lt / 0.8)) })); }
  else { svLoom(700, G + 40, 0.9, lt); hum(330, G + 40, 0.95, P_(CAST.weber, { focus: 'web', eyes: 'happy', mouth: 'smile', arms: [[1.2 + Math.sin(lt * 12) * 0.2, -0.4], [1.2, -0.4]] })); }
  fx(() => bigText(R[0], 540, 560, 110, EZ.back(clamp(lt / 0.2)), { color: '#fffaf0', rot: -0.04 }));
}
scene('b_mueller', { z1: 0.95, z2: 1.1, ty: 860 }, (p, lt) => jobShot(p, lt, 'mueller'));
scene('b_schmidt', { z1: 0.95, z2: 1.1, ty: 860 }, (p, lt) => jobShot(p, lt, 'schmidt'));
scene('b_meyer', { z1: 0.95, z2: 1.1, ty: 860 }, (p, lt) => jobShot(p, lt, 'meyer'));
scene('b_weber', { z1: 0.95, z2: 1.1, ty: 860 }, (p, lt) => jobShot(p, lt, 'weber'));
scene('berufe', { z1: 0.95, z2: 1.1, ty: 880 }, (p, lt) => {
  setVillage(lt, { seed: 'bf' });
  const casts = [CAST.mueller, CAST.smith, CAST.meyer, CAST.weber];
  casts.forEach((c, i) => hum(150 + i * 260, G + 30 + (i % 2) * 20, 0.72, P_(c, { focus: i === 1 || i === 2 ? c.key : undefined, eyes: 'happy', mouth: 'grin', arms: ['cheer', 'wave'], jump: hop(lt + i * 0.25, 2.2, 26) })));
  fx(() => { const k = inK(lt, 0.05, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 620); ctx.scale(k, k); ctx.rotate(-0.03); cbShape(cbP.rr(-360, -100, 720, 200, 36), '#fffaf0', { bb: [-100, 100], shade: 8, lw: 7 }); cbText('ALLES BERUFE', 0, 35, 96, { color: '#ff9f2e', stroke: 12 }); ctx.restore(); });
});
// ---------------------------------------------------------------- 31 "Meyer war der Verwalter vom Hof": the steward with his ledger counting the farm
scene('meyer', { z1: 0.95, z2: 1.25, ty: 860, closeKey: 'mey' }, (p, lt) => {
  const S = p.setup;
  setHill(lt, { seed: 'my' });
  svHouse(520, 1150, 560, 540, { win: 2 });
  hum(360, G + 30, 1.0, P_(CAST.meyer, { focus: 'mey', eyes: 'open', mouth: 'smile', arms: ['hold', 'point'], hold: (hx, hy) => svLedger(hx + 30, hy - 40, 0.6, clamp(lt / 1.0)) }));
  svCalf(850, G + 60, 0.7, lt, { flip: true }); svRooster(160, G + 120, 0.7, lt, {});
  if (S >= 1) label('VERWALTER', 700, 760, 56, inK(lt, cue(p, 'Verwalter') - 0.1), '#3a4a7a', '#fff', 0.04);
  sign('MEYER', '= VERWALTER VOM HOF', lt, 0.05, { w: 620 });
});
// ---------------------------------------------------------------- 32 "Weber saß am Webstuhl": the weaver at her loom
scene('weber', { z1: 0.95, z2: 1.25, ty: 860, closeKey: 'web' }, (p, lt) => {
  svCached('weaveroom', -400, -400, W + 800, 2800, () => { cbShape(cbP.rr(-400, -400, W + 800, 1600, 0), '#e8d8bc', { flat: true, shade: 0, line: false }); for (const by of [300, 640]) cbShape(cbP.rr(-400, by, W + 800, 40, 0), '#6b4430', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-400, 1150, W + 800, 1200, 0), '#9a7a5a', { flat: true, shade: 0, lw: 5 }); });
  svLoom(680, G + 40, 1.0, lt);
  hum(300, G + 40, 0.98, P_(CAST.weber, { focus: 'web', eyes: 'happy', mouth: 'smile', arms: [[1.2 + Math.sin(lt * 12) * 0.2, -0.4], [1.2, -0.4]] }));
  for (let i = 0; i < 3; i++) cbShape(cbP.ell(80 + i * 70, G + 120, 34, 30), ['#d23a33', '#2f6fb3', '#e8c14a'][i], { bb: [G + 90, G + 150], shade: 5 });
  sign('WEBER', '= AM WEBSTUHL', lt, 0.05);
});
// ---------------------------------------------------------------- 33 "Und im Norden?": the North Sea dike, lighthouse, sheep
scene('norden', { z1: 0.95, z2: 1.1, ty: 880 }, (p, lt) => {
  setNorth(lt);
  for (let i = 0; i < 3; i++) hum(260 + i * 280, G + 40, 0.75, P_(CAST.father(i), { focus: i === 1 ? 'jan' : undefined, eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'] }));
  fx(() => bigText('UND IM NORDEN?', 540, 560, 100, inK(lt, 0.0, 0.25), { color: CB.yellow, rot: -0.04 }));
});
// ---------------------------------------------------------------- 34-36 X-SEN: son of Y — father and son on the dike, an arrow son → father
function fatherSon(p, lt, i, name, dad) {
  const S = p.setup;
  if (i === 1) setNorth(lt); else setVillage(lt, { seed: 'fs' + i });
  const tf = cue(p, 'Sohn');
  const gd = hum(S === 2 ? 640 : 380, G, 1.0, P_(CAST.father(i), { focus: 'f' + i, key: 'f' + i, eyes: 'happy', mouth: 'grin', arms: ['hip', 'wave'] }));
  const gs = hum(S === 2 ? 340 : 700, G + 20, 0.68, P_(CAST.son(i), { focus: 's' + i, key: 's' + i, eyes: 'happy', mouth: 'grin', arms: S === 2 ? ['hip', 'point'] : ['point', 'hip'], jump: hop(lt, 2, 30) }));
  label(dad.toUpperCase(), gd.head[0], gd.head[1] - gd.r * 2.1, 46, inK(lt, cue(p, dad, 0.3) - 0.15), '#ffd23f', CB.line, -0.04);
  label('SOHN', gs.head[0], gs.head[1] - gs.r * 2.2, 40, inK(lt, tf - 0.1), '#fffaf0', CB.line, 0.05);
  const ak = EZ.o3(clamp((lt - tf) / 0.4)); if (ak > 0) { const [x0, y0] = gs.head, [x1, y1] = gd.head; const mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 220; ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = '#ff9f2e'; ctx.lineCap = 'round'; ctx.setLineDash([24, 16]); ctx.beginPath(); ctx.moveTo(x0, y0 - gs.r * 1.3);
    const steps = 20; for (let k = 1; k <= steps * ak; k++) { const t = k / steps; ctx.lineTo((1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * x1, (1 - t) * (1 - t) * (y0 - gs.r * 1.3) + 2 * (1 - t) * t * my + t * t * (y1 - gd.r * 1.3)); } ctx.stroke(); ctx.restore();
    if (ak >= 1) cbHeart(x1 + (x1 > x0 ? -40 : 40), y1 - gd.r * 1.4, 26, '#ff5f7f'); }
  sign(name, '= SOHN VON ' + dad.toUpperCase(), lt, 0.05, { w: 620 });
}
scene('hansen', { z1: 0.95, z2: 1.2, ty: 880 }, (p, lt) => fatherSon(p, lt, 0, 'HANSEN', 'Hans'));
scene('jansen', { z1: 0.95, z2: 1.2, ty: 880 }, (p, lt) => fatherSon(p, lt, 1, 'JANSEN', 'Jan'));
scene('petersen', { z1: 0.95, z2: 1.2, ty: 880 }, (p, lt) => fatherSon(p, lt, 2, 'PETERSEN', 'Peter'));
// ---------------------------------------------------------------- 37 "Dieses «sen» am Ende heißt einfach: Sohn": the endings light up, the stamp
scene('sen', { z1: 1.0, z2: 1.15, ty: 900 }, (p, lt) => {
  const S = p.setup;
  setVillage(lt, { seed: 'es' });
  ctx.save(); ctx.fillStyle = 'rgba(30,20,15,0.35)'; ctx.fillRect(-700, -700, W + 1400, H + 1400); ctx.restore();
  const ts = cue(p, 'Sohn');
  if (lt < ts - 0.1) {
    const names = [['HAN', 'SEN'], ['JAN', 'SEN'], ['PETER', 'SEN']];
    names.forEach(([a, b], i) => { const y = 760 + i * 210, k = inK(lt, 0.05 + i * 0.12, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, y); ctx.scale(k, k);
      cbShape(cbP.rr(-400, -80, 800, 160, 24), '#7a4a2c', { bb: [-80, 80], shade: 8 });
      ctx.font = `100px Lilita, ${CB.font}`; ctx.textAlign = 'left'; ctx.lineJoin = 'round'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width, x0 = -(wa + wb) / 2;
      ctx.lineWidth = 12; ctx.strokeStyle = '#3a2214'; ctx.strokeText(a, x0, 36); ctx.fillStyle = '#ffe7a8'; ctx.fillText(a, x0, 36);
      const te = cue(p, 'sen'), hl = lt > te - 0.1; const bump = hl ? 1 + 0.2 * Math.exp(-(lt - te) * 6) : 1;
      ctx.save(); ctx.translate(x0 + wa + wb / 2, 0); ctx.scale(bump, bump); ctx.textAlign = 'center'; ctx.strokeText(b, 0, 36); ctx.fillStyle = hl ? '#ff9f2e' : '#ffe7a8'; ctx.fillText(b, 0, 36); ctx.restore();
      if (hl) { ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = '#ff9f2e'; ctx.beginPath(); ctx.ellipse(x0 + wa + wb / 2, 0, wb * 0.75, 70, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
      ctx.restore(); });
    focusAt(540, 970, 280, 'names');
  } else {
    svBigSuffixDE(540, 980, inK(lt, ts - 0.1, 0.25));
    focusAt(540, 980, 260, 'suffix');
    flashOver(lt, ts - 0.1, 0.2, 0.5);
    sparkRing(540, 980, 440, 10, 22);
  }
  void S;
});
// ---------------------------------------------------------------- 38 "Also sind Millionen Deutsche nur… der Sohn von irgendwem": a huge crowd
scene('millionen', { z1: 0.95, z2: 1.15, ty: 900 }, (p, lt) => {
  const S = p.setup;
  setVillage(lt, { seed: 'mi' });
  for (let r = 0; r < 6; r++) { const y = 1150 + r * 70, s = 0.5 + r * 0.12; for (let i = 0; i < 9; i++) { const x = -40 + i * 140 + (r % 2) * 70; svCrowdDot(x, y + hop(lt + i * 0.3 + r, 1.6, 12), s, i + r * 3); } }
  focusAt(540, 1000, 260, 'crowd');
  fx(() => { const k = inK(lt, 0.05, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 640); ctx.scale(k, k); ctx.rotate(-0.03); cbShape(cbP.rr(-360, -110, 720, 220, 36), '#fffaf0', { bb: [-110, 110], shade: 8, lw: 7 }); cbText('MILLIONEN', 0, 30, 110, { color: '#ff9f2e', stroke: 12 }); cbText('Sohn von irgendwem', 0, 86, 36, { color: '#6a5a50', stroke: 0 }); ctx.restore(); });
  if (S >= 2) cbConfetti('mi' + S, 30, -100);
});
// ---------------------------------------------------------------- 39 "Und noch mehr Millionen… sind voller Mehl": back to the mill — a flour explosion
scene('mehlende', { z1: 0.95, z2: 1.2, ty: 840, closeKey: 'mu' }, (p, lt) => {
  const S = p.setup;
  setVillage(lt, { seed: 'mu' });
  svMill(-380, G - 60, 1.0, lt, { fast: true });
  const tm = cue(p, 'Mehl'), boom = lt > tm - 0.15;
  const gd = hum(S === 2 ? 540 : 400, G + 30, S === 2 ? 1.05 : 0.92, P_(CAST.mueller, { focus: 'mu', eyes: boom ? 'happy' : 'open', mouth: 'grin', arms: boom ? ['cheer', 'cheer'] : ['wave', 'hip'] }));
  let gm = null, gk = null;
  if (S !== 2) { gm = hum(640, G + 30, 0.86, P_(CAST.muellerin, { focus: 'mm', eyes: 'happy', mouth: 'smile', arms: ['up', 'wave'] })); gk = hum(840, G + 40, 0.62, P_(CAST.muellerKid, { focus: 'mk', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'], jump: hop(lt, 2.2, 30) })); }
  const amt = boom ? 0.4 + 1.4 * clamp((lt - tm + 0.15) / 0.4) : 0.4;
  flourOn(gd, amt, 'e1'); if (gm) flourOn(gm, amt, 'e2'); if (gk) flourOn(gk, amt, 'e3');
  if (boom) { flourPuff(540, G - 500, lt, tm - 0.15, 16, 520, 1.2); fx(() => bigText('VOLLER MEHL!', 540, 760, 110, inK(lt, tm - 0.1, 0.25), { color: '#fffaf0', rot: -0.05 })); }
  svFallingFlour(lt, boom ? 1 : 0.5);
  sign('MÜLLER', '= MÜHLE', lt, -1);
});
