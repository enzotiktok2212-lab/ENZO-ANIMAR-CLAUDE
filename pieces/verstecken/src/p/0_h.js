// ===== ayudas de VERSTECKEN =====
const at_ = X => (x, z, y = 0) => V(X + x, y, z); const S_ = at_(SPX), V_ = at_(VSX), H_ = at_(HMX), Z_ = at_(ZIX), C_ = at_(SHX), T_ = at_(THX), J_ = at_(GTX), O_ = at_(OMX), P0_ = at_(PAX);
const TAG = { day, dusk, night, morgen }; const licht = (m, o) => m === 'night' ? night(o.fill ?? 26, o) : TAG[m]({ fill: 14, ...o });
const rotL = (i, x, y, z, k = 75) => { ROT[i].position.set(x, y, z); ROT[i].intensity = k; };
// calle: cx,cz = centro de la acción
const st = (m, o = {}) => { use('ST'); licht(m, o); const c = o.c ?? V(0, 0, 0); if (m === 'night') { ST.T.licht(.75); const L6 = [47, 24, 1, -22, -45, -68].map((z, i) => [z, i % 2 ? -1 : 1]).sort((a, b) => Math.abs(a[0] - c.z) - Math.abs(b[0] - c.z)); L6.slice(0, 2).forEach(([z, s], i) => rotL(i, s * 9.6, 8.6, z)); } sh(c, o.sh ?? 34); };
const sp = (m, o = {}) => { use('SP'); licht(m, o); if (m === 'night') { rotL(0, SPX - 14, 8.6, 14); rotL(1, SPX + 16, 8.6, 12); } SP.SW.forEach((q, i) => { q.rotation.x = Math.sin(NOWT * 1.5 + i) * .14; }); sh(o.c ?? S_(0, 8), o.sh ?? 36); };
// escondite por dentro; o.vorn = se ve la pared con la escotilla (cámara mira hacia fuera)
const vs = (o = {}) => { use('VS'); if (o.vorn) { night(o.fill ?? 12, { moon: false, laub: 0, ...o }); VS.FW.visible = VS.OUT.visible = true; rotL(0, VSX - 7, 8.4, 19, 80); } else { innen({ h: .62, s: o.s ?? .8, fill: o.fill ?? 14, hc: [1, .84, .7], exp: 1.12, ...o }); if (o.rot) rotL(0, VSX + 2, 4, 9, o.rot); } LAMP.position.set(VSX + 2.4, 3.4, -.6); LAMP.intensity = o.lamp ?? 26; LAMP.color.setHex(0xffc080); sh(V_(0, 0), 14); };
const hm = (o = {}) => { use('HM'); SETS.HM.vor.visible = !!o.vor; innen({ h: .95, s: 1.3, fill: 24, exp: 1.04, hc: [1, .97, .92], ...o }); K2.fensterlicht(o.f ?? 'nacht'); LAMP.position.set(HMX + (o.lx ?? 5.4), 8.2, o.lz ?? -1); LAMP.intensity = o.lamp ?? 80; LAMP.color.setHex(0xffe0b8); sh(o.c ?? H_(0, -3), o.sh ?? 26); };
const zi = (o = {}) => { use('ZI'); innen({ h: .75, s: 1, fill: 18, hc: [.86, .9, 1], exp: 1.05, ...o }); K2.fensterlicht(o.f ?? 'nacht'); LAMP.position.set(ZIX, 8.6, 1); LAMP.intensity = o.lamp ?? 80; LAMP.color.setHex(0xffe4c0); sh(Z_(0, -2), 22); };
const sc = (o = {}) => { use('SH'); licht(o.m ?? 'morgen', { sun: [-50, 120, 80], exp: 1.32, fill: 30, ...o }); sh(o.c ?? C_(0, 0), o.sh ?? 32); };
const th = (o = {}) => { use('TH'); licht(o.m ?? 'day', { sun: [-60, 110, 90], ...o }); sh(o.c ?? T_(-6, 0), o.sh ?? 26); };
const gt = (o = {}) => { use('GT'); licht(o.m ?? 'day', o); sh(o.c ?? J_(0, 0), o.sh ?? 30); };
const om = (o = {}) => { use('OM'); SETS.OM.pk.visible = true; innen({ h: .95, s: 1.3, fill: 24, exp: 1.05, hc: [1, .97, .92], ...o }); K2.fensterlicht(o.f ?? 'abend'); LAMP.position.set(OMX + (o.lx ?? 0), 8, -1); LAMP.intensity = o.lamp ?? 80; LAMP.color.setHex(0xffe0b8); OM.pendel(Math.sin(NOWT * 4.5) * .2); sh(O_(0, -4), 22); };
// página sobre la mesa: centro (fila) y luz
const pa = (o = {}) => { use('PA'); innen({ h: .8, s: 1.5, fill: 0, exp: 1.02, sun: [-60, 90, 40], ...o }); LAMP.position.set(PAX - 7, 9, -4); LAMP.intensity = 60; LAMP.color.setHex(0xffe8cc); show(SEITE, PAX, .05, 0).rotation.set(-Math.PI / 2, 0, o.rz ?? -.04); SEITE.zeig(o.z ?? {}); sh(P0_(0, 0), 14); };
const YP = [330, 510, 690, 870, 1050].map(y => (y - 700) / 100);   // z de cada fila de la página en PA
// Sucher: abrigo con vuelo al andar; linterna en la mano; o.mask 'on' | 'off' (en la otra mano) | 'up'
const saum = (c, v = 0, i = 0) => c.props.saum.forEach((k, j) => { const a = k.userData.a, f = Math.cos(a); k.rotation.set(-.1 - v * (.16 + Math.max(0, -f) * .32) - Math.sin(NOWT * 9 + j * .8 + i) * .13 * v, a, 0); });
const LICHTM = () => { LAMP.color.setHex(0xffb050); LAMP.distance = 34; };
const lat = (c, n = 0, side = 'R', k = 34, off = 0) => POST.push(() => { const m = handW(c, side); const g = [...LAT, LATX][n]; show(g, m.x, m.y - .85, m.z, c.root.rotation.y, 1.35); g.rotation.x = Math.sin(NOWT * 5 + n) * .1; if (k && !off) { LICHTM(); LAMP.position.set(m.x + Math.sin(c.root.rotation.y) * .8, m.y - 1.2, m.z + Math.cos(c.root.rotation.y) * .8); LAMP.intensity = k; } });
const LP = { lean: .1, aRx: 1.25, aRz: .12, aRe: .35, aLx: .15, aLz: .1, aLe: .3 };
const maskOff = (c, side = 'L') => { c.props.mask.visible = false; if (side) POST.push(() => { const m = handW(c, side); show(MASKE, m.x, m.y - .3, m.z, c.root.rotation.y + .3, 1.05); }); };
const kapOff = c => { c.props.kap.visible = false; c.props.haar.visible = true; };
// el Sucher anda: de p0 a p1 (V) en todo el plano
const geht = (c, L, p0, p1, i = 0, ex = {}, v = 1) => { const p = p0.clone().lerp(p1, L.k); put(c, p.x, p.y + Math.abs(Math.sin(L.T * 9 + i)) * .1, p.z, Math.atan2(p1.x - p0.x, p1.z - p0.z)); actuar(c, 0, [[0, gehP(L.T, i, ex)]], { T: L.T }); if (c.props.saum) saum(c, v, i); return c; };
const rennt = (c, L, p0, p1, i = 0, ex = {}, e = 'worried') => { const p = p0.clone().lerp(p1, L.k); put(c, p.x, p.y + Math.abs(Math.sin(L.T * 13 + i)) * .3, p.z, Math.atan2(p1.x - p0.x, p1.z - p0.z)); actuar(c, 0, [[0, lauP(L.T, i, ex)]], { T: L.T }); cara(c, L.T + i, { expr: e, mouth: 'o' }); return c; };
const HOCK = { crouch: 1.0, lLx: 1.75, lRx: 1.6, lLk: 2.0, lRk: 1.9, lean: .3, aLx: 1.0, aRx: 1.0, aLz: -.3, aRz: -.3, aLe: 1.3, aRe: 1.3 };   // en cuclillas abrazando las rodillas
const hockt = (c, L, x, y, z, ry, ex = {}, e = 'worried', em) => { put(c, x, y, z, ry); actuar(c, 0, [[0, { ...HOCK, ...ex }]], { T: L.T, weight: false }); cara(c, L.T, { expr: e, mouth: em }); return c; };
// sentado en el suelo del escondite
const boden_ = (c, L, x, z, ry, ex = {}, e = 'worried', em) => { sit(c, x, .1 + .1, z, ry, L, { lLx: 1.45, lRx: 1.45, lLk: .5, lRk: .7, aLx: .7, aRx: .7, aLz: -.1, aRz: -.1, aLe: .7, aRe: .7, ...ex }); cara(c, L.T, { expr: e, mouth: em }); return c; };
const cx = (X, a, b, k, e) => { const q = [...a], r = [...b]; q[0] += X; q[3] += X; r[0] += X; r[3] += X; cm(q, r, k, e); };   // cámara en coordenadas del escenario
const RN = s => { const r = RNG(s * 7919 + 131); r(); r(); r(); return r; };
const A = (c, L, p, e) => { actuar(c, 0, [[0, p]], { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
const AA = (c, L, seq, e) => { actuar(c, L.lt, seq, { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
const handW = (c, s = 'R') => { c.root.updateMatrixWorld(true); return (s === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)); };
const trag = (o, c, d = [0, .3, .2], s = 1, ry = 0) => POST.push(() => { const m = handW(c, 'R').add(handW(c, 'L')).multiplyScalar(.5), a = c.root.rotation.y; show(o, m.x + Math.sin(a) * d[2] + Math.cos(a) * d[0], m.y + d[1], m.z + Math.cos(a) * d[2] - Math.sin(a) * d[0], a + ry, s); });
const inR = (o, c, d = [0, .3, .2], s = 1, side = 'R', ry = 0) => POST.push(() => { const m = handW(c, side), a = c.root.rotation.y; show(o, m.x + Math.sin(a) * d[2] + Math.cos(a) * d[0], m.y + d[1], m.z + Math.cos(a) * d[2] - Math.sin(a) * d[0], a + ry, s); });
const TRAG = { aLx: 1.15, aRx: 1.15, aLz: -.12, aRz: -.12, aLe: .7, aRe: .7 }, HOCHK = { aLx: 2.5, aRx: 2.5, aLz: -.1, aRz: -.1, aLe: .5, aRe: .5 };
const PUSH = { aLx: 1.5, aRx: 1.5, aLe: .25, aRe: .25, lean: .3, headX: -.15 };
const gehP = (T, i, ex = {}) => ({ ...walkP(T, i), ...ex }), lauP = (T, i, ex = {}) => ({ ...runP(T, i), ...ex });
const ueber = (k, a, b, h) => { const p = a.clone().lerp(b, k); p.y += Math.sin(k * PI) * h; return p; };
const hop = (L, i = 0, v = 7, h = .3) => Math.abs(Math.sin(L.T * v + i)) * h;
const voll = (c, L, y0 = .25, y1 = .1, d0 = 15.5, d1 = 14, p = .08) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 2.9);
const halb = (c, L, y0 = .3, y1 = .15, d0 = 10, d1 = 8.8, p = .05) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 4.2);
const nah = (c, L, y0 = .2, y1 = .1, d0 = 6.6, d1 = 5.8, p = .02) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 4.75);
const stern = (p, k, s = 1, col = '#ffffff') => { if (k <= 0 || k >= 1) return; FX2D.push(c => { const [x, y, z] = proj(p); if (z >= 1) return; const R = Math.sin(k * PI) * 70 * s; c.save(); c.translate(x, y); c.rotate(k * .9); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 24; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, q = i % 2 ? R * .16 : R; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.fill(); c.restore(); }); };
const rand = (L, k, r = .5) => { const b = Math.pow(Math.max(0, Math.sin(L.T * 7.6)), 6) * .16 * r, a = clamp(k + b); FX2D.unshift(c => { const g = c.createRadialGradient(W / 2, H * .42, H * lerp(.36, .2, a), W / 2, H * .45, H * lerp(.74, .56, a)); g.addColorStop(0, 'rgba(4,2,10,0)'); g.addColorStop(1, `rgba(4,2,10,${(.95 * a).toFixed(3)})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }); };
const stampf = (L, ts, k = 1.6) => { for (const t of ts) { const d = L.lt - t; if (d >= 0 && d < .24) SHAKE = Math.max(SHAKE, k * (1 - d / .24)); } };
const seg = (L, a, b, e = easeInOut) => e(clamp((L.lt - a) / (b - a)));
const volk = (L, cx, cz, n, r0, r1, mode, o = {}) => crowdAt(L, cx, cz, n, r0, r1, o.seed ?? 5, { mode, list: VOLK, gap: 1, ...o });
const WELLE = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.86, 1, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, side: THREE.DoubleSide })); m.userData.nosh = m.userData.noAO = true; const g = P_(new THREE.Group()); m.rotation.x = -PI / 2; g.add(m); g.M = m; return g; });
const ring = (L, c, t0, o = {}) => { const t = (L.lt - t0) / (o.dur ?? .45); if (t <= 0 || t >= 1) return; const w = WELLE.find(g => !g.visible); if (!w) return; show(w, c.x, c.y + .12, c.z, 0, .5 + easeOut(t) * (o.r ?? 10)); w.M.material.color.setHex(o.col ?? 0xffffff); w.M.material.opacity = (1 - t) * (o.a ?? .8); };
const spritz = (L, c, t0, o = {}) => sparks(L, c, t0, { n: 130, v: 11, s: .25, up: 9, g: 13, dur: .85, col: 0xf4f9ff, seed: 12, ...o });
const tempo = (L, a = 1, cy = .45) => { if (a <= .02) return; const r = RNG(Math.floor(L.T * 30) + 3); FX2D.push(c => { c.save(); c.translate(W / 2, H * cy); c.fillStyle = `rgba(255,255,255,${(.5 * a).toFixed(3)})`; for (let i = 0; i < 34; i++) { const g = r() * 6.283, r0 = W * (.62 + r() * .3), w = .006 + r() * .012; c.beginPath(); c.moveTo(Math.cos(g) * r0, Math.sin(g) * r0); c.lineTo(Math.cos(g - w) * H, Math.sin(g - w) * H); c.lineTo(Math.cos(g + w) * H, Math.sin(g + w) * H); c.fill(); } c.restore(); }); };
const blitz = (L, t0, a = .5) => { const t = L.lt - t0; if (t >= 0 && t < .12) grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, a * (1 - t / .12)); };
// ---------- atajos de plano ----------
const F_ = (c, L, d0 = 6.6, d1 = 5.6, side = 0, dy = 0) => onFace(c, d0, dy, side, 40, L.k, d1);
const lauf = (L, list, e = 'shock') => list.forEach(([c, x0, z0, x1, z1], i) => { rennt(c, L, V(x0, 0, z0), V(x1, 0, z1), i * 1.7, {}, e); });
const steht = (c, L, x, z, ry, pose = {}, e = 'neutral') => { put(c, x, 0, z, ry); A(c, L, pose, e); if (c.props.saum) saum(c, .15); return c; };
const such_ = (c, L, x, z, ry, n = 0, k = 34, pose = {}) => { put(c, x, 0, z, ry); A(c, L, { ...LP, ...pose }); saum(c, .25, n); lat(c, n, 'R', k, !k); return c; };
const pg = (L, r0, r1, h0, h1, z = {}, x0 = 0, x1 = 0, e) => { pa({ z }); if (x0 || x1) { h0 = Math.max(h0 * 1.12, 22.6); h1 = Math.max(h1 * 1.12, 21.4); x0 *= .08; x1 *= .08; } if (!x0 && !x1) { h0 *= 1.24; h1 *= 1.24; } cx(PAX, [x0, h0, r0 + h0 * .16, x0, 0, r0 + h0 * .055, 42], [x1, h1, r1 + h1 * .1, x1, 0, r1 + h1 * .055, 42], L.k, e); };
const mk_y = (L, i, t0 = .1) => { const k = seg(L, t0, t0 + .3); if (k > 0) FX2D.push(c => { const a = proj(V(PAX - 4.4, .12, YP[i] - .62)), b = proj(V(PAX + 4.6, .12, YP[i] + .78)); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(255,214,60,.75)'; c.beginPath(); c.roundRect(a[0], a[1], (b[0] - a[0]) * k, b[1] - a[1], 18); c.fill(); c.restore(); }); };
const loecher = () => FX2D.unshift(g => { const y0 = H * .115, y1 = H * .8, r = 46; g.save(); g.beginPath(); g.rect(0, 0, W, H); g.roundRect(34, y0, W - 68, y1 - y0, r); const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#1c56b4'); q.addColorStop(.11, '#2f74dc'); q.addColorStop(.8, '#2a68c8'); q.addColorStop(1, '#123a80'); g.fillStyle = q; g.fill('evenodd'); g.lineWidth = 16; g.strokeStyle = '#0f3576'; g.beginPath(); g.roundRect(34, y0, W - 68, y1 - y0, r); g.stroke(); g.lineWidth = 5; g.strokeStyle = '#6ea4f4'; g.beginPath(); g.roundRect(22, y0 - 12, W - 44, y1 - y0 + 24, r + 10); g.stroke(); g.fillStyle = 'rgba(8,26,60,.35)'; for (let i = 0; i < 9; i++) g.fillRect(90 + i * 104, H * .845, 60, 10); g.restore(); });   // rendija de la Papiertonne
const spalt = L => loecher();
Object.assign(GEST.hug_self, { aLx: .8, aRx: .8, aLz: -.3, aRz: -.3, aLe: 1.0, aRe: 1.0, headX: .08 }); Object.assign(GEST.slump, { lean: .16, headX: .16 }); Object.assign(GEST.think, { aLx: .5, aLz: -.3, aLe: 1.1 }); Object.assign(GEST.hold, { aLx: 1.05, aRx: 1.05, aLe: .6, aRe: .6 }); Object.assign(GEST.hands_head, { aLe: 1.7, aRe: 1.7 });
const Fs = (c, L, ...a) => { for (const m of MAIN) if (m !== c) m.root.visible = false; F_(c, L, ...a); };
