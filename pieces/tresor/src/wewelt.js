// WEIHNACHT — mundo propio: Tannfeld, un pueblo alemán donde lleva cuatro años siendo Nochebuena.
// Marktplatz (de xwelt, nevado): en el centro el GROSSER BAUM (abeto de 34 de alto) con bolas (modo viejo / envueltas / verdes / caen),
//   la bola de Theo en la rama más baja, delante a la izquierda (−2.2, 3.4, 4.6). Junto al árbol: el Schneemann sin cara «DAS UNBEKANNTE KIND»,
//   las dos KISTEN (roja a la izquierda, verde a la derecha), la Krippe (belén) vacía, el Glühweinstand «FRÖHLICH & TÖCHTER», el puesto de Lebkuchen,
//   la Feuerwerksfabrik con cajas hasta el techo, la Ampel, abetos torcidos de tanto adorno, guirnaldas, Papá Noel en el tejado del Rathaus.
// Rodelberg (X+0): colina con la Schanze arriba (y 44), 31 escalones de hielo por el lado, montón de nieve abajo, cartel RODELN VERBOTEN.
// Bibliothek (flur de sowelt con otro cartel), cocina (omaKueche), cuarto de Theo (zimmerX), Sonnhausen (verano: freibad de sowelt).
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { noiseTex, txt } from './props.js';
import { giebelHaus } from './xwelt.js';
import { shade, glowM } from './vwelt.js';

const PI = Math.PI;
const rep = (t, a, b) => { t = t.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); return t; };
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const plane = (w, d, m, p, x, y, z, rx = -PI / 2) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = rx; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
const label = (w, h, pw, ph, fn) => textPlane(w, h, pw, ph, fn);
export const UPD = [];
export const snowT = () => noiseTex('#f4f8ff', ['#e8eef8', '#ffffff', '#dfe8f4', '#eef4fc', '#d8e2ee'], 5200, 3, 1);
export const SNOW = mat(0xffffff, { map: rep(snowT(), 2, 2), roughness: .9 });
const SNOWB = mat(0xffffff, { map: rep(snowT(), 120, 120), roughness: .92 });
const ICE = new THREE.MeshPhysicalMaterial({ color: 0xcfeeff, roughness: .04, metalness: .05, clearcoat: 1, transparent: true, opacity: .88 });
const lit = (c, k = 2) => { const m = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: k, roughness: .4 }); m.userData.k0 = k; return m; };
export const BLINK = []; export function blink(T) { for (const b of BLINK) b(T); }
export const RED = 0xd8141e, GRN = 0x1aa83a;
export const kugelMat = col => new THREE.MeshPhysicalMaterial({ color: col, metalness: .55, roughness: .16, clearcoat: 1, clearcoatRoughness: .08 });
const giftT = (a, b, kind = 0) => canvasTex(128, 128, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b;
  if (kind === 0) for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const cx = x * 32 + (y % 2) * 16 + 8, cy = y * 32 + 16; c.beginPath(); for (let k = 0; k < 10; k++) { const an = k / 10 * 6.283 - PI / 2, r = k % 2 ? 4 : 10; c.lineTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r); } c.fill(); }
  else if (kind === 1) for (let i = -4; i < 8; i++) { c.save(); c.translate(i * 22, 0); c.rotate(.6); c.fillRect(0, -20, 9, h * 2); c.restore(); }
  else for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) { c.beginPath(); c.arc(x * 22 + (y % 2) * 11 + 6, y * 22 + 10, 5, 0, 7); c.fill(); } });
export const GIFTM = [['#c8101e', '#ffd23f', 0], ['#1a6a3a', '#ffffff', 1], ['#2a4ad8', '#f4f4f4', 2], ['#ffd23f', '#c8101e', 1], ['#8a2ad8', '#ffd23f', 0], ['#f4f4f4', '#c8101e', 2]].map(([a, b, k]) => mat(0xffffff, { map: giftT(a, b, k), roughness: .55 }));

// ---------- abetos ----------
// abeto nevado; o.deco: bolas y luces; o.tilt: torcido por el peso
export function tanne(p, x, z, s = 1, seed = 1, o = {}) { const g = G(p, x, 0, z); g.scale.setScalar(s); const r = RNG(seed); const body = G(g); if (o.tilt) { body.rotation.z = o.tilt; body.rotation.x = (r() - .5) * .1; }
  cyl(.45, .6, 3, mat(0x4a3020, { roughness: 1 }), 6, body, 0, 1.5, 0); const nm = mat(o.col ?? 0x1e4a2e, { roughness: .95 });
  for (let k = 0; k < 5; k++) { const rr = 4.2 - k * .75, y = 2.6 + k * 2.1; const c = new THREE.Mesh(new THREE.ConeGeometry(rr, 3.2, 10), nm); c.position.y = y; c.rotation.y = r() * 3; c.castShadow = true; c.receiveShadow = true; body.add(c);
    const sn = new THREE.Mesh(new THREE.ConeGeometry(rr * .82, 1.1, 10), SNOW); sn.position.y = y + 1.0; sn.rotation.y = c.rotation.y; body.add(sn);
    if (o.deco) for (let i = 0; i < 6 + (4 - k); i++) { const a = r() * 6.283, h = r() * 1.6; const rad = rr * (1 - (h + .3) / 3.2) * .98 + .1; const b = sphere(.32, kugelMat([0xd8141e, 0xffd23f, 0x2a6ad8, 0xc8c8d8, 0x1aa83a][(i + k) % 5]), body, Math.cos(a) * rad, y - 1.3 + h, Math.sin(a) * rad, 10, 8); } }
  if (o.deco) { const st = sphere(.6, lit(0xffd23f, 1.5), body, 0, 12.6, 0, 10, 8); st.scale.set(1, 1.3, .4); } return g; }

// ---------- el GROSSER BAUM con las bolas de la votación ----------
// BALLS: {m: bola, w: bola envuelta (regalo), base: posición}. LOW = la bola de Theo (índice 0, rama más baja, delante a la izquierda).
export function grosserBaum(p, x, z) { const g = G(p, x, 0, z); const r = RNG(77); const nm = mat(0x1a4a2a, { roughness: .95 }), nm2 = mat(0x245a34, { roughness: .95 });
  cyl(1.4, 1.8, 6, mat(0x4a3020, { roughness: 1 }), 10, g, 0, 3, 0); const tiers = 8; const TIER = [];
  for (let k = 0; k < tiers; k++) { const rr = 13 - k * 1.45, y = 6 + k * 3.6, h = 6.2; const c = new THREE.Mesh(new THREE.ConeGeometry(rr, h, 16), k % 2 ? nm : nm2); c.position.y = y; c.rotation.y = k * .7; c.castShadow = true; c.receiveShadow = true; g.add(c); TIER.push([rr, y, h]);
    const sn = new THREE.Mesh(new THREE.ConeGeometry(rr * .78, 1.6, 16), SNOW); sn.position.y = y + 1.9; sn.rotation.y = c.rotation.y; g.add(sn); }
  const star = G(g, 0, 6 + tiers * 3.6 + 1.6, 0); const sm = lit(0xffe070, 2.2); { const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + PI / 2, rr = i % 2 ? 1.0 : 2.4; sh.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } const st = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .5, bevelEnabled: false }), sm); st.position.z = -.25; star.add(st); }
  // guirnaldas de luz en espiral
  const LG = G(g); { const n = 160; for (let i = 0; i < n; i++) { const k = i / n, y = 4 + k * 28, rr = (13 - (y - 4) / 3.6 * 1.45) * .92 + .4, a = k * 6.283 * 7; sphere(.2, lit([0xffd890, 0xfff0c0][i % 2], 2.4), LG, Math.cos(a) * rr, y, Math.sin(a) * rr, 6, 5); } }
  BLINK.push(T => LG.children.forEach((s, i) => { s.material.emissiveIntensity = s.material.userData.k0 * (.6 + .4 * Math.sin(T * 2.5 + i * 1.3)); }));
  // bolas: 1 la de Theo (rama baja, delante izquierda) + 159 por el árbol
  const BALLS = []; const pos = [V3(-2.4, 3.5, 11.6)];
  for (let i = 1; i < 160; i++) { const k = r(), tier = Math.min(tiers - 1, Math.floor(k * tiers)), [rr, y, h] = TIER[tier], hh = r() * h * .8, rad = rr * (1 - (hh + h * .1) / h) * .96 + .3, a = r() * 6.283;
    pos.push(V3(Math.cos(a) * rad, y - h / 2 + hh + .4, Math.sin(a) * rad)); }
  const bm = new THREE.SphereGeometry(.62, 16, 12), gm = new THREE.BoxGeometry(1.1, 1.1, 1.1);
  pos.forEach((q, i) => { const b = G(g, q.x, q.y, q.z); const cap = cyl(.18, .18, .25, mat(0xd8c070, { metalness: .9, roughness: .25 }), 8, b, 0, .66, 0); const m = new THREE.Mesh(bm, kugelMat(GRN)); m.castShadow = true; b.add(m);
    const w = new THREE.Mesh(gm, GIFTM[i % GIFTM.length]); w.castShadow = true; b.add(w); const rb = box(1.14, .2, .2, mat(0xffd23f, { roughness: .4 }), 0, w, 0, 0, 0); const rb2 = box(.2, .2, 1.14, mat(0xffd23f), 0, w, 0, 0, 0); const bow = sphere(.22, mat(0xffd23f), w, 0, .62, 0, 8, 6);
    BALLS.push({ g: b, m, w, base: q.clone(), cap }); });
  if (true) { const lb = BALLS[0]; lb.g.scale.setScalar(1.25); }  // la de Theo, algo más grande para que se lea
  // modo: 'old' (todas verdes salvo la de Theo roja), 'wrapped' (todas envueltas), 'green', 'none', 'mixed' (para la ronda del año pasado)
  const set = (mode, o = {}) => { BALLS.forEach((b, i) => { b.g.visible = mode !== 'none' && (o.n == null || i < o.n); b.g.position.copy(b.base); b.g.rotation.set(0, 0, 0); const wrapped = mode === 'wrapped' || (o.wrapFrom != null && i >= o.wrapFrom);
    b.w.visible = wrapped; b.m.visible = !wrapped; b.m.material.color.setHex(mode === 'old' && i === 0 ? RED : (o.red && o.red.includes(i)) ? RED : GRN); }); };
  // las bolas sueltan del árbol (k 0..1): caen con gravedad y rebotan en el suelo
  const fall = (k, T = 0) => { BALLS.forEach((b, i) => { const d = Math.max(0, k * 1.6 - (i % 23) / 23 * .6); if (d <= 0) return; const t = d * 1.8, y0 = b.base.y, vy = 0; let y = y0 - 9.8 * 3 * t * t * .5; let bounce = 0; if (y < .6) { const tt = Math.sqrt(2 * (y0 - .6) / (9.8 * 3)); const over = t - tt; y = .6 + Math.max(0, Math.sin(over * 9) * 2.4 * Math.exp(-over * 4)); bounce = 1; }
    const out = 1 + d * (bounce ? .9 : .4); b.g.position.set(b.base.x * out, y, b.base.z * out); b.g.rotation.set(t * 5 + i, t * 3, 0); }); };
  set('old'); return { g, BALLS, set, fall, LOW: BALLS[0], star, LG }; }
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- muñeco de nieve sin cara ----------
export function schneemann(p, x, z) { const g = G(p, x, 0, z); const sn = mat(0xffffff, { map: rep(snowT(), 1, 1), roughness: .85 });
  sphere(3.2, sn, g, 0, 2.8, 0, 24, 16); sphere(2.4, sn, g, 0, 7.4, 0, 22, 14); const hd = sphere(1.7, sn, g, 0, 10.9, 0, 22, 14);
  const sc = new THREE.Mesh(new THREE.TorusGeometry(1.5, .35, 8, 20), mat(0xd8202a, { roughness: 1 })); sc.rotation.x = PI / 2; sc.position.y = 9.4; g.add(sc); const e = box(.7, 2.2, .3, mat(0xd8202a, { roughness: 1 }), .1, g, .8, 8.2, 1.9); e.rotation.z = -.2;
  const hat = G(g, 0, 12.3, 0); cyl(1.6, 1.6, .2, mat(0x1a1a1e, { roughness: .5 }), 20, hat, 0, 0, 0); cyl(1.05, 1.05, 2, mat(0x1a1a1e, { roughness: .5 }), 20, hat, 0, 1.1, 0); cyl(1.07, 1.07, .4, mat(0xd8202a), 20, hat, 0, .4, 0);
  for (const s of [-1, 1]) { const a = cyl(.12, .16, 4, mat(0x5a3a22, { roughness: 1 }), 6, g, s * 3.2, 8.2, 0); a.rotation.z = s * -1.0; }
  for (let i = 0; i < 3; i++) sphere(.25, mat(0x1a1a1e), g, 0, 6.6 + i * 1.1, 2.3 - Math.abs(i - 1) * .1, 8, 6);
  const pl = G(g, 0, 0, 4.4); box(5.6, 1.6, .3, mat(0x8a5a32, { roughness: .7 }), .05, pl, 0, 1.6, 0); for (const s of [-1, 1]) cyl(.12, .12, 1.6, mat(0x6a4020), 6, pl, s * 2.4, .8, -.1);
  const t = label(5.4, 1.4, 540, 140, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); txt(c, 'DAS UNBEKANNTE KIND', w / 2, h / 2 + 3, 46, '#5a2a1a'); }); t.position.set(0, 1.6, .17); pl.add(t);
  return g; }

// ---------- las dos cajas de bolas (roja a la izquierda, verde a la derecha) ----------
export function kisten(p, x, z) { const g = G(p, x, 0, z); const wd = mat(0xffffff, { map: rep(noiseTex('#a87a4a', ['#8a603a', '#c08a5a'], 900, 3, 1), 1, 1), roughness: .8 }); const K = [];
  for (const [i, col] of [[0, RED], [1, GRN]]) { const k = G(g, i ? 3.2 : -3.2, 0, 0); box(5, 2.6, 3.6, wd, .1, k, 0, 2.3, 0); for (const s of [-1, 1]) for (const q of [-1, 1]) box(.4, 1.2, .4, wd, .05, k, s * 2.2, .6, q * 1.5);
    const band = box(5.06, .5, 3.66, mat(col, { roughness: .4 }), .03, k, 0, 2.9, 0); for (let n = 0; n < 12; n++) { const b = sphere(.55, kugelMat(col), k, -1.7 + (n % 4) * 1.15, 3.7 + Math.floor(n / 8) * .5, -1 + Math.floor(n / 4) % 2 * 1.3 + (n >= 8 ? .6 : 0), 12, 10); b.castShadow = true; } K.push(k); }
  return { g, K }; }

// ---------- belén vacío (Krippe): establo de madera abierto por delante, paja, pesebre, farolillo ----------
export function krippe(p, x, z, ry = 0) { const g = G(p, x, 0, z); g.rotation.y = ry; const wd = mat(0xffffff, { map: rep(noiseTex('#7a5232', ['#6a4428', '#8a6040', '#5a3a20'], 1200, 3, 1), 2, 2), roughness: .9 });
  const straw = mat(0xffffff, { map: rep(noiseTex('#d8b860', ['#c8a040', '#e8cc78', '#b89038'], 2400, 2, 1), 3, 3), roughness: 1 });
  plane(16, 11, straw, g, 0, .08, 0); box(16, 9, .5, wd, .05, g, 0, 4.5, -5.5); for (const s of [-1, 1]) box(.5, 9, 11, wd, .05, g, s * 8, 4.5, 0);
  for (const s of [-1, 1]) cyl(.35, .4, 10, wd, 8, g, s * 7.6, 5, 5.2); const rf = G(g, 0, 9.8, 0); for (const s of [-1, 1]) { const r = box(9.6, .5, 13, wd, .05, rf, s * 4.2, 1.6, 0); r.rotation.z = s * -.42; const sn = box(9.4, .5, 12.8, SNOW, .2, rf, s * 4.3, 2.05, 0); sn.rotation.z = s * -.42; }
  const tri = new THREE.Shape([new THREE.Vector2(-8, 0), new THREE.Vector2(8, 0), new THREE.Vector2(0, 3.6)]); const tm = new THREE.Mesh(new THREE.ShapeGeometry(tri), wd); tm.position.set(0, 9.6, -5.4); g.add(tm);
  const crib = G(g, 2.2, 0, -1.6); for (const s of [-1, 1]) { const l = box(.25, 2.6, .25, wd, .02, crib, s * 1.4, 1.1, .8); l.rotation.x = .35; const l2 = box(.25, 2.6, .25, wd, .02, crib, s * 1.4, 1.1, -.8); l2.rotation.x = -.35; } box(3.4, 1, 1.8, wd, .1, crib, 0, 2.1, 0); box(3, .5, 1.5, straw, .1, crib, 0, 2.6, 0);
  for (let i = 0; i < 4; i++) { const b = cyl(1.1, 1.1, 2.2, straw, 12, g, -5.6 + (i % 2) * 2.4, 1.1 + Math.floor(i / 2) * 2.2, -3.8); b.rotation.z = PI / 2; }
  const lamp = G(g, -6.4, 7.2, 3.8); box(.8, 1.2, .8, mat(0x1a1a1e, { metalness: .6 }), .05, lamp, 0, 0, 0); const lb = box(.6, .9, .6, lit(0xffb85a, 1.8), .05, lamp, 0, 0, 0);
  const star = sphere(.7, lit(0xffe070, 2), g, 0, 13.6, 0, 10, 8); star.scale.set(1, 1, .3);
  return { g: shade(g), straw, lamp }; }

// ---------- puestos del mercadillo ----------
function huette(p, x, z, ry, col, sign, fn) { const g = G(p, x, 0, z); g.rotation.y = ry; const wd = mat(0xffffff, { map: rep(noiseTex('#8a5a32', ['#7a4a26', '#9a6a3e'], 900, 3, 1), 2, 1), roughness: .85 });
  box(11, 7, 6, wd, .1, g, 0, 3.5, -1); box(11.2, 3, 6.2, mat(0x3a2a1a), .05, g, 0, 1.5, -1); box(11, .5, 2.4, mat(0x6a4020), .05, g, 0, 3.6, 2.6);
  const rf = G(g, 0, 7, -1); for (const s of [-1, 1]) { const r = box(6.6, .4, 8, wd, .05, rf, s * 3, 1.2, 0); r.rotation.z = s * -.4; const sn = box(6.6, .45, 8, SNOW, .15, rf, s * 3, 1.55, 0); sn.rotation.z = s * -.4; }
  for (let i = 0; i < 12; i++) sphere(.16, lit([0xffd890, 0xff6a5a, 0x8affa0][i % 3], 2), g, -5 + i * .9, 6.8 - Math.sin(i / 11 * PI) * .5, 2.1, 6, 5);
  const s = label(9, 1.8, 720, 144, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffd23f'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); txt(c, sign, w / 2, h / 2 + 4, sign.length > 14 ? 64 : 80, '#ffffff', '#3a1a0a', 8); }); s.position.set(0, 8.9, 2.4); g.add(s);
  if (fn) fn(g); return g; }
export function gluehweinStand(p, x, z, ry) { return huette(p, x, z, ry, '#8a1a2a', 'FRÖHLICH & TÖCHTER', g => {
  for (let i = 0; i < 6; i++) { const t = cyl(.35, .3, .7, mat([0xd8202a, 0xffffff, 0x2a6ad8][i % 3], { roughness: .3 }), 12, g, -3 + i * 1.2, 4.2, 2.6); }
  const pot = cyl(1.2, 1.1, 1.6, mat(0x8a8e96, { metalness: .8, roughness: .3 }), 16, g, 3.6, 4.6, 1.2); cyl(1.05, 1.05, .1, mat(0x5a0a14, { roughness: .1 }), 16, g, 3.6, 5.35, 1.2);
  const karte = label(3.2, 4, 320, 400, (c, w, h) => { c.fillStyle = '#1a1a1a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8b040'; c.lineWidth = 6; c.strokeRect(6, 6, w - 12, h - 12); txt(c, 'GLÜHWEINKARTE', w / 2, 44, 30, '#ffd23f');
    [['Glühwein', '3,50 €'], ['Kinderpunsch', '2,50 €'], ['Lebkuchenherz', '2 €'], ['Feuerzangenbowle', '5 €']].forEach(([a, b], i) => { c.font = '700 24px Cap, sans-serif'; c.textAlign = 'left'; c.fillStyle = '#ffffff'; c.fillText(a, 24, 110 + i * 58); c.textAlign = 'right'; c.fillStyle = '#ffd23f'; c.fillText(b, w - 24, 110 + i * 58); });
    txt(c, 'NICHT FÜR KINDER', w / 2, h - 50, 30, '#ff5a5a'); }); karte.position.set(-5.9, 5.4, 2.2); karte.rotation.y = .3; g.add(karte); g.KARTE = karte; }); }
export function lebkuchenStand(p, x, z, ry) { return huette(p, x, z, ry, '#6a3a1a', 'LEBKUCHEN', g => { for (let i = 0; i < 7; i++) { const h = lebkuchenherz(g); h.position.set(-4 + i * 1.3, 5.6 - (i % 2) * .4, 2.1); } }); }
export function lebkuchenherz(p, s = 1) { const g = G(p); g.scale.setScalar(s); const sh = new THREE.Shape(); sh.moveTo(0, -.6); sh.bezierCurveTo(-1.1, .1, -.6, .9, 0, .4); sh.bezierCurveTo(.6, .9, 1.1, .1, 0, -.6);
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .18, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 2 }), mat(0x9a5a2a, { roughness: .7 })); g.add(m);
  const t = label(.9, .4, 120, 54, (c, w, h) => { c.clearRect(0, 0, w, h); txt(c, '♥', w / 2, h / 2, 40, '#ffffff'); }); t.material.transparent = true; t.position.set(0, .15, .26); g.add(t); const st = new THREE.Mesh(new THREE.TorusGeometry(.5, .03, 4, 16, PI), mat(0xd8202a)); st.position.set(0, .45, .1); g.add(st); return g; }

// ---------- semáforo (para «bei Rot rübergegangen») ----------
export function ampel(p, x, z, ry = 0) { const g = G(p, x, 0, z); g.rotation.y = ry; const k = mat(0x2a2a30, { metalness: .5, roughness: .5 }); cyl(.2, .2, 9, k, 8, g, 0, 4.5, 0); box(1.3, 3.6, 1.0, k, .2, g, 0, 9, 0);
  const L = [lit(0xff1a1a, 2.6), lit(0xffb020, .1), lit(0x30ff60, .1)]; L.forEach((m, i) => { const l = cyl(.44, .44, .2, m, 16, g, 0, 10.15 - i * 1.15, .52); l.rotation.x = PI / 2; const vs = box(1.0, .14, .5, k, .02, g, 0, 10.6 - i * 1.15, .7); });
  g.set = s => { L[0].emissiveIntensity = s === 'r' ? 2.6 : .08; L[1].emissiveIntensity = s === 'y' ? 2.6 : .08; L[2].emissiveIntensity = s === 'g' ? 2.6 : .08; }; return g; }

// ---------- rentier gordo con nariz roja ----------
export function rentier(p, fat = 1.4) { const g = G(p); const fur = mat(0x8a5a32, { roughness: .95 }), fur2 = mat(0xe8d8c0, { roughness: 1 }), ant = mat(0xd8c49a, { roughness: .8 });
  const b = sphere(2.2, fur, g, 0, 3.6, 0, 20, 14); b.scale.set(fat, fat * .9, 1.6); sphere(1.4, fur2, g, 0, 3.2, 1.6, 14, 10).scale.set(fat * .9, .8, .7);
  for (const s of [-1, 1]) for (const q of [-1, 1]) { cyl(.32, .26, 2.4, fur, 8, g, s * 1.2 * fat * .8, 1.2, q * 1.9); cyl(.34, .34, .3, mat(0x1a1a1a), 8, g, s * 1.2 * fat * .8, .1, q * 1.9); }
  const n = G(g, 0, 5.4, 3); const neck = cyl(.8, 1.0, 2, fur, 10, n, 0, 0, -.6); neck.rotation.x = -.6; const hd = G(n, 0, 1.2, .4); const h = sphere(1.1, fur, hd, 0, 0, 0, 16, 12); h.scale.set(.9, .9, 1.25);
  const nose = sphere(.38, lit(0xff1a1a, .6), hd, 0, -.2, 1.45, 12, 10); for (const s of [-1, 1]) { sphere(.16, mat(0x0a0a0a), hd, s * .45, .3, .9, 8, 6); const e = sphere(.3, fur, hd, s * .85, .55, -.3, 8, 6); e.scale.set(.5, 1, .3);
    const a = G(hd, s * .4, .9, -.2); for (let k = 0; k < 3; k++) { const t = cyl(.08, .12, 1.4 - k * .25, ant, 6, a, s * k * .35, .6 + k * .5, -k * .1); t.rotation.z = s * -.5 + k * s * .3; } }
  const tail = sphere(.4, fur2, g, 0, 4, -3.4, 8, 6); g.HEAD = hd; g.NOSE = nose; g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }

// ---------- tractor que tira del trineo de Papá Noel ----------
export function traktorSchlitten(p) { const g = G(p); const gr = new THREE.MeshPhysicalMaterial({ color: 0x2a8a3a, metalness: .3, roughness: .35, clearcoat: .7 }), bk = mat(0x1a1a1a, { roughness: .7 });
  const T = G(g, 0, 0, 9); box(4, 3, 7, gr, .3, T, 0, 3.4, 0); box(3.6, 4, 3.4, gr, .2, T, 0, 6.2, -2); box(3.2, 3, 3, new THREE.MeshPhysicalMaterial({ color: 0x9ad8ff, roughness: .05, transparent: true, opacity: .5 }), .1, T, 0, 6.6, -2); cyl(.25, .25, 3, bk, 8, T, -1.2, 6.5, 2);
  for (const s of [-1, 1]) { const w = cyl(2.4, 2.4, 1.4, bk, 18, T, s * 2.6, 2.4, -2); w.rotation.z = PI / 2; const w2 = cyl(1.4, 1.4, 1, bk, 14, T, s * 2.4, 1.4, 2.6); w2.rotation.z = PI / 2; cyl(1, 1, 1.45, mat(0xffd23f), 12, T, s * 2.6, 2.4, -2).rotation.z = PI / 2; }
  const S = G(g, 0, 0, -2); const red = new THREE.MeshPhysicalMaterial({ color: 0xb8101a, metalness: .3, roughness: .3, clearcoat: 1 }), gold = mat(0xf2c030, { metalness: .9, roughness: .2 });
  box(5, 2.6, 8, red, .5, S, 0, 2.6, 0); box(5, 3.6, 1.2, red, .4, S, 0, 4.6, -3.6); box(5.2, .3, 8.2, gold, .05, S, 0, 3.95, 0);
  for (const s of [-1, 1]) { const ru = new THREE.Mesh(new THREE.TorusGeometry(1.4, .18, 6, 16, PI * .7), gold); ru.position.set(s * 2.2, 1.4, 3.4); ru.rotation.y = PI / 2; S.add(ru); box(.3, .3, 8.4, gold, .05, S, s * 2.2, .3, 0); }
  for (let i = 0; i < 6; i++) { const b = box(1.4 + (i % 2) * .5, 1.4, 1.4, GIFTM[i], .1, S, -1.4 + (i % 3) * 1.4, 4.6 + Math.floor(i / 3) * 1.4, -1.6 + (i % 2)); }
  const rope = cyl(.08, .08, 4.4, mat(0xc8a878), 6, g, 0, 2, 4.8); rope.rotation.x = PI / 2; return shade(g); }
// trineo de caballos «DANKE»
export function pferdeSchlitten(p) { const g = G(p); const wd = new THREE.MeshPhysicalMaterial({ color: 0x1a3a8a, roughness: .35, clearcoat: .8 }), gold = mat(0xf2c030, { metalness: .9, roughness: .2 });
  box(5, 2.4, 7, wd, .4, g, 0, 2.4, 0); box(5, 3.4, 1, wd, .4, g, 0, 4.2, -3.2); for (const s of [-1, 1]) { box(.3, .3, 8, gold, .05, g, s * 2.1, .3, 0); const c = new THREE.Mesh(new THREE.TorusGeometry(1.2, .16, 6, 14, PI * .6), gold); c.position.set(s * 2.1, 1.3, 3.6); c.rotation.y = PI / 2; g.add(c); }
  const nm = label(4.6, 1.2, 460, 120, (c, w, h) => { c.fillStyle = '#1a3a8a'; c.fillRect(0, 0, w, h); txt(c, 'DANKE', w / 2, h / 2 + 3, 86, '#ffd23f', '#3a2400', 6); }); nm.position.set(0, 2.4, 3.52); g.add(nm);
  const hz = G(g, 0, 0, 9); const hf = mat(0xf4f0e8, { roughness: .9 }); const hb = sphere(1.8, hf, hz, 0, 4, 0, 16, 12); hb.scale.set(.8, .8, 1.7); for (const s of [-1, 1]) for (const q of [-1, 1]) cyl(.3, .25, 3.4, hf, 8, hz, s * .8, 1.7, q * 2); const hn = cyl(.6, .8, 3, hf, 10, hz, 0, 6, 2.6); hn.rotation.x = .7; const hh = sphere(.8, hf, hz, 0, 7.2, 3.8, 12, 10); hh.scale.set(.8, .8, 1.5);
  sphere(.55, mat(0xd8202a, { roughness: .5 }), hz, 0, 5.4, 2.6, 8, 6); return shade(g); }

// ---------- cohete de Jonte: papel de regalo, latas de galletas y calcetines; dos mechas (verde y roja) ----------
export function rakete(p) { const g = G(p); const B = G(g); const m1 = GIFTM[0], m2 = GIFTM[1], m3 = GIFTM[3];
  cyl(1.5, 1.5, 3, m1, 18, B, 0, 3, 0); cyl(1.5, 1.5, 3, m2, 18, B, 0, 6, 0); cyl(1.5, 1.5, 2.4, m3, 18, B, 0, 8.7, 0);
  const tin = mat(0x2a4ad8, { metalness: .7, roughness: .25 }); cyl(1.56, 1.56, .5, tin, 18, B, 0, 4.6, 0); cyl(1.56, 1.56, .5, mat(0xd8202a, { metalness: .7, roughness: .25 }), 18, B, 0, 7.4, 0);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(1.5, 3.4, 18), mat(0xf4f4f4, { map: rep(canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#f4f4f4'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8202a'; for (let i = 0; i < 4; i++) c.fillRect(0, i * 16, w, 8); }), 1, 2), roughness: .8 })); nose.position.y = 11.6; B.add(nose);
  for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283; const f = G(B, Math.cos(a) * 1.5, 1.6, Math.sin(a) * 1.5); f.rotation.y = -a; const so = box(1.6, 2.6, .4, mat([0xffd23f, 0x2ab86a, 0xff6aa0, 0x8a5aff][i], { map: rep(canvasTex(32, 32, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.25)'; for (let k = 0; k < 4; k++) c.fillRect(0, k * 8, w, 3); }), 1, 2), roughness: 1 }), .2, f, .7, 0, 0); so.rotation.z = -.2; sphere(.5, so.material, f, 1.2, -1.2, 0, 8, 6).scale.set(1.2, .7, .6); }
  cyl(1.1, 1.4, 1.2, mat(0x2a2a2a, { metalness: .6 }), 14, B, 0, .6, 0);
  const cords = {}; for (const [k, col, s] of [['g', GRN, -1], ['r', RED, 1]]) { const pts = [V3(s * .5, .4, 1.2), V3(s * 1.6, .25, 2.4), V3(s * 2.3, .15, 3.6), V3(s * 2.6, .1, 4.8)]; const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, .14, 6), mat(col, { roughness: .6 })); B.add(tube); cords[k] = tube; }
  g.B = B; g.cords = cords; g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }

// ---------- fábrica de fuegos artificiales: nave de ladrillo con portón abierto y cajas apiladas hasta el techo ----------
export function feuerwerksfabrik(p, x, z, ry, M) { const g = G(p, x, 0, z); g.rotation.y = ry; const br = M.brick[1];
  box(40, 22, 26, br, 0, g, 0, 11, -13); const rf = new THREE.Mesh(new THREE.CylinderGeometry(.01, 24, 8, 4, 1), M.roof); rf.rotation.y = PI / 4; rf.scale.set(1.2, 1, .8); rf.position.set(0, 26, -13); g.add(rf);
  box(18, 14, .4, mat(0x2a2a30), 0, g, 0, 7, .1); // interior oscuro tras el portón
  const cr = mat(0xffffff, { map: rep(canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#c8965a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8a603a'; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4); c.fillStyle = '#d8202a'; c.font = '700 26px Cap, sans-serif'; c.textAlign = 'center'; c.fillText('RAKETEN', w / 2, h / 2 - 4); c.fillStyle = '#1a1a1a'; c.font = '700 16px Cap, sans-serif'; c.fillText('⚠ EXPLOSIV', w / 2, h / 2 + 22); }), 1, 1), roughness: .9 });
  const CR = G(g, 0, 0, 1); for (let y = 0; y < 6; y++) for (let x2 = 0; x2 < 4; x2++) { const b = box(4, 2.2, 3, cr, .05, CR, -6 + x2 * 4.1, 1.1 + y * 2.25, -1 - (y % 2) * .3); b.rotation.y = (x2 + y) % 3 === 0 ? .06 : -.03; }
  const s = label(26, 4, 1300, 200, (c, w, h) => { c.fillStyle = '#1a1a2a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ff7a1a'; c.lineWidth = 10; c.strokeRect(8, 8, w - 16, h - 16); txt(c, '★ FEUERWERKSFABRIK ★', w / 2, h / 2 + 6, 120, '#ffd23f', '#5a1a00', 10); }); s.position.set(0, 18, .25); g.add(s);
  const sold = label(14, 3, 700, 150, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); txt(c, 'SEIT 4 JAHREN: 0 VERKAUFT', w / 2, h / 2 + 4, 62, '#d8202a'); }); sold.position.set(0, 15, .3); g.add(sold); g.SOLD = sold;
  return { g: shade(g), CR }; }

// ---------- RODELBERG ----------
// colina larga que baja hacia +z; la cima y la Schanze en (0, 44, -60); los 31 escalones de hielo suben por el lado izquierdo (x −14);
// el montón de nieve al pie (0, 0, 52); cartel RODELN VERBOTEN en (16, 0, 44). La gente mira desde abajo (z 40..80).
export function rodelberg(scene, X, M) { const g = G(scene, X); plane(2400, 2400, SNOWB, g, 0, -.04, 0);
  const prof = []; for (let i = 0; i <= 40; i++) { const t = i / 40, z = -110 + t * 160, y = 44 * Math.pow(Math.cos(Math.min(1, Math.max(0, (z + 60) / 110)) * PI / 2), 1.6) * (z < -60 ? Math.max(0, 1 - (-60 - z) / 50) : 1); prof.push([z, y]); }
  const hgt = z => { for (let i = 1; i < prof.length; i++) if (z <= prof[i][0]) { const [z0, y0] = prof[i - 1], [z1, y1] = prof[i]; return y0 + (y1 - y0) * (z - z0) / (z1 - z0); } return 0; };
  const geo = new THREE.PlaneGeometry(90, 160, 30, 80); geo.rotateX(-PI / 2); const pa = geo.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), z = pa.getZ(i) - 30; const e = Math.max(0, 1 - Math.pow(Math.abs(x) / 45, 4)); pa.setZ(i, z); pa.setY(i, hgt(z) * e + Math.sin(x * .3 + z * .2) * .25); } geo.computeVertexNormals();
  const hill = new THREE.Mesh(geo, mat(0xffffff, { map: rep(snowT(), 20, 30), roughness: .9 })); hill.receiveShadow = true; g.add(hill);
  // pista de trineo pisada (más gris) en el centro
  const tr = new THREE.PlaneGeometry(10, 150, 4, 70); tr.rotateX(-PI / 2); const ta = tr.attributes.position; for (let i = 0; i < ta.count; i++) { const z = ta.getZ(i) - 25; ta.setZ(i, z); ta.setY(i, hgt(z) + .08); } tr.computeVertexNormals(); const trk = new THREE.Mesh(tr, mat(0xdfe6f0, { roughness: .6 })); trk.receiveShadow = true; g.add(trk);
  // Schanze (rampa de madera con nieve) arriba
  const SCH = G(g, 0, hgt(-58), -58); const wd = mat(0x7a5232, { roughness: .85 }); const ramp = box(10, 1.2, 14, wd, .1, SCH, 0, 2, 2); ramp.rotation.x = .28; const rs = box(9.6, .3, 13.6, SNOW, .1, SCH, 0, 2.7, 2); rs.rotation.x = .28;
  for (const s of [-1, 1]) { box(.6, 6, .6, wd, .05, SCH, s * 4.6, 1.6, -4); box(.6, 4, .6, wd, .05, SCH, s * 4.6, 1, 6); } box(12, 1, 6, wd, .05, SCH, 0, 3.6, -7);
  const fl = G(SCH, 5.2, 4, -7); cyl(.12, .12, 8, mat(0xd8d8d8, { metalness: .6 }), 6, fl, 0, 4, 0); const flag = box(3, 2, .1, mat(0xd8202a), .02, fl, 1.6, 7, 0);
  // 31 escalones de hielo por el lado izquierdo, desde z 30 hasta la cima
  const STEPS = []; for (let i = 0; i < 31; i++) { const t = i / 30, z = 30 - t * 86, y = hgt(z); const st = box(4.6, .7, 2.6, ICE, .12, g, -14, y + .2, z); st.castShadow = true; STEPS.push(new THREE.Vector3(X - 14, y + .55, z)); }
  for (let i = 0; i < 31; i += 2) { const p = STEPS[i]; cyl(.1, .1, 3, mat(0xc8a878), 6, g, -16.6, p.y + 1.4, p.z); } { const rope = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(STEPS.map(p => V3(-16.6, p.y + 2.8, p.z))), 60, .08, 5), mat(0xc8a878)); g.add(rope); }
  const nums = [1, 11, 31].map(n => { const p = STEPS[n - 1]; const l = label(2, 1.2, 160, 96, (c, w, h) => { c.fillStyle = '#2a6ad8'; c.fillRect(0, 0, w, h); txt(c, String(n), w / 2, h / 2 + 3, 70, '#ffffff'); }); l.position.set(-11.4, p.y + 1, p.z + 1.3); l.rotation.y = -.3; g.add(l); return l; });
  // carámbanos colgando de la Schanze
  const ICI = []; for (let k = 0; k < 9; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.22, 1.8, 6), ICE); c.rotation.x = PI; c.position.set(-4 + k, 1.4, 9); SCH.add(c); ICI.push(c); }
  // montón de nieve al pie
  const PILE = G(g, 0, 0, 52); { const s1 = sphere(7, SNOW, PILE, 0, 0, 0, 24, 14); s1.scale.set(1, .55, .9); const s2 = sphere(4.4, SNOW, PILE, 3, 1.2, -2, 18, 12); s2.scale.set(1, .6, 1); s1.castShadow = true; }
  // cartel
  const SG_ = G(g, 16, 0, 44); for (const s of [-1, 1]) cyl(.15, .15, 7, mat(0x6a4020), 6, SG_, s * 3.2, 3.5, 0); const sgn = label(8, 3.6, 640, 288, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8202a'; c.lineWidth = 16; c.strokeRect(8, 8, w - 16, h - 16);
    c.fillStyle = '#1a1a1a'; c.beginPath(); c.moveTo(150, 190); c.lineTo(250, 150); c.lineTo(255, 165); c.lineTo(155, 205); c.fill(); c.beginPath(); c.arc(200, 140, 18, 0, 7); c.fill(); c.strokeStyle = '#d8202a'; c.lineWidth = 14; c.beginPath(); c.arc(200, 170, 70, 0, 7); c.moveTo(150, 120); c.lineTo(250, 220); c.stroke();
    txt(c, 'RODELN', 450, 110, 72, '#1a1a1a'); txt(c, 'VERBOTEN', 450, 190, 72, '#d8202a'); }); sgn.position.set(0, 5.4, .1); SG_.add(sgn);
  // bosque y pueblo detrás
  for (let i = 0; i < 70; i++) { const a = i / 70 * 6.283, d = 70 + (i * 37) % 60; const x = Math.cos(a) * d, z = Math.sin(a) * d - 30; if (Math.abs(x) < 60 && z > -110 && z < 100) continue; tanne(g, x, z, 1.3 + (i % 4) * .3, i); }
  for (let i = 0; i < 16; i++) tanne(g, -40 + (i % 8) * 11, -100 - Math.floor(i / 8) * 12, 1.6 + (i % 3) * .3, 100 + i);
  for (let q = 0; q < 14; q++) { const x = -110 + q * 17; giebelHaus(g, x, 130 + (q % 3) * 8, 15, 2 + q % 2, q % 2 ? 'curve' : 'step', q, PI, M); }
  for (let q = 0; q < 10; q++) giebelHaus(g, (q < 5 ? -1 : 1) * (70 + (q % 5) * 2), 40 + (q % 5) * 18, 14, 2, q % 2 ? 'step' : 'curve', q + 3, q < 5 ? PI / 2 : -PI / 2, M);
  return { g: shade(g), hgt, STEPS, PILE, SCH, ICI, sign: SG_, nums, trk }; }

// ---------- atrezo ----------
export function kugel(p, col = GRN, s = 1) { const g = G(p); g.scale.setScalar(s); const m = sphere(.62, kugelMat(col), g, 0, 0, 0, 18, 14); m.castShadow = true; cyl(.18, .18, .25, mat(0xd8c070, { metalness: .9, roughness: .25 }), 8, g, 0, .66, 0); const h = new THREE.Mesh(new THREE.TorusGeometry(.12, .03, 4, 10), mat(0xd8c070, { metalness: .9 })); h.position.y = .86; g.add(h); g.M = m; return g; }
export function geschenk(p, i = 0, s = 1, open = 0) { const g = G(p); g.scale.setScalar(s); const m = GIFTM[i % GIFTM.length]; box(2, 1.6, 2, m, .05, g, 0, .8, 0); box(2.04, 1.62, .3, mat(0xffd23f, { roughness: .4 }), 0, g, 0, .8, 0); box(.3, 1.62, 2.04, mat(0xffd23f, { roughness: .4 }), 0, g, 0, .8, 0);
  const lid = G(g, 0, 1.6, -1); box(2.15, .4, 2.15, m, .05, lid, 0, .2, 1); for (const s2 of [-1, 1]) { const b = sphere(.35, mat(0xffd23f), lid, s2 * .3, .55, 1, 8, 6); b.scale.set(1.2, .6, .6); } lid.rotation.x = -open * 1.9; g.LID = lid; return g; }
export function socken(p, col = 0xd8202a) { const g = G(p); const m = mat(0xffffff, { map: rep(canvasTex(32, 32, (c, w, h) => { c.fillStyle = '#' + col.toString(16).padStart(6, '0'); c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; for (let k = 0; k < 4; k++) c.fillRect(0, k * 8, w, 3); }), 1, 1), roughness: 1 });
  box(.8, 2, .5, m, .2, g, 0, 1, 0); box(.8, .6, 1.4, m, .25, g, 0, .1, .45); box(.84, .4, .54, mat(0xffffff), .1, g, 0, 1.9, 0); return g; }
export function wunschzettel(p, front = 'URLAUB') { const g = G(p); const t = label(2.6, 3.4, 260, 340, (c, w, h) => { c.fillStyle = '#4a9a3a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a6a2a'; c.lineWidth = 3; for (let y = 60; y < h; y += 34) { c.beginPath(); c.moveTo(14, y); c.lineTo(w - 14, y); c.stroke(); }
  txt(c, 'Wunschzettel', w / 2, 30, 26, '#a8502a'); txt(c, front, w / 2, h / 2 + 20, 56, '#a8502a'); }); g.add(t); t.material.side = THREE.DoubleSide; return g; }
export function keksdose(p) { const g = G(p); cyl(1.2, 1.2, 1.2, mat(0x2a4ad8, { metalness: .7, roughness: .25 }), 20, g, 0, .6, 0); cyl(1.25, 1.25, .3, mat(0xd8202a, { metalness: .7, roughness: .25 }), 20, g, 0, 1.3, 0); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; sphere(.18, mat(0xffffff), g, Math.cos(a) * 1.2, .6, Math.sin(a) * 1.2, 6, 4); } return g; }
export function schlitten(p, col = 0xb8101a) { const g = G(p); const wd = mat(0xb07a4a, { roughness: .7 }), mt = mat(col, { metalness: .5, roughness: .3 });
  for (let k = 0; k < 5; k++) box(2.4, .2, .5, wd, .05, g, 0, 1.2, -1.6 + k * .7); for (const s of [-1, 1]) { box(.2, .2, 4.2, mt, .05, g, s * 1.1, .2, 0); const c = new THREE.Mesh(new THREE.TorusGeometry(.6, .1, 6, 12, PI * .6), mt); c.position.set(s * 1.1, .7, 2); c.rotation.y = PI / 2; g.add(c); for (const q of [-1, 1]) box(.15, .9, .15, mt, 0, g, s * 1.1, .7, q * 1.3); } return g; }
export function eiszapfen(p, s = 1) { const c = new THREE.Mesh(new THREE.ConeGeometry(.3 * s, 2.2 * s, 7), ICE); c.rotation.x = PI; c.castShadow = true; const g = G(p); g.add(c); return g; }
export function radio(p) { const g = G(p); box(3.2, 2, 1.2, mat(0x8a5a32, { roughness: .5 }), .3, g, 0, 1, 0); const sp = cyl(.7, .7, .1, mat(0xd8c8a8, { roughness: 1 }), 16, g, -.6, 1, .62); sp.rotation.x = PI / 2; cyl(.2, .2, .2, mat(0xd8b040, { metalness: .8 }), 10, g, .9, 1.3, .62).rotation.x = PI / 2; cyl(.2, .2, .2, mat(0xd8b040, { metalness: .8 }), 10, g, .9, .6, .62).rotation.x = PI / 2;
  const n = label(1, .5, 100, 50, (c, w, h) => { c.fillStyle = '#ffe8a0'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8202a'; c.fillRect(48, 4, 4, h - 8); }); n.position.set(.4, 1.6, .62); g.add(n); const an = cyl(.04, .04, 2.6, mat(0xd8d8d8, { metalness: .8 }), 6, g, 1.2, 2.6, 0); an.rotation.z = -.4; return g; }
// calendario de Adviento grande (24 puertas) con «Immer noch» detrás de cada una
export function adventskalender(p, open = 24) { const g = G(p); const t = label(7, 5.4, 560, 432, (c, w, h) => { c.fillStyle = '#8a1a2a'; c.fillRect(0, 0, w, h); txt(c, 'ADVENTSKALENDER', w / 2, 30, 34, '#ffd23f');
  for (let r = 0; r < 4; r++) for (let q = 0; q < 6; q++) { const n = r * 6 + q + 1, x = 14 + q * 89, y = 60 + r * 90; c.fillStyle = n <= open ? '#fff8e8' : '#c83a4a'; c.fillRect(x, y, 82, 82); c.strokeStyle = '#ffd23f'; c.lineWidth = 3; c.strokeRect(x, y, 82, 82);
    if (n <= open) { c.fillStyle = '#2a4a8a'; c.font = 'italic 700 18px sans-serif'; c.textAlign = 'center'; c.fillText('Immer', x + 41, y + 38); c.fillText('noch', x + 41, y + 60); } else txt(c, String(n), x + 41, y + 44, 34, '#ffd23f'); } }); g.add(t); return g; }
// estrella fugaz/chispas del cohete y fuegos artificiales: los hace main con partículas
export { V3 };
