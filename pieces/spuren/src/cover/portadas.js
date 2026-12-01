// ---------- portadas (fuera del vídeo; node cover.mjs) ----------
// 1: amanecer en la calle: Greta (melena rubia) sola en el centro; DECENAS DE HOMBRES alrededor la señalan; círculo rojo. «DIE LETZTE FRAU» / «DER WELT»
// 2: la cabaña: Greta disfrazada frente a la puerta, la mano en el pomo, luz por la rendija. «3 SCHLÄGE…» / «WÜRDEST DU ÖFFNEN?»
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function finishCover() { grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; bloom.strength = .14; bloom.threshold = .88; camera.updateProjectionMatrix();
  SKY.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; while (POST.length) POST.shift()(); composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 1.2, L = { T, lt: .8, k: 1, t0: .4, t1: 1.45, d: 1 }; hideAll(); BAD_.length = 0; FX2D.length = 0; DOF = 0;
  if (v === 0) { flurS(L, { door: 160 }); FL.PICS.forEach((p, i) => p.rotation.z = i % 2 ? .12 : -.1); FL.LAMP.rotation.z = .18;
    const m = put(mika, FLX + .2, 0, DOORZ + 6, .2); actuar(m, 0, [[0, { aRx: .9, aRz: .5, aRe: 1.9, aLx: .9, aLz: .5, aLe: 1.9, lean: -.1, headX: -.05 }]], { T }); cara(m, T, { expr: 'shock', eyes: 'wide', mouth: 'o', noBlink: 1 }); torch(m, 0);
    cam([FLX + 1.6, 5.8, DOORZ + 18], [FLX, 3.2, DOORZ + 3], 50); sh(V(FLX, 0, DOORZ + 5), 16); finishCover();
    strokeTxt('KLATSCH!', W * .27, H * .4, 104, 'Lucky', ['#ffffff', '#ffe07a'], '#3a0014', 24, -.2); strokeTxt('KLATSCH!', W * .74, H * .47, 100, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 24, .15);
    strokeTxt('JEDE NACHT', W / 2, H * .19, 104, 'Lilita', ['#ffffff', '#ffe8c0'], '#1a0a00', 24);
    const hd = proj(hp(m).add(V(0, .5, 0))), ft = proj(V(FLX + .2, 0, DOORZ + 6)); ringMark((hd[0] + ft[0]) / 2, (hd[1] + ft[1]) / 2 - 10, 200, (ft[1] - hd[1]) / 2 + 70);
    strokeTxt('…AUS DEM ZIMMER', W / 2, H * .815, 92, 'Lucky', ['#ffffff', '#ffd0d0'], '#4a0010', 24, -.02); strokeTxt('MEINER ELTERN?!', W / 2, H * .868, 100, 'Lucky', ['#fff2a0', '#f0a820'], '#3a2400', 26, -.02);
  } else { mondS(L); const p = DP(); shakeHouse(MH, 1.3, 1); MT.NIGHTW.forEach((w, i) => w.material.emissiveIntensity = i % 3 ? .1 : 2);
    const m = put(mika, p.x + 13, 0, p.z + 5, 1.0); actuar(m, 0, [[0, { aLx: 1.5, aLz: -1.1, aLe: .1, aRx: .9, aRz: .5, aRe: 1.9, headY: -.2, lean: -.06 }]], { T }); cara(m, T, { expr: 'shock', eyes: 'wide', mouth: 'o', noBlink: 1 }); torch(m, 0);
    cam([p.x + 25, 6, p.z + 12], [p.x + 5, 5.4, p.z + 2.6], 56); sh(V(p.x + 4, 0, p.z), 30); finishCover();
    strokeTxt('IN DIESER STADT', W / 2, H * .17, 96, 'Lilita', ['#ffffff', '#d8e8ff'], '#0a1430', 22);
    strokeTxt('IST KLATSCHEN', W / 2, H * .225, 110, 'Lucky', ['#ffffff', '#ffe07a'], '#3a0014', 26, -.02); strokeTxt('VERBOTEN', W / 2, H * .29, 140, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 30, -.02);
    strokeTxt('KLATSCH!', W * .3, H * .42, 96, 'Lucky', ['#ffffff', '#ffe07a'], '#3a0014', 22, -.2);
    const hd = proj(hp(m).add(V(0, .5, 0))), ft = proj(m.root.position.clone()); ringMark((hd[0] + ft[0]) / 2, (hd[1] + ft[1]) / 2 - 10, 170, (ft[1] - hd[1]) / 2 + 60);
    strokeTxt('…ABER WER KLATSCHT HIER?', W / 2, H * .84, 84, 'Lucky', ['#ffffff', '#ffd0d0'], '#4a0010', 22, -.02); } };
