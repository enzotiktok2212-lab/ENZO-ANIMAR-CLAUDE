// ---------- gente congelada: el cuerpo quieto del todo, solo los ojos se mueven ----------
const LF = L => ({ ...L, lt: 9, T: 7.3 });
const starr = (c, x, z, ry, L, p, o = {}) => { const { y = 0, zit = 0, ...q } = o; spielt(c, LF(L), p, { bahn: steh(x, z, ry, y), leben: .35, koerper: .4, ...(zit ? { dazu: () => zitter(L.T, zit) } : {}), ...q }); return c; };
const GG = { // poses de instantánea
  greifen: { aRx: 1.55, aRz: .05, aRe: .05, aLx: -.55, aLz: .5, aLe: .5, lean: .30, crouch: .3, Lz: .85, Rz: -.8, Rp: .55, headX: -.16, fR: 'offen', fL: 'locker' },
  papa: { aLx: 1.42, aRx: 1.42, aLz: .22, aRz: .22, aLe: .16, aRe: .16, lean: .34, crouch: .26, Lz: .95, Rz: -.95, Rp: .6, headX: -.26, wL: -.35, wR: -.35, fL: 'offen', fR: 'offen' },
  singen: { aLx: 1.05, aLz: .1, aLe: 1.05, aRx: 1.05, aRz: .1, aRe: 1.05, lean: -.14, headX: -.2, sx: .08, side: .08, fL: 'greif', fR: 'greif' },
  winkt: { aRx: 2.75, aRz: .35, aRe: .25, aLx: .15, aLz: .3, aLe: .5, lean: -.04, headX: -.1, sx: .1, fR: 'offen', fL: 'locker', Rz: -.3, Rp: .3 },
  augenzu: { lean: .05, headX: .06, crouch: .04, aLz: .1, aRz: .1 },
  bein: { Ly: 1.05, Lz: .5, Lp: .3, crouch: .1, aLz: 1.15, aRz: 1.15, aLe: .3, aRe: .3, sx: .16, side: -.12, headZ: .1, fL: [.12, .1, .12, .16, .1], fR: [.12, .1, .12, .16, .1] },
  buecken: { lean: 1.05, crouch: .55, aLx: .7, aRx: .7, aLe: .3, aRe: .3, headX: -.5 },
  gehen: { Lz: .85, Rz: -.8, Rp: .55, aLx: -.5, aRx: .6, aLe: .4, aRe: .7, lean: .08 },
  niesen: { lean: .5, headX: .2, aRx: 1.4, aRz: -.3, aRe: 2.1, aLz: .4, aLe: .6, crouch: .15 },
  telefon: { aRx: 1.9, aRz: .45, aRe: 2.15, aLx: .5, aLz: .5, aLe: 1.4, headZ: .15, fL: 'offen' },
};
// el avión: siempre un dedo por delante de la mano de Ben
const BENP = [-1.7, 0, PI / 2 - .5], PLANP = V(.80, 2.38, 1.34);
const flieg = (L, o = {}) => { show(FLIEG, ...(o.p ?? PLANP).toArray(), o.ry ?? PI / 2 - .5, .92); FLIEG.rotation.set(o.rx ?? -.16, o.ry ?? PI / 2 - .5, o.rz ?? .14, 'YXZ'); return FLIEG; };
const benG = (L, m = 'staun', o = {}) => { starr(ben, BENP[0], BENP[1], BENP[2], L, GG.greifen, { zit: o.zit ?? 0 }); greif(ben, 'R', (o.p ?? PLANP).clone().add(V(-.78, .0, -.43)), { f: 'offen' }); mimik(ben, L.T, L.lt, m, { blick: o.blick ?? (o.p ?? PLANP), ...(o.rede ? { rede: true } : {}) }); if (o.flieg !== 0) flieg(L); return ben; };
// papá da pasos: s 0 (acera) … 5 (delante de Ben); entre paso y paso, congelado. El pie que se apoya no resbala
const PX = s => lerp(11.0, 2.75, s / 5), papaS = (L, s, m = 'panik', o = {}) => { const n = Math.floor(s + 1e-6), f = clamp(s - n), g = n % 2 ? -1 : 1, A = .765, P = { ...GG.papa, Lz: A * g * (1 - 2 * f), Rz: -A * g * (1 - 2 * f), Ly: 0, Ry: 0, Lp: 0, Rp: 0 }, q = Math.sin(f * PI); P[g > 0 ? 'Ry' : 'Ly'] = q * .75; P[g > 0 ? 'Rp' : 'Lp'] = lerp(.6, -.2, f); P[g > 0 ? 'Lp' : 'Rp'] = .6 * f ** 3; P.crouch = .24 + q * -.06; P.lean = .32 + q * .08; P.twist = g * .12 * (1 - 2 * f); Object.assign(P, o.p ?? {}); starr(papa, PX(s), o.z ?? -.1, -PI / 2 + (o.dreh ?? .42), L, P, { zit: o.zit ?? .5 }); mimik(papa, L.T, L.lt, m, { blick: o.blick === undefined ? ben : o.blick }); return papa; };
// un paso con golpe: de a a a+1 en 0,3 s desde t0
const tritt = (L, a, t0, d = .3) => a + easeInOut(clamp((L.lt - t0) / d));
const mamaG = (L, o = {}) => { starr(mama, 12.7, -1.6, -PI / 2 + (o.dreh ?? .55), L, GG.augenzu, { y: GY, zit: o.zit ?? 0 }); haende(mama, 'augen', 1, { d: [[-.02, -.02, .1], [.02, -.02, .1]] }); finger(mama, 'L', 'flach'); finger(mama, 'R', 'flach'); mimik(mama, L.T, L.lt, o.m ?? { auf: 0, c: .5, w: 70 }); return mama; };
const TABP = V(-11.0, 3.1, -1.35), baeckG = (L, m = null, o = {}) => { starr(baeck, -12.2, -2.6, .72, L, GG.singen, { y: GY, zit: o.zit ?? 0 }); mimik(baeck, L.T, L.lt, m ?? { auf: 0, o: 1.2, w: 100, c: .25, bh: 16, ru: .15, rot: .8 }, o.b ?? {}); show(TABL, -11.05, GY + 3.02, -1.55, .72); TABL.rotation.set(.12, .72, -.3, 'YXZ'); greif(baeck, 'L', V(-12.35, GY + 3.05, -.75), { f: 'greif' }); greif(baeck, 'R', V(-10.55, GY + 2.75, -2.6), { f: 'greif' }); BROT.forEach((b, i) => { const p = BRP[i]; show(b, p[0], GY + p[1], p[2], i * 1.3); b.rotation.set(i * .5, i * 1.3, i * .7); }); return baeck; };
const BRP = [[-11.6, 3.2, -1.1], [-10.9, 3.3, -1.6], [-10.3, 3.7, -1.9], [-9.6, 4.1, -1.7], [-9.3, 3.2, -2.3], [-8.8, 3.9, -2.2], [-10.0, 2.7, -1.2]];
const POSTP = [8.0, -15], postG = (L, m = 'lach', o = {}) => { starr(post, POSTP[0], POSTP[1], o.ry ?? PI - .1, L, GG.winkt, { y: 0, zit: o.zit ?? 0 }); mimik(post, L.T, L.lt, m, o.b ?? {}); BRIEF.forEach((b, i) => { show(b, POSTP[0] + 1.4 + Math.sin(i * 2.1) * 1.3, 1.5 + (i * 37 % 10) * .32, POSTP[1] + .6 + Math.cos(i * 1.7) * 1.2, i); b.rotation.set(i * .9, i * 1.7, i * .6); }); return post; };
const KATP = V(-7.9, 3.7, 9.5), katzeG = (L, o = {}) => { show(KATZE, ...KATP.toArray(), o.ry ?? 1.15, 1.12); KATZE.userData.pose({ u: .36, T: L.T, blick: o.blick ?? [Math.sin(L.T * 2.2) * .9, .2], mund: o.mund ?? .5, gross: 1.15 }); return KATZE; };
const tauben = (L, o = {}) => TAUB.forEach((t, i) => { const p = [[-4.6, 8.2, -9], [-2.6, 9.4, -11], [3.8, 7.6, -13], [5.2, 9.0, -7], [-6.4, 10.4, -20], [6.6, 10.8, -24]][i]; if (o.nur != null && i >= o.nur) return; show(t, ...p, 1.2 + i * .7, 1.5); t.userData.leb(o.T ?? i * .31, 1); });
// vecinos de la calle: [quién, x, z, giro, pose, cara]
const VOLK = [[0, -10.4, -11.6, .5, 'gehen', 'ruhig'], [1, 10.9, 6.2, -.8, 'telefon', 'froh'], [2, -9.9, 13.2, .9, 'niesen', 'press'], [3, 11.2, -9.2, -.5, 'buecken', 'ruhig'], [4, -11.6, -20.4, .4, 'bein', 'oh'], [5, 10.6, -24.6, -.4, 'gehen', 'froh'], [6, -10.2, -28.4, .5, 'telefon', 'lach'], [8, 11.4, 14.6, -1.2, 'gehen', 'froh'], [9, -11.8, 6.0, 1.1, 'telefon', 'ruhig'], [10, 10.8, -36, -.4, 'winken', 'froh'], [11, -10.6, -40, .3, 'gehen', 'ruhig'], [12, 11.2, -48, -.3, 'huefte', 'ruhig'], [13, -11.0, -52, .3, 'buecken', 'ruhig']];
const volkG = (L, o = {}) => { for (const [i, x, z, ry, p, m] of VOLK) { if (o.ohne?.includes(i) || (o.z0 != null && z < o.z0) || (o.z1 != null && z > o.z1)) continue; const c = NB[i]; starr(c, x, z, ry, L, GG[p] ?? p, { y: GY, zit: o.zit ?? 0 }); mimik(c, L.T, L.lt, o.m ?? m, { blick: o.blick ?? [Math.sin(L.T * 1.7 + i * 2) * .9, Math.sin(L.T * 1.1 + i) * .3] }); } };
// todos en su sitio
const alleG = (L, o = {}) => { const n = o.ohne ?? []; if (!n.includes('ben')) benG(L, o.benM ?? 'staun'); if (!n.includes('papa')) papaS(L, o.s ?? 0); if (!n.includes('mama')) mamaG(L); if (!n.includes('baeck')) baeckG(L); if (!n.includes('post')) postG(L); if (!n.includes('katze')) katzeG(L); volkG(L, { ohne: n, ...(o.v ?? {}) }); tauben(L); };
// caja que debe caber en el cuadro
const KA = (x, y, z, w, h, d = w) => ({ x, y, z, w, h, d });
// los soles dan un estirón en t0 (de r0 a r1)
const wachs = (L, r0, r1, t0, d = .34) => { const k = clamp((L.lt - t0) / d); return lerp(r0, r1, k <= 0 ? 0 : 1 - Math.exp(-5.2 * k) * Math.cos(2.4 * PI * k)); };
// ondas del sonido que baja del cielo
const tonringe = (L, x, y, k = 1, o = {}) => FX2D.push(c => { c.save(); for (let i = 0; i < 5; i++) { const u = ((L.T * .8 + i / 5) % 1), r = 60 + u * (o.r ?? 900); c.globalAlpha = Math.sin(u * PI) * .5 * k; c.lineWidth = 26 * (1 - u * .5); c.strokeStyle = '#fff6d8'; c.beginPath(); c.ellipse(x, y, r, r * .8, 0, 0, 7); c.stroke(); } c.restore(); });
const pfuetze = (L, k = 1) => { const u = WEG.PF.userData; if (u.wt) { u.wt.value = L.T; u.wa.value = k; } };
// carrera real (noche): bahn con weg
const renn = (c, L, x, z, ry, v, o = {}) => { spielt(c, L, o.K ?? 'ruhe', { bahn: weg({ x, z, ry, v, run: true, a: .05, ab: o.ab ?? -.4, ph: o.ph ?? 0, sc: c.spec.scale ?? 1, arme: o.arme }), dazu: o.dazu }); mimik(c, L.T, L.lt, o.m ?? 'angst', { blick: o.blick }); return c; };
// destello blanco cálido en t0
const blend = (L, t0, a = .9, d = .3, col = '255,248,226') => { const t = L.lt - t0; if (t < 0 || t > d) return; FX2D.push(c => { c.fillStyle = `rgba(${col},${a * (1 - t / d) ** 1.6})`; c.fillRect(0, 0, W, H); }); };
