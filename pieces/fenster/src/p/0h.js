// ---------- ayudas de esta pieza (fenster) ----------
const dorf_ = (n = false, env) => { if (n) night(); else day(env); use('D'); };
const NB = (txt, L, t0 = 0, kind = 'num', y = .3, sc = 1) => { if (L.lt >= t0) badge(kind, txt, W / 2, H * y, (L.lt - t0) / .35, 1, sc); };
const lips = (L, a, b, def = 'flat') => kitLips(L.T, spoken(a, b)) || def;
const at = (L, t) => L.lt >= t;
const kk = (L, a, b) => clamp((L.lt - a) / (b - a));
const act = (c, L, keys, o = {}) => actuar(c, L.lt, keys, { T: L.T, ...o });
const frage = (L, txt, t0 = 0, c = linus, dy = 2.0) => { if (at(L, t0)) bubble(c, txt, (L.lt - t0) * 3, dy); };
const funk = (L, p, t0 = 0) => { if (at(L, t0)) burstAt(scene, 'sparkle', L.lt - t0, p.toArray ? p.toArray() : p, { size: 1.4 }); };
// la casa de Linus: LA VENTANA (mundo), su puerta y la de Hanna
const UH = () => D.HS.unser, WIN = () => wpos(UH()).add(UH().userData.win), UDOOR = () => wpos(UH()).add(UH().userData.doorPos);
const openDoor = (d, k) => { d.rotation.y = lerp(0, -1.9, easeOut(clamp(k))); };
// Linus detrás de la ventana (en el hueco del cuarto, de cintura para arriba)
function enVentana(c, L, o = {}) { const w = WIN(); put(c, w.x + (o.dx ?? 0), w.y - 3.25 * (c.spec.scale || 1) + (o.dy ?? .3), w.z - (o.back ?? 1.1), o.ry ?? 0); c.blob.visible = false; UH().userData.mullion.visible = false; return c; }
// correr / ir en bici en línea recta (dirección ry), fase continua
function corre(c, L, x, z, ry, v = 9, i = 0, o = {}) { const d = v * L.lt; put(c, x + Math.sin(ry) * d, Math.abs(Math.sin(L.T * 13 + i)) * .3 * (c.spec.scale || 1), z + Math.cos(ry) * d, ry); act(c, L, [[0, runP(L.T, i)]]); cara(c, L.T, { expr: o.expr || 'happy', mouth: o.mouth || 'open_smile' }); return c; }
function anda(c, L, x, z, ry, v = 2.4, i = 0, o = {}) { const d = v * L.lt; put(c, x + Math.sin(ry) * d, Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); act(c, L, [[0, walkP(L.T, i)]]); cara(c, L.T, { expr: o.expr || 'neutral', mouth: o.mouth }); return c; }
function radeln(c, L, b, x, z, ry, v = 10, i = 0, o = {}) { const d = v * L.lt, px = x + Math.sin(ry) * d, pz = z + Math.cos(ry) * d, bs = .78; show(b, px, 0, pz, ry, bs); b.rotation.z = Math.sin(L.T * 2 + i) * .03;
  const s = c.spec.scale || 1; put(c, px - Math.sin(ry) * .35, sitY(c, 2.35 * bs + .05), pz - Math.cos(ry) * .35, ry); const p = L.T * 9 + i;
  act(c, L, [[0, { lLx: 1.15 + Math.sin(p) * .45, lRx: 1.15 - Math.sin(p) * .45, lLk: 1.2 - Math.sin(p) * .5, lRk: 1.2 + Math.sin(p) * .5, aLx: 1.25, aRx: 1.25, aLe: .35, aRe: .35, aLz: -.12, aRz: -.12, lean: .22, headX: -.12 }]]); c.blob.visible = false;
  cara(c, L.T, { expr: o.expr || 'happy', mouth: o.mouth || 'open_smile' }); return c; }
// gesto del meme «HUSS»: dedo en los labios, ojos entornados, inclinado hacia la cámara; golpes de zoom en cada HUSS (tiempos locales)
function huss(c, L, hits) { act(c, L, [[0, { aRx: 1.85, aRe: 2.4, aRz: -.75, lean: .1, headX: .04, aLx: .1, aLz: .15 }]]); cara(c, L.T, { eyes: 'squint', mouth: 'o', expr: 'smug', noBlink: true });
  let n = 0; for (const h of hits) if (L.lt >= h) n++; const kh = n ? Math.exp(-(L.lt - hits[n - 1]) * 9) : 0; for (let i = 0; i < n; i++) badge('red', 'HUSS!', W / 2 + (i - 1) * 250 * U, H * (.2 + (i % 2) * .05), (L.lt - hits[i]) / .25, 1, .7); return { n, kh }; }
// prismáticos: máscara 2D de dos círculos
const PRC = document.createElement('canvas'); PRC.width = W; PRC.height = H; const PRX = PRC.getContext('2d');
function prisma(L, k = 1) { FX2D.push(c => { const x = PRX; x.globalCompositeOperation = 'source-over'; x.fillStyle = '#05070c'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'destination-out'; const r = W * .36 * (.85 + .15 * k);
  for (const cx of [W * .3, W * .7]) { const g = x.createRadialGradient(cx, H * .43, r * .8, cx, H * .43, r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, H * .43, r, 0, PI * 2); x.fill(); }
  c.drawImage(PRC, 0, 0); c.save(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(W * .5 - 30, H * .43); c.lineTo(W * .5 + 30, H * .43); c.moveTo(W * .5, H * .43 - 30); c.lineTo(W * .5, H * .43 + 30); c.stroke(); c.restore(); }); }
const tag = (c, txt, k, dy = 2.6) => badge3('tag', txt, hp(c).add(V(0, dy * (c.spec.scale || 1), 0)), k);
// Fernglas en las manos, delante de los ojos (k = 1) o en el pecho (k = 0)
function mitFernglas(c, L, k = 1) { const f = attach(FERN, c.aR.hand, [.75, -.55, .45], [0, 0, 0], .9); act(c, L, [[0, { aRx: lerp(1.0, 2.25, k), aRe: lerp(1.1, 2.1, k), aRz: lerp(-.25, -.55, k), aLx: lerp(1.0, 2.25, k), aLe: lerp(1.1, 2.1, k), aLz: lerp(.25, .55, k), headX: -.05 }]]); return f; }
// noche con luna
const mond = (k = 40) => { lp(3, camera.position.x - 30, 60, camera.position.z - 40, k, 0x9ab8ff, 200); };
// zzz de Emil
function zzz(c, L) { const h = hp(c); for (let i = 0; i < 3; i++) { const k = (L.lt * .9 + i / 3) % 1; badge3('q', 'z', h.clone().add(V(.8 + k * 1.2, 1.4 + k * 2.4, 0)), 1, .35 + k * .3); } }
const doorW = h => { h.updateMatrixWorld(true); return h.localToWorld(h.userData.doorPos.clone()); };
// salpicadura: gotas que salen en abanico y caen
const DROPS = Array.from({ length: 36 }, () => P_(sphere(.22, mat(0xd8f4ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 8, 6)));
function splash(L, p, t0, s = 1) { const t = L.lt - t0; if (t < 0 || t > 1.1) return; DROPS.forEach((d, i) => { const r = RNG(i * 3 + 1), a = r() * 6.283, v = (2 + r() * 4) * s, vy = (7 + r() * 7) * s; d.visible = true; d.position.set(p.x + Math.cos(a) * v * t, p.y + vy * t - 14 * t * t, p.z + Math.sin(a) * v * t); d.scale.setScalar((.6 + r() * .8) * s); }); }
// rayas de velocidad (2D)
function rayos(L, k = 1) { FX2D.push(c => { const r = RNG(Math.floor(L.T * 15)); c.save(); c.translate(W / 2, H * .42); for (let i = 0; i < 40; i++) { const a = i / 40 * PI * 2 + r() * .05, r0 = 320 + r() * 200, r1 = r0 + 240 + r() * 460; c.strokeStyle = `rgba(255,255,255,${(.2 + r() * .3) * k})`; c.lineWidth = 4 + r() * 8; c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); c.stroke(); } c.restore(); }); }
const CROSS = { aLx: .75, aLz: -.8, aRx: .75, aRz: -.8, aLe: 1.6, aRe: 1.6, headX: -.08, lean: -.04 };
// caminos que se dibujan (discos amarillos en el suelo)
const PATHD = Array.from({ length: 70 }, () => { const m = cyl(.55, .55, .08, mat(0xffd23f, { emissive: 0xffb020, emissiveIntensity: .8, roughness: .4 }), 12, scene, 0, 0, 0); m.userData.noOutline = true; return P_(m); });
function camino(L, pts, k, from = 0, step = 2.2) { let n = from; for (let s = 0; s < pts.length - 1; s++) { const a = pts[s], b = pts[s + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let d = 0; d < len && n < PATHD.length; d += step) { const q = (n - from) / 34; if (q > k) return n; PATHD[n].visible = true; PATHD[n].position.set(lerp(a[0], b[0], d / len), .2, lerp(a[1], b[1], d / len)); PATHD[n].scale.setScalar(1); n++; } } return n; }
// anillo rojo 2D alrededor de un punto del mundo
function anillo(p, k, r = 120) { FX2D.push(c => { const [x, y, z] = proj(p); if (z >= 1) return; c.save(); c.strokeStyle = '#ff2a3a'; c.lineWidth = 14; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 10; c.beginPath(); c.arc(x, y, r * U, -PI / 2, -PI / 2 + PI * 2 * clamp(k)); c.stroke(); c.restore(); }); }
// linterna en la mano derecha (brazo al frente), con su haz hacia delante (i: índice de haz)
function conLampe(c, L, i, o = {}) { const lam = attach(LAMPE[i], c.aR.hand, [0, -.75, .25], [-PI / 2 + .2, 0, 0], 1.1); c.root.updateMatrixWorld(true); const p = wpos(lam), a = c.root.rotation.y + (o.yaw ?? 0) + Math.sin(L.T * 1.7 + i * 2) * (o.sweep ?? .25);
  const q = p.clone().add(V(Math.sin(a) * 14, -(o.down ?? 3.5), Math.cos(a) * 14)); beam(i, p, q, { ang: .2, a: o.a ?? .38, k: o.k ?? 220, len: 15, light: i < 4 }); return lam; }
// el Hochsitz (mundo) y su plataforma
const HSW = () => V(FDX + FD.HS.x, 0, FD.HS.z);
const gatear = (c, L, x, z, ry, v = 1.2, i = 0) => { const d = v * L.lt; put(c, x + Math.sin(ry) * d, -.55 * (c.spec.scale || 1), z + Math.cos(ry) * d, ry); const p = Math.sin(L.T * 8 + i); act(c, L, [[0, { crouch: .55, lean: 1.15, aLx: 1.5 + p * .3, aRx: 1.5 - p * .3, aLe: .2, aRe: .2, lLx: 1.1 - p * .3, lRx: 1.1 + p * .3, lLk: 1.7, lRk: 1.7, headX: -.6 }]]); return c; };
const recuerdo = () => { grade.uniforms.sepia.value = .85; grade.uniforms.vig.value = .5; };
const HOLEW = () => V(FDX + FD.HOLE, 0, -18);
const HSB = (dx = 0) => { FD.HO.updateMatrixWorld(true); return FD.HO.localToWorld(V(dx, 0, -1.8)); }, SEAT = 8.73, HRY = -.2;
