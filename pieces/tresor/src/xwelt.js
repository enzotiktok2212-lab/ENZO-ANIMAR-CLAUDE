// EXGLAS — mundo propio: Marktplatz de una ciudad hanseática (casas de ladrillo con frontón escalonado y casas barrocas
// pastel con frontón curvo), el Ex-Glas gigante en el centro (sobre pedestal de granito, tapa de latón con ranura y campana),
// Rathaus gótico de ladrillo con torre del reloj, fuente con estatua, puestos de mercado, guirnaldas de bombillas, escenario de Silvester.
// Interiores: peluquería, döner, cocina de la Oma, cuarto (de Lena / mío) y salón de casa (final).
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { noiseTex, txt } from './props.js';
import { FONT } from './sets.js';
import { tree, bench } from './props.js';
import { shade, glowM, sign } from './vwelt.js';
import { laterne } from './nsets.js';

const rep = (t, a, b) => { t = t.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); return t; };
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const plane = (w, d, m, p, x, y, z, rx = -Math.PI / 2) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = rx; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
const grassT = () => noiseTex('#4e9a3a', ['#3f8a30', '#5aa846', '#477f32', '#62a84c', '#386f2a', '#6fb055'], 5200, 2, 1);
const glassM = () => new THREE.MeshPhysicalMaterial({ color: 0x2a4058, roughness: .06, metalness: .35, clearcoat: 1 });
const winLit = () => new THREE.MeshStandardMaterial({ color: 0xffd890, emissive: 0xffc870, emissiveIntensity: 0, roughness: .3 });
export const LITWIN = [];   // ventanas que se encienden de noche

// ---------- fachadas ----------
const BRICK = [0x9a3a26, 0x7a2e22, 0xa8502e, 0x8a3420];
const PASTEL = [0xf2d27a, 0x9ac8d8, 0xf0a890, 0xb8d8a0, 0xe8c4d8, 0xf4ece0];
const SHOP = { 0: ['BÄCKEREI', 0xd8a020], 2: ['FRISEUR', 0x1a1a1a], 4: ['DÖNER', 0xd81a2a], 6: ['APOTHEKE', 0x1a8a4a], 8: ['EISCAFÉ', 0x3a8ad8], 10: ['BUCHHANDLUNG', 0x5a2a6a], 12: ['BLUMEN', 0xd84a8a] };
// casa con frontón: estilo 'step' (ladrillo, escalonado) o 'curve' (barroca pastel). Fachada mirando a +z local.
export function giebelHaus(parent, x, z, wid, floors, style, ci, ry, M) {
  const g = G(parent, x, 0, z); g.rotation.y = ry; const fh = 7.2, base = 8, h = base + floors * fh, d = 16, fz = d / 2;
  const brick = style === 'step'; const wallM = brick ? M.brick[ci % M.brick.length] : M.plaster[ci % M.plaster.length];
  box(wid, h, d, wallM, 0, g, 0, h / 2, 0);
  // zócalo de piedra y cornisas
  box(wid + .3, 1.4, d + .3, M.stone, .05, g, 0, .7, 0);
  for (let f = 1; f <= floors; f++) box(wid + .4, .45, .7, brick ? mat(0xe8e0d0, { roughness: .8 }) : mat(0xffffff, { roughness: .7 }), .05, g, 0, base + (f - 1) * fh - .3, fz + .2);
  // frontón
  const top = G(g, 0, h, 0);
  if (brick) { const steps = 5; for (let s = 0; s < steps; s++) { const w = wid * (1 - s / steps), hh = 2.6; box(w, hh, d * .4, wallM, 0, top, 0, s * hh + hh / 2, fz - d * .2); box(w + .5, .4, d * .4 + .5, mat(0xe8e0d0, { roughness: .8 }), .05, top, 0, s * hh + hh, fz - d * .2); }
    // ventanas ciegas góticas en el frontón
    for (let s = 0; s < 3; s++) { const wn = box(1.4, 3.2, .3, mat(0x3a1a12, { roughness: .9 }), .5, top, (s - 1) * 3.2 * (1 - s * 0), 3.4 + (s === 1 ? 2.2 : 0), fz + .02); }
    // tejado detrás
    const rf = new THREE.Mesh(new THREE.CylinderGeometry(.01, wid * .62, 10, 4, 1), M.roof); rf.rotation.y = Math.PI / 4; rf.scale.set(1, 1, d / wid * 1.2); rf.position.set(0, 5, -d * .2); top.add(rf); }
  else { // frontón curvo barroco con volutas y óculo
    box(wid * .82, 4.6, .8, wallM, .1, top, 0, 2.3, fz - .2); const cap = new THREE.Mesh(new THREE.CylinderGeometry(wid * .26, wid * .26, .8, 20, 1, false, -Math.PI / 2, Math.PI), wallM); cap.rotation.x = Math.PI / 2; cap.rotation.z = 0; cap.position.set(0, 4.6, fz - .2); top.add(cap);
    for (const s of [-1, 1]) { const v = new THREE.Mesh(new THREE.TorusGeometry(1.2, .35, 8, 16, Math.PI * 1.3), mat(0xffffff, { roughness: .6 })); v.visible = false; v.position.set(s * wid * .41, 1.2, fz + .3); v.rotation.z = s > 0 ? Math.PI * .1 : Math.PI * .6; top.add(v); }
    const oc = new THREE.Mesh(new THREE.TorusGeometry(1.0, .22, 8, 20), mat(0xffffff)); oc.position.set(0, 3.8, fz + .3); top.add(oc); cyl(.95, .95, .2, glassM(), 16, top, 0, 3.8, fz + .2).rotation.x = Math.PI / 2;
    sphere(.5, mat(0xd8b040, { metalness: .9, roughness: .25 }), top, 0, 4.6 + wid * .26 + .3, fz - .2, 10, 8).visible = false;
    const rf = new THREE.Mesh(new THREE.CylinderGeometry(.01, wid * .62, 7, 4, 1), M.roof); rf.rotation.y = Math.PI / 4; rf.scale.set(1, 1, d / wid * 1.2); rf.position.set(0, 3.5, -d * .25); top.add(rf); }
  // ventanas con marco blanco, cruz, alféizar y jardinera
  const nb = Math.max(2, Math.round(wid / 5)), bw = wid / nb;
  for (let f = 0; f < floors; f++) for (let i = 0; i < nb; i++) { const wx = -wid / 2 + bw * (i + .5), wy = base + f * fh + 3.6, lit = winLit();
    box(2.5, 3.9, .3, mat(0xf8f6f0, { roughness: .5 }), .06, g, wx, wy, fz + .12); box(2.0, 3.4, .2, glassM(), .02, g, wx, wy, fz + .2); const li = box(1.96, 3.36, .1, lit, 0, g, wx, wy, fz + .14); LITWIN.push(lit);
    box(.14, 3.4, .12, mat(0xf8f6f0), 0, g, wx, wy, fz + .3); box(2.0, .14, .12, mat(0xf8f6f0), 0, g, wx, wy + .5, fz + .3);
    box(2.9, .3, .7, mat(0xe8e0d0), .05, g, wx, wy - 2.1, fz + .35);
    if ((i + f + ci) % 3 === 0) { box(2.6, .6, .8, mat(0x5a3a1e), .1, g, wx, wy - 1.7, fz + .6); for (let j = 0; j < 5; j++) sphere(.32, mat([0xe8202a, 0xffd23f, 0xff6aa0][j % 3], { roughness: .7 }), g, wx - 1 + j * .5, wy - 1.3, fz + .7, 8, 6); }
    if (!brick && (i + ci) % 2) for (const s of [-1, 1]) box(1.1, 3.8, .2, mat([0x2a6a4a, 0x3a5a8a, 0x8a2a2a][ci % 3], { roughness: .6 }), .04, g, wx + s * 1.85, wy, fz + .25); }
  // planta baja: tienda con escaparate, toldo y cartel, o puerta
  const sh = SHOP[ci];
  if (sh) { const [t, col] = sh; box(wid * .72, 5, .3, glassM(), .05, g, -wid * .08, 3.6, fz + .2); const lb = box(wid * .7, 4.8, .1, glowM(0xfff0d0, .35), 0, g, -wid * .08, 3.6, fz + .1); LITWIN.push(lb.material);
    const awT = canvasTex(256, 32, (c, w, h) => { for (let k = 0; k < 10; k++) { c.fillStyle = k % 2 ? '#ffffff' : '#' + col.toString(16).padStart(6, '0'); c.fillRect(k * w / 10, 0, w / 10 + 1, h); } });
    const aw = box(wid * .78, .2, 3, mat(0xffffff, { map: awT, roughness: .8 }), .02, g, -wid * .08, 6.6, fz + 1.4); aw.rotation.x = .35;
    const s = sign(t, Math.min(wid * .7, 11), 1.5, '#' + col.toString(16).padStart(6, '0'), '#ffffff', '#ffd23f', .62); s.position.set(-wid * .08, 7.4 + .6, fz + .26); g.add(s); }
  const dx = sh ? wid * .38 : 0; box(2.6, 5.4, .4, mat(0x5a3418, { roughness: .6 }), .1, g, dx, 2.7 + .3, fz + .15); const arch = new THREE.Mesh(new THREE.TorusGeometry(1.5, .3, 6, 14, Math.PI), mat(0xe8e0d0)); arch.position.set(dx, 5.5, fz + .25); g.add(arch);
  sphere(.15, mat(0xd8b040, { metalness: .9 }), g, dx + .8, 3, fz + .45, 8, 6);
  return g; }

// ---------- el Ex-Glas ----------
// tarro gigante sobre pedestal (centro en x, z). Monedas y billetes dentro (InstancedMesh) con nivel ajustable: setFill(0..1).
export function exGlas(parent, x, z, o = {}) { const g = G(parent, x, 0, z); const R = o.r ?? 6, H = o.h ?? 17, PH = o.ped ?? 3.2;
  // pedestal octogonal de granito con escalones
  const gran = mat(0x5a5a62, { roughness: .7 }); cyl(R + 3.2, R + 3.6, 1, gran, 8, g, 0, .5, 0); cyl(R + 2, R + 2.4, PH - 1, mat(0x6a6670, { roughness: .6 }), 8, g, 0, 1 + (PH - 1) / 2, 0); cyl(R + 2.3, R + 2.3, .3, mat(0x7a7680, { roughness: .5 }), 8, g, 0, PH, 0);
  const plq = textPlane(7, 2.4, 420, 144, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#e8c050'); gr.addColorStop(1, '#a87a20'); c.fillStyle = gr; c.beginPath(); c.roundRect(0, 0, w, h, 16); c.fill(); c.strokeStyle = '#5a3a08'; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20);
    txt(c, 'EX-GLAS', w / 2, 52, 56, '#3a2404'); txt(c, '1 € PRO EX', w / 2, 108, 40, '#3a2404'); }); plq.position.set(0, 1 + (PH - 1) / 2, R + 2.4 * Math.cos(Math.PI / 8) + .05); g.add(plq);
  // vidrio: cuerpo, hombro, cuello y labio
  const gm = new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, roughness: .03, metalness: 0, transmission: 0, transparent: true, opacity: .22, clearcoat: 1, clearcoatRoughness: .05, depthWrite: false, side: THREE.DoubleSide });
  const body = cyl(R, R * .97, H, gm, 48, g, 0, PH + H / 2, 0); body.renderOrder = 3;
  const sh = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2), gm); sh.scale.y = .35; sh.position.y = PH + H; sh.renderOrder = 3; g.add(sh);
  const neck = cyl(R * .7, R * .72, 1.6, gm, 40, g, 0, PH + H + R * .3, 0); neck.renderOrder = 3;
  // brillos verticales del cristal
  for (const [a, w, op] of [[-.5, .5, .35], [-.35, .25, .25], [2.3, .35, .18]]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(w, H * .9), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: op, depthWrite: false })); s.position.set(Math.sin(a) * (R + .05), PH + H / 2, Math.cos(a) * (R + .05)); s.rotation.y = a; s.renderOrder = 4; g.add(s); }
  const rimM = mat(0xc8a040, { metalness: .95, roughness: .22 }); const rim = new THREE.Mesh(new THREE.TorusGeometry(R * .73, .35, 10, 40), rimM); rim.rotation.x = Math.PI / 2; rim.position.y = PH + H + R * .3 + .8; g.add(rim);
  // tapa de latón con ranura y campana
  const lid = G(g, 0, PH + H + R * .3 + .9, 0); cyl(R * .8, R * .8, .9, rimM, 40, lid, 0, .45, 0); cyl(R * .6, R * .78, .8, rimM, 40, lid, 0, 1.3, 0); for (let k = 0; k < 24; k++) { const a = k / 24 * 6.283; box(.15, .85, .3, mat(0xa88030, { metalness: .9, roughness: .3 }), .02, lid, Math.cos(a) * R * .8, .45, Math.sin(a) * R * .8).rotation.y = -a; }
  box(3.2, .3, .7, mat(0x1a1408, { roughness: .8 }), .1, lid, 0, 1.72, 1.2);   // ranura
  const bellArm = G(lid, 0, 1.7, -1.4); cyl(.15, .15, 3.2, rimM, 8, bellArm, 0, 1.6, 0); box(2.2, .25, .25, rimM, .05, bellArm, 0, 3.2, 0);
  const bell = G(bellArm, 0, 3.1, 0); const bm = mat(0xf0c040, { metalness: 1, roughness: .15, emissive: 0x5a3a00, emissiveIntensity: .25 });
  const bg = new THREE.LatheGeometry([[0, 0], [.25, 0], [.3, -.2], [.42, -.7], [.62, -1.1], [.82, -1.35], [.86, -1.45], [0, -1.45]].map(([a, b]) => new THREE.Vector2(a, b)), 24); const bel = new THREE.Mesh(bg, bm); bel.castShadow = true; bell.add(bel); sphere(.2, bm, bell, 0, -1.55, 0, 8, 6);
  // contenido: monedas y billetes apilados
  const nC = 2400, IC = new THREE.InstancedMesh(new THREE.CylinderGeometry(.42, .42, .1, 14), new THREE.MeshStandardMaterial({ color: 0xffd23f, metalness: .92, roughness: .25, emissive: 0x4a3400, emissiveIntensity: .25 }), nC);
  const IS = new THREE.InstancedMesh(new THREE.CylinderGeometry(.46, .46, .1, 14), new THREE.MeshStandardMaterial({ color: 0xd8dce4, metalness: .92, roughness: .25 }), 900);
  const billT = canvasTex(128, 64, (c, w, h) => { c.fillStyle = '#3aa85a'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(6, 6, w - 12, h - 12); c.fillStyle = '#1a5a2a'; c.font = `700 30px ${FONT}`; c.textAlign = 'center'; c.fillText('100', w / 2, 44); });
  const IB = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.8, .9), new THREE.MeshStandardMaterial({ map: billT, side: THREE.DoubleSide, roughness: .7 }), 260);
  const o_ = new THREE.Object3D(), r = RNG(11), slots = [];
  const place = (IM, n, kind) => { for (let i = 0; i < n; i++) { const rr = Math.sqrt(r()) * (R - .7), a = r() * 6.283; const yk = r(); slots.push([IM, i, rr, a, yk, r() * 6.283, (r() - .5) * .8, kind]); } };
  place(IC, nC, 0); place(IS, 900, 0); place(IB, 260, 1);
  const inner = G(g, 0, PH + .2, 0); inner.add(IC, IS, IB); IC.castShadow = IS.castShadow = true;
  const fill = k => { const Hm = Math.max(.3, k * (H - .6)); const cnt = new Map(); for (const [IM, i, rr, a, yk, rot, tilt, kind] of slots) { const y = yk * Hm; const top = y > Hm - 1.4 ? (Hm - y) / 1.4 : 1;
      o_.position.set(Math.cos(a) * rr, y + Math.sin(a * 3 + rr) * .12, Math.sin(a) * rr); o_.rotation.set(kind ? -Math.PI / 2 + tilt : tilt * .6, rot, kind ? tilt : tilt * .4); o_.scale.setScalar(kind ? 1 : 1); o_.updateMatrix(); IM.setMatrixAt(i, o_.matrix); }
    for (const IM of [IC, IS, IB]) IM.instanceMatrix.needsUpdate = true; };
  fill(o.fill ?? .62);
  g.userData = { bell, bellArm, lid, setFill: fill, top: PH + H + R * .3 + 2.6, R, H, PH, slot: V3(0, PH + H + R * .3 + 2.7, 1.2) };
  return g; }
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- Rathaus gótico de ladrillo con torre del reloj ----------
export function rathausX(parent, x, z, M) { const g = G(parent, x, 0, z); const bm = M.brick[0], wh = mat(0xf2ece0, { roughness: .7 }), gold = mat(0xd8b040, { metalness: .9, roughness: .25 });
  box(58, 26, 18, bm, 0, g, 0, 13, 0); box(59, 1.6, 19, M.stone, .05, g, 0, .8, 0);
  // arcadas en la planta baja
  for (let i = -5; i <= 5; i++) { box(1.6, 8, 1.6, M.stone, .1, g, i * 5.2, 4, 9.6); } box(58, 1.4, 2.6, M.stone, .05, g, 0, 8.6, 9.6);
  for (let i = -4; i <= 5; i++) { const a = new THREE.Mesh(new THREE.TorusGeometry(1.8, .35, 6, 12, Math.PI), M.stone); a.position.set(i * 5.2 - 2.6, 6.6, 10.2); g.add(a); }
  // ventanas góticas altas
  for (let f = 0; f < 2; f++) for (let i = -4; i <= 4; i++) { const wx = i * 6.2, wy = 13.5 + f * 7; box(2.6, 5, .3, wh, .05, g, wx, wy, 9.12); box(2.1, 4.4, .2, glassM(), .02, g, wx, wy, 9.2); const li = winLit(); box(2.06, 4.36, .1, li, 0, g, wx, wy, 9.14); LITWIN.push(li); const tp = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.6, 4), wh); tp.position.set(wx, wy + 3.2, 9.1); tp.rotation.y = Math.PI / 4; tp.scale.z = .2; g.add(tp); }
  // frontón de tracería con pináculos
  for (let i = -6; i <= 6; i++) { const h = 4 + (6 - Math.abs(i)) * 1.1; box(3.6, h, 1.4, bm, 0, g, i * 4.4, 26 + h / 2, 8.5); const p = new THREE.Mesh(new THREE.ConeGeometry(.7, 2.4, 6), M.roofCu); p.position.set(i * 4.4, 26 + h + 1.2, 8.5); g.add(p); }
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(.01, 32, 14, 4, 1), M.roofCu); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, .38); roof.position.set(0, 33, -1); g.add(roof);
  // torre del reloj
  const tw = G(g, 0, 0, 4); box(12, 52, 12, bm, 0, tw, 0, 26, 0); box(13, 1, 13, wh, .05, tw, 0, 40, 0); box(13, 1, 13, wh, .05, tw, 0, 52, 0);
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const ct = new THREE.CanvasTexture(cv); ct.colorSpace = THREE.SRGBColorSpace;
  const face = new THREE.Mesh(new THREE.CircleGeometry(4.2, 40), new THREE.MeshStandardMaterial({ map: ct, emissive: 0xfff4d8, emissiveMap: ct, emissiveIntensity: .15, roughness: .5 })); face.position.set(0, 45.5, 6.08); tw.add(face);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(4.3, .35, 8, 40), gold); ring.position.set(0, 45.5, 6.1); tw.add(ring);
  const setClock = (hh, mm, glow = .15) => { const c = cv.getContext('2d'); c.fillStyle = '#f8f2e2'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#1a1a1a'; for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; c.save(); c.translate(128 + Math.sin(a) * 104, 128 - Math.cos(a) * 104); c.rotate(a); c.fillRect(-4, -12, 8, 24); c.restore(); }
    const hand = (a, l, w) => { c.save(); c.translate(128, 128); c.rotate(a); c.fillRect(-w / 2, -l, w, l + 14); c.restore(); }; hand((hh % 12 + mm / 60) / 12 * 6.283, 62, 12); hand(mm / 60 * 6.283, 96, 7); c.beginPath(); c.arc(128, 128, 10, 0, 7); c.fill(); ct.needsUpdate = true; face.material.emissiveIntensity = glow; };
  setClock(10, 10);
  const spire = new THREE.Mesh(new THREE.ConeGeometry(8.2, 22, 8), M.roofCu); spire.position.set(0, 63, 0); tw.add(spire); sphere(.8, gold, tw, 0, 74.5, 0, 10, 8); cyl(.1, .1, 4, gold, 6, tw, 0, 76, 0);
  for (const s of [-1, 1]) for (const q of [-1, 1]) { const p = new THREE.Mesh(new THREE.ConeGeometry(1.2, 6, 6), M.roofCu); p.position.set(s * 5.6, 55, q * 5.6); tw.add(p); }
  const sg = sign('RATHAUS', 14, 2, '#1a2a4a', '#ffd23f', '#d8b040', .62); sg.position.set(0, 10.4, 11.05); g.add(sg);
  return { g, setClock }; }

// ---------- fuente con estatua ----------
export function brunnenX(parent, x, z) { const g = G(parent, x, 0, z); const st = mat(0xb8b0a0, { roughness: .8 }), st2 = mat(0x9a9284, { roughness: .85 });
  for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; const b = box(4.4, 2.4, 1.0, st, .12, g, Math.cos(a) * 5.4, 1.2, Math.sin(a) * 5.4); b.rotation.y = -a + Math.PI / 2; box(4.6, .3, 1.3, st2, .05, g, Math.cos(a) * 5.4, 2.5, Math.sin(a) * 5.4).rotation.y = -a + Math.PI / 2; }
  const water = cyl(5.2, 5.2, .1, new THREE.MeshPhysicalMaterial({ color: 0x4a9ab8, roughness: .04, metalness: .2, clearcoat: 1 }), 32, g, 0, 1.9, 0);
  cyl(1.2, 1.6, 4, st, 12, g, 0, 2, 0); cyl(2.6, 1.0, .8, st, 16, g, 0, 4.4, 0); cyl(.6, .8, 3, st, 10, g, 0, 6, 0);
  // estatua de bronce: una figura con un tarro pequeño en la mano (guiño)
  const br = mat(0x4a7a6a, { metalness: .6, roughness: .45 }); const s = G(g, 0, 7.5, 0); box(1.4, 2.4, .9, br, .3, s, 0, 2.4, 0); sphere(.6, br, s, 0, 4.1, 0, 12, 10); box(.5, 2.2, .5, br, .2, s, -.4, .6, 0); box(.5, 2.2, .5, br, .2, s, .4, .6, 0); const ar = box(.4, 2, .4, br, .2, s, .9, 3.4, 0); ar.rotation.z = -2.4; cyl(.45, .45, .9, br, 10, s, 1.8, 4.6, 0);
  // chorros
  const jm = new THREE.MeshStandardMaterial({ color: 0xc8f0ff, transparent: true, opacity: .55, roughness: .05, depthWrite: false }); const JETS = [];
  for (let k = 0; k < 4; k++) { const a = k / 4 * 6.283 + .4; const c = new THREE.Mesh(new THREE.TorusGeometry(1.4, .12, 6, 12, Math.PI * .7), jm); c.position.set(Math.cos(a) * 1.9, 3.8, Math.sin(a) * 1.9); c.rotation.set(0, -a, Math.PI * .2); g.add(c); JETS.push(c); }
  return g; }

// ---------- puesto de mercado ----------
export function stand(parent, x, z, ry, col, goods = 0) { const g = G(parent, x, 0, z); g.rotation.y = ry; const wd = mat(0x8a5a32, { roughness: .7 });
  box(7, 3.2, 3.2, wd, .1, g, 0, 1.6, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(.12, .12, 7, wd, 6, g, sx * 3.3, 3.5, sz * 1.5);
  const t = canvasTex(256, 32, (c, w, h) => { for (let k = 0; k < 8; k++) { c.fillStyle = k % 2 ? '#ffffff' : col; c.fillRect(k * w / 8, 0, w / 8 + 1, h); } }); const rf = box(7.8, .2, 4.4, mat(0xffffff, { map: t, roughness: .8 }), .02, g, 0, 7.1, 0); rf.rotation.x = .2;
  const cols = [[0xe8202a, 0xff8a1a, 0x8ad84a], [0xffd23f, 0xd8a020, 0xf0e8c8], [0xff6aa0, 0xd84a8a, 0xffffff]][goods % 3];
  for (let i = 0; i < 18; i++) sphere(.32, mat(cols[i % 3], { roughness: .6 }), g, -2.8 + (i % 9) * .7, 3.5, -.6 + Math.floor(i / 9) * 1.1, 8, 6);
  return g; }

// ---------- guirnaldas de bombillas ----------
const BULBS = [];
export function lichter(parent, a, b, n = 24, sag = 2) { const g = G(parent); const pt = k => new THREE.Vector3(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * sag, a[2] + (b[2] - a[2]) * k);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 12 }, (_, i) => pt(i / 11))), 24, .04, 4, false), mat(0x2a2a2a)));
  const bm = new THREE.MeshStandardMaterial({ color: 0xfff0c8, emissive: 0xffd890, emissiveIntensity: .4, roughness: .3 }); BULBS.push(bm);
  for (let i = 1; i < n; i++) sphere(.22, bm, g, ...pt(i / n).toArray(), 6, 5); return g; }
export const setLights = k => { for (const b of BULBS) b.emissiveIntensity = k; for (const w of LITWIN) w.emissiveIntensity = k * .9; };

// ---------- escenario de Silvester (podio del alcalde, pantalla, focos) ----------
function buehne(parent, x, z) { const g = G(parent, x, 0, z); const dk = mat(0x1a1a22, { roughness: .5 });
  box(22, 2.4, 10, dk, .1, g, 0, 1.2, 0); box(22.4, .3, 10.4, mat(0x2a2a36), .05, g, 0, 2.45, 0); for (let k = 0; k < 4; k++) box(4, .6, 1, dk, .05, g, -8 + k * .0, .3 + k * .6, 5.5 + k * 0);
  // podio con micro
  const pod = G(g, 0, 2.6, 2); box(3, 4.2, 2, mat(0x5a2a1a, { roughness: .45 }), .15, pod, 0, 2.1, 0); const em = textPlane(2.2, 1.4, 110, 70, (c, w, h) => { c.fillStyle = '#d8b040'; c.beginPath(); c.arc(w / 2, h / 2, 30, 0, 7); c.fill(); txt(c, '€', w / 2, h / 2 + 2, 40, '#5a2a1a'); }); em.position.set(0, 2.4, 1.02); pod.add(em);
  const mic = G(pod, 0, 4.2, .4); cyl(.05, .05, 1.6, mat(0x2a2a2a, { metalness: .8 }), 6, mic, 0, .8, 0).rotation.x = .5; sphere(.22, mat(0x3a3a3a, { metalness: .6 }), mic, 0, 1.5, .4, 8, 6);
  // pórtico con pantalla
  for (const s of [-1, 1]) box(1.2, 20, 1.2, mat(0x3a3e48, { metalness: .7 }), .1, g, s * 11, 10, -4.5); box(23.2, 1.2, 1.4, mat(0x3a3e48, { metalness: .7 }), .1, g, 0, 20.4, -4.5);
  const cv = document.createElement('canvas'); cv.width = 800; cv.height = 450; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  box(18.6, 10.6, .6, dk, .1, g, 0, 14, -4.7); const scr = new THREE.Mesh(new THREE.PlaneGeometry(18, 10.1), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); scr.position.set(0, 14, -4.35); g.add(scr);
  const SPOTS = []; for (const s of [-1, 1]) { const sp = G(g, s * 10, 19.4, -3.6); cyl(.6, .9, 1.4, mat(0x1a1a1a, { metalness: .6 }), 10, sp, 0, 0, 0).rotation.x = Math.PI / 2; SPOTS.push(sp); }
  return { g, pod, mic, cv, tx, scr, SPOTS }; }

// ---------- la plaza ----------
// Plaza x ∈ [-56, 56], z ∈ [-62, 46]. Ex-Glas en (0, 0). Rathaus en z = -78 (fachada mirando a +z). Fuente en (-26, 22).
// Casas: fila oeste x = -64 (fachadas a +x), fila este x = 64 (a -x), fila sur z = 62 (a -z). Escenario en (0, -50) mirando a +z.
export async function marktplatz(scene, X, M) { const g = G(scene, X);
  plane(2400, 2400, mat(0xffffff, { roughness: 1, map: rep(grassT(), 160, 160) }), g, 0, -.04, 0);
  const plaza = plane(150, 170, M.cobble, g, 0, .02, -8);
  // bordillo y franja de losas alrededor del tarro
  const ring = new THREE.Mesh(new THREE.RingGeometry(10, 15, 48), M.pavers); ring.rotation.x = -Math.PI / 2; ring.position.y = .035; ring.receiveShadow = true; g.add(ring);
  const GL = exGlas(g, 0, 0);
  const RH = rathausX(g, 0, -80, M);
  // casas
  let ci = 0; const H = [];
  for (const [x0, ry, axis] of [[-66, Math.PI / 2, 'w'], [66, -Math.PI / 2, 'e']]) { for (let z = 44; z > -66;) { const wid = 13 + (ci * 7) % 6; const st = ci % 2 ? 'curve' : 'step'; H.push(giebelHaus(g, x0, z - wid / 2, wid, 2 + (ci % 3 === 0 ? 1 : 0), st, ci, ry, M)); z -= wid + .2; ci++; } }
  for (let x = -60; x < 60;) { const wid = 13 + (ci * 5) % 6; H.push(giebelHaus(g, x + wid / 2, 64, wid, 2 + (ci % 2), ci % 2 ? 'step' : 'curve', ci, Math.PI, M)); x += wid + .2; ci++; }
  for (const s of [-1, 1]) for (let q = 0; q < 2; q++) { H.push(giebelHaus(g, s * (40 + q * 15), -78, 14, 2, q ? 'curve' : 'step', ci++, 0, M)); }
  // ciudad de fondo (tejados y torres) para que nunca se vea monte vacío
  for (let q = 0; q < 26; q++) { const a = q / 26 * 6.283, rr = 120 + (q % 3) * 22; H.push(giebelHaus(g, Math.sin(a) * rr, Math.cos(a) * rr - 10, 16, 2 + q % 2, q % 2 ? 'curve' : 'step', ci++, a + Math.PI, M)); }
  for (const [x, z] of [[-150, -150], [170, -120]]) { const t = G(g, x, 0, z); box(12, 60, 12, M.brick[1], 0, t, 0, 30, 0); const sp = new THREE.Mesh(new THREE.ConeGeometry(8, 34, 8), M.roofCu); sp.position.y = 77; t.add(sp); }
  const BR = brunnenX(g, -28, 24);
  const BU = buehne(g, 0, -52); BU.g.visible = false;
  const ST = [stand(g, 30, 26, -.5, '#d81a2a', 0), stand(g, 40, 10, -1.1, '#1a6ad8', 1), stand(g, -40, -14, 1.2, '#1a8a4a', 2)];
  for (const [x, z] of [[-48, 38], [48, 38], [-48, -40], [48, -40], [-16, -30], [16, -30], [22, 30]]) laterne(g, x, z);
  for (const [x, z] of [[-50, 0], [50, -14], [-12, 40], [14, 42]]) { const t = G(g, x, 0, z); cyl(2.2, 2.4, 1.6, mat(0x8a8a90, { roughness: .8 }), 12, t, 0, .8, 0); tree(t, 0, 0, 1); }
  for (const x of [-30, 30]) bench(g, x, 34, Math.PI);
  bench(g, 18, -16, 0); bench(g, -20, 8, Math.PI / 2);
  // guirnaldas entre las casas de los dos lados (pasan por encima del tarro sin taparlo: altas)
  for (const z of [-50, -32, 26, 42]) g.add(lichter(g, [-58, 17, z], [58, 17, z + 6], 30, 3));
  return { g: shade(g), GL, RH, BR, BU, ST, H, plaza }; }

// ---------- interiores ----------
export function room(parent, X, w, d, h, wall, floor, ceil = 0xf4f0e8) { const g = G(parent, X); box(w, .4, d, floor, 0, g, 0, -.2, 0); box(w, h, .4, wall, 0, g, 0, h / 2, -d / 2); for (const s of [-1, 1]) box(.4, h, d, wall, 0, g, s * w / 2, h / 2, 0); box(w, .4, d, mat(ceil, { roughness: .9 }), 0, g, 0, h, 0); return g; }
const checker = (a, b, n = 8) => canvasTex(128, 128, (c, w, h) => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { c.fillStyle = (x + y) % 2 ? a : b; c.fillRect(x * w / n, y * h / n, w / n, h / n); } });
const tilesT = (a, b) => canvasTex(128, 128, (c, w, h) => { c.fillStyle = b; c.fillRect(0, 0, w, h); c.fillStyle = a; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) c.fillRect(x * 32 + 2, y * 32 + 2, 28, 28); });
const papier = (a, b) => canvasTex(128, 128, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const cx = x * 32 + (y % 2) * 16 + 8, cy = y * 32 + 16; c.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283; c.ellipse(cx + Math.cos(a) * 5, cy + Math.sin(a) * 5, 4, 2.4, a, 0, 7); } c.fill(); } });
// peluquería «Salon Schnitt»: sillón, espejo grande con luces, estantería de productos, poste de barbero
export function friseur(scene, X, M) { const g = room(scene, X, 34, 26, 16, mat(0xffffff, { map: rep(tilesT('#2a2a30', '#3a3a42'), 6, 3), roughness: .6 }), mat(0xffffff, { map: rep(checker('#111111', '#f0ece4'), 5, 4), roughness: .35 }));
  box(34, 16, .4, mat(0x2a2a30), 0, g, 0, 8, 13);
  const CH = []; for (const x of [-7, 7]) { const c = G(g, x, 0, -3); cyl(1.2, 1.6, .4, mat(0xc8ccd4, { metalness: .9, roughness: .2 }), 16, c, 0, .2, 0); cyl(.4, .4, 2, mat(0xc8ccd4, { metalness: .9 }), 10, c, 0, 1.4, 0); box(3.4, .9, 3.2, mat(0x8a1a1a, { roughness: .35 }), .35, c, 0, 2.7, 0); box(3.4, 4, .8, mat(0x8a1a1a, { roughness: .35 }), .35, c, 0, 4.6, -1.3); for (const s of [-1, 1]) box(.6, .6, 3, mat(0xc8ccd4, { metalness: .9 }), .2, c, s * 1.7, 3.6, 0); box(2.6, .3, .8, mat(0xc8ccd4, { metalness: .9 }), .1, c, 0, .9, 1.8); CH.push(c);
    // espejo con bombillas
    const mi = box(6, 7, .2, new THREE.MeshStandardMaterial({ color: 0xc8d8e4, metalness: .4, roughness: .08, emissive: 0x8a9cab, emissiveIntensity: .45 }), .05, g, x, 8.5, -12.6); box(6.6, 7.6, .15, mat(0x1a1a1a), .05, g, x, 8.5, -12.7); for (let k = 0; k < 6; k++) { sphere(.25, glowM(0xfff4d8, 1.6), g, x - 3.4, 5.4 + k * 1.24, -12.4, 6, 5); sphere(.25, glowM(0xfff4d8, 1.6), g, x + 3.4, 5.4 + k * 1.24, -12.4, 6, 5); }
    box(6, .4, 1.6, mat(0xf4f0e8, { roughness: .3 }), .05, g, x, 4.4, -12); for (let k = 0; k < 5; k++) cyl(.25, .25, 1.2, mat([0x3a8ad8, 0xd8a020, 0xe8e8e8, 0x8a3ad8, 0x1a1a1a][k]), 8, g, x - 2 + k, 5.2, -11.8); }
  const pole = G(g, -15, 0, -10); cyl(.5, .5, 7, new THREE.MeshStandardMaterial({ map: canvasTex(64, 128, (c, w, h) => { for (let y = -h; y < h * 2; y += 24) { c.fillStyle = '#d81a2a'; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y + 40); c.lineTo(w, y + 52); c.lineTo(0, y + 12); c.fill(); c.fillStyle = '#1a3ad8'; c.beginPath(); c.moveTo(0, y + 12); c.lineTo(w, y + 52); c.lineTo(w, y + 58); c.lineTo(0, y + 18); c.fill(); } }), roughness: .3 }), 16, pole, 0, 6, 0); sphere(.6, mat(0xc8ccd4, { metalness: .9 }), pole, 0, 9.8, 0, 10, 8);
  const s = sign('SALON SCHNITT', 12, 2, '#1a1a1a', '#ffd23f', '#d8b040', .55); s.position.set(0, 14, -12.75); g.add(s);
  const sh = G(g, 14, 0, -6); box(4, 10, 2, mat(0x5a3a22), .05, sh, 0, 5, 0); for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) cyl(.25, .25, 1.2, mat([0x3ad8a0, 0xffd23f, 0xff6aa0, 0xffffff][(r + k) % 4], { roughness: .3 }), 8, sh, -1.3 + k * .85, 1.8 + r * 2.4, .4);
  // ventana a la plaza
  box(.2, 8, 10, glassM(), .05, g, 16.8, 7, 2); const wl = box(.1, 7.8, 9.8, glowM(0xcfe8ff, .9), 0, g, 16.7, 7, 2);
  return { g: shade(g), CH }; }
// döner «Istanbul Grill»: mostrador con vitrina, asador vertical giratorio, carta iluminada, botellas de salsa
export function doenerLaden(scene, X) { const g = room(scene, X, 34, 26, 16, mat(0xffffff, { map: rep(tilesT('#f4f0e4', '#d8d0bc'), 7, 3), roughness: .5 }), mat(0xffffff, { map: rep(checker('#8a2a1a', '#d8c8a8'), 5, 4), roughness: .4 }));
  box(34, 16, .4, mat(0xf4f0e4), 0, g, 0, 8, 13);
  const cnt = G(g, 0, 0, -2); cnt.scale.y = .68; box(22, 4, 3, mat(0xc8ccd4, { metalness: .8, roughness: .3 }), .1, cnt, 0, 2, 0); box(22, 2.4, 3, new THREE.MeshPhysicalMaterial({ color: 0xe8f4ff, transparent: true, opacity: .25, roughness: .05 }), .05, cnt, 0, 5.2, 0); box(22.4, .3, 3.4, mat(0xd8dce4, { metalness: .8 }), .05, cnt, 0, 4.1, 0);
  for (let k = 0; k < 6; k++) box(2.4, .6, 2, mat([0xe8302a, 0x3ab84a, 0xf4f0e8, 0xd8a020, 0x8a3ad8, 0xffffff][k], { roughness: .7 }), .1, cnt, -8 + k * 3.2, 4.4, 0);
  // asador
  const spit = G(g, -6, 0, -9); box(3, 10, 2, mat(0x8a8e96, { metalness: .8 }), .1, spit, 0, 5, -1.6); for (let k = 0; k < 4; k++) box(2.6, 1.6, .2, glowM(0xff6a1a, 1.4 + k * .1), .05, spit, 0, 3 + k * 2, -.55);
  const rod = cyl(.1, .1, 10, mat(0xd8dce4, { metalness: .9 }), 6, spit, 0, 5.4, 1.2); const meat = G(spit, 0, 0, 1.2); const mm = new THREE.MeshStandardMaterial({ map: canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#9a5a2a'; c.fillRect(0, 0, w, h); const r = RNG(3); for (let i = 0; i < 400; i++) { c.fillStyle = r() > .5 ? '#7a3a1a' : '#c8803a'; c.fillRect(r() * w, r() * h, 6, 2); } }), roughness: .55 });
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(1.3, .8, 6, 16), mm); cone.position.y = 5.6; cone.castShadow = true; meat.add(cone);
  // carta luminosa
  const menu = textPlane(16, 4, 640, 160, (c, w, h) => { c.fillStyle = '#1a1a1a'; c.fillRect(0, 0, w, h); const L = [['DÖNER', '6,50 €'], ['DÜRÜM', '7,00 €'], ['LAHMACUN', '5,50 €'], ['EXTRA SOSSE', 'GRATIS']]; L.forEach(([a, b], i) => { const x = (i % 2) * w / 2 + 20, y = 50 + Math.floor(i / 2) * 64; c.textAlign = 'left'; c.fillStyle = '#ffd23f'; c.font = `700 34px ${FONT}`; c.fillText(a, x, y); c.textAlign = 'right'; c.fillStyle = '#ffffff'; c.fillText(b, x + w / 2 - 40, y); }); });
  menu.material.emissive = new THREE.Color(0xffffff); menu.material.emissiveMap = menu.material.map; menu.material.emissiveIntensity = .5; menu.position.set(4, 11.5, -12.7); g.add(menu);
  const s = sign('ISTANBUL GRILL', 14, 2.2, '#d81a2a', '#ffffff', '#ffd23f', .6); s.position.set(0, 14.4, -12.7); g.add(s);
  box(.2, 8, 10, glassM(), .05, g, 16.8, 7, 2); box(.1, 7.8, 9.8, glowM(0xcfe8ff, .9), 0, g, 16.7, 7, 2);
  return { g: shade(g), meat, cnt }; }
// cocina de la Oma: papel pintado de flores, aparador con platos, mesa con mantel de cuadros, reloj de cuco, ventana con cortinas
export function omaKueche(scene, X) { const g = room(scene, X, 34, 26, 16, mat(0xffffff, { map: rep(papier('#f8e8c8', '#e8a0a8'), 6, 3), roughness: .9 }), mat(0xffffff, { map: rep(checker('#c8a878', '#e8d8b8', 6), 5, 4), roughness: .6 }));
  box(34, 16, .4, mat(0xffffff, { map: rep(papier('#f8e8c8', '#e8a0a8'), 6, 3) }), 0, g, 0, 8, 13);
  const wd = mat(0x8a5a32, { roughness: .6 }); const ab = G(g, -9, 0, -11.6); box(10, 6, 2.6, wd, .1, ab, 0, 3, 0); box(10, 7, 1.2, wd, .1, ab, 0, 9.5, -.6); for (let k = 0; k < 5; k++) { const p = cyl(.9, .9, .1, mat(0xf4f4f4), 16, ab, -3.6 + k * 1.8, 9.4, .2); p.rotation.x = Math.PI / 2 - .2; cyl(.5, .5, .11, mat(0x3a6ad8), 12, ab, -3.6 + k * 1.8, 9.4, .25).rotation.x = Math.PI / 2 - .2; }
  const tab = G(g, 0, 0, -1); const tc = canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(216,32,42,.55)'; for (let i = 0; i < 4; i++) { c.fillRect(i * 16, 0, 8, h); c.fillRect(0, i * 16, w, 8); } });
  box(10, .4, 6, mat(0xffffff, { map: tc, roughness: .9 }), .05, tab, 0, 4, 0); box(10.4, 1.2, 6.4, mat(0xffffff, { map: tc, roughness: .9 }), .05, tab, 0, 3.5, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.4, 3.4, .4, wd, .05, tab, sx * 4.4, 1.7, sz * 2.4);
  tab.scale.y = .62;
  const CH = []; for (const s of [-1, 1]) { const c = G(g, s * 6.6, 0, -1); c.scale.y = .62; c.rotation.y = -s * Math.PI / 2; box(2.6, .3, 2.6, wd, .05, c, 0, 2.6, 0); box(2.6, 4, .3, wd, .05, c, 0, 4.6, -1.2); for (const a of [-1, 1]) for (const b of [-1, 1]) box(.25, 2.6, .25, wd, .02, c, a * 1.1, 1.3, b * 1.1); CH.push(c); }
  // ventana con cortinas y geranios
  box(8, 6, .2, glassM(), .05, g, 8, 9, -12.8); box(7.8, 5.8, .1, glowM(0xd8f0ff, 1.0), 0, g, 8, 9, -12.7); for (const s of [-1, 1]) box(2.2, 7, .3, mat(0xf4f4f4, { roughness: 1 }), .1, g, 8 + s * 4.6, 9, -12.4); box(9, .4, 1.4, mat(0xf4f0e8), .05, g, 8, 5.9, -12.3); for (let j = 0; j < 6; j++) sphere(.4, mat(0xe8202a), g, 4.8 + j * 1.3, 6.6, -12.2, 8, 6);
  // reloj de cuco
  const ck = G(g, -1, 11, -12.6); box(2.4, 2.8, .8, wd, .1, ck, 0, 0, 0); const roof = box(3, .4, 1, mat(0x5a3418), .05, ck, 0, 1.6, 0); cyl(.8, .8, .1, mat(0xf4f0e8), 16, ck, 0, 0, .45).rotation.x = Math.PI / 2; box(.1, 3, .1, mat(0xd8b040, { metalness: .9 }), 0, ck, -.4, -2.8, 0);
  const s = textPlane(6, 1.4, 300, 70, (c, w, h) => { c.fillStyle = '#f8f0dc'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c84a5a'; c.lineWidth = 4; c.strokeRect(4, 4, w - 8, h - 8); txt(c, 'Home sweet home', w / 2, h / 2 + 2, 30, '#8a2a3a'); }); s.position.set(10, 13.4, -12.75); g.add(s);
  return { g: shade(g) }; }
// cuarto juvenil (paredes de color configurable), cama, escritorio, estantería
export function zimmerX(scene, X, wall = '#f4d8e0', wall2 = '#ecc8d4', o = {}) { const st = canvasTex(64, 64, (c, w, h) => { c.fillStyle = wall; c.fillRect(0, 0, w, h); c.fillStyle = wall2; for (let x = 0; x < w; x += 16) c.fillRect(x, 0, 6, h); });
  const g = room(scene, X, 32, 24, 16, mat(0xffffff, { map: rep(st, 5, 2), roughness: .9 }), mat(0xffffff, { map: rep(noiseTex('#b08a5a', ['#9a744a', '#c09a6a'], 1200, 3, 1), 4, 4), roughness: .7 }));
  box(32, 16, .4, mat(0xffffff, { map: rep(st, 5, 2) }), 0, g, 0, 8, 12);
  const bed = G(g, -8, 0, -6); box(8, 2, 12, mat(0xf4f0e8), .2, bed, 0, 1, 0); box(7.6, 1, 11.6, mat(0xffffff), .3, bed, 0, 2.4, 0); box(7.6, .6, 6.4, mat(o.duvet ?? 0xf29ab8), .3, bed, 0, 3, 2); box(4, 1, 2, mat(0xffffff), .4, bed, 0, 3.2, -4.4);
  const desk = G(g, 8, 0, -9); box(9, .4, 4, mat(0xf4f0e8), .05, desk, 0, 4.2, 0); for (const s of [-1, 1]) box(.4, 4.2, 4, mat(0xf4f0e8), .02, desk, s * 4.3, 2.1, 0);
  const shelf = G(g, 12, 0, -11.4); for (let k = 0; k < 3; k++) { box(6, .3, 1.6, mat(0xf4f0e8), .02, shelf, 0, 7 + k * 2.6, 0); for (let j = 0; j < 5; j++) box(.5, 1.8, 1.2, mat([0xd84a4a, 0x3a8ad8, 0xffd23f, 0x5ab84a, 0x8a4ad8][(j + k) % 5]), .05, shelf, -2.4 + j * .9, 8.1 + k * 2.6, 0); }
  box(7, 5, .2, glassM(), .05, g, -4, 9.5, -11.75); box(6.8, 4.8, .1, glowM(0xd8f0ff, 1.0), 0, g, -4, 9.5, -11.65); for (let k = 0; k < 6; k++) sphere(.2, glowM(0xfff0c8, 1.4), g, -9 + k * 2, 13.4 - Math.sin(k / 5 * Math.PI) * .8, -11.6, 6, 5);
  return { g: shade(g), bed, desk }; }
// salón de casa (final): sofá, estantería con el tarrito, lámpara, ventana de noche con nieve, alfombra
export function wohnung(scene, X) { const g = room(scene, X, 36, 26, 16, mat(0xffffff, { map: rep(canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#e8dcc8'; c.fillRect(0, 0, w, h); c.fillStyle = '#e0d2ba'; for (let y = 0; y < h; y += 16) c.fillRect(0, y, w, 6); }), 6, 3), roughness: .9 }),
  mat(0xffffff, { map: rep(noiseTex('#a8784a', ['#946640', '#b8885a'], 1400, 3, 1), 5, 4), roughness: .6 }));
  box(36, 16, .4, mat(0xe8dcc8), 0, g, 0, 8, 13);
  const sofa = G(g, -4, 0, -4); const sm = mat(0x3a5a8a, { roughness: .9 }); box(12, 2.4, 4.4, sm, .4, sofa, 0, 1.6, 0); box(12, 3.4, 1.4, sm, .4, sofa, 0, 3.6, -1.8); for (const s of [-1, 1]) box(1.4, 3, 4.4, sm, .4, sofa, s * 6, 2.4, 0); for (const s of [-1, 1]) box(3, 2.4, .8, mat([0xffd23f, 0xe86a7a][s < 0 ? 0 : 1], { roughness: 1 }), .4, sofa, s * 3.6, 3.6, -.9);
  const rug = plane(14, 9, mat(0xc84a4a, { roughness: 1 }), g, -4, .02, 1);
  const shelf = G(g, 10, 0, -11.4); const wd = mat(0xf4f0e8, { roughness: .5 }); for (let k = 0; k < 3; k++) box(8, .35, 2, wd, .03, shelf, 0, 4 + k * 3.4, 0); for (const s of [-1, 1]) box(.35, 11, 2, wd, .02, shelf, s * 4, 5.5, 0);
  for (let j = 0; j < 4; j++) box(.5, 2.2, 1.4, mat([0xd84a4a, 0x3a8ad8, 0x5ab84a, 0x8a4ad8][j]), .05, shelf, -3.2 + j * .6, 8.6, 0);
  const lamp = G(g, -14, 0, -9); cyl(.15, .15, 9, mat(0x2a2a2a, { metalness: .6 }), 6, lamp, 0, 4.5, 0); const sh = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.6, 1.8, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0xfff0d0, emissive: 0xffd890, emissiveIntensity: 1.2, side: THREE.DoubleSide })); sh.position.y = 9.6; lamp.add(sh);
  box(9, 7, .2, glassM(), .05, g, -4, 9, -12.8); box(8.8, 6.8, .1, mat(0x0a1430, { emissive: 0x0a1a40, emissiveIntensity: 1 }), 0, g, -4, 9, -12.7); for (let k = 0; k < 14; k++) sphere(.08, glowM(0xffffff, 2), g, -8 + (k * 7 % 9), 6 + (k * 5 % 6), -12.6, 4, 3);
  for (let k = 0; k < 8; k++) sphere(.22, glowM([0xffd890, 0xff6a6a, 0x6ad8ff][k % 3], 1.8), g, -16 + k * 3, 14 - Math.sin(k / 7 * Math.PI), -12.5, 6, 5);
  return { g: shade(g), shelf, sofa }; }
// casa de Lena por fuera (puerta con buzón, para el cartero)
export function haustuer(scene, X, M) { const g = G(scene, X); plane(400, 400, mat(0xffffff, { map: rep(grassT(), 40, 40) }), g, 0, -.04, 0); plane(60, 30, M.pavers, g, 0, .02, 6);
  const h = giebelHaus(g, 0, -8, 20, 2, 'curve', 1, 0, M); const bx = G(g, 4, 0, .6); box(1.6, 2, 1, mat(0xd8b020, { roughness: .4 }), .2, bx, 0, 4, 0); box(1, .15, .1, mat(0x1a1a1a), .02, bx, 0, 4.4, .52);
  for (const x of [-14, 14]) { const t = G(g, x, 0, 4); tree(t, 0, 0, .9); }
  for (let k = 0; k < 6; k++) { const hh = G(g, -60 + k * 24, 0, -30); giebelHaus(hh, 0, 0, 18, 2, k % 2 ? 'step' : 'curve', k + 3, 0, M); }
  return { g: shade(g) }; }

// ---------- atrezo ----------
export function sparschwein(parent, s = 1) { const g = G(parent); g.scale.setScalar(s); const m = mat(0xff8ab0, { roughness: .35 }); const b = sphere(1, m, g, 0, 0, 0, 20, 14); b.scale.set(1.25, 1, 1); const sn = cyl(.38, .42, .4, m, 14, g, 1.3, -.05, 0); sn.rotation.z = Math.PI / 2; for (const z of [-.12, .12]) sphere(.08, mat(0x8a3a5a), g, 1.52, -.05, z, 6, 4);
  for (const z of [-.45, .45]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.25, .45, 4), m); e.position.set(.8, .85, z); g.add(e); sphere(.08, mat(0x1a1a1a), g, 1.05, .35, z * .8, 6, 4); }
  for (const sx of [-.6, .6]) for (const sz of [-.45, .45]) cyl(.18, .2, .45, m, 8, g, sx, -.95, sz); box(.6, .08, .12, mat(0x3a1a2a), .02, g, 0, 1.0, 0); const t = new THREE.Mesh(new THREE.TorusGeometry(.15, .05, 6, 10, 4), m); t.position.set(-1.3, .2, 0); g.add(t); return g; }
export function hamsterKaefig(parent) { const g = G(parent); const wire = mat(0xd8dce4, { metalness: .9, roughness: .3 }); box(5, .5, 3.4, mat(0x3ab8d8, { roughness: .5 }), .1, g, 0, .25, 0); box(4.8, .3, 3.2, mat(0xf0e0b0, { roughness: 1 }), 0, g, 0, .55, 0);
  for (let k = 0; k <= 12; k++) { cyl(.03, .03, 3.2, wire, 4, g, -2.4 + k * .4, 2.1, 1.6); cyl(.03, .03, 3.2, wire, 4, g, -2.4 + k * .4, 2.1, -1.6); } for (let k = 0; k <= 8; k++) for (const s of [-1, 1]) cyl(.03, .03, 3.2, wire, 4, g, s * 2.4, 2.1, -1.6 + k * .4);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.5, 5, 16, 1, true, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0xd8dce4, metalness: .9, wireframe: true })); top.rotation.z = Math.PI / 2; top.scale.set(.5, 1, .68); top.position.y = 3.7; g.add(top);
  const wheel = G(g, -1.2, 1.9, 0); const wr = new THREE.Mesh(new THREE.TorusGeometry(1.1, .08, 6, 24), mat(0xff6a1a)); wheel.add(wr); for (let k = 0; k < 8; k++) { const sp = box(.05, 2.2, .05, mat(0xff6a1a), 0, wheel, 0, 0, 0); sp.rotation.z = k / 8 * Math.PI; } cyl(.06, .06, 1.6, mat(0x8a8a8a), 6, g, -1.2, 1.9, -.5).rotation.x = Math.PI / 2;
  const ham = G(g, 1.2, .9, .3); const hm = mat(0xe8a860, { roughness: .9 }); const hb = sphere(.6, hm, ham, 0, .35, 0, 14, 10); hb.scale.set(1.2, .85, 1); sphere(.42, mat(0xfff4e0, { roughness: 1 }), ham, 0, .25, .2, 10, 8); sphere(.38, hm, ham, .55, .55, 0, 12, 8);
  for (const z of [-.2, .2]) { sphere(.12, mat(0xf4b8a8), ham, .5, .92, z, 6, 4); sphere(.07, mat(0x111111, { roughness: .1 }), ham, .85, .62, z * .9, 6, 4); } sphere(.06, mat(0xff8aa0), ham, .92, .5, 0, 6, 4);
  g.userData = { wheel, ham }; return g; }
// tarta de manzana con rejilla
export function apfelkuchen(parent, s = 1) { const g = G(parent); g.scale.setScalar(s); cyl(1.9, 1.9, .1, mat(0xffffff, { roughness: .2 }), 24, g, 0, .05, 0); cyl(1.6, 1.5, .55, mat(0xd8a050, { roughness: .7 }), 24, g, 0, .38, 0); cyl(1.48, 1.48, .1, mat(0xc87a2a, { roughness: .6 }), 24, g, 0, .62, 0);
  for (let k = -3; k <= 3; k++) { box(.18, .1, 2.8 * Math.sqrt(1 - (k / 3.6) ** 2), mat(0xe8b870), .04, g, k * .4, .7, 0); box(2.8 * Math.sqrt(1 - (k / 3.6) ** 2), .1, .18, mat(0xe8b870), .04, g, 0, .72, k * .4); } return g; }
// botella gigante de salsa de ajo (blanca)
export function sossenFlasche(parent) { const g = G(parent); const m = mat(0xf8f6ee, { roughness: .35 }); cyl(.55, .6, 2.2, m, 16, g, 0, 1.1, 0); cyl(.2, .5, .5, m, 14, g, 0, 2.45, 0); const tip = new THREE.Mesh(new THREE.ConeGeometry(.15, .6, 8), mat(0xd8202a)); tip.position.y = 3; g.add(tip);
  const lb = textPlane(1.0, .8, 100, 80, (c, w, h) => { c.fillStyle = '#3a8a3a'; c.fillRect(0, 0, w, h); txt(c, 'KNOB-', w / 2, 26, 20, '#fff'); txt(c, 'LAUCH', w / 2, 52, 20, '#fff'); }); lb.position.set(0, 1.1, .61); g.add(lb); return g; }
export function doenerTasche(parent) { const g = G(parent); const br = mat(0xe8c080, { roughness: .8 }); const b = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, .5, 18, 1, false, 0, Math.PI), br); b.rotation.x = Math.PI / 2; b.scale.set(1, 1, 1); g.add(b);
  for (let k = 0; k < 7; k++) sphere(.22, mat([0x8a4a1a, 0x3ab84a, 0xe8302a, 0xf4f0e8][k % 4]), g, -.7 + k * .23, .95, 0, 6, 5); return g; }
// PlayStation (consola con mando) y cromo firmado
export function konsole(parent) { const g = G(parent); const w = mat(0xf4f4f4, { roughness: .3 }), b = mat(0x1a1a24, { roughness: .4 }); box(.9, 3.2, 2.4, w, .15, g, -.5, 1.6, 0); box(.5, 3.0, 2.2, b, .1, g, 0, 1.6, 0); box(.9, 3.2, 2.4, w, .15, g, .5, 1.6, 0); sphere(.1, glowM(0x3a8aff, 2), g, 0, .3, 1.15, 6, 4); return g; }
export function kartenFoto(parent, w = 1.6, h = 2.2) { const p = textPlane(w, h, 160, 220, (c, W, H) => { const gr = c.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#ffd860'); gr.addColorStop(1, '#d89020'); c.fillStyle = gr; c.fillRect(0, 0, W, H); c.fillStyle = '#1a6ad8'; c.fillRect(10, 10, W - 20, H - 70); c.fillStyle = '#f0c8a0'; c.beginPath(); c.arc(W / 2, 70, 30, 0, 7); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(W / 2 - 34, 100, 68, 50); c.fillStyle = '#1a1a1a'; c.font = `700 22px ${FONT}`; c.textAlign = 'center'; c.fillText('Nr. 10', W / 2, 140);
  c.strokeStyle = '#1a1a1a'; c.lineWidth = 3; c.beginPath(); c.moveTo(24, 186); c.bezierCurveTo(50, 160, 60, 210, 90, 180); c.bezierCurveTo(110, 160, 120, 200, 140, 178); c.stroke(); txt(c, 'SIGNIERT', W / 2, H - 18, 18, '#3a2404'); }); return p; }
// tarrito de casa con etiqueta de corazón
export function kleinesGlas(parent, fill = .5) { const g = G(parent); const gm = new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, roughness: .03, transparent: true, opacity: .3, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }); const b = cyl(1, 1, 2.6, gm, 28, g, 0, 1.3, 0); b.renderOrder = 3;
  cyl(.85, .85, .5, mat(0xd8b040, { metalness: .9, roughness: .25 }), 24, g, 0, 2.85, 0); const lb = textPlane(1.5, .8, 150, 80, (c, w, h) => { c.fillStyle = '#fff8e8'; c.beginPath(); c.roundRect(0, 0, w, h, 10); c.fill(); c.fillStyle = '#e83a5a'; c.font = `700 19px ${FONT}`; c.textAlign = 'center'; c.fillText('♥ UNSER GLAS', w / 2, 50); }); lb.position.set(0, 1.4, 1.02); lb.renderOrder = 4; g.add(lb);
  const n = 160, IM = new THREE.InstancedMesh(new THREE.CylinderGeometry(.2, .2, .06, 12), new THREE.MeshStandardMaterial({ color: 0xffd23f, metalness: .9, roughness: .25, emissive: 0x4a3400, emissiveIntensity: .25 }), n); const o = new THREE.Object3D(), r = RNG(4); const S = [];
  for (let i = 0; i < n; i++) S.push([Math.sqrt(r()) * .78, r() * 6.283, r(), r() * 6, (r() - .5) * .6]); g.add(IM);
  const setFill = k => { const Hm = .1 + k * 2.4; S.forEach(([rr, a, yk, rot, t], i) => { const y = yk * Hm; o.position.set(Math.cos(a) * rr, .1 + y, Math.sin(a) * rr); o.rotation.set(t, rot, t * .5); o.scale.setScalar(y < Hm ? 1 : 0); o.updateMatrix(); IM.setMatrixAt(i, o.matrix); }); IM.instanceMatrix.needsUpdate = true; };
  setFill(fill); g.userData.setFill = setFill; return g; }
// pergamino de la lista del alcalde
export function liste(parent) { const g = G(parent); const p = textPlane(2.6, 4, 260, 400, (c, w, h) => { c.fillStyle = '#f8f0d8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c8a060'; c.lineWidth = 6; c.strokeRect(6, 6, w - 12, h - 12); txt(c, 'DIE MEISTEN', w / 2, 40, 26, '#5a2a1a'); txt(c, 'EX-EURO', w / 2, 72, 26, '#5a2a1a');
  for (let k = 0; k < 8; k++) { c.fillStyle = 'rgba(90,42,26,.5)'; c.fillRect(30, 120 + k * 32, w - 60 - (k * 17 % 50), 10); } }); g.add(p); for (const y of [2.05, -2.05]) cyl(.18, .18, 2.9, mat(0xc89a5a, { roughness: .6 }), 10, g, 0, y, .05).rotation.z = Math.PI / 2; return g; }
