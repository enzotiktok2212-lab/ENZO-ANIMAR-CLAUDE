// ---------- portadas (fuera del vídeo; node cover.mjs) ----------
// 1: plaza al atardecer: todos los Patrick (pegatina) señalan a Huss, el único que no se llama Patrick (círculo rojo). «HIER HEISSEN ALLE PATRICK… NUR ICH NICHT»
// 2: amanecer: Huss grita con el último girasol en alto y detrás llega corriendo el macho cabrío gigante. «ICH RIEF PATRICK… UND ER KAM»
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function finishCover() { grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; bloom.strength = .14; bloom.threshold = .88; camera.updateProjectionMatrix();
  SKY.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
function sparkle2(x, y, r, col = '#fff6c0') { const c = octx; c.save(); c.translate(x, y); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 20; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * .28 : r; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fill(); c.restore(); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 30.3, L = { T, lt: .8, k: 1, t0: 29.5, t1: 31, d: 1.5 }; hideAll(); BAD_.length = 0; FX2D.length = 0; DOF = 0; const Z0 = 56;
  if (v === 0) { dorf(L, { t: 'dusk' });
    const h = pose(huss, 0, 0, Z0, 0, L, { aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6, aLz: -.3, aRz: -.3, crouch: .05, headY: 0 }, 'sad', { eyes: 'worried', mouth: 'grimace', noBlink: 1 }); sweat(huss, T, 1);
    cam([0, 5.6, Z0 + 17], [0, 3.6, Z0], 50);
    const pts = [[-5.2, -1.5], [5.2, -1.5], [-7, 3.5], [7, 3.5], [-3, -7], [3.2, -7.5], [-8.5, -5], [8.5, -5.5], [0, -12], [-6, -11], [6, -11.5]];
    pts.forEach(([x, z], i) => { const c = NB[i * 3 + 1]; put(c, x, 0, Z0 + z, 0); c.root.rotation.y = faceTo(c.root.position, huss.root.position) + (z > 0 ? .5 * Math.sign(x) : 0); actuar(c, 0, [[0, { aRx: 1.5, aRz: .05, aRe: .1, aLx: .5, aLz: -.6, aLe: 1.5, lean: -.08 }]], { T }); cara(c, T, { expr: 'sus', mouth: i % 2 ? 'o' : 'grimace', noBlink: 1 }); });
    sh(V(0, 0, Z0), 34); finishCover();
    strokeTxt('HIER HEISSEN', W / 2, H * .15, 112, 'Lilita', ['#ffffff', '#ffe8c0'], '#3a1400', 26);
    strokeTxt('ALLE PATRICK', W / 2, H * .22, 136, 'Lucky', ['#fff2a0', '#f0a820'], '#3a2400', 30, -.02);
    const hd = proj(hp(huss).add(V(0, .4, 0))), ft = proj(V(0, 0, Z0)); ringMark(hd[0], (hd[1] + ft[1]) / 2 - 20, 150, (ft[1] - hd[1]) / 2 + 95);
    strokeTxt('NUR ICH NICHT…', W / 2, H * .8, 110, 'Lucky', ['#ffffff', '#ffd0d0'], '#4a0010', 26, -.02);
    sparkle2(W * .1, H * .3, 26); sparkle2(W * .9, H * .28, 22);
  } else { dorf(L, { t: 'dawn', sun: 'eaten' });
    pose(huss, -2.6, 0, Z0 - 3, .3, L, { aRx: 3.0, aRz: .1, aRe: .1, aLx: 1.9, aLz: -.55, aLe: 2.2, headX: -.2 }, 'shout', { mouth: 'scream', noBlink: 1 }); attach(SUN1, huss.aR.hand, [0, -.4, 0], [PI, 0, 0], .8);
    show(GOAT, 3.2, 0, Z0 - 32, -.2, GS); GOAT.userData.set(T, { run: 1, freq: 11, look: .1, mouth: .4 });
    [[-8, -4], [9, 2], [-9, 3]].forEach(([x, z], i) => { const c = NB[i * 5 + 2]; put(c, x, 0, Z0 + z, 0); c.root.rotation.y = faceTo(c.root.position, V(3.2, 0, Z0 - 32)); actuar(c, 0, [[0, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.08 }]], { T }); cara(c, T, { expr: 'shock', mouth: 'o', noBlink: 1 }); });
    cam([-.6, 2.6, Z0 + 17], [.8, 6.4, Z0 - 8], 58); sh(V(0, 0, Z0 - 10), 50); finishCover();
    strokeTxt('ICH RIEF', W / 2, H * .14, 110, 'Lilita', ['#ffffff', '#e0f0ff'], '#06203a', 26);
    strokeTxt('„PATRICK!“', W / 2, H * .21, 150, 'Lucky', ['#fff2a0', '#f0a820'], '#3a2400', 30, -.02);
    const hd = proj(hp(huss).add(V(0, .4, 0))), ft = proj(V(-2.6, 0, Z0 - 3)); ringMark(hd[0], (hd[1] + ft[1]) / 2 - 30, 130, (ft[1] - hd[1]) / 2 + 60);
    strokeTxt('UND ER KAM…', W / 2, H * .85, 120, 'Lucky', ['#ffffff', '#ffd0d0'], '#4a0010', 26, -.02);
    sparkle2(W * .1, H * .3, 26); sparkle2(W * .9, H * .28, 22); } };
