// ---------- portadas (fuera del vídeo) ----------
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .88) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function finishCover() { grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .55; grade.uniforms.sat.value = 1.5; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; camera.updateProjectionMatrix();
  sky.sky.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); drawDays(); }
// 1: yo en el centro de la plaza con una llama enorme, el móvil amarillo de Tim y lluvia de billetes; la gente alrededor con sus llamas.
// 2: Oma y Opa en el sofá con llamas gigantes y «1.480».
window.renderCover = async v => { await document.fonts.load('80px Lucky').catch(() => {}); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); const T = 20.3, L = { T, lt: 1, k: 1, t0: 20, t1: 21 }; hideAll(); BAD_.length = 0; BIRDSON = 0; DOF = 0;
  const F = document.fonts.check('80px Lucky') ? 'Lucky' : FONT;
  if (v === 0) { townS(L, { dusk: true }); sh(V(0, 0, 0), 30); put(ich, 0, 0, 2, 0); holdPhone(ich, L, { phone: PHONE2, show: 1, pose: { aLx: 2.7, aLz: .5, aLe: .3 } }); PHONE2.userData.draw('cv', (c, w, h) => chatScr(c, w, h, 'MAX', [['Snap!', 1], ['Snap!', 1]], { on: true })); grin(ich, T, { noBlink: 1 });
    [[EX[0], -6, -4], [EX[1], 6, -4.5], [EX[2], -10, -9], [EX[3], 10, -9], [EX[4], -3, -12], [EX[5], 3.5, -12.5]].forEach(([c, x, z], i) => { put(c, x, 0, z, -x * .04); holdPhone(c, L, { show: .7, i }); cara(c, T + i, { expr: 'shock', mouth: 'o', noBlink: 1 }); flame(c, T, { s: .9, light: false }); });
    flame(ich, T, { s: 2.2 }); cam([0, 5.2, 19.5], [0, 5.6, 0], 50); billRain(V(0, 0, 2), T, 60, 22, 10, 17, 2.5); FACES.push(ich); clearFaces(); finishCover();
    strokeTxt('IN DIESER STADT', W / 2, H * .17, 92, F, ['#ffffff', '#ffe2b8'], '#14143a', 24); strokeTxt('2.000 € PRO TAG', W / 2, H * .25, 120, F, ['#fff27a', '#ffb21a'], '#4a1a00', 28, -.03);
    strokeTxt('FÜR SNAPCHAT-STREAKS', W / 2, H * .79, 84, F, ['#ffffff', '#ffd8a0'], '#4a1a00', 22, .02); }
  else { wzS(L); sh(V(WZX, 0, -8), 20); sit(oma, WZX - 2.4, 2.7, -8.4, .15, L, { aRx: 1.2, aRz: .3, aRe: 1 }); sit(opa, WZX + 2.4, 2.7, -8.4, -.15, L, { aLx: 1.2, aLz: .3, aLe: 1 }); grin(oma, T, { noBlink: 1 }); grin(opa, T, { noBlink: 1 });
    holdPhone(oma, L, { sit: true, show: 1, pose: sitPose({}) }); holdPhone(opa, L, { sit: true, show: 1, pose: sitPose({}) }); flame(oma, T, { s: 1.7, days: '1.480', ds: .9 }); flame(opa, T, { s: 1.7, days: '1.480', ds: .9 });
    cam([WZX - .8, 7.4, 11.5], [WZX - .8, 7.2, -8.4], 52); finishCover();
    strokeTxt('IN DIESER STADT', W / 2, H * .15, 92, F, ['#ffffff', '#ffe2b8'], '#14143a', 24); strokeTxt('OMA & OPA', W / 2, H * .225, 110, F, ['#ffffff', '#ffd8a0'], '#4a1a00', 26); strokeTxt('2.000 € PRO TAG', W / 2, H * .83, 104, F, ['#fff27a', '#ffb21a'], '#4a1a00', 26, -.02); }
  };
