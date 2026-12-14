// KLATSCHEN — escenarios y atrezo propios: pasillo de arriba con la puerta de Mama & Papa, detector de aplausos de farola,
// cartel KLATSCHEN VERBOTEN, cartel VERMISST de Bäcker Udo, carteles de boda/concierto, linterna, lavadero sin lavadora.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { FONT } from './props.js';

const PI = Math.PI;
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const rep = (t, a, b) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); return t; };
export const shade = g => { g.traverse(o => { if (o.isMesh && !(o.material && o.material.transparent)) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
export const glowM = (col, k = 1.6) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k, roughness: .5 });
const plankT = (a = '#a8784a', b = '#8a5a32') => canvasTex(256, 256, (c, w, h) => { const r = RNG(4); for (let y = 0; y < h; y += 32) { c.fillStyle = r() > .5 ? a : b; c.fillRect(0, y, w, 32); c.globalAlpha = .18; for (let k = 0; k < 14; k++) { c.fillStyle = r() > .5 ? '#000' : '#fff'; c.fillRect(r() * w, y + r() * 30, 30 + r() * 60, 2); } c.globalAlpha = 1; c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, y + 30, w, 2); } });
const wallp = (a, b, n = 32) => canvasTex(256, 256, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let x = 0; x < w; x += n) { c.globalAlpha = .5; c.fillRect(x, 0, n * .35, h); } c.globalAlpha = 1; });
const runner = () => canvasTex(64, 256, (c, w, h) => { c.fillStyle = '#8a1a24'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8c060'; c.lineWidth = 4; c.strokeRect(5, 5, w - 10, h - 10); c.fillStyle = '#1a3a6a'; for (let y = 24; y < h; y += 40) { c.beginPath(); c.arc(w / 2, y, 10, 0, 7); c.fill(); } });
function frame(parent, x, y, z, ry, w, h, draw) { const f = G(parent, x, y, z); f.rotation.y = ry; box(w + .5, h + .5, .25, mat(0x6a4224, { roughness: .5 }), .05, f, 0, 0, 0); const p = textPlane(w, h, Math.round(w * 40), Math.round(h * 40), draw); p.position.z = .14; f.add(p); return f; }

// ---------- pasillo de arriba (X): corredor a lo largo de -z; la puerta de MAMA & PAPA al fondo (z = -30, mira a +z),
// alfombra roja, cuadros, aplique, la escalera llega por el lado izquierdo en z = 6. Ancho x ∈ [-6, 6], alto 14.
export function flur(scene, X) { const g = G(scene, X); const Hh = 14, Dd = 44;
  const wall = mat(0xffffff, { map: rep(wallp('#3a5a6a', '#34525f', 28), 6, 2), roughness: .9 }), wd = mat(0xffffff, { map: rep(plankT('#8a5a32', '#7a4a28'), 2, 6), roughness: .6 });
  box(12, .4, Dd, wd, 0, g, 0, -.2, -8); for (const s of [-1, 1]) box(.4, Hh, Dd, wall, 0, g, s * 6, Hh / 2, -8); box(12, .4, Dd, mat(0xe8e0d0), 0, g, 0, Hh + .2, -8);
  box(12, Hh, .4, wall, 0, g, 0, Hh / 2, -30.2); box(12, Hh, .4, wall, 0, g, 0, Hh / 2, 14);
  // zócalo
  for (const s of [-1, 1]) box(.2, 1.2, Dd, mat(0xf4ece0), .02, g, s * 5.85, .6, -8);
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 36), mat(0xffffff, { map: runner(), roughness: 1 })); rug.rotation.x = -PI / 2; rug.position.set(0, .03, -10); rug.material.map.repeat.set(1, 3); rug.material.map.wrapT = THREE.RepeatWrapping; g.add(rug);
  // puerta de los padres: marco, hoja (pivote DOOR), rendija de luz debajo, cartel
  const fr = mat(0xf4f0e8, { roughness: .5 }); for (const s of [-1, 1]) box(.6, 10, .6, fr, .05, g, s * 3.3, 5, -29.8); box(7.2, .6, .6, fr, .05, g, 0, 10.2, -29.8);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(6, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.9, 1.3), toneMapped: false })); glow.position.set(0, 5, -29.95); g.add(glow);
  const DOOR = G(g, -3, 0, -29.7); const leaf = box(6, 9.9, .35, mat(0xf8f6f0, { roughness: .45 }), .05, DOOR, 3, 4.95, 0);
  for (const yy of [2.6, 7.2]) box(4.4, 3.4, .08, mat(0xe8e4dc, { roughness: .5 }), .05, DOOR, 3, yy, .2);
  const knob = G(DOOR, 5.4, 4.6, .3); sphere(.28, mat(0xd9a531, { metalness: .85, roughness: .25 }), knob, 0, 0, 0, 10, 8); const handle = box(.9, .18, .18, mat(0xd9a531, { metalness: .85, roughness: .25 }), .06, knob, -.35, 0, .18);
  const sign = textPlane(3.6, 2.2, 216, 132, (c, w, h) => { c.fillStyle = '#fff6e8'; c.beginPath(); c.roundRect(4, 4, w - 8, h - 8, 18); c.fill(); c.strokeStyle = '#d8323a'; c.lineWidth = 8; c.stroke(); c.fillStyle = '#d8323a'; c.font = `700 40px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('MAMA', w / 2, 40); c.fillText('& PAPA', w / 2, 88); c.fillStyle = '#ff6a8a'; c.beginPath(); const x = w - 28, y = 26; c.moveTo(x, y + 8); c.bezierCurveTo(x - 16, y - 4, x - 8, y - 16, x, y - 6); c.bezierCurveTo(x + 8, y - 16, x + 16, y - 4, x, y + 8); c.fill(); });
  sign.position.set(3, 7.9, .3); DOOR.add(sign);
  const under = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshBasicMaterial({ color: 0xffc070, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending })); under.rotation.x = -PI / 2; under.position.set(0, .05, -28.4); g.add(under);
  const doorL = new THREE.PointLight(0xffb870, 0, 18, 1.6); doorL.position.set(0, 1, -27.6); g.add(doorL);
  // cuadros (familia, paisaje, corazón) que tiemblan con los golpes
  const PICS = [frame(g, -5.7, 7.5, -8, PI / 2, 3, 3.6, (c, w, h) => { c.fillStyle = '#8ad0f0'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a8a3a'; c.fillRect(0, h * .7, w, h * .3); for (const [x, col] of [[.3, '#d8323a'], [.5, '#2a6ad8'], [.7, '#ffd23f']]) { c.fillStyle = '#f4d0b0'; c.fillRect(w * x - 10, h * .4, 20, 20); c.fillStyle = col; c.fillRect(w * x - 12, h * .5, 24, 30); } }),
    frame(g, 5.7, 7.8, -14, -PI / 2, 4, 3, (c, w, h) => { c.fillStyle = '#f0a868'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffe8a0'; c.beginPath(); c.arc(w * .7, h * .35, 20, 0, 7); c.fill(); c.fillStyle = '#4a3a6a'; c.beginPath(); c.moveTo(0, h); c.lineTo(w * .35, h * .4); c.lineTo(w * .7, h); c.fill(); }),
    frame(g, -5.7, 7.2, -20, PI / 2, 2.6, 2.6, (c, w, h) => { c.fillStyle = '#fff4f0'; c.fillRect(0, 0, w, h); c.fillStyle = '#e84a6a'; c.beginPath(); c.moveTo(w / 2, h * .8); c.bezierCurveTo(-10, h * .3, w * .3, 0, w / 2, h * .3); c.bezierCurveTo(w * .7, 0, w + 10, h * .3, w / 2, h * .8); c.fill(); }),
    frame(g, 5.7, 7, -2, -PI / 2, 3, 4, (c, w, h) => { c.fillStyle = '#2a3a2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4f0e0'; c.font = `700 22px ${FONT}`; c.textAlign = 'center'; c.fillText('ZUHAUSE', w / 2, h / 2 - 10); c.fillText('IST', w / 2, h / 2 + 18); c.fillText('LIEBE', w / 2, h / 2 + 46); })];
  // aplique / lámpara colgante que se balancea
  const LAMP = G(g, 0, Hh, -16); cyl(.05, .05, 3, mat(0x1a1a1a), 4, LAMP, 0, -1.5, 0); const sh = new THREE.Mesh(new THREE.ConeGeometry(1.4, 1.2, 14, 1, true), mat(0xd8a040, { side: THREE.DoubleSide, roughness: .4, metalness: .4 })); sh.position.y = -3.4; LAMP.add(sh); const bulb = sphere(.4, glowM(0xfff0c0, 3), LAMP, 0, -3.8, 0, 10, 8); bulb.castShadow = false;
  const LL = new THREE.PointLight(0xffe0b0, 70, 40, 1.5); LL.position.set(0, -4.4, 0); LAMP.add(LL);
  // cómoda con jarrón (vibra)
  const KOM = G(g, 4.4, 0, -22); box(2.4, 4, 5, mat(0x8a5a32, { roughness: .6 }), .1, KOM, 0, 2, 0); const VASE = G(KOM, 0, 4, 0); cyl(.5, .35, 1.6, mat(0x3a8ac8, { roughness: .2 }), 12, VASE, 0, .8, 0); for (let k = 0; k < 4; k++) sphere(.35, mat([0xff4a6a, 0xffd23f, 0xffffff, 0xff8ad0][k]), VASE, Math.cos(k * 1.6) * .4, 2 + (k % 2) * .3, Math.sin(k * 1.6) * .4, 8, 6);
  // otra puerta (la mía) a la izquierda y barandilla de la escalera
  box(.3, 9.6, 5, mat(0xe8f0f8, { roughness: .5 }), .05, g, -5.75, 4.8, 4); const mine = textPlane(2.4, 1.2, 144, 72, (c, w, h) => { c.fillStyle = '#2a8ad8'; c.beginPath(); c.roundRect(2, 2, w - 4, h - 4, 12); c.fill(); c.fillStyle = '#fff'; c.font = `700 40px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('MIKA', w / 2, h / 2 + 2); }); mine.position.set(-5.5, 7.6, 4); mine.rotation.y = PI / 2; g.add(mine);
  for (let k = 0; k < 8; k++) cyl(.12, .12, 3.4, mat(0xf4f0e8), 6, g, 3.2, 1.7, 6 + k * .9); box(.4, .4, 7.6, mat(0x6a4224), .1, g, 3.2, 3.5, 9.2);
  return { g: shade(g), DOOR, leaf, knob, handle, sign, glow, under, doorL, PICS, LAMP, KOM, VASE }; }

// ---------- lavadero (X): pared de azulejos, hueco VACÍO donde iría la lavadora (contorno pintado y enchufe), barreño con tabla de lavar,
// tendedero con ropa, cesta. Centro en (0, 0, 0), pared del fondo z = -9.
export function waschkueche(scene, X) { const g = G(scene, X);
  const tile = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#d8ecec'; c.fillRect(0, 0, w, h); c.strokeStyle = '#a8c0c4'; c.lineWidth = 3; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 32); c.lineTo(w, i * 32); c.stroke(); } });
  box(30, .4, 22, mat(0xffffff, { map: rep(canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#7a8a9a'; c.fillRect(0, 0, w, h); c.fillStyle = '#6a7a8a'; c.fillRect(0, 0, 32, 32); c.fillRect(32, 32, 32, 32); }), 8, 6), roughness: .5 }), 0, g, 0, -.2, 0);
  box(30, 16, .4, mat(0xffffff, { map: rep(tile, 6, 4), roughness: .3 }), 0, g, 0, 8, -9.2); for (const s of [-1, 1]) box(.4, 16, 22, mat(0xffffff, { map: rep(tile, 5, 4), roughness: .3 }), 0, g, s * 15, 8, 0);
  // hueco vacío con contorno de lavadora y signo
  const HOLE = textPlane(5.4, 6, 270, 300, (c, w, h) => { c.clearRect(0, 0, w, h); c.setLineDash([18, 12]); c.strokeStyle = '#d8323a'; c.lineWidth = 8; c.strokeRect(14, 14, w - 28, h - 28); c.beginPath(); c.arc(w / 2, h * .56, 70, 0, 7); c.stroke(); c.setLineDash([]); c.fillStyle = '#d8323a'; c.font = `700 44px ${FONT}`; c.textAlign = 'center'; c.fillText('LEER', w / 2, 70); });
  HOLE.position.set(-6, 3.1, -8.95); g.add(HOLE);
  box(.8, .8, .2, mat(0xf4f4f4), .05, g, -3, 5, -8.95); box(.18, 6, .18, mat(0xb8bcc4, { metalness: .8 }), .03, g, -8.4, 3, -8.9);
  // barreño de zinc con tabla de lavar y espuma
  const TUB = G(g, 4, 0, -3); const zinc = mat(0xb8bcc4, { metalness: .85, roughness: .35 }); cyl(3.2, 2.6, 2.6, zinc, 20, TUB, 0, 1.3, 0); const water = cyl(3, 3, .1, mat(0x9ad0e8, { roughness: .05, transparent: true, opacity: .8 }), 20, TUB, 0, 2.3, 0);
  const SUDS = []; for (let k = 0; k < 9; k++) SUDS.push(sphere(.5 + (k % 3) * .2, mat(0xffffff, { roughness: .3, transparent: true, opacity: .92 }), TUB, Math.cos(k * 1.9) * 2, 2.5, Math.sin(k * 1.9) * 2, 10, 8));
  const BOARD = G(TUB, 0, 2.2, -1.4); BOARD.rotation.x = -.35; box(2.6, 5, .3, mat(0x9a6a3a), .1, BOARD, 0, 1.6, 0); for (let k = 0; k < 9; k++) box(2.2, .14, .2, zinc, .02, BOARD, 0, .6 + k * .34, .2);
  // tendedero con ropa
  for (const s of [-1, 1]) cyl(.1, .1, 9, mat(0xd8dce4, { metalness: .6 }), 6, g, s * 12, 4.5, 2); const line = cyl(.04, .04, 24, mat(0xffffff), 4, g, 0, 8.6, 2); line.rotation.z = PI / 2;
  [0xd8323a, 0xffd23f, 0x2a6ad8, 0xffffff, 0x2ab86a].forEach((c, k) => { box(2, 2.6 + (k % 2), .1, mat(c, { roughness: 1 }), .1, g, -9 + k * 4.4, 7.2 - (k % 2) * .5, 2); });
  const BASKET = G(g, -9, 0, 3); cyl(2, 1.7, 2, mat(0xc89a5a, { roughness: 1 }), 14, BASKET, 0, 1, 0); for (let k = 0; k < 5; k++) sphere(.8, mat([0xff8ad0, 0x8ad0ff, 0xffffff][k % 3], { roughness: 1 }), BASKET, Math.cos(k * 1.3) * .8, 2, Math.sin(k * 1.3) * .8, 8, 6);
  const L = new THREE.PointLight(0xfff4e0, 90, 50, 1.4); L.position.set(0, 14, 2); g.add(L);
  return { g: shade(g), HOLE, TUB, BOARD, SUDS }; }

// ---------- detector de aplausos (va en una farola): caja gris con micrófono, ojo-LED y antena; d.userData.set(estado) 'sleep' | 'awake'
export function detektor(parent) { const g = G(parent); const k = mat(0xe8e8ec, { roughness: .35, metalness: .2 });
  box(2.4, 1.8, 1.6, k, .25, g, 0, 0, 0); box(2.6, .2, 1.8, mat(0x3a3a42), .05, g, 0, 1, 0);
  const mic = G(g, 0, -1.2, .4); cyl(.18, .18, .8, mat(0x2a2a30), 8, mic, 0, .2, 0); sphere(.42, mat(0x3a3a42, { roughness: .7 }), mic, 0, -.3, 0, 12, 10);
  cyl(.05, .05, 1.6, mat(0x2a2a30), 4, g, .8, 1.8, 0); sphere(.14, glowM(0xff2020, 2), g, .8, 2.6, 0, 8, 6);
  const scr = textPlane(1.8, .9, 180, 90, () => {}); scr.position.set(0, .2, .82); g.add(scr); let key = '';
  g.userData.set = (st, T = 0) => { const kk = st + (st === 'sleep' ? Math.floor(T * 2) % 3 : Math.floor(T * 8) % 2); if (kk === key) return; key = kk; const c = scr.material.map.image.getContext('2d'), w = 180, h = 90;
    c.fillStyle = '#0a1418'; c.fillRect(0, 0, w, h); c.lineCap = 'round';
    if (st === 'sleep') { c.strokeStyle = '#4ad8ff'; c.lineWidth = 7; for (const x of [55, 125]) { c.beginPath(); c.arc(x, 40, 16, .2, PI - .2); c.stroke(); } c.fillStyle = '#4ad8ff'; c.font = `700 22px ${FONT}`; c.textAlign = 'center'; c.fillText('z'.repeat(1 + (kk.slice(-1) | 0)), 150, 22); }
    else { c.fillStyle = kk.slice(-1) === '1' ? '#ff3030' : '#ffd23f'; for (const x of [55, 125]) { c.beginPath(); c.arc(x, 44, 18, 0, 7); c.fill(); } }
    scr.material.map.needsUpdate = true; };
  g.userData.set('sleep'); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }

// ---------- carteles ----------
// KLATSCHEN VERBOTEN: manos tachadas (señal redonda sobre poste)
export function verbotSchild(parent) { const g = G(parent); cyl(.18, .18, 9, mat(0x9aa0a8, { metalness: .7, roughness: .3 }), 8, g, 0, 4.5, 0);
  const s = textPlane(4.6, 4.6, 256, 256, (c, w, h) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(w / 2, h / 2, 124, 0, 7); c.fill(); c.lineWidth = 22; c.strokeStyle = '#d8202a'; c.stroke();
    c.fillStyle = '#f0c8a0'; c.strokeStyle = '#3a2a1a'; c.lineWidth = 5; for (const s of [-1, 1]) { c.save(); c.translate(w / 2 + s * 28, h / 2 + 6); c.rotate(s * .35); c.beginPath(); c.roundRect(-26, -50, 52, 96, 18); c.fill(); c.stroke(); for (let f = 0; f < 4; f++) { c.beginPath(); c.roundRect(-24 + f * 12, -74, 10, 34, 5); c.fill(); c.stroke(); } c.restore(); }
    c.strokeStyle = '#ffb21a'; c.lineWidth = 6; for (const a of [-.9, -.6, .6, .9]) { c.beginPath(); c.moveTo(w / 2 + Math.sin(a) * 70, h / 2 - 70 - Math.cos(a) * 10); c.lineTo(w / 2 + Math.sin(a) * 92, h / 2 - 90 - Math.cos(a) * 16); c.stroke(); }
    c.strokeStyle = '#d8202a'; c.lineWidth = 22; c.beginPath(); c.moveTo(w / 2 - 86, h / 2 - 86); c.lineTo(w / 2 + 86, h / 2 + 86); c.stroke(); });
  s.position.set(0, 9.6, .2); g.add(s); const s2 = s.clone(); s2.rotation.y = PI; s2.position.z = -.2; g.add(s2);
  const t = textPlane(5.2, 1.4, 312, 84, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a1a1a'; c.lineWidth = 6; c.strokeRect(3, 3, w - 6, h - 6); c.fillStyle = '#d8202a'; c.font = `700 40px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('KLATSCHEN VERBOTEN', w / 2, h / 2 + 2); });
  t.position.set(0, 6.6, .2); g.add(t); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }
// cartel VERMISST con Bäcker Udo
export function vermisst(parent) { const p = textPlane(3.4, 4.6, 340, 460, (c, w, h) => { c.fillStyle = '#f4ecd4'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(120,90,40,.18)'; for (let k = 0; k < 40; k++) c.fillRect((k * 53) % w, (k * 97) % h, 30, 3);
  c.fillStyle = '#c81a1a'; c.font = `700 62px ${FONT}`; c.textAlign = 'center'; c.fillText('VERMISST', w / 2, 72);
  c.fillStyle = '#e8dcc0'; c.fillRect(70, 100, 200, 190); c.fillStyle = '#f0c0a0'; c.fillRect(120, 160, 100, 92); c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(170, 150, 64, 34, 0, 0, 7); c.fill(); c.fillRect(124, 140, 92, 26); c.fillStyle = '#b8541a'; c.fillRect(126, 226, 88, 26); c.fillStyle = '#1a1a1a'; c.fillRect(146, 190, 12, 12); c.fillRect(182, 190, 12, 12); c.fillRect(150, 214, 40, 6);
  c.fillStyle = '#1a1a1a'; c.font = `700 40px ${FONT}`; c.fillText('BÄCKER UDO', w / 2, 340); c.font = `700 28px ${FONT}`; c.fillText('ZULETZT GESEHEN:', w / 2, 384); c.fillStyle = '#c81a1a'; c.fillText('VOR 12 JAHREN', w / 2, 424); });
  if (parent) parent.add(p); return p; }
// pancarta simple (texto en caja)
export function banner(text, w, h, bg = '#ffffff', fg = '#d8323a', border = '#ffd23f') { return textPlane(w, h, Math.round(w * 50), Math.round(h * 50), (c, W_, H_) => { c.fillStyle = bg; c.beginPath(); c.roundRect(4, 4, W_ - 8, H_ - 8, 20); c.fill(); c.strokeStyle = border; c.lineWidth = 10; c.stroke(); c.fillStyle = fg; c.font = `700 ${Math.round(H_ * .5)}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; let s = 1; const tw = c.measureText(text).width; if (tw > W_ * .9) s = W_ * .9 / tw; c.save(); c.translate(W_ / 2, H_ / 2 + 4); c.scale(s, s); c.fillText(text, 0, 0); c.restore(); }); }
// linterna (cuerpo + cono de luz aditivo + spotlight opcional)
export function taschenlampe() { const g = new THREE.Group(); const b = cyl(.22, .26, 1.6, mat(0xd8323a, { roughness: .35, metalness: .2 }), 12, g, 0, 0, 0); b.rotation.x = PI / 2; const h = cyl(.36, .26, .5, mat(0x2a2a30, { metalness: .7, roughness: .3 }), 12, g, 0, 0, 1); h.rotation.x = PI / 2;
  const lens = sphere(.3, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.5, 2.1), toneMapped: false }), g, 0, 0, 1.25, 10, 8); lens.scale.z = .3;
  const cone = new THREE.Mesh(new THREE.ConeGeometry(5, 26, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2c8, transparent: true, opacity: .11, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); cone.rotation.x = -PI / 2; cone.position.z = 14.3; cone.userData.noOutline = true; g.add(cone);
  const spot = new THREE.SpotLight(0xfff0d0, 0, 60, .32, .5, 1.3); spot.position.set(0, 0, 1.3); const tg = new THREE.Object3D(); tg.position.set(0, 0, 20); g.add(spot, tg); spot.target = tg;
  g.userData = { cone, spot, lens }; return g; }
