// ---------- portadas (fuera del vídeo; node cover.mjs) ----------
// 1: la Gasse bajo las lonas, una lona rota y por el agujero asoma la cara enorme de un Langen; yo debajo, mirando arriba aterrado. «HIMMEL VERBOTEN»
// 2: la plaza de noche: el cielo lleno de ojos; Lotte y yo de la mano mirando arriba; un Langen me señala. «DAS SIND KEINE STERNE…»
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function finishCover() { grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; bloom.strength = .14; bloom.threshold = .88; camera.updateProjectionMatrix();
  SKY.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; while (POST.length) POST.shift()(); const r = quitarEstorbos(scene, camera, [CAMT], { margen: 1, filtro: o => !!o.userData.estorbo }); composer.render(); r(); ao.enabled = false;
  octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); if (TINT) { octx.fillStyle = TINT; octx.fillRect(0, 0, W, H); } }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 1.2, L = { T, lt: .8, k: 1, t0: .4, t1: 1.45, d: 1 }; hideAll(); BAD_.length = 0; FX2D.length = 0; DOF = 0;
  if (v === 0) { gasseS(L); rotaLona(1); lang(LANG, L, 0, 12.5, 185.7, PI, .75, { look: [0, -.5], brow: .6, reachL: .3, reachR: .3 });
    const m = put(ich, 0, 0, 190, PI); actuar(m, 0, [[0, { headX: -.7, lean: -.12, aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9 }]], { T }); cara(m, T, { expr: 'shock', eyes: 'wide', mouth: 'o', noBlink: 1 });
    for (let i = 0; i < 4; i++) { const c = put(EX[i], (i % 2 ? -1 : 1) * (5 + i), 0, 196 + i * 3, PI); actuar(c, 0, [[0, { headX: .45, ...walkP(T, i) }]], { T }); cara(c, T, { expr: 'worried' }); }
    cam([2.5, 2.2, 199], [0, 9.5, 187], 66); finishCover();
    strokeTxt('IN DIESER STADT', W / 2, H * .15, 92, 'Lilita', ['#ffffff', '#e8f4ff'], '#0a1430', 22);
    strokeTxt('HIMMEL VERBOTEN', W / 2, H * .215, 112, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 26, -.02);
    const hd = proj(hp(m).add(V(0, .4, 0))); ringMark(hd[0], hd[1] + 30, 150, 170);
    strokeTxt('SCHAU NIE NACH OBEN!', W / 2, H * .82, 90, 'Lucky', ['#ffffff', '#ffe0a0'], '#2a1400', 22, -.02); }
  else { marktS(L, 'night', { fest: true, lonas: false, fill: 26 }); lila(.6); AUGEN.set(T, 1, .25, V(MKX, 0, 0), 2600); lang(LANG, L, MKX + 6, 44, -20, 0, 1, { point: V(MKX - 4, 6, 10), brow: .7, smile: 1.3 });
    const m = put(ich, MKX - 5, 0, 10, PI * .95); actuar(m, 0, [[0, { ...LOOKUP, aLx: .5, aLz: -.25 }]], { T }); cara(m, T, { expr: 'shock', eyes: 'terror', mouth: 'grimace', noBlink: 1 });
    const l = put(lotte, MKX - 2.4, 0, 10.4, PI * .95); actuar(l, 0, [[0, { ...LOOKUP, aRx: .9, aRz: -.3 }]], { T }); cara(l, T, { expr: 'happy', mouth: 'open_smile', eyes: 'happy', noBlink: 1 });
    cam([MKX - 1.5, 3.4, -5], [MKX - 3.5, 8.5, 8], 66); LANG.root.updateMatrixWorld(true); langerAt(LANG, T, { point: camera.position.clone().lerp(V(MKX - 4, 6, 10), .5), brow: .7, smile: 1.3 }); finishCover();
    strokeTxt('DAS SIND', W / 2, H * .15, 104, 'Lucky', ['#ffffff', '#e0d8ff'], '#14082a', 24, -.02);
    strokeTxt('KEINE STERNE…', W / 2, H * .215, 120, 'Lucky', ['#fff6a0', '#ffc81a'], '#2a1400', 26, -.02);
    const hd = proj(hp(m).add(V(0, .3, 0))); ringMark(hd[0], hd[1] + 40, 140, 160); } };
