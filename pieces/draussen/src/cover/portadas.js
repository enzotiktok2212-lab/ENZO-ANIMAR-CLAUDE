// ---------- portadas (fuera del vídeo; node cover.mjs) ----------
// 1: la calle de noche: Mama, en la puerta y sonriendo, despide a Finn (pijama, almohada) en el porche; la casa tiembla; niños en la acera. «JEDE NACHT RAUS»
// 2: el pasillo: Finn con la mano en el picaporte de la puerta de los padres, luz por la rendija; círculo rojo en la mano. «WAS MACHEN UNSERE ELTERN?»
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function finishCover() { grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; bloom.strength = .14; bloom.threshold = .88; camera.updateProjectionMatrix();
  SKY.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; while (POST.length) POST.shift()(); composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 1.2, L = { T, lt: .8, k: 1, t0: .4, t1: 1.45, d: 1 }; hideAll(); BAD_.length = 0; FX2D.length = 0; DOF = 0;
  if (v === 0) { sfS(L); const h = MY; doorOpen(h, 1); shakeHouse(h, 1.31, .6); HS.forEach((hh, i) => { if (hh !== h) shakeHouse(hh, 1.3 + i, .5); });
    const m = atDoor2(mama, h, L, .5, { aRx: 2.6, aRz: .4, aRe: .4, lean: .05 }, 'happy', { mouth: 'open_smile', noBlink: 1 }, outRy(h) + .35, -2.6);
    const f = atDoor2(ich, h, L, 3.6, { aLx: .3, aLe: .3, aRx: .2, headX: .15 }, 'sad', { mouth: 'frown', noBlink: 1 }, outRy(h) - .15, .6); attach(PILLOW, f.aL.hand, [0, -1.0, .2], [0, PI / 2, 0], .55);
    
    camHouse(h, 1, [3, 16, 4.6, .6, 5.4, -.6, 50], [3, 16, 4.6, .6, 5.4, -.6, 50]); sh(dP(h, 3, 0), 26); finishCover();
    strokeTxt('IN DIESER STADT', W / 2, H * .145, 92, 'Lilita', ['#ffffff', '#d8e8ff'], '#0a1430', 22);
    strokeTxt('MÜSSEN KINDER', W / 2, H * .205, 108, 'Lucky', ['#ffffff', '#ffe07a'], '#3a0014', 26, -.02); strokeTxt('JEDE NACHT RAUS', W / 2, H * .27, 122, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 28, -.02);
    strokeTxt('HUSS!', W * .22, H * .4, 104, 'Lucky', ['#ffffff', '#ffe07a'], '#3a0014', 24, -.22); strokeTxt('HUSS!', W * .8, H * .36, 96, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 24, .18);
    const hd = proj(hp(f).add(V(0, .6, 0))), ft = proj(f.root.position.clone()); ringMark((hd[0] + ft[0]) / 2, (hd[1] + ft[1]) / 2 - 10, 150, (ft[1] - hd[1]) / 2 + 60);
    strokeTxt('…WAS PASSIERT DRINNEN?', W / 2, H * .84, 80, 'Lucky', ['#ffffff', '#ffd0d0'], '#4a0010', 22, -.02);
  } else { flurS(L, { door: 140, h: .3 }); FL.sign.visible = true; FL.DOOR.rotation.y = .22; FL.knob.rotation.z = -.35; lp(0, FLX + .5, 5, -30.5, 120, 0xffd8a0, 24);
    const c = anDerTuer(ich, L, 1, { headY: .45, expr: 'shock', ex: { mouth: 'o', eyes: 'wide', noBlink: 1 } }); const hh = hp(c);
    cm([FLX - 4.8, hh.y + 2.0, -29.2, hh.x - .6, hh.y - .2, hh.z, 56], [FLX - 4.8, hh.y + 2.0, -29.2, hh.x - .6, hh.y - .2, hh.z, 56], 1); sh(V(FLX, 0, -27), 12); finishCover();
    strokeTxt('WAS MACHEN', W / 2, H * .15, 112, 'Lucky', ['#ffffff', '#ffe07a'], '#3a0014', 26, -.02); strokeTxt('UNSERE ELTERN?', W / 2, H * .215, 112, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 28, -.02);
    strokeTxt('3… 2… 1…', W / 2, H * .79, 110, 'Lilita', ['#ffffff', '#d8e8ff'], '#0a1430', 24);
    const k = proj(wpos(c.aR.hand)); ringMark(k[0], k[1], 120, 120); } };
