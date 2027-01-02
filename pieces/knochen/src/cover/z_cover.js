// ---------- portadas de «vertebra»: la operación (me quitan el hueso) y la gala (él cae, yo tengo el hueso) ----------
let FG = [];
const schein2 = (x, y, r, col, a) => { const c = octx, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(.35, `rgba(${col},${a * .42})`); g.addColorStop(1, `rgba(${col},0)`); c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); };
const verlauf = (y0, y1, a0, a1, col = '10,4,30') => { const c = octx, g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(${col},${a0})`); g.addColorStop(1, `rgba(${col},${a1})`); c.fillStyle = g; c.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); };
const RIM = [0, 1].map(() => { const l = new THREE.PointLight(0xffffff, 0, 14, 1.4); scene.add(l); return l; });
const maske = () => { const vis = [], bg = scene.background, fog = scene.fog, om = scene.overrideMaterial; for (const c of scene.children) { vis.push([c, c.visible]); if (!FG.some(f => f.root === c) && !c.isLight) c.visible = false; } for (const f of FG) f.root.traverse(o => { if (o.isSprite) { vis.push([o, o.visible]); o.visible = false; } }); scene.background = new THREE.Color(0); scene.fog = null; scene.overrideMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, toneMapped: false, fog: false }); renderer.setRenderTarget(null); renderer.render(scene, camera);
  const c = document.createElement('canvas'); c.width = 2 * W; c.height = 2 * H; const x = c.getContext('2d'); x.drawImage(renderer.domElement, 0, 0, c.width, c.height); const d = x.getImageData(0, 0, c.width, c.height); for (let i = 0; i < d.data.length; i += 4) { d.data[i + 3] = d.data[i]; d.data[i] = d.data[i + 1] = d.data[i + 2] = 255; } x.putImageData(d, 0, 0); scene.background = bg; scene.fog = fog; scene.overrideMaterial = om; for (const [o, v] of vis) o.visible = v; return c; };
const kopie = () => { const c = document.createElement('canvas'); c.width = 2 * W; c.height = 2 * H; c.getContext('2d').drawImage(renderer.domElement, 0, 0, c.width, c.height); return c; };
const letra = Z => { const c = octx; for (const [t, y, g0, maxW, font, f, kante, rand, rot] of Z) { c.save(); let g = g0; c.font = `${g}px ${font}`; g *= Math.min(1, maxW / c.measureText(t).width); c.font = `${g}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round'; c.translate(W / 2, y); c.rotate(rot ?? 0); const T = g * .05; c.strokeStyle = rand; c.lineWidth = g * .25; c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 90; c.shadowOffsetY = 28; c.strokeText(t, 0, T); c.shadowColor = 'transparent'; for (let d = T; d >= 0; d--) c.strokeText(t, 0, d);
  c.fillStyle = kante; for (let d = T; d > 0; d--) c.fillText(t, 0, d); const G_ = c.createLinearGradient(0, -g * .72, 0, 0); G_.addColorStop(.2, f[0]); G_.addColorStop(1, f[1]); c.fillStyle = G_; c.fillText(t, 0, 0); c.restore(); } };
const SPOT = [0, 1].map(() => { const l = new THREE.SpotLight(0xffffff, 0, 60, .3, .55, 1.1); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -.0004; l.shadow.normalBias = .03; scene.add(l, l.target); return l; });
const spot = (i, p, z, col, k, w = .3) => { const l = SPOT[i]; l.position.set(...p); l.target.position.set(...z); l.target.updateMatrixWorld(); l.color.setHex(col); l.intensity = k; l.angle = w; };
let NACH = null; const TC = 31.4;
const COV = [
  L => { // quirófano: el padre levanta mi hueso, que brilla, y el hermanastro alarga las manos; yo, delante, me agarro la espalda
    op({ gal: 30, lampe: 14 }); OP.LA.visible = false; FG = [euH, pai, enrH, OSSO];
    const p = V(0, 7.8, 1.4); OP.ARM[0](p.x - 1.3, p.y + .5, p.z - .1, .1); OP.ARM[1](p.x + 1.35, p.y + .35, p.z - .2, .05); OP.ARM[2](-6, 7.4, 2, .8);
    A_(pai, L, -3.1, .4, .3, { wie: 'ruhe', lean: -.04 }, 'froh', { blick: p }); greif(pai, 'R', V(-1.5, 6.1, 1.9), { f: 'offen' });
    A_(enrH, L, 3.1, .4, -.3, { wie: 'ruhe', lean: -.04 }, 'froh', { blick: p }); greif(enrH, 'L', V(1.5, 6.1, 1.9), { f: 'offen' });
    A_(euH, L, 0, 5.4, 0, { wie: 'ruhe', aLz: .45, aRz: .45, headZ: .06 }, 'schock', { blick: [0, .02] });
    osso(L, p, { s: 1.3, rz: .08, ry: .12, k: 1 }); glimmer(L, p, { n: 40, box: [5, 3, 3], s: .2 }); glut(V(p.x, p.y - .2, p.z + 2.2), 46, 0xffb040, 13);
    spot(0, [-5, 10, 19], [0, 3, 3], 0xffe6cc, 52, .42); RIM[0].position.set(-4.5, 6, -2.4); RIM[0].color.setHex(0x40d8ff); RIM[0].intensity = 70; RIM[1].position.set(4.5, 6, -2.4); RIM[1].color.setHex(0x40d8ff); RIM[1].intensity = 70;
    cam([0, 4.6, 19], [0, 6.45, 0], 46); sh([0, 3, 0], 13, 120); VIG = .3; NACH = () => { const q = proj(p); schein2(q[0], q[1], 400, '255,190,80', .32); }; },
  L => { // gala: él se derrumba con 10 en la pantalla; yo, de pie, con el hueso en la mano
    pa(L, { gala: 1, voll: 1, jubel: .2, col: 0xff4a40, scr: telaN(10, { nome: 'ENRICO', col: '#ff6a5a', c1: '#5a1018', c2: '#1c0408' }) }); FG = [eu, enr, OSSO];
    const Y = 1.15, p = V(-.35, 6.6 + Y, 5.6);
    A_(eu, L, -2.1, 4.0, .28, { wie: 'ruhe', headX: -.02 }, 'stolz', { blick: [0, 0], y: Y }); greif(eu, 'R', p.clone().add(V(-.1, -1.15, .1)), { f: 'greif' });
    kniet(enr, 2.5, 4.6, -.45, L, { wie: 'ruhe', lean: .1, headX: -.12 }); enr.root.position.y += Y; enr.root.updateMatrixWorld(true); MI(enr, L, 'schock', { blick: p }); greif(enr, 'L', V(.7, 4.0 + Y, 6.7), { f: 'offen' });
    osso(L, p, { s: 1.0, rz: -.12, ry: -.15, k: 1 }); glimmer(L, p, { n: 30, box: [3, 3, 3], s: .18 }); glut(V(p.x, p.y, p.z + 2), 46, 0xffb040, 12);
    spot(0, [-6, 10, 20], [0, 3, 4], 0xffe4c8, 60, .42); RIM[0].position.set(-4.5, 6, 1); RIM[0].color.setHex(0xff4a90); RIM[0].intensity = 90; RIM[1].position.set(4.5, 6, 1); RIM[1].color.setHex(0xff4a50); RIM[1].intensity = 90;
    cam([0, 2.2, 20], [0, 4.3, 2], 47); sh([0, 3, 4], 13, 120); VIG = .34; NACH = () => { const q = proj(p); schein2(q[0], q[1], 360, '255,190,80', .5); }; },
];
window.renderCover = async v => { for (const f of ['Passion', 'Titan', 'Lilita', 'Anton']) await document.fonts.load(`80px ${f}`); COVER = () => {}; out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; for (const l of [...RIM, ...SPOT]) l.intensity = 0;
  let nur = false; const wurzel = f => f.root ?? f; FG = []; S[0].fn = L => { COV[v](L); if (nur) for (const f of FG) wurzel(f).visible = false; }; renderShot(0, TC, null, 0); renderShot(0, TC, null, 0); FG = FG.map(f => f.root ? f : { root: f }); const vorn = kopie(), m = maske(); nur = true; renderShot(0, TC, null, 0); const hint = kopie(); nur = false; COV[v]({ lt: 0, k: 0, T: TC, d: 1, t0: 0, t1: 1, i: 0, w: () => 0 });
  const x = m.getContext('2d'); x.globalCompositeOperation = 'source-in'; x.drawImage(vorn, 0, 0); const c = octx; c.drawImage(hint, 0, 0, W, H); c.save(); c.filter = 'blur(2px) saturate(1.2) contrast(1.05) brightness(.82)'; c.drawImage(hint, 0, 0, W, H); c.restore();
  verlauf(0, 760, v ? .2 : .6, 0, v ? '40,4,20' : '4,26,40'); c.save(); c.filter = 'saturate(1.12) contrast(1.03)'; c.drawImage(m, 0, 0, W, H); c.restore(); NACH(); verlauf(H, v ? 1200 : 1560, v ? .85 : .5, 0, v ? '36,4,20' : '4,22,36');
  if (!window.SEM) letra(TITEL[v]); };
const TITEL = [ // [texto, y, cuerpo, ancho máx., fuente, [arriba, abajo], canto, borde]
  [['ROUBARAM', 380, 230, 900, 'Lilita', ['#ffffff', '#ffffff'], '#a8cfe0', '#06283a'], ['MEU OSSO!', 575, 230, 900, 'Lilita', ['#ffd84a', '#ffb01e'], '#9a5208', '#06283a']],
  [['SEM MEU OSSO,', 1380, 230, 900, 'Titan', ['#ffffff', '#ffffff'], '#d8a8b8', '#3a0618'], ['ELE É FRACO!', 1560, 230, 900, 'Titan', ['#ff8a7a', '#ff4a48'], '#8a1020', '#3a0618']],
];