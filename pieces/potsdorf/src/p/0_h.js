// ===== ayudas =====
const geht = (c, L, p0, p1, i = 0, ex = {}, v = 1) => { const p = p0.clone().lerp(p1, L.k); put(c, p.x, p.y + Math.abs(Math.sin(L.T * 9 + i)) * .1, p.z, Math.atan2(p1.x - p0.x, p1.z - p0.z)); actuar(c, 0, [[0, gehP(L.T, i, ex)]], { T: L.T });  return c; };
const rennt = (c, L, p0, p1, i = 0, ex = {}, e = 'worried') => { const p = p0.clone().lerp(p1, L.k); put(c, p.x, p.y + Math.abs(Math.sin(L.T * 13 + i)) * .3, p.z, Math.atan2(p1.x - p0.x, p1.z - p0.z)); actuar(c, 0, [[0, lauP(L.T, i, ex)]], { T: L.T }); cara(c, L.T + i, { expr: e, mouth: 'o' }); return c; };
const HOCK = { crouch: 1.0, lLx: 1.75, lRx: 1.6, lLk: 2.0, lRk: 1.9, lean: .3, aLx: 1.0, aRx: 1.0, aLz: -.3, aRz: -.3, aLe: 1.3, aRe: 1.3 };   // en cuclillas abrazando las rodillas
const hockt = (c, L, x, y, z, ry, ex = {}, e = 'worried', em) => { put(c, x, y, z, ry); actuar(c, 0, [[0, { ...HOCK, ...ex }]], { T: L.T, weight: false }); cara(c, L.T, { expr: e, mouth: em }); return c; };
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
const steht = (c, L, x, z, ry, pose = {}, e = 'neutral') => { put(c, x, 0, z, ry); A(c, L, pose, e);  return c; };
Object.assign(GEST.hug_self, { aLx: .8, aRx: .8, aLz: -.3, aRz: -.3, aLe: 1.0, aRe: 1.0, headX: .08 }); Object.assign(GEST.slump, { lean: .16, headX: .16 }); Object.assign(GEST.think, { aLx: .5, aLz: -.3, aLe: 1.1 }); Object.assign(GEST.hold, { aLx: 1.05, aRx: 1.05, aLe: .6, aRe: .6 }); Object.assign(GEST.hands_head, { aLe: 1.7, aRe: 1.7 });
const Fs = (c, L, ...a) => { for (const m of MAIN) if (m !== c) m.root.visible = false; F_(c, L, ...a); };

// ===== ayudas de POTSDORF =====
const at_ = X => (x, z, y = 0) => V(X + x, y, z), B_ = at_(ZBX), R_ = at_(ARX), GC_ = at_(GCX);
const kam = (L, a, b, e) => cm(a, b, L.k, e);
// calle. m: tag (cielo + pelos) | sommer (dentro del vaquero) | nacht (Nochevieja) | winter | sturm. o.f = hilo {r, span, riss, zit, kipp}; o.h = [peinado, {…}]
const str = (m, o = {}) => { use('ST'); const c = o.c ?? V(0, 0, 0); let hh = 1.5;
  if (m === 'tag') { day({ sun: [-60, 130, 90], exp: 1.12, fill: 20, laub: .5, ...o }); hemi.intensity = .95; }
  if (m === 'sommer') { day({ sun: [-55, 130, 95], exp: 1.14, fill: 9, laub: .5, ...o }); hemi.intensity = 1.0; hemi.color.setRGB(.8, .9, 1); HI.sky.visible = false; JE.m.visible = true; scene.fog.density = .0013; }
  if (m === 'nacht') { night(o.fill ?? 16, { fog: .002, exp: 1.18, ...o }); sun.intensity = 1.5; sun.color.setRGB(.5, .58, 1); hemi.intensity = .8; hemi.color.setRGB(.42, .48, 1); hemi.groundColor.setRGB(.34, .24, .3); HI.sky.visible = false; JE.m.visible = true; winLit(1.15); LAMPM.emissiveIntensity = 1.5; ROT.forEach((l, i) => { l.position.set(i ? 10 : -10, 9.5, c.z + 6); l.intensity = 150; l.distance = 60; }); hh = .55; }
  if (m === 'winter') { morgen({ sun: [-80, 90, 90], exp: 1.12, fill: 26, ...o }); cielo([.22, .36, .62], [.55, .66, .84], [.95, .86, .84], { cloud: .5, sunK: .6 }); scene.fog.color.setRGB(.80, .84, .92); scene.fog.density = .003; ST.sn.visible = true; winLit(1); LAMPM.emissiveIntensity = 1.2; SNOWK = 1; hh = 1.25; }
  if (m === 'sturm') { day({ sun: [-60, 120, 80], exp: 1.05, fill: 30, ...o }); cielo([.16, .20, .16], [.34, .40, .26], [.62, .66, .38], { cloud: 1, sunK: 0, sc: [.7, .74, .5], dk: [.2, .24, .16] }); sun.intensity = 2; hemi.intensity = 1.2; hemi.color.setRGB(.8, .9, .66); scene.fog.color.setRGB(.55, .60, .36); scene.fog.density = .0032; hh = 1.2; }
  HI.sky.visible = false; JE.m.visible = true; const U = JE.u, SK = { tag: [[.86, .47, .30], [1, .72, .53], [.86, .66, .56]], sommer: [[.90, .50, .31], [1, .76, .56], [.80, .64, .60]], nacht: [[.085, .032, .05], [.24, .10, .12], [.10, .055, .10]], winter: [[.86, .56, .46], [1, .82, .74], [.92, .82, .80]], sturm: [[.50, .40, .20], [.78, .68, .36], [.60, .56, .32]] }[m]; U.top.value.setRGB(...SK[0]); U.hor.value.setRGB(...SK[1]); scene.fog.color.setRGB(...SK[2]); U.jk.value = o.jk ?? (m === 'sommer' || m === 'nacht' ? 1 : 0); if (m === 'nacht') { U.jt.value.setRGB(.015, .04, .15); U.jh.value.setRGB(.06, .13, .34); } else { U.jt.value.setRGB(.05, .15, .42); U.jh.value.setRGB(.28, .50, .84); } U.licht.value.setRGB(...(m === 'nacht' ? [.5, .4, .5] : [1, .97, .86]));
  const T = NOWT, h = o.h ?? ['wellig', {}], w = m === 'sturm'; HA.set(h[0], { rz: w ? .30 + Math.sin(T * 7) * .10 : Math.sin(T * .9) * .025, rx: Math.sin(T * .7) * .02, hell: hh, ...h[1] });
  if (o.f) FD.set({ T, ...o.f }); if (o.m !== false) ME.set(T, { x0: o.f ? (o.f.r > 3 ? 7.4 : 5.4) : 8, ...(w ? { mode: 'angst' } : {}), ...(o.m ?? {}) }); sh(c, o.sh ?? 34); };
const zh = (o = {}) => { use('ZB'); innen({ h: .95, s: 2, fill: 26, exp: 1.08, sun: [-40, 90, 90], hc: [1, .97, .92], ...o }); sh(B_(o.x ?? 0, -3), 20); };
const pr = (o = {}) => { use('AR'); innen({ h: .95, s: 1.9, fill: 26, exp: 1.06, sun: [-40, 90, 90], hc: [.94, 1, 1], ...o }); sh(R_(0, -2), 20); };
const gcN = (o = {}) => { use('GC'); night(o.fill ?? 55, { sun: [-60, 90, 100], fog: .0011, exp: 1.55, cloud: .25, ...o }); mond(140, 300, -900, .045); hemi.intensity = 1.2; hemi.groundColor.setRGB(.44, .36, .28); winLit(1.3); GC.meer(NOWT, o.w ?? null, o.wh ?? 3, 1); sh(o.c ?? GC_(0, 0), o.sh ?? 26); };
const gcT = (o = {}) => { use('GC'); day({ sun: [-50, 130, 100], exp: 1.12, fill: 14, cloud: .4, ...o }); GC.meer(NOWT, null, 3, 0); sh(o.c ?? GC_(0, 6), o.sh ?? 30); };
const feuerw = (L, X, z = -120, n = 5, o = {}) => { for (let i = 0; i < n; i++) { const r = RNG(i * 29 + 7 + Math.floor((L.T + i * .37) / 1.5) * 13); r(); const t = (L.T + i * .37) % 1.5, w = o.w ?? 90, c = V(X + (r() - .5) * w, (o.y ?? 62) + r() * 34, z + (r() - .5) * 20); sparks({ lt: t }, c, 0, { n: 130, v: (o.v ?? 26) * (.8 + r() * .5), s: o.s ?? 1.5, dur: 1.45, g: 5, seed: i + 3, col: [0xff4a6a, 0xffd23f, 0x5ad8ff, 0x7aff7a, 0xff8af0, 0xffffff][Math.floor(r() * 6)] }); } };
const schnee = L => { let n = 0; const r = RNG(5); const d = V(0, 0, 0); camera.getWorldDirection(d); const c = camera.position.clone().addScaledVector(d, 18); _fc.setHex(0xffffff); for (; n < 260; n++) { _fd.position.set(c.x + (r() - .5) * 40 + Math.sin(L.T + n) * .8, c.y + 14 - ((L.T * (3 + r() * 3) + r() * 30) % 30), c.z + (r() - .5) * 34); _fd.scale.setScalar(.14 + r() * .16); _fd.updateMatrix(); SPARK.setMatrixAt(n, _fd.matrix); SPARK.setColorAt(n, _fc); } SPARK.count = n; SPARK.visible = true; SPARK.instanceMatrix.needsUpdate = true; if (SPARK.instanceColor) SPARK.instanceColor.needsUpdate = true; };
const wind = (L, c, n = 22, o = {}) => nebel(L, c, 22, { n, op: .55, s: 15, col: [.62, .70, .34], v: 6, h: 9, ...o });
// uña gigante: punta en (x,y,z)
const nagel = (x, y, z, rz = 0, rx = 0, ry = 0, s = 1) => { show(FING, x, y, z, 0, s); FING.rotation.order = 'YXZ'; FING.rotation.set(rx, ry, rz); };
// tendedero principal entre las dos ventanas
const WA = V(-15.4, 12.9, .4), WB = V(15.4, 12.9, .4);
const wl = (L, sag = 1.3, n = 6, o = {}) => { LEIN[0].userData.haeng(o.a ?? WA, o.b ?? WB, sag, .15); for (let i = 0; i < n; i++) { const k = (i + 1) / (n + 1), p = (o.a ?? WA).clone().lerp(o.b ?? WB, k); p.y -= sag * 4 * k * (1 - k); show(HEMD[i], p.x, p.y, p.z, 0, o.s ?? 1); HEMD[i].rotation.x = Math.sin(L.T * 2.2 + i) * .16; } };
const amF = (c, L, s, pose = {}, e = 'happy', em) => { put(c, s * 17.7, 7.5, 0, -s * (PI / 2 - .62)); A(c, L, pose, em ? { expr: e, mouth: em } : e); c.blob.visible = false; return c; };   // asomado a su ventana
// fila de gente a un lado
const reihe = (L, side, n, mode, o = {}) => { const l = VOLK.filter(c => !c.root.visible).slice(o.from ?? 0, (o.from ?? 0) + n); l.forEach((c, i) => { const x = side * ((o.x ?? 8) + (i % 2) * 2.7), z = (o.z ?? 6) - i * (o.dz ?? 2.6); crowdGuy(c, x, z, L, i + (side > 0 ? 5 : 0), { mode, jit: 0, ry: o.ry ?? (-side * .35), ...o }); }); return l; };
const beide = (L, n, mode, o = {}) => { reihe(L, -1, n, mode, o); reihe(L, 1, n, mode, o); };
const hoch = (L, i = 0) => Math.abs(Math.sin(L.T * 8 + i)) * .5;
// tirar de la cuerda: c = lista, side; los dos cabos salen del nudo del desgarro hacia atrás para ver las caras
const PULL = (T, i, k = 1) => ({ aLx: 1.42 + Math.sin(T * 8 + i) * .1, aRx: 1.3 + Math.sin(T * 8 + i) * .1, aLz: -.2, aRz: -.2, aLe: .25, aRe: .35, lean: -.24 * k - Math.sin(T * 8 + i) * .06, lLx: .55, lRx: .1, lLk: .15, lRk: .5, crouch: .22, headX: .12 });
const knoten = () => { const p = FD.punkt(Z0); return V(p.x, p.y, Z0); };
const zug = (L, list, side, slot, o = {}) => { const K = V(side * (o.x0 ?? 3.9), 0, Z0 - (o.dz0 ?? 3.6)), dx = side * (o.dx ?? 1.15), dz = -(o.dz ?? 2.7); list.forEach((c, i) => { const x = K.x + dx * i, z = K.z + dz * i; put(c, x, 0, z, Math.atan2(-x, Z0 + 2.5 - z) ); A(c, L, PULL(L.T, i * .5, o.k ?? 1), { expr: o.e ?? 'determined', mouth: ['grimace', 'talk_wide', 'grimace'][i % 3] }); c.root.position.x += side * Math.sin(L.T * 8) * .08; }); POST.unshift(() => { const pts = [knoten()]; list.forEach(c => pts.push(handW(c, 'R').add(handW(c, 'L')).multiplyScalar(.5))); const e = pts[pts.length - 1].clone(); pts.push(V(e.x + side * .8, 1, e.z - 2.4)); LEIN[slot].userData.zieh(pts, .19); }); };
const wickel = (n = 4) => { const p = knoten(), R = FD.radius(Z0) + .16; for (let i = 0; i < n && i < 4; i++) { const q = []; for (let j = 0; j <= 14; j++) { const a = j / 14 * 6.4; q.push(V(p.x + Math.cos(a) * R, p.y + Math.sin(a) * R, Z0 - .8 + i * .5 + j * .035)); } LEIN[3 + i].userData.zieh(q, .19); } };
const LQ = ['LINKS', 'RECHTS'], seiten = (L, y = .24) => { badge('cyan', '← LINKS', W * .27, H * y, L.lt / .25, 1, .62); badge('red', 'RECHTS →', W * .73, H * y, (L.lt - .1) / .25, 1, .62); };
const LINKSV = () => [KIDS[0], ELT[0], KIDS[2], bml, KIDS[4], ELT[2]], RECHTSV = () => [bruno, oma, bmr, ELT[1], KIDS[1], ELT[3]];
const RI = { r: 1.75, span: .22 };   // hilo gastado de Nochevieja
const welleS = (L, n, o = {}) => { const k = L.k, d = L.d, w = lerp(-20, 7, clamp(L.lt / Math.max(.5, d * .98))); gcN({ w: o.w ?? w, wh: o.h ?? 3 }); feuerw(L, GCX, -150, 4, { y: 58, w: 70 }); const y = Math.sin(clamp((L.lt - d * .22) / (d * .74)) * PI) * (o.y ?? 5.2); put(sabine, GCX, y - .5, -2.6, o.ry ?? .12); A(sabine, L, y > .3 ? { aLx: 2.7, aRx: 2.7, aLz: .6, aRz: .6, lLx: .7, lRx: .3, lLk: 1.2, lRk: 1, headX: -.12 } : { crouch: .4, lLx: .4, lRx: .4, lLk: .8, lRk: .8, aLx: -.4, aRx: -.4, lean: .2 }, { expr: 'joy', mouth: 'laugh' }); sabine.blob.visible = false; if (n) { badge('gold', `WELLE ${n}`, W / 2, H * .17, L.lt / .22, 1, .95); } };
const jucken = (L, amp = 1) => { A(sabine, L, { aRx: -.75, aRz: .1, aRe: .9 + Math.sin(L.T * 24) * .25 * amp, aLx: .7, aLz: .7, aLe: 1.5, lean: .16, twist: .35 + Math.sin(L.T * 12) * .12, headX: -.05, headZ: Math.sin(L.T * 10) * .12, lLx: .25, lLk: .5, sx: Math.sin(L.T * 12) * .1 }, { expr: 'worried', eyes: 'squint', mouth: 'grimace' }); };

const NA = o => str('nacht', { f: RI, ...o });
const oben = (c, z = Z0, ry = 0, dy = 0) => { put(c, 0, 0, z, ry); const p = FD.oben(z); c.root.position.set(p.x, p.y + dy, z); c.blob.visible = false; return c; };
const amS = (c, x, z = 8, ry = 0) => put(c, GCX + x, 0, z, ry);
const strandvolk = (T, mode = 'jubel', o = {}) => ME.set(T, { X: GCX, quer: 1, x1: 34, z1: 9, z0: 44, n: 190, mode, ry: PI, ...o });
