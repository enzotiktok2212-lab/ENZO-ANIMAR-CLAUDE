// ---------- portadas (fuera del vídeo; node cover.mjs) ----------
// 1: la Hauptstraße de noche: el Wächter se inclina sobre mí; yo en el centro con el pelo rojo encendido; la gente gris alrededor. «ES SIEHT NUR» / «ROT»
// 2: mi ventana iluminada: el Wächter agachado mirando dentro; yo con la olla en la cabeza. «JEDE NACHT» / «VOR MEINEM FENSTER»
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function finishCover() { grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.5; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; bloom.strength = .2; bloom.threshold = .8; camera.updateProjectionMatrix();
  SKY.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; while (POST.length) POST.shift()(); composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); vignette2D(); }
function vignette2D(a = .72) { const c = octx, g = c.createRadialGradient(W / 2, H * .52, W * .38, W / 2, H * .52, H * .62); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.55, `rgba(0,0,0,${a * .35})`); g.addColorStop(1, `rgba(0,0,0,${a})`); c.save(); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 1.2, L = { T, lt: .8, k: .6, t0: .4, t1: 1.45, d: 1 }; hideAll(); BAD_.length = 0; FX2D.length = 0; DOF = 0;
  if (v === 0) { stadtS(L); const Z = 300; wach(L, 0, Z - 9, 0, { lean: .5, headX: .75, aL: [1.3, .5, .7, .9], aR: [1.3, .5, .7, .9], eyes: 1.5 });
    const m = pose(ich, 0, 0, Z, PI, L, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.08, headX: -.25 }, 'shock', { eyes: 'wide', mouth: 'o', noBlink: 1 }); hair(1.2); m.root.rotation.y = 0;
    gentio(L, -9, -4, Z - 4, Z + 14, 4, 91, { ry: () => PI / 2 + .3, expr: 'shock', mode: 'shock' }); gentio(L, 4, 9, Z - 4, Z + 14, 4, 93, { ry: () => -PI / 2 - .3, expr: 'shock', mode: 'shock', from: 4 }); BW = .55;
    lp(0, 0, 6, Z + 6, 30, 0xffc880, 14); cam([0, 4.8, Z + 19], [0, 6.6, Z - 4], 62); sh(V(0, 0, Z), 30); finishCover();
    strokeTxt('ES SIEHT NUR', W / 2, H * .165, 118, 'Lucky', ['#ffffff', '#d8e8ff'], '#0a1430', 26, -.02); strokeTxt('ROT', W / 2, H * .25, 200, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 40, -.03);
    const hd = proj(hp(m).add(V(0, 1.1, 0))); ringMark(hd[0], hd[1], 120, 95);
    strokeTxt('…UND ICH BIN ROT', W / 2, H * .845, 92, 'Lucky', ['#ffffff', '#ffd0d0'], '#4a0010', 22, -.02);
  } else { stadtS(L); wach(L, -8.5, MYZ + 2.4, -PI / 2, { lean: .45, headX: .55, eyes: 1.5, aR: [1.1, .1, .5, .9] }); lp(0, -19, 7, MYZ + 2.4, 34, 0xffc880, 16); GW.MYW.userData.curt.forEach((q, i) => q.position.x = (i ? 1 : -1) * 3.4);
    const m = pose(ich, -20.2, 0, MYZ + 3.4, PI / 2, L, { aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6 }, 'shock', { eyes: 'wide', mouth: 'o', noBlink: 1 }); topfAuf(m); hair(.6);
    cam([-1, 7.4, MYZ + 10.5], [-19.6, 5.9, MYZ + 3.4], 48); sh(V(-12, 0, MYZ + 2), 30); finishCover();
    strokeTxt('JEDE NACHT', W / 2, H * .16, 150, 'Lucky', ['#ffffff', '#d8e8ff'], '#0a1430', 30, -.02); strokeTxt('VOR MEINEM FENSTER', W / 2, H * .245, 104, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 26, -.02);
    const hd = proj(hp(m).add(V(0, .9, 0))); ringMark(hd[0], hd[1], 110, 90); strokeTxt('WARUM?!', W / 2, H * .87, 130, 'Lucky', ['#ffe07a', '#ffb020'], '#3a2400', 28, -.02); } };
