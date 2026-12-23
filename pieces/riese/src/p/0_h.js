// ===== ayudas de RIESE =====
const RN = s => { const r = RNG(s * 7919 + 131); r(); r(); r(); return r; };
const TAG = { day, gold: gold_, alarm, weiss, stink };
const SX = { TA: TAX, OM: OMX, BA: BAX, GE: GEX, TF: TFX, HO: HOX, FE: FEX, GI: GIX, FA: FAX, ST: STX, WA: WAX, AU: AUX, KL: KLX, AN: 0 };
// escenario + luz + sombras. o: {c: centro de la sombra, sh: radio, w: viento, …luz}
const FOG = { AN: .00045, GI: .00025, FA: .0008, AU: .001, TA: .0014 };
const setze = (key, m = 'day', o = {}) => { use(key); if (FOG[key] && o.fog == null) o = { ...o, fog: FOG[key] * (m === 'day' ? 1 : m === 'weiss' ? 2 : 1.5) }; m === 'innen' ? innen(o) : TAG[m](o); const X = SX[key], c = o.c ?? [0, 0, 0]; NUBEN.group.position.x = X; if (o.w != null) WIND.value = o.w; sh(V(X + c[0], c[1], c[2]), o.sh ?? 46); return X; };
const A = (c, L, p, e) => { actuar(c, 0, [[0, p]], { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
const AA = (c, L, seq, e) => { actuar(c, L.lt, seq, { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
const handW = (c, s = 'R') => { c.root.updateMatrixWorld(true); return (s === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)); };
const hold = (o, c, s = 'R', p = [0, -.4, .2], r = [0, 0, 0], k = 1) => attach(o, (s === 'L' ? c.aL : c.aR).hand, p, r, k);
const zahl = (t, p, k, kind = 'num') => badge3(kind, t, p, k);
const volk = (L, cx, cz, n, r0, r1, mode, o = {}) => crowdAt(L, cx, cz, n, r0, r1, o.seed ?? 5, { mode, gap: 1.0, list: VOLK, ...o });
const voll = (c, L, y0 = .25, y1 = .1, d0 = 15.5, d1 = 14, p = .08) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 2.9);
const halb = (c, L, y0 = .3, y1 = .15, d0 = 10, d1 = 8.8, p = .05) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 4.2);
const nah = (c, L, y0 = .2, y1 = .1, d0 = 6.6, d1 = 5.8, p = .02) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 4.75);
const hop = (L, i = 0, v = 7, h = .3) => Math.abs(Math.sin(L.T * v + i)) * h;
const stern = (p, k, s = 1, col = '#ffffff') => { if (k <= 0 || k >= 1) return; FX2D.push(c => { const [x, y, z] = proj(p); if (z >= 1) return; const R = Math.sin(k * PI) * 70 * s; c.save(); c.translate(x, y); c.rotate(k * .9); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 24; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, q = i % 2 ? R * .16 : R; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.fill(); c.restore(); }); };
const rand = (L, k, r = .5) => { const b = Math.pow(Math.max(0, Math.sin(L.T * 7.6)), 6) * .16 * r, a = clamp(k + b); FX2D.unshift(c => { const g = c.createRadialGradient(W / 2, H * .42, H * lerp(.36, .2, a), W / 2, H * .45, H * lerp(.74, .56, a)); g.addColorStop(0, 'rgba(4,2,10,0)'); g.addColorStop(1, `rgba(4,2,10,${(.95 * a).toFixed(3)})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }); };
const stampf = (L, ts, k = 1.6) => { for (const t of ts) { const d = L.lt - t; if (d >= 0 && d < .24) SHAKE = Math.max(SHAKE, k * (1 - d / .24)); } };
const beb = (L, k = 1) => { SHAKE = Math.max(SHAKE, k); };
// nube que crece desde c: k 0–1 crecimiento, R radio final
const wolke = (L, c, R, k, o = {}) => { const n = o.n ?? 40, e = easeOut(clamp(k)); if (k <= 0) return; for (let i = 0; i < n; i++) { const r = RN(i * 3 + (o.seed ?? 1)), a = r() * 6.283, b = Math.sqrt(r()), h = r(), d = b * R * e; puff(c.x + Math.cos(a) * d + Math.sin(L.T * .8 + i) * R * .03, c.y + h * (o.h ?? R * .7) * e + (o.up ?? 0) * L.lt, c.z + Math.sin(a) * d * (o.fz ?? 1), (o.s ?? R * .7) * (.55 + r() * .7) * (.35 + e * .65), (o.op ?? .8) * (.6 + r() * .4), o.col ?? (i % 4 ? 0xffffff : 0xe8ecf6), i + L.T * .15 * (i % 2 ? 1 : -1)); } };
// chorro: partículas de a hacia dir, continuas. t = segundos desde el inicio
const strahl = (L, a, dir, t, o = {}) => { if (t <= 0) return; const n = o.n ?? 30, D = o.d ?? 1.2; for (let i = 0; i < n; i++) { const r = RN(i * 5 + (o.seed ?? 9)), ph = ((t / D) + i / n); const cyc = ph % 1; if (t < cyc * D) continue; const v = o.v ?? 14, s = o.sp ?? .3, q = cyc * D; puff(a.x + (dir.x + (r() - .5) * s) * v * q, a.y + (dir.y + (r() - .5) * s) * v * q - (o.g ?? 0) * q * q, a.z + (dir.z + (r() - .5) * s) * v * q, (o.s0 ?? .8) + (o.s ?? 5) * cyc, (o.op ?? .85) * (1 - cyc) * Math.min(1, cyc * 8), Array.isArray(o.col) ? o.col[i % o.col.length] : o.col ?? 0xffffff, i + q); } };
// rachas de viento a través de la escena en la dirección ry, centradas en c
const boe = (L, c, ry, o = {}) => { const n = o.n ?? 10, sp = o.sp ?? 60, rg = o.r ?? 40; BOE.forEach((b, i) => { if (i >= n) return; const r = RN(i * 11 + 4), q = ((L.T * sp / (rg * 2) + r()) % 1) * 2 - 1, side = (r() - .5) * (o.w ?? 24), y = (o.y ?? 2) + r() * (o.h ?? 12); b.visible = true; const s = o.s ?? 1; b.position.set(c.x + Math.sin(ry) * q * rg + Math.cos(ry) * side, c.y + y, c.z + Math.cos(ry) * q * rg - Math.sin(ry) * side); b.rotation.set(0, ry, 0); b.scale.setScalar(s * (.7 + r() * .6)); b.material.opacity = (o.op ?? .42) * Math.cos(q * PI / 2); b.material.color.set(o.col ?? 0xffffff); }); };
// hojas que vuelan con el viento
const _bl = new THREE.Object3D(), _bc = new THREE.Color(); const laub = (L, c, ry, o = {}) => { const n = o.n ?? 70, rg = o.r ?? 30, sp = o.sp ?? 30; for (let i = 0; i < n; i++) { const r = RN(i * 5 + 2), q = ((L.T * sp * (.7 + r() * .6) / (rg * 2) + r()) % 1) * 2 - 1, side = (r() - .5) * (o.w ?? 24); _bl.position.set(c.x + Math.sin(ry) * q * rg + Math.cos(ry) * side, c.y + .5 + r() * (o.h ?? 12) + Math.sin(L.T * 5 + i) * .6, c.z + Math.cos(ry) * q * rg - Math.sin(ry) * side); _bl.rotation.set(L.T * 7 + i, L.T * 5 + i, i); _bl.scale.setScalar(o.s ?? 1); _bl.updateMatrix(); BLATT.setMatrixAt(i, _bl.matrix); BLATT.setColorAt(i, _bc.setHex((o.cols ?? [0x6aa83a, 0xa8c040, 0xd8a030, 0x4a8a2c])[i % 4])); } BLATT.count = n; BLATT.visible = true; BLATT.instanceMatrix.needsUpdate = true; if (BLATT.instanceColor) BLATT.instanceColor.needsUpdate = true; };
// persona agarrada a algo y en horizontal por el viento (pies hacia ry). k: 0 de pie, 1 volando
const flatter = (c, x, y, z, ry, L, k = 1, i = 0) => { put(c, x, y, z, 0); c.root.rotation.order = 'YXZ'; c.root.rotation.set(lerp(0, -1.38, k) + Math.sin(L.T * 9 + i) * .07 * k, ry + PI, Math.sin(L.T * 7 + i) * .05); actuar(c, 0, [[0, { aLx: 3.0, aRx: 3.0, aLz: .1, aRz: .1, aLe: .1, aRe: .1, lLx: Math.sin(L.T * 14 + i) * .3, lRx: -Math.sin(L.T * 14 + i) * .3, lLk: .2, lRk: .3, headX: -.4 }]], { T: L.T }); c.blob.visible = k < .3; return c; };
// arcos de sonido en 2D desde un punto
const schall = (L, p, o = {}) => POST.push(() => FX2D.push(c => { const [x, y, z] = proj(p); if (z >= 1) return; c.save(); c.translate(x, y); c.strokeStyle = o.col ?? '#ffe24a'; c.lineCap = 'round'; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const k = (L.T * 1.8 + i / 3) % 1; c.globalAlpha = Math.sin(k * PI) * .95; c.lineWidth = 16 - k * 6; c.beginPath(); const R = (o.r0 ?? 90) + k * (o.r ?? 260); s > 0 ? c.arc(0, 0, R, -.55, .55) : c.arc(0, 0, R, PI - .55, PI + .55); c.stroke(); } c.restore(); }));
const zzz = (L, p, s = 1) => POST.push(() => FX2D.push(c => { const [x, y, z] = proj(p); if (z >= 1) return; for (let i = 0; i < 3; i++) { const k = (L.T * .5 + i / 3) % 1; c.save(); c.translate(x + (40 + k * 150) * s, y - k * 300 * s); c.rotate(Math.sin(k * 6) * .2); c.globalAlpha = Math.sin(k * PI); txt(c, 'Z', 0, 0, (60 + k * 110) * s, '#ffffff'); c.restore(); } }));
// brazo de Lukas: muñeca en p, dedos hacia ry, inclinación rx, escala
const arm = (x, y, z, ry, s, curl = .3, o = {}) => { show(ARM, x, y, z, 0, s); ARM.rotation.order = 'YXZ'; ARM.rotation.set(o.rx ?? 0, ry, o.rz ?? 0); ARM.userData.pose(curl, o); return ARM; };
const klam = (...cs) => cs.forEach(c => { c.props.kl.visible = true; });
const alleKl = () => POST.push(() => POOL.forEach(c => { if (c.root.visible && c !== mat_ && c !== oma) c.props.kl.visible = true; }));

// como cm, pero alejando la cámara del objetivo por un factor
const cmw = (f, a, b, k, e) => { const g = q => { const d = Math.max(0, f - 1) * 3.4; return [q[3] + (q[0] - q[3]) * f, q[4] + (q[1] - q[4]) * f - d * .4, q[5] + (q[2] - q[5]) * f, q[3], q[4] - d, ...q.slice(5)]; }; cm(g(a), g(b), k, e); };
