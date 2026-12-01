// NACHBARN — mundo propio: la Rosenweg (calle de casas con hastial), con MI CASA (x = -30, z = 0, puerta en x = -21.4, y = 2.4)
// y la CASA ROSA de los recién casados al lado (x = -30, z = 24; fachada hacia +x en x = -23; puerta en (-22.8, 0, 24)),
// jardines delanteros con enanitos y buzones, coches aparcados (con intermitentes de alarma), farolas;
// interiores: KINDERZIMMER (mi cuarto) y TREPPENHAUS de los vecinos (escalera + puerta del dormitorio con luz detrás).
import { THREE, mat, box, cyl, sphere, textPlane, canvasTex, RNG, V } from './engine.js';
import { FONT } from './sets.js';
import { giebelHaus, laterne, bake, PAVE, GRASS, WOOD } from './ebwelt.js';
import { baum, sign } from './nwelt.js';
const PI = Math.PI;
const shadow = (o, c = true, r = true) => { o.traverse(m => { if (m.isMesh) { m.castShadow = c; m.receiveShadow = r; } }); return o; };
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
export const glowM = (col, k = 1.5) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k, roughness: .4 });
const whiteM = mat(0xf4f2ec, { roughness: .5 });
function plane(w, h, m, p, x, y, z, rx = -PI / 2) { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.rotation.x = rx; q.position.set(x, y, z); q.receiveShadow = true; q.userData.noOutline = true; p.add(q); return q; }
const rep = (t, a, b) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); c.needsUpdate = true; return c; };

// ---------- enanito de jardín (Gartenzwerg): gorro rojo cónico, barba blanca, chaqueta; ~1,9 de alto ----------
export function zwerg(parent, i = 0) { const g = G(parent); const coat = [0x2a6ad8, 0x2ab86a, 0x8a4ac8, 0xff8a2a][i % 4];
  const skin = mat(0xf4c8a0, { roughness: .5 }), beard = mat(0xf8f8f4, { roughness: .9 }), hat = mat(0xd8202a, { roughness: .4 });
  cyl(.5, .6, .9, mat(coat, { roughness: .45 }), 12, g, 0, .45, 0); cyl(.62, .62, .14, mat(0x3a2a1a), 12, g, 0, .62, 0);
  for (const s of [-1, 1]) box(.32, .24, .5, mat(0x3a2a1a), .08, g, s * .22, .1, .12);
  sphere(.42, skin, g, 0, 1.18, 0, 14, 10); const b = new THREE.Mesh(new THREE.ConeGeometry(.42, .9, 12), beard); b.position.set(0, .82, .18); b.rotation.x = PI; g.add(b);
  sphere(.1, mat(0xf08a7a), g, 0, 1.16, .42, 8, 6); for (const s of [-1, 1]) sphere(.05, mat(0x1a1a1a), g, s * .15, 1.3, .38, 6, 4);
  const h = new THREE.Mesh(new THREE.ConeGeometry(.46, 1.1, 14), hat); h.position.set(0, 1.85, -.04); h.rotation.x = -.15; g.add(h);
  for (const s of [-1, 1]) { const a = cyl(.13, .13, .6, mat(coat), 6, g, s * .52, .62, .1); a.rotation.z = s * .5; }
  const lant = G(g, .62, .36, .22); box(.22, .3, .22, glowM(0xffd23f, .6), .03, lant, 0, 0, 0);
  g.userData.base = g.position.clone(); return shadow(g); }

// ---------- buzón alemán (amarillo) sobre poste ----------
export function briefkasten(parent, name = 'MÜLLER') { const g = G(parent); cyl(.12, .14, 3, mat(0x3a3a40, { metalness: .6 }), 8, g, 0, 1.5, 0);
  box(1.4, 1.1, .9, mat(0xffc81a, { roughness: .35 }), .2, g, 0, 3.4, 0); box(.9, .12, .1, mat(0x1a1a1a), .02, g, 0, 3.6, .46);
  const s = sign(1.1, .3, name, '#ffffff', '#1a1a1a', 0, .7); s.position.set(0, 3.1, .47); g.add(s); return shadow(g); }

// ---------- coche aparcado con intermitentes (userData.blink(k) enciende las luces naranjas) ----------
export function autoAlarm(parent, col = 0x2a6ad8) { const g = G(parent); const b = mat(col, { roughness: .22, metalness: .4 }), dk = mat(0x1a1a1e, { roughness: .6 }), gl = mat(0x9ac8e8, { roughness: .05, metalness: .3 });
  box(4.6, 1.5, 9.2, b, .5, g, 0, 1.55, 0); box(4.1, 1.45, 4.8, b, .5, g, 0, 3.0, -.4); box(4.2, 1.05, 4.2, gl, .3, g, 0, 3.05, -.4);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const w = cyl(.92, .92, .7, dk, 16, g, sx * 2.25, .92, sz * 2.9); w.rotation.z = PI / 2; const hb = cyl(.45, .45, .74, mat(0xd8d8dc, { metalness: .8, roughness: .2 }), 12, g, sx * 2.25, .92, sz * 2.9); hb.rotation.z = PI / 2; }
  const L = []; for (const sx of [-1, 1]) { box(.9, .45, .2, glowM(0xfff4d0, .4), .1, g, sx * 1.55, 1.85, 4.62); box(.9, .4, .2, glowM(0xd8101a, .5), .1, g, sx * 1.55, 1.85, -4.62);
    for (const sz of [-1, 1]) { const o = box(.5, .3, .25, glowM(0xff8a10, .1), .05, g, sx * 2.2, 1.9, sz * 4.45); L.push(o); } }
  const pl = textPlane(1.8, .45, 120, 30, (c, w, h) => { c.fillStyle = '#f4f4f4'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a4ab8'; c.fillRect(0, 0, 12, h); c.fillStyle = '#1a1a1a'; c.font = `700 20px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('RW · N ' + (100 + Math.floor(col % 900)), w / 2 + 6, h / 2 + 1); }); pl.position.set(0, 1.2, 4.66); g.add(pl);
  g.userData.blink = on => { for (const o of L) o.material.emissiveIntensity = on ? 3.2 : .1; };
  return shadow(g); }

// ---------- la Rosenweg ----------
export function rosenweg(scene, X) { const g = G(scene, X); const r = RNG(12);
  plane(1600, 1600, new THREE.MeshStandardMaterial({ map: rep(GRASS, 140, 140), roughness: .95 }), g, 0, -.05, 0);
  plane(18, 700, new THREE.MeshStandardMaterial({ color: 0x45454c, roughness: .75 }), g, 0, .03, 0); for (let k = -30; k < 30; k++) plane(.5, 5, mat(0xf4f4f4), g, 0, .05, k * 12);
  for (const s of [-1, 1]) plane(8, 700, new THREE.MeshStandardMaterial({ map: rep(PAVE, 1, 70), roughness: .8 }), g, s * 13, .08, 0);
  for (const s of [-1, 1]) box(.5, .3, 700, mat(0xb8b4ac, { roughness: .8 }), 0, g, s * 9, .15, 0);
  for (let k = -9; k < 10; k++) for (const s of [-1, 1]) { if (s < 0 && (k === 0 || k === 1)) continue; giebelHaus(g, s * 30, k * 24, { w: 18, d: 14, fl: 2 + ((k + 9) % 3 === 0), seed: (k + 9) * 2 + (s > 0) + 700, ry: -s * PI / 2, rose: (k + 9) % 4 === 1, tile2: (k + 9) % 2 === 0, plaster: [null, 0xf0e0c8, 0xd8e8f4, null, 0xf4e8a8][(k + 9) % 5] }); }
  // mi casa (en alto, con escalones) y la casa rosa de los vecinos (con corazones y pancarta)
  const mh = giebelHaus(g, -30, 0, { w: 18, d: 14, fl: 2, seed: 5, ry: PI / 2, plaster: 0xf4e8d0, rose: true }); mh.position.y = 2.4; box(14, 2.4, 18, mat(0xb8b0a0, { roughness: .9 }), .05, g, -30, 1.2, 0);
  for (let k = 0; k < 3; k++) box(2.2, .8, 5, mat(0xc8c0b0, { roughness: .8 }), .05, g, -21.6 + (2 - k) * 1.1, .4 + k * .8, 0);
  giebelHaus(g, -30, 24, { w: 18, d: 14, fl: 2, seed: 8, ry: PI / 2, plaster: 0xf6b8cc, rose: true, door: 0xffffff, shut: 0xffffff });
  // corona de corazones en la puerta y pancarta «FRISCH VERHEIRATET» sobre la fachada
  const hz = G(g, -22.7, 4.6, 24); for (let k = 0; k < 10; k++) { const a = k / 10 * PI * 2; sphere(.28, mat([0xff3a6a, 0xffffff][k % 2], { roughness: .4 }), hz, .1, Math.sin(a) * .9, Math.cos(a) * .9, 8, 6); }
  const ban = textPlane(12, 1.8, 960, 144, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(0, 0, w, h, 30); c.fill(); c.strokeStyle = '#ff3a6a'; c.lineWidth = 10; c.stroke(); c.fillStyle = '#ff3a6a'; c.font = `700 92px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('♥ FRISCH VERHEIRATET ♥', w / 2, h / 2 + 6); }, .5);
  ban.position.set(-22.6, 9.2, 24); ban.rotation.y = PI / 2; g.add(ban);
  // ventana del dormitorio de los vecinos (planta alta, a la derecha): se ilumina por la noche
  const BW = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.4), new THREE.MeshStandardMaterial({ color: 0xffd0e0, emissive: 0xff8ab0, emissiveIntensity: 0, roughness: .2 })); BW.position.set(-22.82, 9.8, 28.5); BW.rotation.y = PI / 2; BW.userData.noOutline = true; BW.userData.keep = true; g.add(BW);
  const BW2 = BW.clone(); BW2.material = BW.material; BW2.position.z = 19.5; g.add(BW2);
  // vallas blancas de los jardines delanteros
  for (const z0 of [-11, 13]) for (let k = 0; k < 14; k++) box(.3, 2.2, .3, whiteM, .05, g, -17.8, 1.1, z0 + k * 1.6); for (const z0 of [-11, 13]) for (const y of [.7, 1.7]) box(.2, .25, 21, whiteM, 0, g, -17.8, y, z0 + 10.4);
  // jardín delantero rosa: flores
  for (let k = 0; k < 40; k++) { const x = -21 + r() * 2.6, z = 15 + r() * 18; if (Math.abs(z - 24) < 2.4) continue; sphere(.3, mat([0xff3a6a, 0xffd23f, 0xffffff, 0xb86aff][k % 4], { roughness: .6 }), g, x, .4, z, 6, 4); }
  const LAMPS = []; for (let k = -6; k < 7; k++) for (const s of [-1, 1]) { const l = laterne(g, s * 10, k * 30 + 15, 0); l.userData.keep = true; LAMPS.push(l); }
  for (let k = -6; k < 7; k++) for (const s of [-1, 1]) { if (s < 0 && (k === 0 || k === -1)) continue; baum(g, s * 15, k * 30 + 4, .7, k * 2 + (s > 0) + 800); }
  for (let k = 0; k < 30; k++) giebelHaus(g, (r() < .5 ? -1 : 1) * (70 + r() * 20), -320 + k * 22, { w: 18, d: 14, fl: 3, seed: k + 900, ry: r() * 6 });
  shadow(g); bake(g);
  // enanitos (no se hornean: bailan) y buzones
  const ZW = []; [[-20, 7, 0], [-20.5, 15.5, 1], [-19.6, 31, 2], [-20.2, -6, 3], [19.6, 4, 1], [20, 28, 0], [19.8, -20, 2], [-20, 50, 3]].forEach(([x, z, i]) => { const zz = zwerg(g, i); zz.position.set(x, 0, z); zz.rotation.y = x < 0 ? PI / 2 : -PI / 2; zz.userData.base = zz.position.clone(); zz.userData.ry = zz.rotation.y; ZW.push(zz); });
  const BK = []; [[-16.8, 3, 'MÜLLER'], [-16.8, 20.5, 'BRAUN'], [16.8, 6, 'KOCH'], [16.8, 30, 'WEBER']].forEach(([x, z, n]) => { const b = briefkasten(g, n); b.position.set(x, 0, z); b.rotation.y = x < 0 ? PI / 2 : -PI / 2; BK.push(b); });
  return { g, LAMPS, ZW, BK, BW, DOOR: V(X - 21.4, 2.4, 0), NDOOR: V(X - 22.8, 0, 24) }; }

// ---------- mi cuarto (X): 26 × 22; cama a la izquierda (cabecero en x = -12), mesilla con despertador digital, ventana al fondo (z = -11), pósters ----------
export function kinderzimmer(scene, X) { const g = G(scene, X); const wallM = mat(0x5a8ad8, { roughness: .9 });
  box(28, .3, 24, new THREE.MeshStandardMaterial({ map: rep(WOOD, 3, 3), color: 0xe8d0b0, roughness: .7 }), 0, g, 0, -.15, 0); box(28, 14, .4, wallM, 0, g, 0, 7, -11.2); for (const s of [-1, 1]) box(.4, 14, 24, wallM, 0, g, s * 13.2, 7, 0); box(28, .3, 24, mat(0xf4f0e8), 0, g, 0, 14, 0);
  const rug = new THREE.Mesh(new THREE.CircleGeometry(4.5, 32), mat(0x2ab86a, { roughness: 1 })); rug.rotation.x = -PI / 2; rug.position.set(2, .03, 0); g.add(rug);
  // cama (colchón y = 2,2) a lo largo de x, contra la pared del fondo
  const bed = G(g, -6.5, 0, -7.4); box(9, 1.4, 6, mat(0x8a5a2a, { roughness: .7 }), .1, bed, 0, .7, 0); box(8.6, .8, 5.6, mat(0xf4f4f4), .3, bed, 0, 1.8, 0); box(5.6, .5, 5.8, mat(0xe02a2a, { roughness: .9 }), .3, bed, 1.4, 2.3, 0); box(2, .7, 3.6, mat(0xffffff), .3, bed, -3.2, 2.4, 0); box(.6, 4, 6, mat(0x8a5a2a), .1, bed, -4.6, 2, 0);
  // mesilla y despertador (pantalla dinámica)
  const ns = G(g, -12.2 + 1.8, 0, -9.4); box(2.6, 2.6, 2.4, mat(0x8a5a2a), .1, ns, 0, 1.3, 0);
  const clk = G(ns, 0, 2.6, .2); box(2, 1.1, 1, mat(0x1a1a1e, { roughness: .4 }), .2, clk, 0, .55, 0);
  const cc = document.createElement('canvas'); cc.width = 256; cc.height = 128; const ct = new THREE.CanvasTexture(cc); ct.colorSpace = THREE.SRGBColorSpace;
  const cs = new THREE.Mesh(new THREE.PlaneGeometry(1.8, .9), new THREE.MeshBasicMaterial({ map: ct, toneMapped: false })); cs.position.set(0, .55, .51); cs.userData.noOutline = true; clk.add(cs);
  let ck = ''; const setClock = s => { if (s === ck) return; ck = s; const c = cc.getContext('2d'); c.fillStyle = '#0a0a0e'; c.fillRect(0, 0, 256, 128); c.fillStyle = '#ff3a2a'; c.font = `700 92px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 128, 68); ct.needsUpdate = true; }; setClock('23:00');
  // ventana de noche (luna y estrellas) con cortinas
  const win = textPlane(6, 5, 240, 200, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a1430'); gr.addColorStop(1, '#2a3a6a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; const r = RNG(3); for (let i = 0; i < 40; i++) c.fillRect(r() * w, r() * h * .7, 2, 2); c.fillStyle = '#fff4c8'; c.beginPath(); c.arc(w * .72, h * .28, 22, 0, 7); c.fill(); c.fillStyle = '#1a2a4a'; for (let i = 0; i < 6; i++) c.fillRect(i * 44, h * .74 - (i % 3) * 14, 40, h); c.fillStyle = '#ffd88a'; for (let i = 0; i < 6; i++) c.fillRect(i * 44 + 14, h * .8, 8, 10); c.fillStyle = '#f4f4f4'; c.fillRect(w / 2 - 3, 0, 6, h); c.fillRect(0, h / 2 - 3, w, 6); }, .7);
  win.position.set(5, 8, -10.95); g.add(win); for (const x of [1.4, 8.6]) box(1.4, 7, .3, mat(0xffd23f, { roughness: 1 }), .1, g, x, 7.8, -10.8);
  // pósters de fútbol, estante con trofeos, balón
  const po = textPlane(4, 5.4, 160, 216, (c, w, h) => { c.fillStyle = '#e02a2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = `700 44px ${FONT}`; c.textAlign = 'center'; c.fillText('HUSS!', w / 2, 52); c.beginPath(); c.arc(w / 2, h * .62, 50, 0, 7); c.fill(); c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(w / 2, h * .62, 18, 0, 7); c.fill(); }, .3);
  po.position.set(-13, 8.4, -2); po.rotation.y = PI / 2; g.add(po);
  const sh = G(g, 12.9, 7.6, -4); box(1.2, .25, 6, mat(0x8a5a2a), .05, sh, -.4, 0, 0); for (let k = 0; k < 3; k++) { const t = G(sh, -.4, .2, -2 + k * 2); cyl(.25, .35, .8, mat(0xffc83a, { metalness: .9, roughness: .2 }), 10, t, 0, .4, 0); cyl(.5, .2, .7, mat(0xffc83a, { metalness: .9, roughness: .2 }), 10, t, 0, 1.15, 0); }
  const LL = new THREE.PointLight(0xffe0b0, 0, 30, 1.5); LL.position.set(-10.4, 6, -8); g.add(LL);
  return { g: shadow(g), setClock, LL }; }

// ---------- Treppenhaus de los vecinos (X): pasillo de entrada (z ∈ [0, 20]), escalera que sube hacia -z (peldaños de z = 0 a z = -16, y de 0 a 12),
// rellano arriba (y = 12, z ∈ [-16, -26]) y la PUERTA DEL DORMITORIO al fondo del rellano (x = 0, z = -26, bisagra a la izquierda; DOOR.rotation.y abre).
// Detrás, luz blanca cálida intensa (LIGHT) que sale al abrir. Paredes rosa claro con cuadros de la boda. ----------
export function treppenhaus(scene, X) { const g = G(scene, X); const wall = mat(0xf8dce4, { roughness: .9 }), wood = new THREE.MeshStandardMaterial({ map: rep(WOOD, 2, 2), color: 0xd8b08a, roughness: .6 });
  box(16, .3, 60, wood, 0, g, 0, -.15, 0); for (const s of [-1, 1]) box(.4, 34, 60, wall, 0, g, s * 8, 17, -6); box(16, .4, 60, mat(0xfaf4f0), 0, g, 0, 34, -6);
  // peldaños
  const N = 16; for (let k = 0; k < N; k++) { box(10, .75 * (k + 1), 1.02, wood, .02, g, 0, .375 * (k + 1), -k * 1.0 - .5); box(10.1, .12, 1.1, mat(0x6a4a2a), .02, g, 0, .75 * (k + 1) + .02, -k * 1.0 - .5); }
  // barandilla a la derecha
  const rail = mat(0x6a4a2a, { roughness: .5 }); for (let k = 0; k < N; k += 2) cyl(.1, .1, 3.2, rail, 6, g, 4.6, .75 * (k + 1) + 1.6, -k - .5); const hr = cyl(.18, .18, Math.hypot(16, 12), rail, 8, g, 4.6, 6 + 3.2, -8); hr.rotation.x = Math.atan2(16, 12);
  // rellano
  box(16, 12, 10.5, wood, 0, g, 0, 6, -21.25);
  // pared del fondo con la puerta del dormitorio
  box(16, 22, .5, wall, 0, g, -0, 23, -26.5);
  const fr = mat(0xffffff, { roughness: .4 }); box(5.4, .5, .6, fr, .05, g, 0, 12 + 7.6, -26.2); for (const s of [-1, 1]) box(.5, 7.6, .6, fr, .05, g, s * 2.7, 12 + 3.8, -26.2);
  const DOOR = G(g, -2.4, 12, -26.1); const leaf = box(4.8, 7.4, .3, mat(0xffffff, { roughness: .35 }), .05, DOOR, 2.4, 3.7, 0); for (const y of [1.8, 5.4]) box(3.6, 2.6, .1, mat(0xf0f0f0, { roughness: .35 }), .05, DOOR, 2.4, y, .18); sphere(.2, mat(0xd8b040, { metalness: .9, roughness: .2 }), DOOR, 4.3, 3.6, .3, 8, 6);
  const hs = sign(2.6, .9, '♥ ER & SIE ♥', '#ff8ab0', '#ffffff', .2, .6); hs.position.set(2.4, 6.2, .2); DOOR.add(hs);
  // luz cegadora detrás de la puerta
  const LIGHT = new THREE.Mesh(new THREE.PlaneGeometry(5, 7.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.9, 2.6), toneMapped: false })); LIGHT.position.set(0, 12 + 3.8, -26.6); LIGHT.userData.noOutline = true; g.add(LIGHT);
  const LP = new THREE.PointLight(0xfff4e0, 0, 40, 1.4); LP.position.set(0, 16, -24); g.add(LP);
  // cuadros de la boda en la pared izquierda (subiendo)
  for (let k = 0; k < 4; k++) { const p = textPlane(3, 2.4, 150, 120, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = ['#ffd0dc', '#d8ecff', '#fff0c8', '#e0ffd8'][k]; c.fillRect(10, 10, w - 20, h - 20); c.fillStyle = '#ff3a6a'; c.font = `700 60px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('♥', w / 2, h / 2 + 4); }, .2); p.position.set(-7.75, 6 + k * 3, -2 - k * 4); p.rotation.y = PI / 2; g.add(p); box(.2, 2.6, 3.2, mat(0x8a5a2a), .05, g, -7.8, 6 + k * 3, -2 - k * 4); }
  // puerta de entrada abierta abajo (z = 20) con luz de luna
  const LA = new THREE.PointLight(0xffd8b0, 0, 40, 1.5); LA.position.set(0, 26, -12); g.add(LA);
  return { g: shadow(g), DOOR, LIGHT, LP, LA }; }
