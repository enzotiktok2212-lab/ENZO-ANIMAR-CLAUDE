// ===== ayudas de HAARE =====
const RN = s => { const r = RNG(s * 7919 + 131); r(); r(); r(); return r; };
const stSet = (o = {}) => { use('ST'); if (o.gold) golden(); else day(); FILL.intensity = o.fill ?? 26; sh(o.c ?? V(0, 0, 10), o.sh ?? 50); };
const kiSet = (o = {}) => { use('KI'); innen({ fill: 30 }); sh(V(KIX, 0, 2), 30); };
const kuSet = (o = {}) => { use('KU'); innen({ n: 1, fill: o.fill ?? 30 }); KU.F[0].userData.day(false); sh(V(KUX, 0, 2), 26); };
const ziSet = (o = {}) => { use('ZI'); innen({ n: !o.day, fill: o.fill ?? (o.day ? 26 : 38) }); ZI.set(o); sh(V(ZIX, 0, 0), 28); };
const gaSet = (o = {}) => { use('GA'); if (o.day) day({ env: 'garden' }); else golden(); FILL.intensity = o.fill ?? 30; sh(o.c ?? V(GAX, 0, 6), o.sh ?? 45); };
const keSet = (o = {}) => { use('KE'); dungeon(o.fill ?? 30); sh(o.c ?? V(KEX, 0, 0), 30); };
const saSet = (o = {}) => { use('SA'); innen({ fill: o.fill ?? 34, sun: 1.9 }); sh(o.c ?? V(SAX, 0, 4), o.sh ?? 42); };
// posiciones relativas a cada decorado
const KP = (x, z, y = 0) => V(KUX + x, y, z), ZP = (x, z, y = 0) => V(ZIX + x, y, z), GP = (x, z, y = 0) => V(GAX + x, y, z), EP = (x, z, y = 0) => V(KEX + x, y, z), SP = (x, z, y = 0) => V(SAX + x, y, z);
// pelo automático: el que no se pide expresamente sale con su largo normal (los calvos: ich0, ichP, ichS no llevan)
let KAHL = false; const HK = () => { if (!KAHL && ich.root.visible && HM.ich.S.hide) HM.ich.on(ich, 3.9, { back: .98 }); for (const c of [ich4, ich9]) if (c.root.visible && HM.kid.S.hide) HM.kid.on(c, c === ich4 ? 2.4 : 3.1); if (delila.root.visible && HM.del.S.hide) HM.del.on(delila, 2.7); if (delilaG.root.visible && HM.del.S.hide) HM.del.on(delilaG, 4.6); if (koenig.root.visible && HM.kng.S.hide) HM.kng.on(koenig, 2.5); if (maedchen.root.visible && HM.mad.S.hide) HM.mad.on(maedchen, 3.0); if (mama.root.visible && HM.mam.S.hide) HM.mam.on(mama, 2.4); if (papa.root.visible && HM.pap.S.hide) HM.pap.on(papa, 1.5); };
// contador de fuerza sobre una cabeza (o en un punto)
const FMT = v => Math.round(v).toLocaleString('de-DE');
function staerke(at, v, k = 1, o = {}) { if (k <= 0) return; const w3 = at.root ? hp(at).add(V(0, (o.dy ?? 2.6) * (at.spec.scale || 1), 0)) : at; const zero = v < .5; FX2D.push(c => { let [x, y, z] = proj(w3); if (z >= 1) return; if (o.y != null) y = o.y; x = clamp(x, 250, W - 250); y = clamp(y, 210, H * .55); const s = spring(clamp(k) * 1.6) * (o.s ?? 1), pu = o.shake ? 1 + Math.sin(performance.now() * 0) * 0 : 1; c.save(); c.translate(x, y); c.scale(s * pu, s * pu); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  c.font = '400 58px Lilita'; c.lineWidth = 16; c.strokeStyle = '#1a1026'; c.strokeText('STÄRKE', 0, -78); c.fillStyle = '#ffffff'; c.fillText('STÄRKE', 0, -78); const tx = typeof v === 'string' ? v : FMT(v); c.font = '400 118px Lilita'; const tw = c.measureText(tx).width; if (tw > 620) c.scale(620 / tw, 620 / tw); c.lineWidth = 26; c.strokeStyle = zero ? '#3a0008' : '#3a1c00'; c.strokeText(tx, 0, 8); const g = c.createLinearGradient(0, -50, 0, 60); if (zero) { g.addColorStop(0, '#ff7a7a'); g.addColorStop(1, '#e01024'); } else { g.addColorStop(0, '#fff6b0'); g.addColorStop(.5, '#ffd030'); g.addColorStop(1, '#ff9a10'); } c.fillStyle = g; c.fillText(tx, 0, 8); c.restore(); }); }
// mechones cortados que vuelan y se quedan en el suelo
const _ld = new THREE.Object3D(), _lc = new THREE.Color();
function locken(L, c, t0, n = 30, col = 0xe8b23a, o = {}) { const r = RN(o.seed ?? 3); for (let i = 0; i < n; i++) { const a = r() * 6.283, v = (1.5 + r() * 4) * (o.v ?? 1), up = 2 + r() * 4, dl = r() * (o.dur ?? .5), sz = .6 + r() * .8, t = L.lt - t0 - dl; r(); if (t < 0 || LOCK.count >= 160) continue; const fl = (o.floor ?? 0) + .08; let y = c.y + up * t - 8 * t * t; const land = y < fl; const tf = land ? (up + Math.sqrt(up * up + 32 * (c.y - fl))) / 16 : t; y = Math.max(fl, y); _ld.position.set(c.x + Math.cos(a) * v * tf, y, c.z + Math.sin(a) * v * tf); _ld.rotation.set(land ? PI / 2 : t * 5 + i, i, land ? 0 : t * 4); _ld.scale.setScalar(sz * (o.s ?? 1)); _ld.updateMatrix(); LOCK.setMatrixAt(LOCK.count, _ld.matrix); LOCK.setColorAt(LOCK.count, _lc.setHex(col).multiplyScalar(.75 + (i % 5) * .1)); LOCK.count++; } LOCK.visible = true; LOCK.instanceMatrix.needsUpdate = true; if (LOCK.instanceColor) LOCK.instanceColor.needsUpdate = true; }
// chorro de agua con hielo: de un punto a otro y salpicadura
function wasser(L, a, b, t0, dur = .7, o = {}) { const n = 260; WASS.count = 0; for (let i = 0; i < n; i++) { const r = RN(i * 7 + 3), e = r() * dur, t = L.lt - t0 - e, T1 = .28; if (t < 0) continue; let x, y, z, s = .28 + r() * .34; if (t < T1) { const k = t / T1; x = lerp(a.x, b.x, k) + (r() - .5) * .8 * k; y = lerp(a.y, b.y, k * k * .7 + k * .3) + (r() - .5) * .4; z = lerp(a.z, b.z, k) + (r() - .5) * .8 * k; } else { const q = t - T1; if (q > .9) continue; const an = r() * 6.283, v = 2.4 + r() * 6; x = b.x + Math.cos(an) * v * q; z = b.z + Math.sin(an) * v * q; y = Math.max(o.floor ?? 0, b.y + (3 + r() * 5) * q - 14 * q * q); s *= 1 - q * .8; } _ld.position.set(x, y, z); _ld.rotation.set(0, 0, 0); _ld.scale.set(s * .8, s * 1.2, s * .8); _ld.updateMatrix(); WASS.setMatrixAt(WASS.count++, _ld.matrix); } WASS.visible = WASS.count > 0; WASS.instanceMatrix.needsUpdate = true;
  EISW.forEach((m, i) => { const r = RN(i * 11 + 5), t = L.lt - t0 - r() * dur * .6; if (t < 0) return; const T1 = .28; let p; if (t < T1) p = a.clone().lerp(b, t / T1); else { const q = t - T1, an = r() * 6.283, v = 3 + r() * 4; p = V(b.x + Math.cos(an) * v * q, Math.max((o.floor ?? 0) + .2, b.y + 4 * q - 14 * q * q), b.z + Math.sin(an) * v * q); } show(m, p.x, p.y, p.z, 0, .8 + r() * .5).rotation.set(t * 7 + i, t * 5, i); }); }
// objetos en la mano
const handW = (c, side = 'R') => { c.root.updateMatrixWorld(true); return (side === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)); };
const hold = (o, c, side = 'R', p = [0, -.4, .2], r = [0, 0, 0], s = 1) => attach(o, (side === 'L' ? c.aL : c.aR).hand, p, r, s);
// levantar algo por encima de la cabeza: el objeto descansa en las manos
const HEB = (k = 1, w = 0) => ({ aLx: lerp(1.0, 2.95, k), aRx: lerp(1.0, 2.95, k), aLz: .22, aRz: .22, aLe: lerp(.9, .12, k), aRe: lerp(.9, .12, k), headX: -.12 * k, crouch: lerp(.75, .05, k) + w, lLx: lerp(.9, .15, k), lRx: lerp(.9, -.15, k), lLk: lerp(1.3, .1, k), lRk: lerp(1.3, .1, k), lLz: .2 });
const topY = c => (handW(c, 'L').y + handW(c, 'R').y) / 2;
// pasar cuadro de pose rápida
const A = (c, L, p, e) => { actuar(c, 0, [[0, p]], { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
// guardia en posición; vacía manos
const wache = (i, x, z, ry, L, p = {}, e = 'determined', y = 0) => { const c = WACH[i]; put(c, x, y, z, ry); A(c, L, { aLx: .15, aRx: .15, ...p }, e); return c; };
const volk = (L, cx, cz, n, r0, r1, mode, o = {}) => crowdAt(L, cx, cz, n, r0, r1, o.seed ?? 5, { mode, full: o.full, face: o.face, gap: o.gap ?? 1.0, list: o.list ?? VOLK, expr: o.expr, avoid: o.avoid, from: o.from });
const geld = (L, c, t0 = 0, n = 26, sp = 7) => SCHEIN.forEach((m, i) => { if (i >= n) return; const r = RN(i * 9 + 4), t = L.lt - t0 - r() * .5; if (t < 0) return; show(m, c.x + (r() - .5) * sp * 2, c.y + 5 - t * (3 + r() * 1.5) + Math.sin(t * 5 + i) * .2, c.z + (r() - .5) * sp, 0, 1).rotation.set(t * 3 + i, t * 2 + i, Math.sin(t * 4 + i)); });
const kapOn = (c, k = 1) => { attach(KAP, c.head, [0, lerp(3.4, 0, k), lerp(.4, 0, k)], [0, 0, 0], 1); return KAP; };
// cadenas de las manos
const ketten = (c, sag = 1.0) => POST.push(() => KET.userData.set(handW(c, 'L').add(V(0, -.1, .3)), handW(c, 'R').add(V(0, -.1, .3)), sag));
// chispitas de brillo en forma de estrella (2D) sobre un punto del mundo
const stern = (p, k, s = 1, col = '#ffffff') => { if (k <= 0 || k >= 1) return; FX2D.push(c => { const [x, y, z] = proj(p); if (z >= 1) return; const R = Math.sin(k * PI) * 70 * s; c.save(); c.translate(x, y); c.rotate(k * .9); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 24; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, q = i % 2 ? R * .16 : R; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.fill(); c.restore(); }); };
// ojos de euro (codicia): dos € dorados sobre los ojos
const euroAugen = (c, k) => { if (k <= 0) return; FX2D.push(x => { c.head.updateWorldMatrix(true, false); const hs = c.spec.headScale || 1; for (const s of [-1, 1]) { const p = c.head.localToWorld(V(s * .235 * hs, .74 * hs, .7 * hs)), q = c.head.localToWorld(V(s * .235 * hs, .98 * hs, .7 * hs)); const [a, b, z] = proj(p), [a2, b2] = proj(q); if (z >= 1) return; const R = Math.hypot(a2 - a, b2 - b) * .8 * spring(clamp(k) * 1.6); x.save(); x.translate(a, b); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(0, 0, R * .82, R, 0, 0, 7); x.fill(); x.lineWidth = R * .12; x.strokeStyle = '#2a1408'; x.stroke(); x.font = `400 ${R * 1.75}px Lilita`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = R * .2; x.strokeStyle = '#7a4a00'; x.strokeText('€', 0, R * .06); x.fillStyle = '#ffd030'; x.fillText('€', 0, R * .06); x.restore(); } }); };
// recuerdo/imaginación: tono sepia suave con marco
const traum = () => { grade.uniforms.sepia.value = .45; TINT = 'rgba(255,236,200,.10)'; };
// cuerpo entero y plano medio con zoom de acercamiento
const voll = (c, L, y0 = .25, y1 = .1, d0 = 15.5, d1 = 14, p = .08) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 2.9);
const halb = (c, L, y0 = .3, y1 = .15, d0 = 10, d1 = 8.8, p = .05) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 4.2);
const nah = (c, L, y0 = .2, y1 = .1, d0 = 6.6, d1 = 5.8, p = .02) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 4.75);
const hop = (L, i = 0, v = 7, h = .3) => Math.abs(Math.sin(L.T * v + i)) * h;
