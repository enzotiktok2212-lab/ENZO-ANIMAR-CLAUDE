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
// 2: atardecer: le acerco el Heinz a la dorada, que se gira feliz y canta; las demás bailan. «IN DIESER STADT · KETCHUP STATT SALZ»
window.renderCover = async v => { for (const f of ['Rammetto', 'Carter']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 80.4, L = { T, lt: .5, k: .5, t0: 80, t1: 81, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; updFlags(T); NUBEN.update(T); BIRDSON = 0; DOF = 0;
  if (v === 0) { gipf(L); gold(L, GIX - 2.5, 0, -2, .15, 1.5, { rays: 1.3, mode: 'idle', face: { eyes: 'open', mouth: 'smile' } });
    kartsAt(L, [[GIX - 7.5, 1, .35], [GIX + 7.5, 1, -.35], [GIX - 11, -6, .3], [GIX + 11, -6, -.3], [GIX - 4.5, -10, .1], [GIX + 4.5, -10, -.1]], 'idle', { s: .95, face: { eyes: 'half', mouth: 'flat' } });
    const me = put(ich, GIX + 3.6, 0, 6, -.3); actuar(me, 0, [[0, 'hands_head']], { T }); cara(me, T, { expr: 'shock', eyes: 'wide', mouth: 'scream', noBlink: 1 }); FACES.push(me);
cam([GIX + 1, 6.5, 27], [GIX + 1, 5.4, 0], 50); sh(V(GIX, 0, 0), 40);
    finishCover(); FX2D.forEach(f => f(octx)); FX2D.length = 0; ringAt(V(GIX - 2.5, 4.9, -2), 240);
    strokeTxt('IN DIESER STADT', W / 2, H * .15, 80, 'Rammetto', ['#ffffff', '#ffeec0'], '#1a0e00', 22, -.02);
    strokeTxt('1 MILLIARDE $', W / 2, H * .23, 112, 'Rammetto', ['#fff6a0', '#ffc81a', '#e08a00'], '#2a1400', 24, .02);
    tagBox('…für EINE Papa Frita', W / 2, H * .82, 62, '#ffd21a', '#1a1200', -.02);
  } else { gipf(L, { dusk: true, heap: 'dance' }); gold(L, GIX - 3, 0, 0, .75, 1.6, { rays: 1.1, mode: 'idle', face: { eyes: 'happy', mouth: 'open_smile' } });
    kartsAt(L, [[GIX - 8.5, 0, .4], [GIX - 12, -6, .3], [GIX + 11, -7, -.3]], 'dance', { s: .95, face: { eyes: 'happy', mouth: 'open_smile' } });
    const me = put(ich, GIX + 3.4, 0, 5, -1.3); actuar(me, 0, [[0, { aRx: 1.55, aRz: .05, aRe: .15, aLx: .3, aLz: -.3, lean: .05, headY: .45 }]], { T }); cara(me, T, { expr: 'happy', eyes: 'wide', mouth: 'open_smile', noBlink: 1 }); FACES.push(me); inHand(KETCH, me, 'R', .5, -1.2, .4);
    cam([GIX + .5, 6.2, 25], [GIX, 5.2, 0], 50); sh(V(GIX, 0, 0), 40);
    finishCover(); notes(V(GIX - 3, 8, 0), 1.1, 5, 1); FX2D.forEach(f => f(octx)); FX2D.length = 0;
    strokeTxt('IN DIESER STADT', W / 2, H * .15, 80, 'Rammetto', ['#ffffff', '#ffe0d0'], '#2a0a00', 22, -.02);
    strokeTxt('KETCHUP', W / 2, H * .225, 124, 'Rammetto', ['#ff7a6a', '#e8141e', '#a00010'], '#2a0004', 24, .02); strokeTxt('STATT SALZ', W / 2, H * .295, 96, 'Rammetto', ['#ffffff', '#d8e8ff'], '#0a1430', 22, -.02);
    tagBox('…und dann hat sie gesungen', W / 2, H * .83, 58, '#ffffff', '#1a1a3a', .02); } };
