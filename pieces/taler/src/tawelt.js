// TALER — mundo propio de Kaltenbach en una noche de diciembre: nieve, niebla, faroles, casas de entramado con tejados nevados.
// Mühlengasse (calle de la familia Brandt), Marktplatz con la Lostrommel, villa del alcalde en la colina, puente con la policía,
// bosque, salón de los Brandt, sótano de Rudi y estudio del Stadtfunk. Vehículos: pick-up (Ford Ranger), patrulla, Mercedes, coche familiar.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { noiseTex, txt } from './props.js';

export const rep = (t, a, b) => { t = t.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); return t; };
export const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
export const plane = (w, d, m, p, x, y, z, rx = -Math.PI / 2) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = rx; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
export const glowM = (col, k = 1.6) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k, roughness: .5 });
export const LIT = [];     // materiales que brillan de noche (ventanas, faroles): se escalan con setLit
export const BLINK = [];   // luces azules de la policía, lucecitas de Navidad
const lit = (col, k) => { const m = glowM(col, k); m.userData.k0 = k; LIT.push(m); return m; };
export const setLit = k => { for (const m of LIT) m.emissiveIntensity = m.userData.k0 * k; };
export function blink(T) { for (const b of BLINK) b(T); }
const snowM = () => mat(0xf4f8ff, { roughness: .92 });
const SNOW = snowM(), ICE = new THREE.MeshPhysicalMaterial({ color: 0xdff2ff, roughness: .05, transmission: .4, transparent: true, opacity: .85 });
const glassM = () => new THREE.MeshPhysicalMaterial({ color: 0x1a2838, roughness: .05, metalness: .3, clearcoat: 1 });

// ---------- piezas de nieve ----------
// montón de nieve suave (elipsoide aplastado)
export function drift(p, x, z, sx, sy, sz) { const s = sphere(1, SNOW, p, x, 0, z, 16, 10); s.scale.set(sx, sy, sz); s.receiveShadow = true; return s; }
// carámbanos colgando a lo largo de un alero
function icicles(p, x0, x1, y, z, seed = 1) { const r = RNG(seed); for (let x = x0; x < x1; x += .7 + r() * .9) { const h = .4 + r() * 1.4; const c = new THREE.Mesh(new THREE.ConeGeometry(.1 + r() * .06, h, 6), ICE); c.rotation.x = Math.PI; c.position.set(x, y - h / 2, z); p.add(c); } }
// guirnalda de lucecitas (Navidad) entre a y b, colgando
function lichterkette(p, a, b, n = 22, sag = .8, cols = [0xffc870, 0xffe0a0]) { const g = G(p); for (let i = 0; i <= n; i++) { const k = i / n; const v = new THREE.Vector3().lerpVectors(a, b, k); v.y -= Math.sin(k * Math.PI) * sag; const m = lit(cols[i % cols.length], 2.2); sphere(.13, m, g, v.x, v.y, v.z, 8, 6); }
  const ph = RNG(n)() * 6; BLINK.push(T => { g.children.forEach((s, i) => { s.material.emissiveIntensity = s.material.userData.k0 * (.65 + .35 * Math.sin(T * 2.2 + i * 1.7 + ph)) * LITK.k; }); }); return g; }
export const LITK = { k: 1 };
// abeto nevado
export function tanne(p, x, z, s = 1, seed = 1) { const g = G(p, x, 0, z); g.scale.setScalar(s); const r = RNG(seed); cyl(.45, .6, 3, mat(0x4a3020, { roughness: 1 }), 6, g, 0, 1.5, 0);
  const nm = mat(0x1e3a2a, { roughness: .95 }); for (let k = 0; k < 5; k++) { const rr = 4.2 - k * .75, y = 2.6 + k * 2.1; const c = new THREE.Mesh(new THREE.ConeGeometry(rr, 3.2, 9), nm); c.position.y = y; c.rotation.y = r() * 3; c.castShadow = true; c.receiveShadow = true; g.add(c);
    const sn = new THREE.Mesh(new THREE.ConeGeometry(rr * .86, 1.2, 9), SNOW); sn.position.y = y + .95; sn.rotation.y = c.rotation.y; g.add(sn); } return g; }
// farol antiguo con luz cálida (y halo opcional: lo pone main con sprites)
export const LAMPS = [];
export function laterne(p, x, z, o = {}) { const g = G(p, x, 0, z); const k = mat(0x16161a, { metalness: .7, roughness: .35 }); cyl(.22, .34, 10.5, k, 10, g, 0, 5.25, 0); cyl(.5, .6, .8, k, 10, g, 0, .4, 0);
  const arm = box(1.6, .16, .16, k, .04, g, .7, 10.2, 0); const cage = G(g, 1.4, 9.3, 0); box(1.1, .2, 1.1, k, .05, cage, 0, .95, 0); const c = new THREE.Mesh(new THREE.ConeGeometry(.9, .6, 4), k); c.rotation.y = Math.PI / 4; c.position.y = 1.3; cage.add(c);
  box(.9, 1.4, .9, lit(0xffd8a0, 2.6), .05, cage, 0, .2, 0); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(.08, 1.5, .08, k, 0, cage, a * .45, .2, b * .45);
  box(1.0, .14, 1.0, SNOW, .05, cage, 0, 1.62, 0); g.rotation.y = o.ry ?? 0; g.updateMatrixWorld(true); LAMPS.push(cage); return g; }
// valla de jardín de madera con nieve encima
function zaun(p, x0, x1, z, ry = 0) { const g = G(p, 0, 0, 0); g.rotation.y = ry; const w = mat(0xe8e0d0, { roughness: .8 }); for (let x = x0; x <= x1; x += 1.1) { box(.3, 2.6, .18, w, .04, g, x, 1.3, z); box(.32, .2, .2, SNOW, .06, g, x, 2.66, z); }
  for (const y of [.8, 2.0]) box(x1 - x0, .22, .12, w, .02, g, (x0 + x1) / 2, y, z - .14); return g; }

// ---------- casas de entramado (Fachwerk) con tejado nevado; fachada mirando a +z local ----------
const WALLS = [0xf2e8d4, 0xe8d8b8, 0xd8c8b0, 0xf0e0c8, 0xc8b8a0];
const BEAMS = [0x4a2a18, 0x3a2214, 0x5a3420, 0x2a1a10];
export function fachHaus(p, x, z, ry, o = {}) { const g = G(p, x, 0, z); g.rotation.y = ry; const w = o.w ?? 16, d = o.d ?? 14, fl = o.floors ?? 2, fh = 7, h = fl * fh + 1.2, fz = d / 2;
  const wallM = o.wallM || mat(WALLS[(o.ci ?? 0) % WALLS.length], { roughness: .9 }), bm = mat(BEAMS[(o.ci ?? 0) % BEAMS.length], { roughness: .8 });
  box(w, h, d, wallM, 0, g, 0, h / 2, 0); box(w + .3, 1.2, d + .3, o.stone || mat(0x7a7468, { roughness: .95 }), .05, g, 0, .6, 0);
  // entramado: postes, travesaños y cruces de San Andrés
  for (let f = 0; f < fl; f++) { const y0 = 1.2 + f * fh; box(w + .1, .45, .3, bm, .03, g, 0, y0, fz + .05); box(w + .1, .45, .3, bm, .03, g, 0, y0 + fh - .2, fz + .05);
    const n = Math.max(3, Math.round(w / 4)); for (let i = 0; i <= n; i++) box(.4, fh, .3, bm, .03, g, -w / 2 + i * w / n, y0 + fh / 2, fz + .05);
    for (let i = 0; i < n; i++) if ((i + f + (o.ci ?? 0)) % 3 === 1) { const cx = -w / 2 + (i + .5) * w / n, L = Math.hypot(w / n, fh) * .9; for (const s of [-1, 1]) { const b = box(.3, L, .26, bm, .02, g, cx, y0 + fh / 2, fz + .06); b.rotation.z = s * Math.atan2(w / n, fh); } } }
  // tejado a dos aguas con nieve espesa, alero y carámbanos
  const rh = o.rh ?? w * .45, rl = Math.hypot(w / 2 + 1.4, rh), ang = Math.atan2(rh, w / 2 + 1.4); const rm = o.roofM || mat(0x3a2a24, { roughness: .8 });
  for (const s of [-1, 1]) { const r = box(rl, .5, d + 2.4, rm, .05, g, s * (w / 4 + .35), h + rh / 2, 0); r.rotation.z = -s * ang; const sn = box(rl - .2, .7, d + 2.2, SNOW, .3, g, s * (w / 4 + .35), h + rh / 2 + .55, 0); sn.rotation.z = -s * ang; }
  const gab = new THREE.Shape(); gab.moveTo(-w / 2, 0); gab.lineTo(w / 2, 0); gab.lineTo(0, rh); gab.closePath(); for (const zz of [fz, -fz]) { const ge = new THREE.Mesh(new THREE.ShapeGeometry(gab), wallM); ge.position.set(0, h, zz + (zz > 0 ? .01 : -.01)); if (zz < 0) ge.rotation.y = Math.PI; g.add(ge); }
  for (const s of [-1, 1]) { const b = box(rl * .96, .35, .3, bm, .02, g, s * (w / 4), h + rh / 2, fz + .1); b.rotation.z = -s * ang; }
  if (!o.noIce) icicles(g, -w / 2 - .8, w / 2 + .8, h - .2, fz + 1.1, (o.ci ?? 0) + 3);
  if (o.chimney !== false) { box(1.6, 5, 1.6, mat(0x8a4a3a, { roughness: .9 }), .05, g, w * .22, h + rh * .7, -d * .15); box(1.9, .4, 1.9, SNOW, .15, g, w * .22, h + rh * .7 + 2.6, -d * .15); }
  // ventanas con contraventanas y luz cálida detrás
  const nw = Math.max(2, Math.round(w / 6)), wins = [];
  for (let f = 0; f < fl; f++) for (let i = 0; i < nw; i++) { const wx = -w / 2 + (i + .5) * w / nw, wy = 1.2 + f * fh + 3.6; if (f === 0 && Math.abs(wx - (o.doorX ?? 0)) < 2.6) continue;
    const on = (o.dark ? 0 : (i * 7 + f * 3 + (o.ci ?? 0)) % 5 !== 0);
    box(2.8, 3.6, .3, bm, .04, g, wx, wy, fz + .12); box(2.3, 3.1, .1, on ? lit(0xffc070, 1.25) : mat(0x0e121a, { roughness: .2 }), 0, g, wx, wy, fz + .18);
    box(.16, 3.1, .14, bm, 0, g, wx, wy, fz + .28); box(2.3, .16, .14, bm, 0, g, wx, wy + .3, fz + .28); box(3.2, .35, .7, SNOW, .12, g, wx, wy - 1.95, fz + .4);
    if ((i + f) % 2 === 0) for (const s of [-1, 1]) box(1.15, 3.5, .14, mat([0x2a4a3a, 0x5a1a1a, 0x2a3a5a][(o.ci ?? 0) % 3], { roughness: .7 }), .03, g, wx + s * 1.95, wy, fz + .2); wins.push([wx, wy]); }
  // puerta con corona de Navidad y farolillo
  const dx = o.doorX ?? 0; box(3, 5.6, .4, mat(0x3a2012, { roughness: .6 }), .08, g, dx, 4.0, fz + .1); box(3.6, .4, .6, bm, .05, g, dx, 6.95, fz + .2); sphere(.14, mat(0xd8b040, { metalness: .9 }), g, dx + .9, 3.8, fz + .4, 8, 6);
  if (!o.dark) { const wr = new THREE.Mesh(new THREE.TorusGeometry(.6, .2, 8, 18), mat(0x1e4a2a, { roughness: .9 })); wr.position.set(dx, 5.2, fz + .45); g.add(wr); sphere(.16, mat(0xc81a2a), g, dx, 4.6, fz + .55, 8, 6);
    box(.5, .7, .5, lit(0xffd090, 2), .05, g, dx + 2.1, 6, fz + .5); }
  box(4.2, .5, 2, mat(0x8a8478, { roughness: .9 }), .05, g, dx, .95, fz + 1.2); box(4.2, .3, 2, SNOW, .1, g, dx, 1.3, fz + 1.2);
  if (o.lights) lichterkette(g, new THREE.Vector3(-w / 2 - .6, h - .2, fz + 1.2), new THREE.Vector3(w / 2 + .6, h - .2, fz + 1.2), Math.round(w * 1.6), .5, o.lights);
  g.userData = { w, d, h, fz, wins }; return g; }

// casa pequeña de madera de los Brandt (una planta, porche con barandilla = la «Veranda»), mirando a +z local
export function brandtHaus(p, x, z, ry) { const g = G(p, x, 0, z); g.rotation.y = ry; const w = 15, d = 13, h = 8.4, fz = d / 2;
  const plank = canvasTex(128, 128, (c, W, H) => { c.fillStyle = '#5a7a8a'; c.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 16) { c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(0, y, W, 2); c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(0, y + 3, W, 3); } }, true);
  const wm = mat(0xffffff, { map: rep(plank, 3, 2), roughness: .85 }), trim = mat(0xf2eee6, { roughness: .7 });
  box(w, h, d, wm, 0, g, 0, h / 2 + 1, 0); box(w + .3, 1.2, d + .3, mat(0x6a6458, { roughness: .95 }), .05, g, 0, .6, 0);
  for (const s of [-1, 1]) box(.4, h, .4, trim, .04, g, s * w / 2, h / 2 + 1, fz);
  const rh = 5.5, rl = Math.hypot(w / 2 + 1.6, rh), ang = Math.atan2(rh, w / 2 + 1.6);
  for (const s of [-1, 1]) { const r = box(rl, .45, d + 6, mat(0x2a2a30, { roughness: .7 }), .05, g, s * (w / 4 + .4), h + 1 + rh / 2, 2); r.rotation.z = -s * ang; const sn = box(rl - .2, .8, d + 5.8, SNOW, .35, g, s * (w / 4 + .4), h + 1 + rh / 2 + .6, 2); sn.rotation.z = -s * ang; }
  const gab = new THREE.Shape(); gab.moveTo(-w / 2, 0); gab.lineTo(w / 2, 0); gab.lineTo(0, rh); gab.closePath(); const ge = new THREE.Mesh(new THREE.ShapeGeometry(gab), wm); ge.position.set(0, h + 1, fz + .01); g.add(ge);
  box(2.4, 2.4, .2, lit(0xffc070, 1.1), .05, g, 0, h + 2.6, fz + .05); box(2.8, 2.8, .1, trim, .05, g, 0, h + 2.6, fz);
  // porche
  const pz = fz + 2.6; box(w + 1, .5, 5.2, mat(0x7a6a5a, { roughness: .9 }), .05, g, 0, 1.45, pz); box(w + 1, .25, 5.2, SNOW, .1, g, 0, 1.78, pz - .2);
  for (const s of [-1, 1]) { cyl(.3, .3, h - .4, trim, 10, g, s * (w / 2 - .2), h / 2 + 1.5, pz + 2.2); }
  for (let xx = -w / 2; xx <= w / 2; xx += .9) if (Math.abs(xx) > 2.2) box(.16, 2.2, .16, trim, .02, g, xx, 2.8, pz + 2.4); for (const s of [-1, 1]) box(w / 2 - 2.2, .2, .26, trim, .02, g, s * (w / 4 + 1.1), 3.95, pz + 2.4);
  for (let k = 0; k < 3; k++) box(4.4, .5, 1.1, mat(0x7a6a5a), .05, g, 0, .25 + k * .5 - .25, pz + 3.1 + (2 - k) * 1.0);
  icicles(g, -w / 2 - .5, w / 2 + .5, h + .8, pz + 2.6, 11);
  // puerta (se abre: door.rotation.y) y ventanas iluminadas
  const door = G(g, -1.5, 1.7, fz + .2); box(3, 5.5, .3, mat(0xa83a2a, { roughness: .6 }), .06, door, 1.5, 2.75, 0); sphere(.15, mat(0xd8b040, { metalness: .9 }), door, 2.6, 2.6, .25, 8, 6);
  for (const s of [-1, 1]) { const wx = s * 4.6; box(3.4, 3.6, .3, trim, .05, g, wx, 5.0, fz + .1); const wl = box(2.9, 3.1, .1, lit(0xffc070, 1.2), 0, g, wx, 5.0, fz + .2); box(.14, 3.1, .12, trim, 0, g, wx, 5.0, fz + .28); box(2.9, .14, .12, trim, 0, g, wx, 5.2, fz + .28); }
  lichterkette(g, new THREE.Vector3(-w / 2 - .4, h + .6, pz + 2.6), new THREE.Vector3(w / 2 + .4, h + .6, pz + 2.6), 26, .6, [0xff3a3a, 0x3aff6a, 0xffd23a, 0x3a8aff]);
  // buzón con el nombre
  const mb = G(g, w / 2 + 3, 0, fz + 13); cyl(.12, .12, 3.2, mat(0x2a2a2a), 6, mb, 0, 1.6, 0); box(1.4, 1.0, 2, mat(0x2a4a8a, { roughness: .4 }), .3, mb, 0, 3.6, 0); box(1.5, .3, 2.1, SNOW, .12, mb, 0, 4.15, 0);
  const nm = textPlane(1.6, .5, 160, 50, (c, W, H) => { c.fillStyle = '#f4f0e4'; c.fillRect(0, 0, W, H); txt(c, 'BRANDT', W / 2, H / 2 + 2, 30, '#1a1a1a'); }); nm.position.set(.72, 3.6, 0); nm.rotation.y = Math.PI / 2; mb.add(nm);
  g.userData = { door, fz, pz, w, h }; return g; }

// ---------- vehículos ----------
// pick-up (Ford Ranger): carrocería, cabina, caja trasera abierta; o.net (red enrollada en la caja), o.bar (barra de focos en el techo), o.tarp (lona azul sobre la caja)
export function pickup(p, col = 0x2a4a6a, o = {}) { const g = G(p); const paint = new THREE.MeshPhysicalMaterial({ color: col, metalness: .6, roughness: .32, clearcoat: 1, clearcoatRoughness: .2 });
  const dark = mat(0x101014, { roughness: .6 }), chrome = mat(0xd8dce4, { metalness: .95, roughness: .15 }), glass = glassM();
  box(5.4, 1.6, 15, paint, .4, g, 0, 2.2, 0); box(5.5, .8, 15.2, dark, .1, g, 0, 1.3, 0);
  box(5.0, 2.6, 5.4, paint, .5, g, 0, 4.2, -.8); box(4.6, 1.9, .2, glass, .05, g, 0, 4.4, 1.92).rotation.x = -.25; box(4.6, 1.7, .2, glass, .05, g, 0, 4.3, -3.55);
  for (const s of [-1, 1]) { box(.15, 1.6, 4.6, glass, .05, g, s * 2.52, 4.4, -.8); box(.18, .3, .8, chrome, .05, g, s * 2.75, 3.4, .6); }
  box(5.0, 1.6, 1.4, paint, .5, g, 0, 3.0, 4.6); box(4.6, 1.1, .3, chrome, .1, g, 0, 2.3, 7.5);
  const grille = textPlane(4.0, 1.0, 200, 50, (c, W, H) => { c.fillStyle = '#18181c'; c.fillRect(0, 0, W, H); c.fillStyle = '#2e2e34'; for (let y = 4; y < H; y += 9) c.fillRect(6, y, W - 12, 4); c.fillStyle = '#1a3a8a'; c.beginPath(); c.ellipse(W / 2, H / 2, 26, 12, 0, 0, 7); c.fill(); c.strokeStyle = '#c8c8d0'; c.lineWidth = 2; c.stroke(); c.fillStyle = '#fff'; c.font = 'italic 700 13px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Ford', W / 2, H / 2 + 1); });
  grille.position.set(0, 3.0, 7.56); g.add(grille);
  const head = [], tail = []; for (const s of [-1, 1]) { head.push(box(1.0, .6, .2, lit(0xfff4dc, 3), .1, g, s * 1.95, 3.1, 7.56)); tail.push(box(.4, 1.2, .2, lit(0xff2020, 1.6), .08, g, s * 2.45, 2.6, -7.55)); }
  // caja trasera
  box(5.2, .3, 6.4, dark, .05, g, 0, 2.95, -6.0 + 2.2); for (const s of [-1, 1]) box(.3, 1.6, 6.4, paint, .1, g, s * 2.55, 3.7, -3.8); box(5.2, 1.6, .3, paint, .1, g, 0, 3.7, -7.0);
  const RANGER = textPlane(2.4, .5, 240, 50, (c, W, H) => { c.clearRect(0, 0, W, H); txt(c, 'RANGER', W / 2, H / 2 + 2, 34, '#e8e8ec'); }); RANGER.position.set(0, 3.7, -7.18); RANGER.rotation.y = Math.PI; g.add(RANGER);
  // ruedas
  const tire = mat(0x141414, { roughness: .9 }), rim = mat(0xb8bcc4, { metalness: .9, roughness: .3 }); g.wheels = [];
  for (const s of [-1, 1]) for (const zz of [4.6, -4.8]) { const wg = G(g, s * 2.5, 1.5, zz); const t = cyl(1.5, 1.5, 1.1, tire, 20, wg, 0, 0, 0); t.rotation.z = Math.PI / 2; const r = cyl(.9, .9, 1.16, rim, 14, wg, 0, 0, 0); r.rotation.z = Math.PI / 2; g.wheels.push(wg); }
  box(5.3, .35, 15.0, SNOW, .15, g, 0, 5.6, -.8).scale.set(.9, 1, .33);   // nieve en el techo
  if (o.antenna !== false) { cyl(.04, .04, 4, mat(0x1a1a1a), 4, g, -2.2, 7.0, -2.4); }
  if (o.bar) { const bar = G(g, 0, 5.75, -.3); box(4.6, .5, .7, dark, .12, bar, 0, 0, 0); g.spots = []; for (let i = 0; i < 4; i++) g.spots.push(box(.8, .4, .2, lit(0xf4f8ff, 3.4), .1, bar, -1.65 + i * 1.1, 0, .38)); }
  if (o.net) { const nt = canvasTex(64, 64, (c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = '#e8e0c8'; c.lineWidth = 3; for (let i = 0; i < W; i += 12) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + H, H); c.stroke(); c.beginPath(); c.moveTo(i + H, 0); c.lineTo(i, H); c.stroke(); } }, true);
    const nm = new THREE.MeshStandardMaterial({ map: rep(nt, 4, 2), transparent: true, alphaTest: .3, side: THREE.DoubleSide, roughness: .9 }); const roll = cyl(1.3, 1.3, 4.6, nm, 16, g, 0, 4.3, -4.2); roll.rotation.z = Math.PI / 2; g.net = roll; }
  if (o.tarp) { const tg = new THREE.PlaneGeometry(5.4, 6.6, 12, 14); const pa = tg.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); pa.setZ(i, -Math.cos(x / 2.7 * Math.PI / 2) * .5 + Math.sin(y * 1.3 + x) * .12); } tg.computeVertexNormals();
    const tarp = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ color: 0x1e5ad8, roughness: .55, side: THREE.DoubleSide })); tarp.rotation.x = -Math.PI / 2; tarp.position.set(0, 4.55, -3.9); tarp.castShadow = true; g.add(tarp); g.tarp = tarp; }
  g.head = head; g.tail = tail; return g; }
// coche patrulla (azul y plata) con barra de luces azules que parpadean
export function streife(p) { const g = G(p); const wh = new THREE.MeshPhysicalMaterial({ color: 0xe8ecf0, metalness: .4, roughness: .3, clearcoat: 1 }), bl = new THREE.MeshPhysicalMaterial({ color: 0x1a3a8a, metalness: .4, roughness: .3, clearcoat: 1 }), glass = glassM();
  box(5.0, 1.7, 13, wh, .5, g, 0, 2.1, 0); box(5.06, .8, 9, bl, .1, g, 0, 2.2, -.5); box(4.5, 1.8, 6.4, wh, .6, g, 0, 3.8, -.8); for (const s of [-1, 1]) box(.12, 1.3, 5.6, glass, .05, g, s * 2.25, 3.9, -.8); box(4.2, 1.4, .15, glass, .05, g, 0, 3.9, 2.45).rotation.x = -.4;
  const lab = textPlane(5.0, .9, 300, 54, (c, W, H) => { c.clearRect(0, 0, W, H); txt(c, 'POLIZEI', W / 2, H / 2 + 2, 44, '#ffffff', '#0a1a4a', 6); }); for (const s of [-1, 1]) { const l = lab.clone(); l.position.set(s * 2.56, 2.2, -.4); l.rotation.y = s * Math.PI / 2; g.add(l); }
  const tire = mat(0x141414, { roughness: .9 }); for (const s of [-1, 1]) for (const zz of [4.0, -4.2]) { const t = cyl(1.3, 1.3, 1, tire, 18, g, s * 2.3, 1.3, zz); t.rotation.z = Math.PI / 2; }
  const bar = G(g, 0, 4.85, -.8); box(3.6, .45, .9, mat(0x1a1a1a), .1, bar, 0, 0, 0); const L = box(1.5, .5, .8, glowM(0x2a6aff, 4), .15, bar, -.95, .1, 0), R = box(1.5, .5, .8, glowM(0x2a6aff, 4), .15, bar, .95, .1, 0);
  const ph = Math.random() * 3; BLINK.push(T => { const a = Math.sin(T * 14 + ph) > 0, b = Math.sin(T * 14 + ph + 1.6) > 0; L.material.emissiveIntensity = a ? 6 : .3; R.material.emissiveIntensity = b ? 6 : .3; g.blue = (a ? 1 : 0) + (b ? 1 : 0); });
  for (const s of [-1, 1]) box(1.0, .5, .2, lit(0xfff4dc, 2.6), .1, g, s * 1.7, 2.4, 6.5); box(5.1, .3, 6.5, SNOW, .1, g, 0, 4.75, -.8).scale.set(.85, 1, .3); g.lights = [L, R]; return g; }
// Mercedes negro (berlina) con estrella
export function mercedes(p) { const g = G(p); const paint = new THREE.MeshPhysicalMaterial({ color: 0x07070a, metalness: .85, roughness: .18, clearcoat: 1, clearcoatRoughness: .05 }), glass = glassM(), chrome = mat(0xe0e4ec, { metalness: 1, roughness: .1 });
  box(5.2, 1.7, 14.5, paint, .6, g, 0, 2.0, 0); const cab = box(4.6, 1.7, 7.2, paint, .7, g, 0, 3.6, -.9); for (const s of [-1, 1]) box(.12, 1.25, 6.4, glass, .05, g, s * 2.32, 3.65, -.9); box(4.2, 1.4, .15, glass, .05, g, 0, 3.6, 2.8).rotation.x = -.55; box(4.2, 1.3, .15, glass, .05, g, 0, 3.6, -4.6).rotation.x = .55;
  box(3.4, 1.0, .2, chrome, .1, g, 0, 2.2, 7.2); const st = new THREE.Mesh(new THREE.TorusGeometry(.38, .05, 6, 20), chrome); st.position.set(0, 2.25, 7.35); g.add(st); for (let k = 0; k < 3; k++) { const a = k * 2.094 + Math.PI / 2; const b = box(.06, .38, .04, chrome, 0, g, Math.cos(a) * .19, 2.25 + Math.sin(a) * .19, 7.36); b.rotation.z = a - Math.PI / 2; }
  for (const s of [-1, 1]) { box(1.3, .4, .2, lit(0xf4f8ff, 3), .1, g, s * 1.85, 2.5, 7.15); box(1.2, .35, .2, lit(0xff2020, 1.8), .1, g, s * 1.9, 2.5, -7.2); box(.1, .12, 13, chrome, .02, g, s * 2.62, 2.6, 0); }
  const tire = mat(0x141414, { roughness: .9 }), rim = mat(0xc8ccd4, { metalness: .95, roughness: .2 }); for (const s of [-1, 1]) for (const zz of [4.4, -4.4]) { const t = cyl(1.25, 1.25, 1, tire, 20, g, s * 2.35, 1.25, zz); t.rotation.z = Math.PI / 2; const r = cyl(.8, .8, 1.06, rim, 10, g, s * 2.35, 1.25, zz); r.rotation.z = Math.PI / 2; } return g; }
// coche familiar (Kombi viejo) con el maletero abierto
export function kombi(p, col = 0x8a3a2a) { const g = G(p); const paint = new THREE.MeshPhysicalMaterial({ color: col, metalness: .4, roughness: .45, clearcoat: .6 }), glass = glassM();
  box(5.0, 1.8, 13.5, paint, .5, g, 0, 2.1, 0); box(4.6, 2.0, 9.0, paint, .5, g, 0, 3.9, -1.6); for (const s of [-1, 1]) box(.12, 1.4, 8.2, glass, .05, g, s * 2.32, 4.0, -1.6); box(4.2, 1.5, .15, glass, .05, g, 0, 3.9, 3.0).rotation.x = -.5;
  const trunk = G(g, 0, 4.9, -6.1); box(4.4, .2, 3.0, paint, .1, trunk, 0, 0, -1.5); trunk.rotation.x = -1.3; g.trunk = trunk;
  for (const s of [-1, 1]) { box(1.0, .5, .2, lit(0xfff4dc, 2.4), .1, g, s * 1.7, 2.4, 6.8); box(.5, 1.0, .2, lit(0xff2020, 1.4), .08, g, s * 2.1, 2.7, -6.8); }
  const tire = mat(0x141414, { roughness: .9 }); for (const s of [-1, 1]) for (const zz of [4.0, -4.0]) { const t = cyl(1.25, 1.25, 1, tire, 18, g, s * 2.3, 1.25, zz); t.rotation.z = Math.PI / 2; }
  box(4.8, .35, 9.0, SNOW, .15, g, 0, 4.95, -1.6).scale.set(.9, 1, .9); return g; }

// ---------- atrezo de la historia ----------
// el Glückstaler: moneda de oro gruesa con trébol de cuatro hojas en relieve y borde estriado
export function taler(p, s = 1) { const g = G(p); g.scale.setScalar(s); const gold = new THREE.MeshPhysicalMaterial({ color: 0xffc83a, metalness: 1, roughness: .18, clearcoat: .6, emissive: 0x5a3800, emissiveIntensity: .35 });
  const face = canvasTex(256, 256, (c, W, H) => { const gr = c.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W / 2); gr.addColorStop(0, '#fff2a8'); gr.addColorStop(.7, '#f0b830'); gr.addColorStop(1, '#a87010'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#8a5a08'; c.lineWidth = 6; c.beginPath(); c.arc(W / 2, H / 2, W * .44, 0, 7); c.stroke(); c.lineWidth = 2; c.beginPath(); c.arc(W / 2, H / 2, W * .38, 0, 7); c.stroke();
    c.fillStyle = '#b87a10'; for (let k = 0; k < 4; k++) { c.save(); c.translate(W / 2, H / 2 - 6); c.rotate(k * Math.PI / 2 + Math.PI / 4); c.beginPath(); c.ellipse(0, -26, 20, 26, 0, 0, 7); c.fill(); c.restore(); } c.fillRect(W / 2 - 4, H / 2, 8, 46);
    c.fillStyle = '#7a4a00'; c.font = '700 26px serif'; c.textAlign = 'center'; c.fillText('KALTENBACH', W / 2, H * .86); c.fillText('★ GLÜCK ★', W / 2, H * .2); });
  face.colorSpace = THREE.SRGBColorSpace; const fm = new THREE.MeshPhysicalMaterial({ map: face, metalness: .95, roughness: .22, clearcoat: .7, emissive: 0x6a4400, emissiveIntensity: .3, emissiveMap: face });
  const rim = cyl(1, 1, .22, gold, 48, g, 0, 0, 0); rim.rotation.x = Math.PI / 2; for (const zz of [.115, -.115]) { const f = new THREE.Mesh(new THREE.CircleGeometry(.98, 48), fm); f.position.z = zz; if (zz < 0) f.rotation.y = Math.PI; g.add(f); }
  return g; }
// cajita dorada con lazo rojo; o.open: tapa abierta (lid.rotation.x)
export function kaestchen(p) { const g = G(p); const gold = new THREE.MeshPhysicalMaterial({ color: 0xe8b030, metalness: .8, roughness: .3, clearcoat: .6 }), red = mat(0xb8101e, { roughness: .5 });
  box(2.2, 1.2, 1.6, gold, .08, g, 0, .6, 0); box(.3, 1.24, 1.64, red, .02, g, 0, .6, 0); box(2.24, 1.24, .3, red, .02, g, 0, .6, 0); const lid = G(g, 0, 1.2, -.8); box(2.3, .35, 1.7, gold, .08, lid, 0, .17, .85); box(.32, .38, 1.74, red, .02, lid, 0, .17, .85);
  for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.TorusGeometry(.3, .09, 6, 14), red); b.position.set(s * .3, .45, .85); b.rotation.set(Math.PI / 2, 0, s * .5); lid.add(b); }
  const card = textPlane(1.9, .9, 190, 90, (c, W, H) => { c.fillStyle = '#fbf6e8'; c.fillRect(0, 0, W, H); c.strokeStyle = '#c8901a'; c.lineWidth = 4; c.strokeRect(3, 3, W - 6, H - 6); txt(c, 'Familie Brandt', W / 2, 30, 22, '#1a1a1a'); txt(c, 'Ein Jahr Glück', W / 2, 62, 22, '#b8101e'); }); card.position.set(0, .7, .83); g.add(card);
  g.lid = lid; return g; }
// la Lostrommel: tambor de madera con aros de latón y manivela, sobre soporte; o.trailer: sobre remolque pequeño con ruedas
export const KUGEL_NAMES = ['BRANDT', 'KRAUSE', 'WINTER', 'KESSLER', 'HOFFMANN', 'MEYER', 'SCHULZ', 'BECKER', 'WAGNER', 'KOCH', 'RICHTER', 'KLEIN', 'WOLF', 'NEUMANN', 'ZIMMER', 'BAUER', 'LANGE', 'FUCHS'];
const kugelTex = {}; const kugelMat = n => kugelTex[n] ??= new THREE.MeshStandardMaterial({ roughness: .55, map: canvasTex(256, 128, (c, W, H) => { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#d8a060'); gr.addColorStop(1, '#a86a30'); c.fillStyle = gr; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(90,50,20,.35)'; c.lineWidth = 2; for (let y = 6; y < H; y += 11) { c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(W * .3, y + 4, W * .7, y - 4, W, y); c.stroke(); } c.fillStyle = '#2a1408'; c.font = '700 30px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n, W * .25, H / 2); c.fillText(n, W * .75, H / 2); }) });
export function kugel(p, name, s = 1) { const k = sphere(.75 * s, kugelMat(name), p, 0, 0, 0, 20, 14); k.castShadow = true; return k; }
export function lostrommel(p, o = {}) { const g = G(p); const wood = mat(0x8a5a30, { roughness: .6 }), brass = new THREE.MeshStandardMaterial({ color: 0xc89828, metalness: .75, roughness: .35, envMapIntensity: .25 }), dk = mat(0x2a1a10, { roughness: .7 });
  const drum = G(g, 0, o.trailer ? 6.4 : 6, 0); const R = 3.2, Lh = 5.2;
  // tambor de listones con huecos (se ven las bolas dentro)
  const n = 14; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const sl = box(Lh, .32, 1.0, wood, .05, drum, 0, Math.cos(a) * R, Math.sin(a) * R); sl.rotation.x = -a; }
  for (const x of [-Lh / 2, Lh / 2, 0]) { const r = new THREE.Mesh(new THREE.TorusGeometry(R + .1, .16, 8, 36), brass); r.rotation.y = Math.PI / 2; r.position.x = x; drum.add(r); }
  for (const s of [-1, 1]) { const cap = cyl(R, R, .2, wood, 28, drum, s * Lh / 2, 0, 0); cap.rotation.z = Math.PI / 2; const hub = cyl(.6, .6, .5, brass, 16, drum, s * (Lh / 2 + .2), 0, 0); hub.rotation.z = Math.PI / 2; }
  const door = box(1.6, .2, 1.4, brass, .05, drum, 0, R + .1, 0); drum.balls = []; const names = o.names || KUGEL_NAMES; for (let i = 0; i < names.length; i++) { const b = kugel(drum, names[i], .8); const r = RNG(i + 5); b.position.set((r() - .5) * 3.6, -R + 1 + r() * 1.6, (r() - .5) * 3.4); b.rotation.set(r() * 3, r() * 3, r() * 3); drum.balls.push(b); }
  // soporte en X y manivela
  for (const s of [-1, 1]) { for (const t of [-1, 1]) { const l = box(.4, 7, .4, dk, .05, g, s * (Lh / 2 + .6), drum.position.y / 2, t * 1.2); l.rotation.x = t * .3; } }
  const crank = G(drum, Lh / 2 + .7, 0, 0); box(.2, 1.6, .2, brass, .05, crank, 0, -.8, 0); const hd = cyl(.18, .18, 1.0, dk, 8, crank, .5, -1.5, 0); hd.rotation.z = Math.PI / 2; g.crank = crank;
  if (o.trailer) { box(Lh + 3, .5, 5.6, mat(0x3a3a40, { metalness: .5, roughness: .5 }), .1, g, 0, 2.2, 0); const tire = mat(0x141414); for (const s of [-1, 1]) { const t = cyl(1.2, 1.2, .8, tire, 16, g, 0, 1.2, s * 3.1); t.rotation.x = Math.PI / 2; } const bar = box(.3, .3, 6, dk, .05, g, 0, 2, 5.6);
    const sg = textPlane(4, .9, 240, 54, (c, W, H) => { c.fillStyle = '#7a1018'; c.fillRect(0, 0, W, H); c.strokeStyle = '#d8a830'; c.lineWidth = 4; c.strokeRect(3, 3, W - 6, H - 6); txt(c, 'GLÜCKSTALER', W / 2, H / 2 + 2, 30, '#ffd870'); }); sg.position.set(0, 2.9, 2.85); g.add(sg); }
  g.drum = drum; return g; }
// tarta con glaseado azul «Herzlichen Glückwunsch» y debajo pequeñito «Tut mir leid»
export function torte(p) { const g = G(p); const cr = mat(0xfff8f0, { roughness: .45 }), bl = mat(0x5aa8f0, { roughness: .35 });
  cyl(2.4, 2.4, .12, mat(0xf4f4f8, { roughness: .2, metalness: .3 }), 32, g, 0, .06, 0); cyl(2.0, 2.0, 1.5, cr, 32, g, 0, .87, 0); cyl(2.06, 2.06, .2, bl, 32, g, 0, 1.6, 0);
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; sphere(.22, cr, g, Math.cos(a) * 1.75, 1.78, Math.sin(a) * 1.75, 8, 6); sphere(.1, mat(0xd81a2a), g, Math.cos(a) * 1.75, 1.98, Math.sin(a) * 1.75, 6, 4); }
  const top = new THREE.Mesh(new THREE.CircleGeometry(1.95, 40), new THREE.MeshStandardMaterial({ roughness: .5, map: canvasTex(512, 512, (c, W, H) => { c.fillStyle = '#fff8f0'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#2a7ae0'; c.font = 'italic 700 58px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Herzlichen', W / 2, H * .36); c.fillText('Glückwunsch', W / 2, H * .5); c.fillStyle = '#4a8ad8'; c.font = 'italic 600 22px serif'; c.fillText('tut mir leid', W / 2, H * .7); }) }));
  top.rotation.x = -Math.PI / 2; top.position.y = 1.73; g.add(top); return g; }
// cartel de «ZU VERKAUFEN» con arañazos de garras
export function verkaufSchild(p) { const g = G(p); const wd = mat(0xf4f0e8, { roughness: .8 }); for (const s of [-1, 1]) cyl(.15, .15, 6, wd, 6, g, s * 2.4, 3, 0);
  const sign = textPlane(5.4, 3.2, 540, 320, (c, W, H) => { c.fillStyle = '#f4f0e4'; c.fillRect(0, 0, W, H); c.fillStyle = '#c8101e'; c.fillRect(0, 0, W, 80); txt(c, 'ZU VERKAUFEN', W / 2, 42, 56, '#ffffff'); txt(c, 'Haus · 5 Zimmer', W / 2, 140, 40, '#1a1a1a'); txt(c, 'Tel. 0761 / 4808', W / 2, 200, 36, '#1a1a1a');
    c.strokeStyle = 'rgba(40,20,10,.85)'; c.lineCap = 'round'; for (const [x, y, a] of [[120, 120, .5], [330, 150, .7], [230, 210, .4], [420, 90, .6]]) for (let k = 0; k < 4; k++) { c.lineWidth = 6 - k; c.beginPath(); c.moveTo(x + k * 18, y); c.quadraticCurveTo(x + k * 18 + 30 * a, y + 60, x + k * 18 + 20, y + 120); c.stroke(); } });
  sign.position.set(0, 4.2, 0); g.add(sign); const bk = sign.clone(); bk.rotation.y = Math.PI; bk.position.z = -.02; g.add(bk); box(5.6, 3.4, .1, mat(0x3a3a3a), .02, g, 0, 4.2, -.08); return g; }
// sirena en poste
export function sirene(p) { const g = G(p); const k = mat(0x8a8e96, { metalness: .7, roughness: .4 }); cyl(.3, .4, 18, k, 8, g, 0, 9, 0); const h = G(g, 0, 18.4, 0); box(1.6, 1.6, 1.6, mat(0x5a5e66, { metalness: .6 }), .3, h, 0, 0, 0);
  for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.5, 1.2, 2.2, 14, 1, true), new THREE.MeshStandardMaterial({ color: 0x7a7e86, metalness: .6, side: THREE.DoubleSide })); c.rotation.z = Math.PI / 2; c.position.x = 1.4; const a = G(h); a.rotation.y = i * Math.PI / 2; a.add(c); } box(1.9, .4, 1.9, SNOW, .15, h, 0, 1, 0); g.head = h; return g; }
// semáforo (en verde)
export function ampel(p) { const g = G(p); const k = mat(0x2a2a30, { metalness: .5, roughness: .5 }); cyl(.2, .2, 9, k, 8, g, 0, 4.5, 0); box(1.2, 3.4, 1.0, k, .2, g, 0, 9, 0); g.L = [lit(0xff2020, .15), lit(0xffb020, .15), lit(0x30ff60, 3)]; g.L.forEach((m, i) => { const l = cyl(.42, .42, .2, m, 16, g, 0, 10.1 - i * 1.1, .52); l.rotation.x = Math.PI / 2; }); return g; }
// boleto de lotería «GEWINN»
export function los(p) { const t = textPlane(1.6, 2.4, 160, 240, (c, W, H) => { c.fillStyle = '#ffe070'; c.fillRect(0, 0, W, H); c.strokeStyle = '#c8101e'; c.setLineDash([6, 4]); c.lineWidth = 4; c.strokeRect(6, 6, W - 12, H - 12); txt(c, 'LOS', W / 2, 50, 36, '#c8101e'); txt(c, 'GEWINN!', W / 2, 130, 34, '#1a7a2a'); txt(c, '1000 €', W / 2, 186, 32, '#1a1a1a'); }); p.add(t); return t; }
// funkgerät de mano
export function funk(p) { const g = G(p); box(.8, 1.6, .5, mat(0x1a1a1e, { roughness: .4 }), .12, g, 0, 0, 0); cyl(.08, .06, 1.4, mat(0x111111), 6, g, .25, 1.4, 0); box(.6, .5, .05, lit(0x60ff90, 1.2), .03, g, 0, .35, .27); for (let i = 0; i < 6; i++) box(.5, .04, .04, mat(0x333333), 0, g, 0, -.15 - i * .1, .27); return g; }
// móvil con teclado en pantalla
export function handy(p) { const g = G(p); box(.9, 1.8, .14, mat(0x141418, { metalness: .5, roughness: .3 }), .1, g, 0, 0, 0); const sc = textPlane(.8, 1.65, 120, 248, (c, W, H) => { c.fillStyle = '#0a0e16'; c.fillRect(0, 0, W, H); txt(c, '0761 4…', W / 2, 40, 18, '#ffffff'); for (let i = 0; i < 9; i++) { const x = 25 + (i % 3) * 35, y = 90 + Math.floor(i / 3) * 40; c.fillStyle = '#2a3040'; c.beginPath(); c.arc(x, y, 15, 0, 7); c.fill(); txt(c, String(i + 1), x, y + 1, 16, '#fff'); } c.fillStyle = '#2ad84a'; c.beginPath(); c.arc(W / 2, 222, 16, 0, 7); c.fill(); });
  sc.position.z = .08; sc.material.emissive?.set?.(0xffffff); g.add(sc); g.screen = sc; return g; }
// maleta
export function koffer(p, col = 0x2a3a5a) { const g = G(p); box(3, 2.2, 1.1, mat(col, { roughness: .5 }), .2, g, 0, 1.1, 0); box(1.0, .2, .2, mat(0x1a1a1a), .05, g, 0, 2.35, 0); for (const s of [-1, 1]) box(.12, 2.24, 1.14, mat(0x1a1a1a), .02, g, s * .9, 1.1, 0); return g; }
// candado
export function schloss(p) { const g = G(p); box(.9, .8, .35, mat(0xb8bcc4, { metalness: .9, roughness: .25 }), .1, g, 0, 0, 0); const sh = new THREE.Mesh(new THREE.TorusGeometry(.32, .08, 6, 14, Math.PI), mat(0xd8dce4, { metalness: .95, roughness: .2 })); sh.position.y = .38; g.add(sh); g.shackle = sh; return g; }
// perro rastreador (pastor alemán de bloques)
export function hund(p) { const g = G(p); const f = mat(0x5a3a1e, { roughness: .9 }), bk = mat(0x1a1410, { roughness: .9 });
  box(1.6, 1.5, 4, f, .4, g, 0, 2.4, 0); box(1.66, .8, 2.8, bk, .3, g, 0, 3.05, -.2); const head = G(g, 0, 3.4, 2.2); box(1.3, 1.3, 1.4, f, .35, head, 0, 0, 0); box(.8, .7, 1.1, f, .25, head, 0, -.25, .9); sphere(.17, bk, head, 0, -.05, 1.45, 8, 6);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.3, .8, 4), bk); e.position.set(s * .42, .9, -.1); head.add(e); sphere(.1, mat(0x111111), head, s * .35, .2, .68, 6, 4); }
  g.legs = []; for (const [x, z] of [[-.55, 1.4], [.55, 1.4], [-.55, -1.4], [.55, -1.4]]) { const l = G(g, x, 1.8, z); box(.45, 1.9, .45, f, .15, l, 0, -.9, 0); g.legs.push(l); } const tail = G(g, 0, 2.8, -2); const tl = box(.3, .3, 1.8, f, .12, tail, 0, 0, -.8); tail.rotation.x = .5; g.tail = tail; g.headG = head;
  const col = box(1.36, .3, .3, mat(0xc81a1a), .05, g, 0, 3.0, 1.75); return g; }

// ---------- escenarios ----------
// 1) Mühlengasse (X): calle nevada; casa de los Brandt al norte (z = -24, mirando a +z), Krause enfrente (z = +24, mirando a -z), Winter al lado (x = +22),
//    Hoffmann (en venta) al fondo (x = -46). Calle a lo largo de x en z = 0.
export function muehlengasse(scene, X, M) { const g = G(scene, X);
  plane(900, 900, M.snow, g, 0, -.02, 0); const road = plane(900, 14, M.road, g, 0, .02, 0); road.receiveShadow = true;
  for (const s of [-1, 1]) { plane(900, 3.6, M.walk, g, 0, .06, s * 9); for (let x = -200; x < 200; x += 1) {} box(900, .9, 1.6, SNOW, .4, g, 0, .3, s * 6.8).scale.set(1, 1, 1); }
  for (let x = -120; x <= 120; x += 6) for (const s of [-1, 1]) if ((x / 6 + (s > 0 ? 1 : 0)) % 3 === 0) drift(g, x + s * 1.3, s * 7.2, 2.2, .7, 1.2);
  const B = brandtHaus(g, 0, -26, 0); const K = fachHaus(g, 2, 27, Math.PI, { w: 18, floors: 2, ci: 1, lights: [0xffe0a0], doorX: 3 }); const Wn = fachHaus(g, 24, -28, 0, { w: 16, floors: 2, ci: 3, lights: [0xff5050, 0xffffff], doorX: -2 });
  const H = fachHaus(g, -48, -27, 0, { w: 17, floors: 2, ci: 4, dark: true, noIce: false });
  const others = [[-26, -28, 0, 14, 2, 2], [46, -27, 0, 18, 3, 0], [-24, 27, Math.PI, 16, 2, 3], [26, 26, Math.PI, 15, 2, 2], [-48, 26, Math.PI, 18, 3, 1], [50, 27, Math.PI, 17, 2, 4], [-72, -27, 0, 16, 2, 1], [72, -27, 0, 15, 2, 3], [-72, 27, Math.PI, 16, 3, 0], [74, 26, Math.PI, 16, 2, 2], [-96, -27, 0, 17, 2, 0], [96, 27, Math.PI, 18, 2, 1]];
  for (const [x, z, ry, w, fl, ci] of others) fachHaus(g, x, z, ry, { w, floors: fl, ci, lights: ci % 2 ? [0xffe0a0] : null });
  for (const [x, z] of [[-12, -14], [12, 14.5], [-36, 14], [36, -14], [-60, -14], [60, 14], [-84, 14], [84, -14]]) laterne(g, x, z, { ry: z > 0 ? Math.PI : 0 });
  for (const [x, z, s] of [[-9, -40, 1.1], [10, -44, 1.3], [-17, -21, .7], [16, 38, 1.2], [-14, 40, 1.0], [34, -44, 1.2], [-36, -42, 1.0], [40, 40, 1.1], [-40, 42, 1.3], [-60, -42, 1.2], [62, 44, 1.0]]) tanne(g, x, z, s, x * 3 + z);
  for (let x = -130; x <= 130; x += 22) for (const z of [-75, -95, 75, 95]) tanne(g, x + (z % 7), z, 1.4 + ((x + z) % 5) * .1, x + z);
  // jardín delantero de los Brandt (Garten) con valla, camino al porche y entrada para el coche (Einfahrt) a la izquierda
  zaun(g, -14, -3, -10.8); zaun(g, 3, 14, -10.8); plane(4.4, 8, M.walk, g, 0, .07, -14.6); plane(7, 16, M.road, g, -11, .05, -16);
  for (const [x, z, sx] of [[-6, -15, 2.4], [6, -16, 2.8], [-4.5, -19.5, 1.6], [8, -19, 1.8]]) drift(g, x, z, sx, .9, 1.6);
  // muñeco de nieve en el jardín
  const sm = G(g, 8.5, 0, -14.5); sphere(1.5, SNOW, sm, 0, 1.4, 0, 14, 10); sphere(1.05, SNOW, sm, 0, 3.4, 0, 14, 10); sphere(.75, SNOW, sm, 0, 4.9, 0, 14, 10); const nose = new THREE.Mesh(new THREE.ConeGeometry(.14, .8, 8), mat(0xf07a1a)); nose.rotation.x = Math.PI / 2; nose.position.set(0, 4.9, 1.0); sm.add(nose); for (const s of [-1, 1]) sphere(.09, mat(0x111111), sm, s * .26, 5.15, .66, 6, 4); cyl(.55, .55, .9, mat(0x1a1a1a), 12, sm, 0, 5.8, 0);
  // coche familiar en la entrada y pick-up de Krause frente a su casa
  const KO = kombi(g); KO.position.set(-11, 0, -18); KO.rotation.y = Math.PI;
  const RG = pickup(g, 0x7a1418, { net: true }); RG.position.set(-9, 0, 15.5); RG.rotation.y = Math.PI / 2;
  // casa en venta de los Hoffmann: cartel arañado y huellas en la nieve
  const VS = verkaufSchild(g); VS.position.set(-44, 0, -12.5);
  const SI = sirene(g); SI.position.set(-30, 0, 12.5);
  // árbol de Navidad pequeño iluminado en casa de Winter y guirnaldas cruzando la calle
  lichterkette(g, new THREE.Vector3(-60, 13, -10), new THREE.Vector3(-60, 13, 10), 18, 1.6, [0xffd890]); lichterkette(g, new THREE.Vector3(60, 13, -10), new THREE.Vector3(60, 13, 10), 18, 1.6, [0xffd890]);
  return { g, B, K, Wn, H, KO, RG, VS, SI }; }

// 2) Marktplatz (X): plaza nevada con el Rathaus, árbol de Navidad gigante, cestos de fuego, escenario con la Lostrommel
export function marktplatzT(scene, X, M) { const g = G(scene, X); plane(900, 900, M.snow, g, 0, -.02, 0); plane(90, 90, M.cobble, g, 0, .03, 0);
  for (let i = 0; i < 40; i++) { const r = RNG(i + 77); drift(g, (r() - .5) * 90, (r() - .5) * 90, 1 + r() * 2, .3 + r() * .4, 1 + r() * 2); }
  // Rathaus: fachada grande con torre de reloj
  const R = G(g, 0, 0, -44); const st = M.stone2, wh = mat(0xe8dcc4, { roughness: .9 }); box(46, 26, 18, wh, 0, R, 0, 13, 0); box(47, 2, 19, st, .05, R, 0, 1, 0); box(48, 1, 20, st, .05, R, 0, 26, 0);
  for (let f = 0; f < 3; f++) for (let i = 0; i < 8; i++) { const x = -19 + i * 5.4; box(3, 4.4, .3, st, .05, R, x, 6 + f * 7, 9.1); box(2.4, 3.8, .1, f === 0 && (i === 3 || i === 4) ? mat(0x2a1a10) : lit(0xffc070, (i + f) % 3 ? 1.1 : .2), 0, R, x, 6 + f * 7, 9.2); }
  const rf = new THREE.Mesh(new THREE.CylinderGeometry(.01, 34, 14, 4, 1), M.roof); rf.rotation.y = Math.PI / 4; rf.scale.set(1, 1, .4); rf.position.set(0, 33, 0); R.add(rf); const rs = new THREE.Mesh(new THREE.CylinderGeometry(.01, 33.5, 13.6, 4, 1), SNOW); rs.rotation.y = Math.PI / 4; rs.scale.set(1, 1, .38); rs.position.set(0, 33.6, 0); R.add(rs);
  box(9, 22, 9, wh, 0, R, 0, 37, 2); const clock = textPlane(6, 6, 200, 200, (c, W, H) => { c.fillStyle = '#f4f0e4'; c.beginPath(); c.arc(W / 2, H / 2, 96, 0, 7); c.fill(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 6; c.stroke(); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; c.fillStyle = '#1a1a1a'; c.fillRect(W / 2 + Math.sin(a) * 80 - 3, H / 2 - Math.cos(a) * 80 - 6, 6, 12); } });
  clock.position.set(0, 42, 6.6); R.add(clock); const cl = lit(0xfff0c0, .6); clock.material = new THREE.MeshStandardMaterial({ map: clock.material.map, emissive: 0xfff0c0, emissiveMap: clock.material.map, emissiveIntensity: .5 });
  const hand = G(R, 0, 42, 6.8); box(.3, 2.4, .1, mat(0x111111), 0, hand, 0, 1.1, 0); R.hand = hand; const hand2 = G(R, 0, 42, 6.85); box(.25, 1.6, .1, mat(0x111111), 0, hand2, 0, .7, 0); R.hand2 = hand2;
  const sp = new THREE.Mesh(new THREE.ConeGeometry(6.5, 14, 8), M.roof); sp.position.set(0, 55, 2); R.add(sp); const sps = new THREE.Mesh(new THREE.ConeGeometry(6.2, 6, 8), SNOW); sps.position.set(0, 51, 2); R.add(sps);
  const ban = textPlane(18, 2.4, 720, 96, (c, W, H) => { c.fillStyle = '#7a1018'; c.fillRect(0, 0, W, H); c.strokeStyle = '#d8a830'; c.lineWidth = 6; c.strokeRect(4, 4, W - 8, H - 8); txt(c, 'RATHAUS KALTENBACH', W / 2, H / 2 + 3, 58, '#ffd870'); }); ban.position.set(0, 23.4, 9.3); R.add(ban);
  // escenario con la Lostrommel
  const stage = G(g, 0, 0, -18); box(26, 2.4, 12, mat(0x4a2a1a, { roughness: .8 }), .1, stage, 0, 1.2, 0); box(26, .3, 12, mat(0x7a1018, { roughness: 1 }), .05, stage, 0, 2.5, 0); box(26.4, .3, 12.4, SNOW, .1, stage, 0, 2.7, -.2).scale.set(1, 1, .2);
  for (let k = 0; k < 3; k++) box(8, .6, 1.4, mat(0x4a2a1a), .05, stage, 0, .3 + k * .6, 6.6 + (2 - k) * 1.2);
  const LT = lostrommel(stage); LT.position.set(0, 2.6, -1); g.LT = LT;
  // árbol gigante iluminado
  const xt = tanne(g, 30, -22, 3.2, 9); const tl = []; for (let k = 0; k < 70; k++) { const r = RNG(k + 3); const y = 3 + r() * 14, rr = (4.2 - (y - 2.6) / 2.1 * .75) * .9; const a = r() * 6.283; tl.push(sphere(.14, lit([0xffd870, 0xff4040, 0x60a0ff, 0xffffff][k % 4], 2.6), xt, Math.cos(a) * rr, y, Math.sin(a) * rr, 6, 4)); }
  const star = lit(0xffe070, 3); const stg = G(xt, 0, 13.6, 0); for (let k = 0; k < 5; k++) { const b = box(.25, 1.6, .25, star, .05, stg, 0, 0, 0); b.rotation.z = k * Math.PI / 5 * 2; }
  // cestos de fuego (las llamas las anima main) y faroles
  const FIRE = []; for (const [x, z] of [[-16, -6], [16, -6], [-26, 16], [26, 16]]) { const fb = G(g, x, 0, z); cyl(.3, .3, 3.2, mat(0x1a1a1a, { metalness: .6 }), 6, fb, 0, 1.6, 0); const bowl = new THREE.Mesh(new THREE.CylinderGeometry(1.4, .9, 1.2, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0x1a1a1a, metalness: .6, side: THREE.DoubleSide })); bowl.position.y = 3.6; fb.add(bowl);
    const fl = []; for (let k = 0; k < 6; k++) { const f = new THREE.Mesh(new THREE.ConeGeometry(.5 + (k % 3) * .2, 2, 7), new THREE.MeshBasicMaterial({ color: [0xffb030, 0xff6a10, 0xffe070][k % 3], transparent: true, opacity: .9 })); f.position.set(Math.cos(k) * .5, 4.6, Math.sin(k) * .5); f.userData.noAO = true; fb.add(f); fl.push(f); } FIRE.push(fl); }
  for (const [x, z] of [[-36, 0], [36, 0], [-36, 30], [36, 30]]) laterne(g, x, z, { ry: x > 0 ? Math.PI : 0 });
  for (const [x, z, ry, w, fl, ci] of [[-58, -10, Math.PI / 2, 18, 3, 0], [-58, 14, Math.PI / 2, 16, 2, 2], [58, -10, -Math.PI / 2, 17, 3, 3], [58, 14, -Math.PI / 2, 18, 2, 1], [-58, 38, Math.PI / 2, 18, 3, 4], [58, 38, -Math.PI / 2, 16, 3, 0]]) fachHaus(g, x, z, ry, { w, floors: fl, ci, lights: ci % 2 ? [0xffe0a0] : null });
  const SI = sirene(g); SI.position.set(-30, 0, -26);
  // estudio de radio en la plaza: caravana del Stadtfunk con antena
  return { g, R, LT, FIRE, SI }; }

// 3) Colina con la villa del alcalde (X): colina nevada, camino, muro de piedra, verja con 2 guardias, villa iluminada, Mercedes negro
export function villaHuegel(scene, X, M) { const g = G(scene, X); plane(1200, 1200, M.snow, g, 0, -.02, 0);
  const hill = sphere(1, SNOW, g, 0, -60, -120, 40, 20); hill.scale.set(170, 100, 120);
  const top = G(g, 0, 39, -110); const wh = mat(0xf4f0e8, { roughness: .7 }), st = M.stone2, rfm = mat(0x1e2228, { roughness: .6 });
  box(80, 24, 30, wh, 0, top, 0, 12, 0); for (let i = 0; i < 8; i++) { cyl(1.2, 1.3, 20, wh, 14, top, -28 + i * 8, 10, 16.5); } box(70, 3, 6, wh, .1, top, 0, 21.5, 17);
  const ped = new THREE.Shape(); ped.moveTo(-36, 0); ped.lineTo(36, 0); ped.lineTo(0, 9); ped.closePath(); const pe = new THREE.Mesh(new THREE.ExtrudeGeometry(ped, { depth: 3, bevelEnabled: false }), wh); pe.position.set(0, 23, 15); top.add(pe);
  const rf = box(84, 3, 34, rfm, .2, top, 0, 25, 0); box(84, 1.2, 34, SNOW, .4, top, 0, 26.8, 0);
  for (let f = 0; f < 2; f++) for (let i = 0; i < 9; i++) { const x = -34 + i * 8.5; box(3.4, 6, .3, lit(0xffd090, 1.6), .1, top, x, 6 + f * 10, 15.2); box(4, 6.6, .3, mat(0xdcd4c4), .05, top, x, 6 + f * 10, 15.1); }
  for (const s of [-1, 1]) box(16, 18, 22, wh, 0, top, s * 46, 9, -2);
  // muro de piedra con verja de hierro y pilares con faroles
  const wall = G(g, 0, 0, -22); for (const s of [-1, 1]) { box(70, 8, 2.6, st, .1, wall, s * 41, 4, 0); box(70, .8, 3, SNOW, .3, wall, s * 41, 8.3, 0); }
  for (const s of [-1, 1]) { box(4, 12, 4, st, .1, wall, s * 6.5, 6, 0); box(4.4, .8, 4.4, SNOW, .3, wall, s * 6.5, 12.3, 0); laterne(wall, s * 6.5 - s * 1.4, 0, { ry: s > 0 ? Math.PI : 0 }).position.y = 12.4; }
  const gate = G(wall, 0, 0, 0); const iron = mat(0x141418, { metalness: .8, roughness: .35 }); for (let x = -4.4; x <= 4.4; x += .8) { cyl(.1, .1, 10, iron, 6, gate, x, 5, 0); const sp = new THREE.Mesh(new THREE.ConeGeometry(.22, .7, 6), mat(0xd8b040, { metalness: .9, roughness: .25 })); sp.position.set(x, 10.3, 0); gate.add(sp); }
  for (const y of [1.2, 5, 8.8]) box(9, .3, .2, iron, .05, gate, 0, y, 0); const crest = new THREE.Mesh(new THREE.TorusGeometry(1.4, .18, 8, 24), mat(0xd8b040, { metalness: .9, roughness: .25 })); crest.position.set(0, 6.8, 0); gate.add(crest); const G1 = textPlane(2.2, .6, 220, 60, (c, W, H) => { txt(c, 'GRAF', W / 2, H / 2 + 2, 40, '#d8b040'); }); G1.position.set(0, 6.8, .2); gate.add(G1);
  // camino de entrada que sube
  const path = plane(12, 120, M.walk, g, 0, .08, 30); for (const [x, z] of [[-8, 10], [8, 10], [-8, 40], [8, 40]]) laterne(g, x, z, { ry: x > 0 ? Math.PI : 0 });
  for (let i = 0; i < 26; i++) { const r = RNG(i + 300); const x = (r() > .5 ? 1 : -1) * (30 + r() * 90), z = -40 - r() * 90; tanne(g, x, z, 1.3 + r() * .8, i + 300).position.y = 0; }
  const MB = mercedes(g); MB.position.set(-14, 0, -6); MB.rotation.y = .35; g.MB = MB;
  // garita
  const hut = G(g, 16, 0, -14); box(5, 7, 5, st, .1, hut, 0, 3.5, 0); box(4, 2.6, .2, lit(0xffd090, 1.4), .05, hut, 0, 4.4, 2.6); box(6, .8, 6, SNOW, .3, hut, 0, 7.4, 0);
  return { g, wall, gate, top, MB }; }

// 4) Puente (X): río oscuro con hielo, puente de piedra en arco, tres patrullas atravesadas, bosque a los lados, cartel de salida
export function bruecke(scene, X, M) { const g = G(scene, X); plane(1400, 1400, M.snow, g, 0, -.02, 0);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(60, 1400), new THREE.MeshPhysicalMaterial({ color: 0x0a141e, roughness: .08, metalness: .2, clearcoat: 1 })); water.rotation.x = -Math.PI / 2; water.position.set(0, -3, 0); g.add(water);
  for (const s of [-1, 1]) { const bank = box(10, 4, 1400, SNOW, .5, g, s * 34, -1.5, 0); bank.rotation.z = s * .5; }
  for (let i = 0; i < 30; i++) { const r = RNG(i + 900); const ic = box(2 + r() * 5, .2, 2 + r() * 6, mat(0xdce8f4, { roughness: .3 }), .2, g, (r() - .5) * 50, -2.85, (r() - .5) * 300); ic.rotation.y = r() * 3; }
  const st = M.stone2; const br = G(g, 0, 0, 0); box(80, 2.4, 16, st, .1, br, 0, 1.0, 0); plane(80, 12, M.road, br, 0, 2.25, 0, -Math.PI / 2).rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) { box(80, 2.4, 1.2, st, .1, br, 0, 3.4, s * 7.4); box(80, .4, 1.4, SNOW, .15, br, 0, 4.7, s * 7.4); }
  for (const x of [-20, 0, 20]) { const ar = new THREE.Mesh(new THREE.TorusGeometry(9, 1.8, 8, 20, Math.PI), st); ar.position.set(x, -6, 0); ar.scale.z = 4.4; br.add(ar); }
  // el puente cruza el río (a lo largo de x)
  for (const x of [-34, 34]) for (const s of [-1, 1]) laterne(g, x, s * 9, { ry: s > 0 ? Math.PI : 0 });
  const cars = [streife(g), streife(g), streife(g)]; cars.forEach((c, i) => { c.position.set(-14 + i * 1.5, 2.4, -7 + i * 7); c.rotation.y = (i - 1) * .25; });
  const sg = G(g, 48, 0, 11); cyl(.15, .15, 7, mat(0x8a8e96), 6, sg, 0, 3.5, 0); const sgn = textPlane(6, 2.2, 300, 110, (c, W, H) => { c.fillStyle = '#f4c81a'; c.fillRect(0, 0, W, H); c.strokeStyle = '#1a1a1a'; c.lineWidth = 6; c.strokeRect(4, 4, W - 8, H - 8); txt(c, 'Kaltenbach', W / 2, 42, 46, '#1a1a1a'); c.strokeStyle = '#c8101e'; c.lineWidth = 7; c.beginPath(); c.moveTo(20, 90); c.lineTo(W - 20, 20); c.stroke(); }); sgn.position.set(0, 7.5, 0); sgn.rotation.y = Math.PI; sg.add(sgn);
  for (let i = 0; i < 90; i++) { const r = RNG(i + 500); const sx = r() > .5 ? 1 : -1; tanne(g, sx * (44 + r() * 140), (r() - .5) * 500, 1.2 + r(), i + 500); }
  return { g, cars, water }; }

// 5) Bosque (X): abetos densos, nieve, troncos caídos
export function wald(scene, X, M) { const g = G(scene, X); plane(1200, 1200, M.snow, g, 0, -.02, 0);
  for (let i = 0; i < 260; i++) { const r = RNG(i + 1500); const x = (r() - .5) * (i < 120 ? 70 : 240), z = 10 - r() * 260; if (Math.abs(x) < 7) continue; tanne(g, x, z, 1.2 + r() * 1.3, i + 1500); }
  for (let i = 0; i < 10; i++) { const r = RNG(i + 1700); const t = cyl(.8, .8, 14, mat(0x3a2a1a, { roughness: 1 }), 8, g, (r() - .5) * 60, .8, -20 - r() * 80); t.rotation.z = Math.PI / 2; t.rotation.y = r() * 3; box(14, .5, 1.6, SNOW, .3, g, t.position.x, 1.7, t.position.z).rotation.y = t.rotation.y; }
  for (let i = 0; i < 30; i++) { const r = RNG(i + 1800); drift(g, (r() - .5) * 60, -r() * 200, 2 + r() * 3, .5 + r() * .6, 2 + r() * 3); } return { g }; }

// 6) Salón de los Brandt (X): madera, ventana con escarcha a la calle nevada, sofá, arbolito, mesa; maletas
export function stube(scene, X, M) { const g = G(scene, X); const W_ = 34, D = 24, Hh = 15;
  const pan = canvasTex(128, 128, (c, W, H) => { c.fillStyle = '#8a6040'; c.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 16) { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x, 0, 2, H); c.fillStyle = 'rgba(255,220,180,.08)'; c.fillRect(x + 3, 0, 4, H); } }, true);
  const wm = mat(0xffffff, { map: rep(pan, 6, 2), roughness: .8 }), fl = M.floor;
  box(W_, .4, D, fl, 0, g, 0, -.2, 0); box(W_, Hh, .4, wm, 0, g, 0, Hh / 2, -D / 2); for (const s of [-1, 1]) box(.4, Hh, D, wm, 0, g, s * W_ / 2, Hh / 2, 0); box(W_, .4, D, mat(0xe8e0d0), 0, g, 0, Hh, 0);
  for (let x = -14; x <= 14; x += 7) box(.8, .8, D, mat(0x5a3a22), .05, g, x, Hh - .5, 0);
  // ventana grande con la calle nevada de noche detrás (pintada) y escarcha en las esquinas
  const view = textPlane(12, 8, 600, 400, (c, W, H) => { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0a1020'); gr.addColorStop(.6, '#1a2a44'); gr.addColorStop(1, '#c8d4e8'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.fillStyle = '#0e1420'; c.beginPath(); c.moveTo(0, 260); c.lineTo(80, 180); c.lineTo(180, 180); c.lineTo(260, 120); c.lineTo(340, 180); c.lineTo(600, 180); c.lineTo(600, 300); c.lineTo(0, 300); c.fill(); for (let i = 0; i < 14; i++) { c.fillStyle = i % 3 ? '#ffc070' : '#3a3020'; c.fillRect(30 + i * 40, 200 + (i % 2) * 30, 16, 20); }
    c.fillStyle = '#e8eef8'; c.fillRect(0, 300, W, 100); for (let i = 0; i < 200; i++) { c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.arc((i * 97) % W, (i * 53) % H, 1.5, 0, 7); c.fill(); }
    const fr = c.createRadialGradient(0, 0, 0, 0, 0, 220); fr.addColorStop(0, 'rgba(230,240,255,.85)'); fr.addColorStop(1, 'rgba(230,240,255,0)'); c.fillStyle = fr; c.fillRect(0, 0, W, H); const fr2 = c.createRadialGradient(W, H, 0, W, H, 220); fr2.addColorStop(0, 'rgba(230,240,255,.85)'); fr2.addColorStop(1, 'rgba(230,240,255,0)'); c.fillStyle = fr2; c.fillRect(0, 0, W, H); });
  view.material = new THREE.MeshBasicMaterial({ map: view.material.map }); view.position.set(-4, 7.5, -D / 2 + .25); g.add(view);
  const fr = mat(0xf2eee6, { roughness: .6 }); box(12.6, .5, .5, fr, .05, g, -4, 3.4, -D / 2 + .4); box(12.6, .5, .5, fr, .05, g, -4, 11.6, -D / 2 + .4); for (const x of [-10.1, -4, 2.1]) box(.5, 8.6, .5, fr, .05, g, x, 7.5, -D / 2 + .4); box(13, .5, 1.4, fr, .05, g, -4, 3.1, -D / 2 + .9);
  // sofá, mesa, lámpara, arbolito, estantería con fotos
  const sofa = G(g, -6, 0, 3); const sf = mat(0x6a2a2a, { roughness: .9 }); box(12, 2.4, 4.4, sf, .4, sofa, 0, 1.6, 0); box(12, 3.6, 1.2, sf, .4, sofa, 0, 3.8, -1.8); for (const s of [-1, 1]) box(1.2, 3.2, 4.4, sf, .4, sofa, s * 6, 2.4, 0); g.sofa = sofa; sofa.rotation.y = Math.PI;
  const table = G(g, 6, 0, -2); box(7, .4, 4.4, mat(0x7a4a2a, { roughness: .5 }), .1, table, 0, 4.4, 0); for (const [x, z] of [[-3, -1.8], [3, -1.8], [-3, 1.8], [3, 1.8]]) box(.4, 4.4, .4, mat(0x5a3418), .05, table, x, 2.2, z); g.table = table;
  const xt = tanne(g, 13.5, -8, .62, 42); for (let k = 0; k < 24; k++) { const r = RNG(k + 9); const y = 2 + r() * 8, rr = (4.2 - (y - 2.6) / 2.1 * .75) * .62 * .95; const a = r() * 6.283; sphere(.12, lit([0xffd870, 0xff4040, 0x60a0ff][k % 3], 2.4), g, 13.5 + Math.cos(a) * rr, y * .62 + .2, -8 + Math.sin(a) * rr, 6, 4); }
  const lamp = G(g, -14, 0, -8); cyl(.12, .12, 9, mat(0x2a2a2a), 6, lamp, 0, 4.5, 0); const sh = new THREE.Mesh(new THREE.ConeGeometry(1.4, 1.6, 14, 1, true), new THREE.MeshStandardMaterial({ color: 0xfff0d0, emissive: 0xffd8a0, emissiveIntensity: 1.6, side: THREE.DoubleSide })); sh.position.y = 9.4; lamp.add(sh);
  const shelf = G(g, 12, 0, -11.4); box(8, 10, 1.6, mat(0x5a3418), .05, shelf, 0, 5, 0); for (let k = 0; k < 3; k++) { box(7.6, .25, 1.4, mat(0x7a4a2a), 0, shelf, 0, 2.6 + k * 3, .2); for (let j = 0; j < 4; j++) box(.8, 1.6, .2, mat([0xd8c8a8, 0xa8c8d8, 0xd8a8a8][j % 3]), .05, shelf, -2.6 + j * 1.6, 3.6 + k * 3, .6); }
  const rug = plane(16, 10, mat(0x7a2a2a, { roughness: 1 }), g, 0, .03, 2); return { g, view, sofa, table }; }

// 7) Sótano de Rudi (X): piedra y ladrillo, vigas de madera y tablones del suelo de arriba (con rendijas de luz), escalera a la puerta,
//    bombilla colgando de un cordel, estanterías con latas de Maggi-Ravioli, caldera vieja, cuatro sillas plegables en fila.
export function keller(scene, X, M) { const g = G(scene, X); const W_ = 30, D = 26, Hh = 13;
  box(W_, .4, D, M.concrete, 0, g, 0, -.2, 0); const wl = M.cellar; box(W_, Hh, .6, wl, 0, g, 0, Hh / 2, -D / 2); for (const s of [-1, 1]) box(.6, Hh, D, wl, 0, g, s * W_ / 2, Hh / 2, 0); box(W_, Hh, .6, wl, 0, g, 0, Hh / 2, D / 2);
  // techo: tablones (Dielen) con rendijas y vigas
  const boards = G(g, 0, Hh, 0); for (let x = -W_ / 2 + .9; x < W_ / 2; x += 1.9) box(1.8, .4, D, M.planks, .02, boards, x, .2, 0); for (let z = -D / 2 + 2; z < D / 2; z += 5) box(W_, 1.2, .9, mat(0x4a3020, { roughness: .9 }), .05, boards, 0, -.6, z);
  const slit = lit(0xffd8a0, 0); const SL = []; for (let x = -W_ / 2 + 1.85; x < W_ / 2; x += 1.9) SL.push(box(.06, .05, D - 1, slit, 0, boards, x, -.02, 0)); g.slit = slit;
  // escalera de madera hacia la trampilla/puerta
  const stairs = G(g, 9.5, 0, -6); for (let k = 0; k < 10; k++) box(5, .3, 1.4, mat(0x6a4a2a, { roughness: .8 }), .05, stairs, 0, 1.2 + k * 1.15, 8 - k * 1.3); for (const s of [-1, 1]) { const st = box(.3, .3, 16, mat(0x4a3018), .05, stairs, s * 2.5, 6.6, 2); st.rotation.x = Math.atan2(11.5, 13); }
  const hatch = G(g, 9.5, Hh - .1, -6.5); box(5.2, .3, 4, mat(0x5a3a1e, { roughness: .7 }), .05, hatch, 0, 0, 0); box(5.4, .5, .4, mat(0x2a2a2a, { metalness: .7 }), .05, hatch, 0, -.3, 1.6); g.hatch = hatch;
  // bombilla
  const bulb = G(g, -2, Hh, 2); cyl(.03, .03, 4.2, mat(0x1a1a1a), 4, bulb, 0, -2.1, 0); cyl(.25, .25, .5, mat(0x3a3a3a, { metalness: .6 }), 10, bulb, 0, -4.3, 0); const bm = glowM(0xfff0c0, 4); sphere(.45, bm, bulb, 0, -4.8, 0, 12, 10); g.bulb = bulb; g.bulbM = bm;
  // estanterías con latas
  const can = canvasTex(128, 96, (c, W, H) => { c.fillStyle = '#c8101e'; c.fillRect(0, 0, W, H); c.fillStyle = '#ffd200'; c.fillRect(0, 26, W, 44); txt(c, 'MAGGI', W / 2, 48, 26, '#c8101e'); c.fillStyle = '#ffffff'; c.font = '700 13px sans-serif'; c.textAlign = 'center'; c.fillText('Ravioli', W / 2, 86); }, true);
  const canM = new THREE.MeshStandardMaterial({ map: can, roughness: .4, metalness: .3 }), lidM = mat(0xc8ccd4, { metalness: .9, roughness: .3 });
  for (const sx of [-1]) { const sh = G(g, sx * (W_ / 2 - 1.6), 0, -3); sh.rotation.y = -sx * Math.PI / 2; for (const x of [-6, 6]) box(.3, 11, 2.4, mat(0x6a4a2a), .03, sh, x, 5.5, 0); for (let k = 0; k < 4; k++) { box(12.4, .25, 2.4, mat(0x7a5a3a), 0, sh, 0, 1.6 + k * 2.8, 0);
    for (let j = 0; j < 11; j++) if ((j + k) % 5 !== 4) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, 1.2, 14), [canM, lidM, lidM]); c.position.set(-5.2 + j * 1.05, 2.35 + k * 2.8, .2); c.rotation.y = -Math.PI / 2 + .3; sh.add(c); } } g.shelf = sh; }
  // caldera vieja con tuberías
  const fur = G(g, -8, 0, -10); cyl(2.6, 2.8, 8, mat(0x4a4a4e, { metalness: .6, roughness: .5 }), 16, fur, 0, 4, 0); const door = box(1.6, 1.4, .3, mat(0x2a2a2a, { metalness: .7 }), .1, fur, 0, 2.4, 2.6); box(1.2, .9, .1, glowM(0xff6a1a, 1.4), .05, fur, 0, 2.4, 2.75); for (const y of [9, 10.6]) { const pi = cyl(.4, .4, 10, mat(0x5a5a5e, { metalness: .7 }), 10, fur, 4, y, 0); pi.rotation.z = Math.PI / 2; } cyl(.5, .5, 6, mat(0x5a5a5e, { metalness: .7 }), 10, fur, 0, 10, 0);
  // cuatro sillas plegables en fila
  const CH = []; const chM = mat(0x5a6a7a, { metalness: .6, roughness: .4 }), seatM = mat(0x3a3a42, { roughness: .6 }); for (let i = 0; i < 4; i++) { const c = G(g, -6 + i * 4, 0, 5); box(2.4, .2, 2.2, seatM, .05, c, 0, 2.4, 0); box(2.4, 2.2, .2, seatM, .05, c, 0, 4.1, -1.1); for (const s of [-1, 1]) { const l = box(.14, 4.6, .14, chM, .02, c, s * 1.1, 2.3, 0); l.rotation.x = .2; const l2 = box(.14, 4.4, .14, chM, .02, c, s * 1.1, 2.2, 0); l2.rotation.x = -.2; } CH.push(c); }
  // telarañas y cajas
  for (const [x, z] of [[11, 9], [12, 6], [-12, 9]]) box(2.6, 2, 2.4, mat(0xa88a5a, { roughness: .9 }), .1, g, x, 1, z);
  return { g, CH, stairs, hatch, bulb, SL }; }

// 8) Estudio del Stadtfunk (X): cabina de radio con micrófono, mesa de mezclas, cartel ON AIR, ventana a la plaza nevada
export function studio(scene, X, M) { const g = G(scene, X); const W_ = 26, D = 20, Hh = 13; const foam = canvasTex(64, 64, (c, W, H) => { c.fillStyle = '#2a2e3a'; c.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 16) for (let x = 0; x < W; x += 16) { const gr = c.createLinearGradient(x, y, x + 16, y + 16); gr.addColorStop(0, '#3a3e4a'); gr.addColorStop(1, '#1a1e26'); c.fillStyle = gr; c.fillRect(x + 1, y + 1, 14, 14); } }, true);
  const wm = mat(0xffffff, { map: rep(foam, 8, 4), roughness: 1 }); box(W_, .4, D, mat(0x2a2a30, { roughness: .6 }), 0, g, 0, -.2, 0); box(W_, Hh, .4, wm, 0, g, 0, Hh / 2, -D / 2); for (const s of [-1, 1]) box(.4, Hh, D, wm, 0, g, s * W_ / 2, Hh / 2, 0); box(W_, .4, D, mat(0x1a1a20), 0, g, 0, Hh, 0);
  const desk = G(g, 0, 0, -3); box(14, .5, 5, mat(0x3a3a44, { roughness: .4 }), .1, desk, 0, 4, 0); box(14, 4, .4, mat(0x2a2a30), .05, desk, 0, 2, 2.3); const mix = textPlane(10, 2.6, 500, 130, (c, W, H) => { c.fillStyle = '#16161c'; c.fillRect(0, 0, W, H); for (let i = 0; i < 16; i++) { c.fillStyle = '#5a5a66'; c.fillRect(20 + i * 29, 20, 6, 80); c.fillStyle = ['#e8e8e8', '#ff4040', '#40ff80'][i % 3]; c.fillRect(14 + i * 29, 40 + (i * 37) % 50, 18, 10); } });
  mix.rotation.x = -Math.PI / 2 + .3; mix.position.set(0, 4.4, .4); desk.add(mix);
  const mic = G(desk, 0, 4.2, -.8); cyl(.08, .08, 3, mat(0x2a2a2a, { metalness: .7 }), 6, mic, 0, 1.5, 0); const mh = cyl(.45, .45, 1.5, mat(0x1a1a1e, { metalness: .5, roughness: .3 }), 14, mic, 0, 3.4, .6); mh.rotation.x = .9; g.mic = mic;
  const onair = G(g, 0, 10.4, -D / 2 + .4); box(5.4, 1.8, .4, mat(0x1a1a1a), .1, onair, 0, 0, 0); const oa = textPlane(5, 1.5, 250, 75, (c, W, H) => { c.fillStyle = '#ff1a1a'; c.fillRect(0, 0, W, H); txt(c, 'ON AIR', W / 2, H / 2 + 2, 52, '#ffffff'); }); oa.material = new THREE.MeshStandardMaterial({ map: oa.material.map, emissive: 0xffffff, emissiveMap: oa.material.map, emissiveIntensity: 1.4 }); oa.position.z = .22; onair.add(oa);
  const logo = textPlane(8, 2, 400, 100, (c, W, H) => { c.fillStyle = '#1e5ad8'; c.fillRect(0, 0, W, H); txt(c, 'STADTFUNK 98,4', W / 2, H / 2 + 2, 48, '#ffffff'); }); logo.position.set(-8, 7.2, -D / 2 + .25); g.add(logo);
  const clockS = textPlane(3, 3, 150, 150, (c, W, H) => { c.fillStyle = '#0a0a0a'; c.fillRect(0, 0, W, H); txt(c, '15:30', W / 2, H / 2 + 2, 48, '#ff3a3a'); }); clockS.material = new THREE.MeshStandardMaterial({ map: clockS.material.map, emissive: 0xffffff, emissiveMap: clockS.material.map, emissiveIntensity: 1 }); clockS.position.set(8, 7.2, -D / 2 + .25); g.add(clockS);
  return { g, mic, onair }; }
