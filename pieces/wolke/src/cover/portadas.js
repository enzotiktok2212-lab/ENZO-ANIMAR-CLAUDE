// ---------- portadas (fuera del vídeo; python3 armar_cover.py && node cover.mjs) ----------
// 1 «cielo»: mi hermano arriba sobre la nube melocotón gigante gritando; yo abajo subiendo la escalera de nubecitas con el vape; el pueblo en fiesta abajo. Texto en medio.
// 2 «kleinste Wolke»: yo en el centro de la plaza con mi nubecita (círculo rojo); a mi alrededor todos echan nubes enormes y se ríen. Texto en medio.
function coverWord(c, t, x, y, size, font, fill, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, (o.maxW || W * .9) / tw); c.scale(k, k);
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 28; c.shadowOffsetY = 12; c.lineWidth = o.lw || 20; c.strokeStyle = o.stroke || '#000'; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size * .8, 0, 0); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function redCircle(c, x, y, rx, ry) { c.save(); c.lineCap = 'round'; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  for (const [lw, col] of [[30, '#ffffff'], [20, '#ff1a1a']]) { c.lineWidth = lw; c.strokeStyle = col; c.beginPath();
    for (let i = 0; i <= 120; i++) { const a = -1.9 + i / 120 * (6.283 + .5), w = 1 + Math.sin(a * 3 + 1) * .03 + (i > 100 ? (i - 100) * .004 : 0); const px = x + Math.cos(a) * rx * w, py = y + Math.sin(a) * ry * w; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); }
  c.restore(); }
function coverShot(build) { COVER = { cam() {} }; const s = { t0: 50, t1: 51, tr: null, zoom: null, fn: build, sfx: [] }; S.push(s); FX2D.length = 0; renderShot(S.length - 1, 50.5, null, 0); S.pop(); COVER = null;
  octx.save(); octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.drawImage(renderer.domElement, 0, 0, W, H); octx.restore(); for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); }
function vign(c, k = .6) { const g = c.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${k})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); const c = octx;
  if (v === 2) { let HC, VC;
    // 3 «mit 18»: fiesta de 18 en la plaza al atardecer: papá le acaba de dar el vape a su hijo, que suelta una nube enorme; tarta 18, globos, confeti, vecinos aplaudiendo; círculo rojo en el vape
    coverShot(L => { stadt(L, 'dusk'); DOF = 0; const dad = EXS[5], son = EXS[2];
      put(son, .9, 0, 46, -.25); vaper(son, L, 49.35, .25, { expr: 'joy', size: 1.6, pow: 6, n: 110, dens: .9, dir: V(-.15, 1.4, .25), life: 3, eyes: 'happy' }); { const m = mouthW(son); show(BIG, m.x - .4, m.y + 4.4, m.z - 1.5, 0, .3); }
      put(dad, -3.2, 0, 45.4, .55); actuar(dad, 0, [[0, { aLx: 2.7, aLz: .35, aLe: .3, aRx: 2.7, aRz: -.35, aRe: .3, headY: -.3 }]], { T: L.T }); cara(dad, L.T, { expr: 'happy', mouth: 'open_smile' }); FACES.push(dad);
      show(CAKE, 4.4, 0, 43.5, 0, 1); show(TABLE, 4.4, 0, 43.5, 0, 1); show(BALL1, -6.5, 0, 42); show(BALL2, 6.8, 0, 42.5); GIFTS.forEach((g, i) => show(g, -4.6 + i * 1.1, 0, 47.6 - (i % 2) * .8, i, .55));
      crowdBox(L, -13, 13, 35, 40, 8, 3, { mode: i => i % 2 ? 'clap' : 'cheer', face: V(0, 3, 46) }); confetti(V(0, 0, 44), 49.2, 50.5, 60, 14);
      cam([-.6, 5.6, 71], [-.6, 5.3, 46], 46); SHC = V(0, 0, 46); HC = hp(son); VC = wpos(VP.get(son)); grade.uniforms.sat.value = 1.5; });
    coverWord(c, 'IN DIESER STADT', W / 2, 400, 92, 'Lilita', '#ffffff', { lw: 18, stroke: '#0a0e1e' });
    coverWord(c, 'BEKOMMT JEDER MIT', W / 2, 520, 104, 'Lucky', ['#ffffff', '#dfe8ff'], { lw: 22, stroke: '#0a0e1e', rot: -.02 });
    coverWord(c, '18 EINE VAPE', W / 2, 690, 170, 'Lucky', ['#ffe08a', '#ff7a3a'], { lw: 32, stroke: '#3a0a00', rot: -.02 });
    const [x, y] = proj(VC); redCircle(c, x, y, 85, 110); vign(c, .5); return; }
  if (v === 0) {
    coverShot(L => { stadt(L, 'dusk'); DOF = 0; const L2 = { ...L, T: 50.5 }; cam([0, 25, 30], [0, 26.6, -3], 54);
      broCloud(L2, 34, { z: -4, x: 0, s: .55 }); bro.root.position.set(0, 35.6, -3.4); toCam(bro);
      for (let i = 0; i < 4; i++) { const s = STEPS[i]; s.visible = true; s.position.set(-1 + i * .6, 8 + i * 3.2, -2 + i * .2); s.scale.set(1, .7, 1); }
      put(ich, .8, 17.6, -1.2, 0); toCam(ich); actuar(ich, 0, [[0, { aLx: 2.8, aLz: .3, aLe: .2, ...armVape(.1) }]], { T: L.T }); const v = VP.get(ich); v.visible = true; v.userData.grip.visible = true; v.userData.setGlow(1); ich.aR.sh.rotation.y = armVape(.1).aRy;
      cara(ich, L.T, { expr: 'determined', mouth: 'o' }); ich.blob.visible = false; FACES.push(ich);
      peachRain(V(0, 24, -4), 49.6, 50.5, 16, { h: 16, spread: 9, y0: -50 });
      cam([0, 25, 30], [0, 26.6, -3], 54); SHC = V(0, 20, -4); grade.uniforms.sat.value = 1.5; });
    coverWord(c, 'IN DIESER STADT', W / 2, 860, 86, 'Lilita', '#ffffff', { lw: 18, stroke: '#0a0e1e' });
    coverWord(c, 'BEKOMMT JEDER', W / 2, 975, 96, 'Lucky', ['#ffffff', '#dfe8ff'], { lw: 22, stroke: '#0a0e1e', rot: -.02 });
    coverWord(c, 'EINE VAPE!', W / 2, 1120, 150, 'Lucky', ['#ffd8b0', '#ff7a5a'], { lw: 30, stroke: '#3a0a00', rot: -.02 });
    vign(c, .55);
  } else { let HC;
    coverShot(L => { stadt(L, 'noon'); DOF = 0; put(ich, 0, 0, 40, 0); vaper(ich, L, 49.2, .3, { expr: 'sad', size: .3, n: 10, pow: 1.4, after: 'flat', dirUp: .6 }); cara(ich, L.T, { expr: 'sad', mouth: 'wavy', eyes: 'worried' });
      [EXS[24], EXS[25], EXS[26], EXS[27], EXS[28], EXS[30]].forEach((c2, i) => { const a = (i - 2.5) * .5, x = Math.sin(a) * 7.2, z = 40 - Math.cos(a) * 4.4 - 1; put(c2, x, 0, z, 0); toCam(c2); vaper(c2, L, 48.9 + i * .05, .4, { expr: 'joy', size: 2.6, pow: 9, n: 70, up: 1.6, dirUp: 1.6, bg: true }); laughF(c2, 50.5 + i); });
      cam([0, 6.4, 58], [0, 7.8, 38], 50); SHC = V(0, 0, 40); HC = hp(ich); grade.uniforms.sat.value = 1.5; });
    const [x, y] = proj(HC.clone().add(V(0, -.1, 0)));
    coverWord(c, 'MEINE WOLKE IST', W / 2, 560, 92, 'Lilita', '#ffffff', { lw: 18, stroke: '#0a0e1e' });
    coverWord(c, 'DIE KLEINSTE', W / 2, 720, 150, 'Lucky', ['#d8f4ff', '#7ac8ff'], { lw: 28, stroke: '#0a1e3a', rot: -.02 });
    coverWord(c, 'DER STADT', W / 2, 850, 110, 'Lucky', ['#ffffff', '#dfe8ff'], { lw: 22, stroke: '#0a0e1e', rot: -.02 });
    redCircle(c, x, y, 150, 200); vign(c, .55);
  } };
