// ---------- ayudas de «Knochen» ----------
// bestia en escena: tier(bestia, x, z, giro, L, {gesto…}, altura, escala)
const tier = (t, x, z, ry, L, o = {}, y = 0, s = 1) => { show(t, x, y, z, ry, s); t.userData.set(L.T, o); return t.userData; };
const TB = (t, k = 1, o = {}) => { const s = t.scale.x, M = t.userData.M, q = M.L * 1.25 * s * k; return { x: t.position.x, y: t.position.y + (o.y ?? 0), z: t.position.z, w: q * (o.w ?? 1), h: t.hoehe * s * (o.h ?? 1.08), d: q * (o.d ?? 1) }; };
const PB = (p, w, h, d = w) => ({ x: p.x, y: p.y - h / 2, z: p.z, w, h, d });
// campana i en coordenadas propias (x a la derecha, z hacia la plaza) → mundo
const GB = (i, lx = 0, lz = 0) => { const [x, z, r] = GP[i], c = Math.cos(r), s = Math.sin(r); return [x + lx * c + lz * s, z - lx * s + lz * c]; };
const GV = (i, lx, y, lz) => { const [x, z] = GB(i, lx, lz); return V(x, y, z); };
const laeut = (i, a = .3, T = NOWT, f = 4.2, ph = 0) => { const g = PLZ.GL[i], w = Math.sin(T * f + ph) * a; g.D.rotation.x = w; g.gl.userData.kl.rotation.x = -w * 1.5; g.se.rotation.x = -w * .8; return w; };
const seilP = i => { const g = PLZ.GL[i]; g.D.updateMatrixWorld(true); return g.se.localToWorld(V(0, -8.1, 0)); };
// tirar de la cuerda: k 0 arriba … 1 abajo
const zieht = (c, i, k, L, o = {}) => { const [x, z] = GB(i, 1.9, 1.75 + (o.dz ?? 0)); PLZ.GL[i].se.position.y = lerp(.5, -1.25, k); steht(c, x, z, GP[i][2] + PI + (o.dreh ?? 0), L, { aLx: 2.3, aRx: 2.3, aLe: .4, aRe: .4, fL: 'faust', fR: 'faust' }, { y: 1.1, dazu: () => ({ crouch: k * .62, lean: .10 - k * .16, headX: -.3 + k * .3 }) }); const p = seilP(i); greif(c, 'L', p.clone().add(V(0, .42, 0)), { f: 'faust' }); greif(c, 'R', p, { f: 'faust' }); };
NULLF.push(() => { if (PLZ) for (const g of PLZ.GL) g.se.position.y = 0; });
// objeto en la mano / alargado
const halt = (o, c, s = 'R', sc = 1, up = .15) => { const h = c['a' + s].hand; c.root.updateMatrixWorld(true); an(o, h, 0, 0, 0, [0, 0, 0], sc / (c.spec.scale ?? 1)); const q = new THREE.Quaternion(); h.getWorldQuaternion(q); o.quaternion.copy(q.invert()); const w = h.localToWorld(V(0, -.38, .22)); w.y += up; o.position.copy(h.worldToLocal(w)); return o; };
const _qy = V(0, 1, 0); const waffe = (o, c, s, dir, sc = 1, fl = 0, off = 0) => { const h = c['a' + s].hand; c.root.updateMatrixWorld(true); an(o, h, 0, 0, 0, [0, 0, 0], sc / (c.spec.scale ?? 1)); const d = V(dir[0], dir[1], dir[2]).normalize().applyAxisAngle(_qy, c.root.rotation.y), q = new THREE.Quaternion(), w = new THREE.Quaternion().setFromUnitVectors(_qy, d).multiply(new THREE.Quaternion().setFromAxisAngle(_qy, fl)); h.getWorldQuaternion(q); o.quaternion.copy(q.invert().multiply(w)); const p = h.localToWorld(V(0, -.38, .22)).addScaledVector(d, off); o.position.copy(h.worldToLocal(p)); return o; };
// el pastor con su cayado
const hirt = (x, z, ry, L, K, o = {}) => { steht(hirte, x, z, ry, L, K, o); if (o.stab !== 0) { const s = o.seite ?? 'L'; greif(hirte, s, B3(hirte, (s === 'L' ? -1 : 1) * 1.55, .72, .75), { f: 'faust' }); waffe(STAB, hirte, s, [s === 'L' ? -.06 : .06, 1, .04], 1.7, s === 'L' ? PI : 0); STAB.userData.L.rotation.z = Math.sin(L.T * 2.1) * .09; } };
// gente en corro o en fila (sin ser vecinos «de primer plano»)
const menge = l => { MENGE.visible = true; MENGE.userData.setz(l); };
const corro = (n, R0, dR, p, o = {}) => Array.from({ length: n }, (_, i) => { const r = R1(i, 3 + (o.sd ?? 0)), a = (o.a0 ?? 0) + (i / n) * (o.aw ?? PI * 2) + (r - .5) * .1, R = R0 + (i % 3) * dR + r * .6, hop = p === 1 ? Math.abs(Math.sin(NOWT * (6 + r * 3) + r * 20)) * .35 : 0; return { x: (o.x ?? 0) + Math.sin(a) * R, y: hop, z: (o.z ?? 0) + Math.cos(a) * R, ry: a + PI + (r - .5) * .4, rz: Math.sin(NOWT * 2 + r * 40) * .03, s: .88 + r * .16, v: Math.floor(r * 97), p }; });
// texto y destellos
const weiss = (L, t0, d = .2, col = '255,255,255', m = .85) => { const q = (L.lt - t0) / d; if (q >= 0 && q < 1) FX2D.push(c => { c.fillStyle = `rgba(${col},${m * (1 - q)})`; c.fillRect(0, 0, W, H); }); };
const tempo = (L, k = 1, cx = W / 2, cy = H * .42, col = '255,255,255') => FX2D.push(c => { c.save(); for (let i = 0; i < 26; i++) { const r = R1(i, Math.floor(L.T * 24)), a = i / 26 * 6.283 + r * .2, r0 = 660 + r * 260, r1 = r0 + 420; c.globalAlpha = .42 * k * r; c.fillStyle = `rgb(${col})`; c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0 * 1.35); c.lineTo(cx + Math.cos(a + .02) * r1, cy + Math.sin(a + .02) * r1 * 1.35); c.lineTo(cx + Math.cos(a - .02) * r1, cy + Math.sin(a - .02) * r1 * 1.35); c.fill(); } c.restore(); });
const dunkel = (p, r, k = 1) => { const q = p ? proj(p) : [W / 2, H * .42]; FX2D.push(c => { const g = c.createRadialGradient(q[0], q[1], r * .25, q[0], q[1], r); g.addColorStop(0, 'rgba(3,4,9,0)'); g.addColorStop(1, `rgba(3,4,9,${k})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }); };
// viñeta de tensión que late
const angst = (L, k = .6, col = '70,6,10', hz = 1.6) => FX2D.push(c => { const p = .82 + .18 * Math.max(0, Math.sin(L.T * hz * 6.283)) ** 3, g = c.createRadialGradient(W / 2, H * .45, W * .42, W / 2, H * .45, W * 1.05); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(1, `rgba(${col},${k * p})`); c.fillStyle = g; c.fillRect(0, 0, W, H); });
// ondas de cascabel (dibujo): anillos finos desde un punto
const kling = (L, p, t0, col = '255,206,110') => { const q = proj(p); for (let i = 0; i < 3; i++) { const u = clamp((L.lt - t0 - i * .13) / .6); if (u <= 0 || u >= 1) continue; FX2D.push(c => { c.save(); c.globalAlpha = (1 - u) ** 1.4; c.lineWidth = 9 * (1 - u) + 2; c.strokeStyle = `rgb(${col})`; c.beginPath(); c.arc(q[0], q[1], 26 + u * 210, 0, 7); c.stroke(); c.restore(); }); } };
const stoss2 = (L, p, t0, s = 1) => { const t = L.lt - t0; if (t < 0 || t > .26) return; const q = proj(p); FX2D.push(c => { c.save(); c.translate(q[0], q[1]); c.rotate(t0 * 7); const k = easeOut(t / .26); c.globalAlpha = 1 - k; for (const [f, w] of [['#e8a040', 1], ['#fff8e4', .55]]) { c.fillStyle = f; c.beginPath(); for (let i = 0; i < 20; i++) { const a = i * PI / 10, r = (i % 2 ? 40 : 170 + (i % 4) * 28) * s * w * (.45 + k * .8); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); } c.restore(); }); };
// pelota en la mano o suelta
const ballH = (c, s = 'R', sc = 1) => { const h = c['a' + s].hand; c.root.updateMatrixWorld(true); an(BALL, h, 0, 0, 0, [0, 0, 0], sc / (c.spec.scale ?? 1)); BALL.position.set(0, -.62, .16); return BALL; };
const ballR = (x, y, z, d = 0, ry = 0) => { show(BALL, x, y, z, 0, 1); BALL.rotation.order = 'YXZ'; BALL.rotation.set(d / .36, ry, 0); return BALL; };
const zaehler = (L, a, b, t0, t1) => String(Math.round(lerp(a, b, easeOut(clamp((L.lt - t0) / (t1 - t0))))));
// manada: posiciones con especie fija por índice
const SPEC = ['tiger', 'hirsch', 'baer', 'nashorn', 'mammut', 'tiger', 'baer', 'hirsch', 'nashorn', 'drache'];
const BM_ = { tiger: 1, hirsch: 1, baer: 1.05, nashorn: 1, mammut: .82, drache: .72 };
const rudel = (n, f, o = {}) => Array.from({ length: n }, (_, i) => { const q = f(i); if (!q) return null; const a = q.a ?? SPEC[i % 10]; return { a, p: o.p ?? 'steh', s: BM_[a] * (o.s ?? 1), ...q }; }).filter(Boolean);
// vecino que pasa por el fondo
const passant = (L, i, o = {}) => { const c = NB[i % NB.length], v = o.v ?? 2.2; spiel(c, L.lt + 3, 'ruhe', { T: L.T, bahn: weg({ x: (o.x ?? 0) - Math.sin(o.ry ?? 0) * v * 3, z: (o.z ?? -20) - Math.cos(o.ry ?? 0) * v * 3, ry: o.ry ?? 0, v, a: .1, ph: i * .37 }) }); mimik(c, L.T, L.lt, 'ruhig'); return c; };
// destello en estrella sobre un punto
const blinkS = (L, p, t0, s = 1) => { const q = (L.lt - t0) / .5; if (q < 0 || q > 1) return; const a = proj(p); FX2D.push(c => { c.save(); c.translate(a[0] + 40 * s, a[1] - 40 * s); c.rotate(q * .8); c.fillStyle = '#fff'; const r = 90 * s * Math.sin(q * PI); c.beginPath(); for (let i = 0; i < 8; i++) { const b = i * PI / 4, R = i % 2 ? r * .22 : r; c.lineTo(Math.cos(b) * R, Math.sin(b) * R); } c.closePath(); c.fill(); c.restore(); }); };
// huella de perro en el polvo
const PFM = new THREE.MeshStandardMaterial({ roughness: 1, transparent: true, polygonOffset: true, polygonOffsetFactor: -3, map: canvasTex(128, 128, (c, w) => { c.clearRect(0, 0, w, w); c.fillStyle = 'rgba(232,214,178,.95)'; c.beginPath(); c.ellipse(64, 80, 30, 25, 0, 0, 7); c.fill(); for (const [x, y] of [[26, 48], [50, 26], [78, 26], [102, 48]]) { c.beginPath(); c.ellipse(x, y, 12, 16, 0, 0, 7); c.fill(); } }) }), PFO = Array.from({ length: 24 }, () => { const e = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), PFM); e.receiveShadow = true; const g = new THREE.Group(); e.rotation.x = -PI / 2; g.add(e); return ding(g); }); let PFN = 0; NULLF.push(() => { PFN = 0; });
const PFOTE = (L, x, z, s = .5, ry = 0, y = .06) => { if (PFN < 24) show(PFO[PFN++], x, y, z, ry, s); };
