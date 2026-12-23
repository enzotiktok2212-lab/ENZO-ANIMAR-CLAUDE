// ===== ayudas de PFEIFER =====
const RN = s => { const r = RNG(s * 7919 + 131); r(); r(); r(); return r; };
const TAG = { day, dusk, night, morgen, fluch };
// escenario + luz + sombras + niebla baja
const setze = (key, X, m, o = {}) => { use(key); TAG[m](...(m === 'night' ? [o.fill ?? 30, o] : [o])); if (m !== 'night' && o.fill) FILL.intensity = o.fill; const c = o.c ?? V(0, 0, 0); if (sky.moon.visible) sky.moon.position.x += X; sh(V(X + c.x, c.y, c.z), o.sh ?? 46); if (o.neb !== 0) POST.push(() => nebel(o.L ?? { T: 0 }, V(X + (o.nc ?? c).x, 0, (o.nc ?? c).z), o.nr ?? 44, { n: o.neb ?? 22, op: o.op ?? .42, y: o.ny, s: o.ns })); };
const doSet = (L, m, o = {}) => setze('DO', DOX, m, { ...o, L }), moSet = (L, m, o = {}) => setze('MO', MOX, m, { ...o, L }), leSet = (L, m, o = {}) => { setze('LE', LEX, m, { ...o, L }); if (o.snow) { LE.snow(true); SNOW = o.snow; } };
const scSet = (o = {}) => { use('SC'); innen({ fill: o.fill ?? 34 }); SC.set(o.t ?? 'regel'); sh(V(SCX, 0, 0), 30); };
const ziSet = (L, o = {}) => { use('ZI'); innen({ n: !o.day, fill: o.fill ?? 26 }); if (!o.day) { LAMP.intensity = o.lamp ?? 48; LAMP.position.set(ZIX + (o.lx ?? 0), o.ly ?? 5.4, o.lz ?? 5); } sh(V(ZIX, 0, -2), 30); };
// patio de la abuela, visto desde fuera
const hofSet = (L, o = {}) => { use('ZI'); night(o.fill ?? 32, o); sky.moon.position.x += ZIX; ZI.IN.visible = !!o.innen; sh(V(ZIX, 0, -18), o.sh ?? 34); if (o.neb !== 0) POST.push(() => nebel(L, V(ZIX, 0, -40), 34, { n: o.neb ?? 18, op: .4 })); };
const MP = (x, z, y = 0) => V(MOX + x, y, z), SP = (x, z, y = 0) => V(SCX + x, y, z), LP = (x, z, y = 0) => V(LEX + x, y, z), ZP = (x, z, y = 0) => V(ZIX + x, y, z);
// pelo automático
const HK = () => { if (harms.root.visible && HM.har.S.hide) HM.har.on(harms, 1.5); };
const A = (c, L, p, e) => { actuar(c, 0, [[0, p]], { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
// secuencia de poses en el tiempo local: [[t, pose], …]
const AA = (c, L, seq, e) => { actuar(c, L.lt, seq, { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
const handW = (c, s = 'R') => { c.root.updateMatrixWorld(true); return (s === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)); };
const hold = (o, c, s = 'R', p = [0, -.4, .2], r = [0, 0, 0], k = 1) => attach(o, (s === 'L' ? c.aL : c.aR).hand, p, r, k);
// farol colgando de la mano (siempre vertical) + luz cálida
const lampe = (c, s = 'R', i = 0, k = 24) => POST.push(() => { const h = handW(c, s); show(LAT[i], h.x, h.y - 1.75 * .8, h.z + .1, 0, .8); LAT[i].rotation.z = Math.sin(performance.now() * 0 + h.x * 2 + h.z * 3) * .12; if (!i) { LAMP.intensity = Math.min(k, 26) * .36; LAMP.position.set(h.x + .5, h.y - .6, h.z + 3); } });
const hund = (d, x, z, ry, L, p = {}, y = 0) => { d.root.visible = true; d.root.position.set(x, y, z); d.root.rotation.set(0, ry, 0); d.pose(L.T, p); return d; };
const sil = (x, z, ry = 0, y = 0, s = 1) => { const r = silbon.root; r.visible = true; r.position.set(x, y, z); r.rotation.set(0, ry, 0); r.scale.setScalar(s); return silbon; };
const wp3 = o => { silbon.root.updateMatrixWorld(true); return o.getWorldPosition(V(0, 0, 0)); };
const mund = () => wp3(silbon.lip);
// ondas del silbido: arcos y notas que salen de un punto (2D sobre el mundo). a = fuerza 0–1
const wellen = (L, p, a = 1, o = {}) => POST.push(() => { const him = typeof p === 'function', q = him ? wp3(silbon.head).add(V(0, 1.2 * silbon.root.scale.y, 0)) : p; FX2D.push(c => { const [x, y, z] = proj(q); if (z >= 1) return; let R0 = 60; if (him) { const [, y2] = proj(q.clone().add(V(0, 3.3 * silbon.root.scale.y, 0))); R0 = Math.max(50, Math.abs(y - y2)); }   // R0 = cabeza + sombrero: dentro de ese círculo no se dibuja NADA
  c.save(); c.translate(x, y); const n = Math.min(o.n ?? 3, 4), R = (o.r ?? 520) * (.35 + a * .65), al = o.al ?? 1; c.strokeStyle = o.col ?? '#fff3b8'; for (let i = 0; i < n; i++) { const k = (L.T * (o.v ?? .9) + i / n) % 1, fade = Math.min(1, k * 5) * (1 - k); c.globalAlpha = fade * (.2 + a * .4) * al; c.lineWidth = lerp(9, 3, k) * (.4 + a * .6); c.beginPath(); c.arc(0, 0, R0 + k * R, 0, 7); c.stroke(); }
  for (let i = 0; i < (o.no ?? 4); i++) { const k = (L.T * .55 + i * .25) % 1, sd = i % 2 ? 1 : -1, an = sd > 0 ? -.35 - (i % 4) * .22 : PI + .35 + (i % 4) * .22, s = 70 * (.45 + a * .55), d = R0 + s + k * R * .7; c.globalAlpha = Math.min(1, k * 6, (1 - k) * 2) * (.35 + a * .6) * al; c.save(); c.translate(Math.cos(an) * d, Math.sin(an) * d); c.rotate(Math.sin(L.T * 4 + i) * .25); c.shadowColor = '#1a1408'; c.shadowBlur = 10; note(c, 0, 0, s, o.col ?? '#fff3b8'); c.restore(); } c.restore(); }); });
// medidor del silbido: 9 barras; fuerte = verde «SICHER», flojo = rojo «GEFAHR»
const pegel = (v, k = 1, o = {}) => { if (k <= 0) return; FX2D.push(c => { const s = spring(clamp(k) * 1.6) * (o.s ?? 1), y = o.y ?? H * .155; const col = v > .55 ? '#4dff7a' : v > .3 ? '#ffc83a' : '#ff4a4a'; c.save(); c.translate(W / 2, y); c.scale(s, s); c.fillStyle = 'rgba(10,14,22,.86)'; c.strokeStyle = col; c.lineWidth = 7; c.beginPath(); c.roundRect(-330, -74, 660, 148, 40); c.fill(); c.stroke(); c.lineWidth = 9; note(c, -272, 30, 76, '#ffffff'); for (let i = 0; i < 9; i++) { const on = i / 9 < v - .001, h = 26 + i * 8.5; c.fillStyle = on ? col : 'rgba(255,255,255,.16)'; c.beginPath(); c.roundRect(-196 + i * 32, 48 - h, 23, h, 7); c.fill(); } txt(c, o.t ?? (v > .55 ? 'LAUT' : v > .3 ? 'LEISER' : 'LEISE'), 208, 2, 62, col); c.restore(); }); };
// hojas de ortiga que vuelan
const _bl = new THREE.Object3D(), _bc = new THREE.Color(); const blaetter = (L, c, t0 = 0, n = 60, o = {}) => { const N0 = BLATT.count; for (let i = 0; i < n && N0 + i < 160; i++) { const r = RN(i * 5 + (o.seed ?? 2)), dl = r() * (o.dur ?? .4), t = L.lt - t0 - dl; const a = r() * 6.283, v = (2 + r() * 4) * (o.v ?? 1), up = 1.5 + r() * 3.5; if (t < 0) _bl.scale.setScalar(0); else { _bl.position.set(c.x + Math.cos(a) * v * t, Math.max(o.fl ?? .1, c.y + up * t - 4 * t * t + Math.sin(t * 7 + i) * .15), c.z + Math.sin(a) * v * t); _bl.rotation.set(t * 6 + i, t * 5, i); _bl.scale.setScalar(.8 + r() * .7); } _bl.updateMatrix(); BLATT.setMatrixAt(N0 + i, _bl.matrix); BLATT.setColorAt(N0 + i, _bc.setHex([0x7f8f3a, 0xa8a050, 0x5f7a2e][i % 3])); } BLATT.count = Math.min(160, N0 + n); BLATT.visible = true; BLATT.instanceMatrix.needsUpdate = true; if (BLATT.instanceColor) BLATT.instanceColor.needsUpdate = true; };
// hueso que cae y rebota hasta la fila
const legeKnochen = (i, x, y, z, k = 1, h = 3, s = 1, r = 0) => { const b = BONES[i], q = clamp(k), fall = q < .5 ? h * (1 - (q / .5) ** 2) : Math.abs(Math.sin((q - .5) / .5 * PI * 2)) * .5 * (1 - q); show(b, x, y + .2 * s + fall, z, 0, s).rotation.set(PI / 2, 0, r + (1 - q) * 5); return b; };
const zahl = (t, p, k, kind = 'num') => badge3(kind, t, p, k);
const volk = (L, cx, cz, n, r0, r1, mode, o = {}) => crowdAt(L, cx, cz, n, r0, r1, o.seed ?? 5, { mode, full: o.full, face: o.face, gap: o.gap ?? 1.0, list: o.list ?? VOLK, expr: o.expr, avoid: o.avoid, from: o.from });
const voll = (c, L, y0 = .25, y1 = .1, d0 = 15.5, d1 = 14, p = .08) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 2.9);
const halb = (c, L, y0 = .3, y1 = .15, d0 = 10, d1 = 8.8, p = .05) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 4.2);
const nah = (c, L, y0 = .2, y1 = .1, d0 = 6.6, d1 = 5.8, p = .02) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 4.75);
const hop = (L, i = 0, v = 7, h = .3) => Math.abs(Math.sin(L.T * v + i)) * h;
const blitz = (L, ts) => { for (const t of ts) { const k = L.lt - t; if (k >= 0 && k < .16) { grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, .55 * (1 - k / .16)); } } };
const SITZ = { hipY: 1.5, lLx: 2.35, lLz: .3, lLk: 2.55, lRx: 2.3, lRz: .3, lRk: 2.55, lean: .42, bend: .4, headX: -.15 };   // el gigante sentado en el suelo, rodillas a la altura del pecho
const stern = (p, k, s = 1, col = '#ffffff') => { if (k <= 0 || k >= 1) return; FX2D.push(c => { const [x, y, z] = proj(p); if (z >= 1) return; const R = Math.sin(k * PI) * 70 * s; c.save(); c.translate(x, y); c.rotate(k * .9); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 24; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, q = i % 2 ? R * .16 : R; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.fill(); c.restore(); }); };
// viñeta de tensión: borde negro que se cierra y late como un corazón (k = fuerza, r = pulso)
const rand = (L, k, r = .5) => { const b = Math.pow(Math.max(0, Math.sin(L.T * 7.6)), 6) * .16 * r, a = clamp(k + b); FX2D.unshift(c => { const g = c.createRadialGradient(W / 2, H * .42, H * lerp(.36, .2, a), W / 2, H * .45, H * lerp(.74, .56, a)); g.addColorStop(0, 'rgba(4,2,10,0)'); g.addColorStop(1, `rgba(4,2,10,${(.95 * a).toFixed(3)})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }); };
// pisotones: sacudida de cámara en cada golpe
const stampf = (L, ts, k = 1.6) => { for (const t of ts) { const d = L.lt - t; if (d >= 0 && d < .24) SHAKE = Math.max(SHAKE, k * (1 - d / .24)); } };
