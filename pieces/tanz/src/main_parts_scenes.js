// ---------- escenarios por plano ----------
const FACES = []; function clearFaces() {}
const drawHUD = () => {}; const updFlags = () => {};
// gigantes en su sitio: Petryk detrás de las casas izq., Papa Frita detrás de las der.; acción por defecto (Petryk grita cada ~2 s, Papa Frita baila)
const GS = 11;   // escala de los gigantes (≈ 68 de alto)
const ORIG = WORDS.filter(w => w[4] === 'orig' && /petryk/i.test(w[2]));
const shoutK = T => { let k = 0; for (const w of ORIG) { const d = T - w[0] + .05; if (d > -.05 && d < (w[1] - w[0]) + .25) k = Math.max(k, Math.sin(clamp(d / ((w[1] - w[0]) + .3)) * PI)); } return k; };
function giants(L, o = {}) { const T = L.T;
  if (!o.noPet) { const p = o.pet ?? [-105, 0, -55]; putC(PET, p[0], p[1] ?? 0, p[2], o.petRy ?? .55, o.petS ?? GS); const j = o.shoutAlways ? .8 + Math.sin(T * 9) * .2 : shoutK(T); PET.pose(T, j > .05 ? { mode: 'shout', j } : { mode: o.petMode ?? 'clasp', ...(o.petPose || {}) }); }
  if (!o.noPF) { const p = o.pf ?? [105, 0, -55]; putC(PF, p[0], p[1] ?? 0, p[2], o.pfRy ?? -.55, o.pfS ?? GS); PF.pose(T, { mode: o.pfMode ?? 'dance', ...(o.pfPose || {}) }); } }
function strasse(L, o = {}) { use('LS'); LS.LINE.visible = !o.noLine; DISCO.visible = !!o.disco; LS.BUNT.forEach(b => b.visible = !o.noBunt);
  HAUS.wallR.rotation.z = o.wallDown ? -PI / 2 : 0; HAUS.WL.gl.visible = !o.winBroken; HAUS.WL.gl.material.opacity = 1;
  if (o.night) { setEnv('night', .35); night(34); renderer.toneMappingExposure = 1.0; TINT = 'rgba(14,18,72,.22)'; sun.intensity *= .5; setLights(1.6); }
  else { setLights(0); if (o.morning) { setEnv('day', .45); day(); sun.color.setRGB(1, .82, .62); setSky([.2, .42, .9], [.62, .74, 1], [1, .86, .7]); } else if (o.dusk) { setEnv('eve', .45); dusk(); } else { setEnv('day', .45); day(); } }
  if (!o.noGiants) giants(L, o); }
function zimmer(L, o = {}) { use('ZI'); if (o.night) { setEnv('room', .25); inside(.5, 18); FILL.color.setRGB(.7, .78, 1); TINT = 'rgba(10,16,60,.22)'; ZI.WIN.forEach(w => { w.sky.material.color.setHex(0x1a2a5a); w.sky.material.emissive.setHex(0x0a1a4a); }); }
  else { setEnv('room', .45); inside(.95, 38); ZI.WIN.forEach(w => { w.sky.material.color.setHex(0x9ccaf0); w.sky.material.emissive.setHex(0x6aa0d8); }); } }
// conejos y patatas de primer plano (modelos reales) en fila/zona; mode por función o fijo
function hasenAt(L, list, mode = 'shout', o = {}) { list.forEach(([x, z, ry], i) => { const c = HASEN[(o.from ?? 0) + i]; if (!c) return; putC(c, x, 0, z, ry ?? 0, o.s ?? 1); const m = typeof mode === 'function' ? mode(i) : mode; const T = L.T + i * .23;
  if (m === 'shout') { const j = o.sync ? shoutK(L.T) : Math.max(0, Math.sin(L.T * 4 + i * 1.7)); c.pose(T, j > .1 ? { mode: 'shout', j } : { mode: 'clasp' }); } else c.pose(T, { mode: m, ...(o.pose || {}) }); }); }
function kartsAt(L, list, mode = 'dance', o = {}) { list.forEach(([x, z, ry], i) => { const c = KARTS[(o.from ?? 0) + i]; if (!c) return; putC(c, x, 0, z, ry ?? 0, o.s ?? 1); const m = typeof mode === 'function' ? mode(i) : mode; c.pose(L.T + (o.sync ? 0 : i * .19), { mode: m, ...(o.pose || {}) }); }); }
// rejilla de posiciones: n en filas desde (x0, z0), paso dx/dz, cols columnas, mirando ry
const grid = (n, x0, z0, dx, dz, cols, ry = 0, jit = .5, seed = 1) => { const r = RNG(seed); return Array.from({ length: n }, (_, i) => [x0 + (i % cols) * dx + (r() - .5) * jit, z0 + Math.floor(i / cols) * dz + (r() - .5) * jit, ry + (r() - .5) * .3]); };
// multitudes instanciadas: conejos a la izquierda de la línea, patatas a la derecha (mirándose)
function herds(L, o = {}) { const hl = [], kl = []; const zA = o.z0 ?? 60, zB = o.z1 ?? -120, gap = o.gap ?? 3;
  for (let i = 0; i < HH.userData.n; i++) { const row = i % 6, k = Math.floor(i / 6); const z = zA - k * ((zA - zB) / (HH.userData.n / 6)); hl.push(o.hide ? null : [-(gap + row * 3.4 + (k % 2) * 1.6), z, o.hRy ?? PI / 2]); }
  for (let i = 0; i < KH.userData.n; i++) { const row = i % 6, k = Math.floor(i / 6); const z = zA - k * ((zA - zB) / (KH.userData.n / 6)); kl.push(o.hide ? null : [(gap + row * 3.6 + (k % 2) * 1.8), z, o.kRy ?? -PI / 2]); }
  if (o.mix) { const r = RNG(5); hl.forEach((p, i) => { if (p && r() < o.mix) p[0] = -p[0] + (r() - .5) * 4; }); kl.forEach((p, i) => { if (p && r() < o.mix) p[0] = -p[0] + (r() - .5) * 4; }); }
  HH.visible = KH.visible = true; HH.userData.set(hl, L.T, o.hMode ?? 'bob'); KH.userData.set(kl, L.T, o.kMode ?? 'dance'); }
// golpes de sonido (anillos) alrededor de una boca: 2D
function shoutRings(ch, k, dy = 1.3) { if (k <= .05) return; FX2D.push(c => { const s = ch.spec.scale || 1; const [x, y, z] = proj(ch.head.getWorldPosition(V(0, 0, 0)).add(V(0, dy * s * .2, 0))); if (z >= 1) return; c.save(); c.strokeStyle = `rgba(255,255,255,${.75 * k})`; c.lineWidth = 10; for (let i = 0; i < 3; i++) { const r = (60 + i * 70 + (performance.now() * 0) ) * (1 + k * .5); c.beginPath(); c.arc(x, y, r, -.9, .9); c.stroke(); c.beginPath(); c.arc(x, y, r, PI - .9, PI + .9); c.stroke(); } c.restore(); }); }
// notas musicales 2D que salen de un punto 3D
function notes(p3, T, n = 6, sc = 1) { FX2D.push(c => { const [x, y, z] = proj(p3); if (z >= 1) return; c.save(); c.font = `700 ${90 * sc}px ${FONT}`; c.textAlign = 'center'; for (let i = 0; i < n; i++) { const k = (T * .7 + i / n) % 1; const xx = x + Math.sin(i * 2.3 + T * 2) * 160 * sc * k + (i % 2 ? 60 : -60) * k, yy = y - k * 420 * sc; c.globalAlpha = Math.sin(k * PI); c.lineWidth = 10; c.strokeStyle = '#1a1a1a'; const t = i % 2 ? '♪' : '♫'; c.strokeText(t, xx, yy); c.fillStyle = ['#ffd23f', '#ff6aa0', '#5ae0ff'][i % 3]; c.fillText(t, xx, yy); } c.restore(); }); }
// Zzz de sueño / insomnio
function zzz(ch, T, on = 1) { if (!on) return; FX2D.push(c => { const [x, y, z] = proj(hp(ch).add(V(1, 1.8 * (ch.spec.scale || 1), 0))); if (z >= 1) return; c.save(); c.font = `700 80px ${FONT}`; c.textAlign = 'center'; for (let i = 0; i < 3; i++) { const k = (T * .5 + i / 3) % 1; c.globalAlpha = Math.sin(k * PI); c.lineWidth = 10; c.strokeStyle = '#1a2a5a'; c.strokeText('Z', x + k * 120, y - k * 220); c.fillStyle = '#ffffff'; c.fillText('Z', x + k * 120, y - k * 220); } c.restore(); }); }
// cristales que salen volando desde p (t desde T0)
function shatter(p, T0, T, dir = 1) { SHARDS.forEach((m, i) => { const t = T - T0; if (t < 0) return; const r = RNG(i * 7 + 1); m.visible = true; const vx = dir * (3 + r() * 6), vy = 2 + r() * 6, vz = (r() - .5) * 6; const y = Math.max(.05, p.y + (r() - .5) * 3 + vy * t - 9.8 * t * t); m.position.set(p.x + (r() - .5) * 3 + vx * Math.min(t, 1.2), y, p.z + (r() - .5) * 2 + vz * Math.min(t, 1.2)); m.rotation.set(t * (4 + r() * 6) + i, t * 5 + i, i); m.scale.setScalar(1.2 + r()); }); }
const dropK = (T, t0, d = .6) => easeIn(clamp((T - t0) / d));
