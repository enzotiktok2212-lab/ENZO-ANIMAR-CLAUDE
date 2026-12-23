// ===== ayudas de TRESOR =====
const RN = s => { const r = RNG(s * 7919 + 131); r(); r(); r(); return r; };
const TAG = { day, dusk, night, morgen };
const VP = (x, z, y = 0) => V(x, y, TZ + z), AP = (x, z, y = 0) => V(ARX + x, y, z), KP = (x, z, y = 0) => V(KUX + x, y, z), RP = (x, z, y = 0) => V(RTX + x, y, z);
// plaza: hora m, estado de la puerta v (ver tresor().set)
// ort: gira y desplaza el pueblo bajo los actores → otro fondo con las mismas coordenadas [x, z del pueblo, dirección de la vista]
const ORT = { baum: [-19, -3, -16, -21], glue: [18, 24, 16, -8], haus: [-28, 22, -1, -.12], sued: [2, 24, .1, 1], markt: [20, 6, 20, -13], rat: [-24, -36, .1, -1] };
const pl = (m, v, o = {}) => { use('ST'); if (o.ort) { TR.g.visible = false; if (o.ort === 'baum') { SCHNEE.visible = false; ST.BENCH.forEach(b => { b.visible = false; }); } const [x, z, dx, dz] = ORT[o.ort], a = Math.atan2(dx, -dz); ST.g.rotation.y = a; ST.g.position.set(-(x * Math.cos(a) + z * Math.sin(a)), 0, 11 - (-x * Math.sin(a) + z * Math.cos(a))); } m === 'night' ? night(o.fill ?? 30, o) : TAG[m]({ fill: 26, ...o }); TR.set(v || {}); sh(o.c ?? V(0, 0, TZ + 8), o.sh ?? 34); };
const ar = (o = {}) => { use('AR'); innen({ h: .55, s: .9, fill: 34, hc: [.9, .9, 1], ...o }); AR.set(o); if (o.po === false) AR.PO.visible = false; sh(V(ARX, 0, o.z ?? 0), o.sh ?? 30); };
const ku = (o = {}) => { use('KU'); innen({ h: 1, s: .5, fill: 40, exp: 1, ...o }); sh(V(KUX, 0, 0), 26); };
const rt = (m = 'day', o = {}) => { use('RT'); m === 'night' ? night(o.fill ?? 34, o) : TAG[m]({ fill: 26, ...o }); if (sky.moon.visible) sky.moon.position.x += RTX; sh(V(RTX, 0, 4), o.sh ?? 26); };
const A = (c, L, p, e) => { actuar(c, 0, [[0, p]], { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
const AA = (c, L, seq, e) => { actuar(c, L.lt, seq, { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
const handW = (c, s = 'R') => { c.root.updateMatrixWorld(true); return (s === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)); };
// objeto llevado delante con las dos manos: se coloca en el punto medio entre las manos, mirando como el personaje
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
const zahlen = (x, y, z, s = 1, o = {}) => { [-15, -5, 5].forEach((d, i) => show(Z202[i], x + d * s, y, z, 0, s)); if (o.sechs) show(Z6, x + 15 * s, y, z, 0, s); if (o.sieben) show(ZI7, x + 15 * s, y, z, 0, s); };
const boden = (L, y = 0) => y;
const FWC = [0xffd23f, 0xff3a4a, 0x4aff7a, 0x4ac8ff, 0xff7aff, 0xffffff];
const fw = (L, bs) => bs.forEach(([t, x, y, z, s = 1, c = 0], i) => sparks(L, V(x, y, z), t, { n: 110, v: 17 * s, g: 3, dur: 1.9, s: 1.1 * s, col: FWC[c % 6], seed: i + 3 }));
// el propio vídeo en el televisor
const VID = new Image(); await new Promise(r => { VID.onload = VID.onerror = r; VID.src = './src/video.jpg'; });
const tvBild = k => TV.S.set(k, (c, w, h) => { if (VID.width) { const s = Math.max(w / VID.width, h / VID.height); c.drawImage(VID, (w - VID.width * s) / 2, (h - VID.height * s) / 2, VID.width * s, VID.height * s); } else { c.fillStyle = '#6ab8f0'; c.fillRect(0, 0, w, h); } c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, h - 22, w, 22); c.fillStyle = '#ff2a4a'; c.fillRect(0, h - 22, w * .3, 22); });
