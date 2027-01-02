// ---------- portadas de «cabo»: 1) todos con su espada y yo con un mango · 2) el mango que se convierte en cualquier espada ----------
const verlauf = (y0, y1, a0, a1, col = '10,4,30') => { const c = octx, g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(${col},${a0})`); g.addColorStop(1, `rgba(${col},${a1})`); c.fillStyle = g; c.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); };
const RIM = [0, 1].map(() => { const l = new THREE.PointLight(0xffffff, 0, 16, 1.4); scene.add(l); return l; }); const rim = (i, p, c, k) => { RIM[i].position.set(...p); RIM[i].color.setHex(c); RIM[i].intensity = k; };
const SPOT = (() => { const l = new THREE.SpotLight(0xffffff, 0, 60, .34, .6, 1.1); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -.0004; l.shadow.normalBias = .03; scene.add(l, l.target); return l; })(); const spot = (p, z, col, k, w = .34) => { SPOT.position.set(...p); SPOT.target.position.set(...z); SPOT.target.updateMatrixWorld(); SPOT.color.setHex(col); SPOT.intensity = k; SPOT.angle = w; };
// línea 1 blanca, línea 2 de un solo color de la escena, un borde oscuro y relieve corto
const letra = Z => { const c = octx; for (const [t, y, g0, maxW, font, f, kante, rand, rot] of Z) { c.save(); let g = g0; c.font = `${g}px ${font}`; g *= Math.min(1, maxW / c.measureText(t).width); c.font = `${g}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round'; c.translate(W / 2, y); c.rotate(rot ?? 0); const T = g * .05; c.strokeStyle = rand; c.lineWidth = g * .25; c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 90; c.shadowOffsetY = 28; c.strokeText(t, 0, T); c.shadowColor = 'transparent'; for (let d = T; d >= 0; d--) c.strokeText(t, 0, d); c.fillStyle = kante; for (let d = T; d > 0; d--) c.fillText(t, 0, d); const G_ = c.createLinearGradient(0, -g * .72, 0, 0); G_.addColorStop(.2, f[0]); G_.addColorStop(1, f[1]); c.fillStyle = G_; c.fillText(t, 0, 0); c.restore(); } };
const EXTRA = Array.from({ length: 2 }, (_, i) => ding(macheCabo(null, { gc: 0xc080ff, ge: 0x8a3aff }))), CC = [CN, CA, CB_, CR, ...EXTRA];
// espada suelta en el aire: posición, inclinación en el plano, tamaño
const solta = (i, art, p, rz, s, L, o = {}) => { const c = CC[i]; if (c.userData.aco) c.userData.aco.visible = false; scene.add(c); c.visible = true; c.position.set(...p); c.rotation.set(o.rx ?? 0, o.ry ?? 0, rz); c.scale.setScalar(s); c.updateMatrixWorld(true); zeigHoja(c, art, L.T, { k: 1, s: o.s ?? 1, v: V(0, 0, 0), halo: o.halo ?? .8, luz: o.luz ?? .7 }); };
const ESP_OCULTA = () => NK.MA.PO.forEach(k => { k.visible = false; });
const COV = [
  L => { // la plaza en fiesta: Ravi en la piedra con la lendária, Nina y Beto con la suya… y yo delante, con un mango
    PRA({ z: 'nacht', g: { jubel: .9, n: 130, seed: 11 }, ru: [0xffc030, 1], l: { ex: 1.15 } }); feixe(0x7a5aff, .7, 1.1);
    steht(beto, .1, -.6, 0, L, 'ruhe', { y: PY + .2 }); MI(beto, L, 'lach', { blick: [0, -.4] }); esp(beto, L, [[1.5, 3.3, 1.2], [.35, 1, .05]], { cb: CB_, art: 'gelo', s: .8 });
    steht(nina, -3.35, 4.6, .30, L, 'ruhe'); MI(nina, L, 'lach', { blick: [.5, 0] }); esp(nina, L, [[.9, 4.9, .9], [.10, 1, .05]], { cb: CN, art: 'fogo' });
    steht(ravi, 3.35, 4.6, -.30, L, 'ruhe'); MI(ravi, L, 'stolz', { blick: [-.5, 0] }); esp(ravi, L, [[.9, 4.9, .9], [.10, 1, .05]], { h: 'L', cb: CR, art: 'lenda' });
    steht(eu, 0, 9.6, 0, L, 'ruhe', { dazu: () => ({ headX: .02, headZ: .06 }) }); MI(eu, L, 'sorge', { blick: [.12, -.12], blinz: false }); esp(eu, L, [[1.35, 2.55, 1.7], [.10, 1, .05]], { cs: 1.5, dreh: .25 });
    spot([-5, 10, 24], [0, 3, 10], 0xfff0dc, 46); rim(0, [-3.2, 6, 7], 0xff7a30, 60); rim(1, [3.2, 6, 7], 0xffc040, 60); konfetti(L, V(0, 10, 4), -.6, { n: 90, v: 7, up: 5 });
    cam([.3, 3.0, 25.5], [0, 5.2, 0], 42); sh([0, 3, 4], 16); VIG = .3; },
  L => { // noche de tormenta: Téo levanta el rayo y alrededor se abre el abanico de espadas que el mango sabe ser
    matoO({ z: 'sturm', key: 60 }); ceuO(0, .7); NASS.value = .8; ESP_OCULTA();
    steht(eu, 0, 4, 0, L, 'ruhe', { dazu: () => ({ lean: -.06, headX: -.02, aLx: .5, aLz: .7, aLe: .9 }) }); MI(eu, L, 'jubel', { blick: [0, .02], blinz: false }); esp(eu, L, [[.95, 5.35, 1.0], [-.16, 1, .03]], { art: 'raio', cs: 1.5, s: 1.0, luz: 1.2 });
    const top = CT.localToWorld(V(0, 3.6, 0)); raioB.setz(V(-4, 50, -24), top, L.T, { w: .30, a: 1 }); raioB.setz(V(7, 46, -24), top, L.T, { w: .16, a: .9, seed: 5 });
    [['fogo', 1.72], ['lava', 1.18], ['lenda', .66], ['agua', -1.72], ['gelo', -1.18], ['vento', -.66]].forEach(([a, r], i) => solta(i, a, [-Math.sin(r) * 2.25, 4.3 + Math.cos(r) * 2.6, 1.4 - i * .05], r, .78, L));
    brasas(L, [0, 2, 3, 14, 12, 6], { n: 90, col: 0xffb050, s: 1.3 }); brasas(L, [0, 2, 3, 14, 12, 6], { n: 70, col: 0x8ac0ff, s: 1.2 });
    spot([-4, 9, 20], [0, 3, 4], 0xfff0e0, 56); rim(0, [-3.4, 5, 1], 0xff6a2a, 80); rim(1, [3.4, 5, 1], 0x3aa8ff, 80);
    cam([0, 2.6, 21.5], [0, 4.0, 2], 44); sh([0, 3, 3], 14); VIG = .34; },
];
const TITEL = [ // [texto, y, cuerpo, ancho máx., fuente, [arriba, abajo], canto, borde]
  [['MINHA ESPADA', 440, 300, 880, 'Lucky', ['#ffffff', '#ffffff'], '#e4c8b0', '#4a0c1c'], ['VEIO SÓ O CABO!', 620, 300, 900, 'Lucky', ['#ffd84a', '#ffae14'], '#a85a00', '#4a0c1c']],
  [['ESTE CABO VIRA', 1390, 300, 860, 'Passion', ['#ffffff', '#ffffff'], '#b8c4f0', '#0c1046'], ['QUALQUER ESPADA!', 1545, 300, 900, 'Passion', ['#8af0ff', '#38c8ff'], '#0a6aa8', '#0c1046']],
];
window.renderCover = async v => { for (const f of ['Lucky', 'Passion', 'Anton', 'Lilita', 'Titan', 'Londrina']) await document.fonts.load(`80px ${f}`); COVER = () => {}; out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; for (const l of [...RIM, SPOT]) l.intensity = 0;
  S[0].fn = COV[v]; renderShot(0, 30, null, 0); renderShot(0, 30, null, 0); const c = octx; c.save(); c.filter = v ? 'saturate(1.35) contrast(1.06)' : 'saturate(1.3) contrast(1.05)'; c.drawImage(renderer.domElement, 0, 0, W, H); c.restore();
  if (v) verlauf(H, 1240, .85, 0, '8,8,50'); else verlauf(0, 760, .78, 0, '70,10,50'); if (!window.SEM) letra(TITEL[v]); };
