// ---------- portadas (fuera del vídeo) ----------
// Tipografía nueva para este vídeo: Rammetto One (gorda y redonda, como las patatas) con Carter One para la etiqueta.
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24; c.shadowOffsetY = 12; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); fill.forEach((f, i) => g.addColorStop(i / (fill.length - 1), f)); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function tagBox(t, x, y, size, bg, fg, rot = 0) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px Carter`; const w = c.measureText(t).width + size * .9, h = size * 1.4; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18; c.shadowOffsetY = 8;
  c.fillStyle = '#111'; c.beginPath(); c.roundRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, h * .3); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h * .26); c.fill();
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 0, 4); c.restore(); }
function ringAt(p3, r) { const [x, y] = proj(p3), c = octx; c.save(); c.lineWidth = 30; c.strokeStyle = '#111'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.lineWidth = 18; c.strokeStyle = '#ff1a1a'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.restore(); }
function finishCover() { while (POST.length) POST.shift()(); clearFaces(); grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .55; grade.uniforms.sat.value = 1.5; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; camera.updateProjectionMatrix();
  sky.sky.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
// 1: la cumbre a pleno sol: entre muchas Papa Fritas normales, UNA dorada con rayos (círculo rojo); yo al lado, alucinando. «IN DIESER STADT · 1 MILLIARDE $»
// 1: atardecer: el Pastor gigante se inclina con los ojos encendidos sobre Mats, de pie entre el pozo dorado (luz) y el negro. «IN DIESER STADT · ZWEI BRUNNEN»
// 2: noche: el enjambre de vecinos con alas gira alrededor del Pastor; el pozo dorado abre su boca de dientes y se traga a uno. «IN DIESER STADT · SEINE HERDE»
window.renderCover = async v => { for (const f of ['Rammetto', 'Carter']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 47.4, L = { T, lt: .5, k: .5, t0: 47, t1: 48, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; updFlags(T); NUBEN.update(T); BIRDSON = 0; DOF = 0;
  if (v === 0) { platz(L, { dusk: 1, fest: 1, pose: hirtP(T, 'reach', { headX: .75, glow: 10, jaw: .3, grabR: .3 }) }); put(ich, 0, 0, 10, 0); actuar(ich, 0, [[0, 'recoil']], { T }); cara(ich, T, { expr: 'terror', noBlink: 1 }); notes(V(GWX, 5, WZ), 1.3, 6, 1);
    cam([0, 5, 54], [0, 27, -4], 64); sh(V(0, 0, 4), 60);
    finishCover(); FX2D.forEach(f => f(octx)); FX2D.length = 0;
    strokeTxt('IN DIESER STADT', W / 2, H * .13, 80, 'Rammetto', ['#ffffff', '#ffeec0'], '#1a0e00', 22, -.02);
    strokeTxt('ZWEI BRUNNEN', W / 2, H * .21, 110, 'Rammetto', ['#fff6a0', '#ffc81a', '#e08a00'], '#2a1400', 24, .02);
    tagBox('…aus dem schwarzen kam keiner zurück', W / 2, H * .84, 50, '#111118', '#ffffff', -.02);
  } else { platz(L, { night: 1, pose: hirtP(T, 'blow', { glow: 12 }) }); schwarm(L, HX, HZ, 26, 24, 24, { w: .4, expr: 'grin', eyes: 'normal', mouth: 'grin' }); GW.open(1);
    fly(kraemer, L, GWX, 6, WZ, .3, { amp: 1.6, speed: 18, pose: { aLx: 2.9, aRx: 2.9, aLz: .9, aRz: .9, lLx: .8, lRx: -.8 } }); cara(kraemer, T, { expr: 'scream', noBlink: 1 });
    cam([-4, 10, 48], [-5, 30, -2], 72); sh(V(0, 0, 0), 60);
    finishCover(); FX2D.forEach(f => f(octx)); FX2D.length = 0; ringAt(V(GWX, 5, WZ), 200);
    strokeTxt('IN DIESER STADT', W / 2, H * .13, 80, 'Rammetto', ['#ffffff', '#e0e4ff'], '#0a0a20', 22, -.02);
    strokeTxt('SEINE HERDE', W / 2, H * .21, 118, 'Rammetto', ['#ff8a7a', '#e8141e', '#a00010'], '#2a0004', 24, .02);
    tagBox('…und die ganze Stadt klatschte', W / 2, H * .84, 54, '#ffd21a', '#1a1200', .02); } };
