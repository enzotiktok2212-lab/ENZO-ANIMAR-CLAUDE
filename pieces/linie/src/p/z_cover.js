// ---------- portadas (fuera del vídeo) ----------
// Tipografía nueva para este vídeo: Bungee (de bloques, como el mundo) con Chewy para la etiqueta. Fondo con textura: calle de adoquín y cielo de verdad.
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24; c.shadowOffsetY = 12; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function tagBox(t, x, y, size, bg, fg, rot = 0) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px Chewy`; const w = c.measureText(t).width + size * .9, h = size * 1.35; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18; c.shadowOffsetY = 8;
  c.fillStyle = '#111'; c.beginPath(); c.roundRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, h * .3); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h * .26); c.fill();
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 0, 3); c.restore(); }
function arrowTo(x0, y0, x1, y1, col) { const c = octx; c.save(); c.strokeStyle = '#111'; c.lineWidth = 30; c.lineCap = 'round'; const a = Math.atan2(y1 - y0, x1 - x0); const seg = () => { c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2 + 40, (y0 + y1) / 2 - 60, x1, y1); c.stroke(); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - 50 * Math.cos(a - .5), y1 - 50 * Math.sin(a - .5)); c.moveTo(x1, y1); c.lineTo(x1 - 50 * Math.cos(a + .5), y1 - 50 * Math.sin(a + .5)); c.stroke(); };
  seg(); c.strokeStyle = col; c.lineWidth = 16; seg(); c.restore(); }
function finishCover() { while (POST.length) POST.shift()(); clearFaces(); grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; camera.updateProjectionMatrix();
  sky.sky.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
// 1: de día: la calle con la línea roja hasta mi casa partida; Petryk grita a la izquierda, Papa Frita baila a la derecha; yo en medio con las manos en la cabeza. «IN DIESER STADT · LINKS ODER RECHTS?»
// 2: atardecer de fiesta: yo levanto la JBL encima de la línea, los dos gigantes inclinados hacia mí. «IN DIESER STADT · 1 JBL-BOX GEGEN 2 RIESEN»
window.renderCover = async v => { for (const f of ['Bungee', 'Chewy']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 64.4, L = { T, lt: .5, k: .5, t0: 64, t1: 65, d: 1 }; hideAll(); BAD_.length = 0; BIRDSON = 0; DOF = 0;
  if (v === 0) { strasse(L, { pet: [-32, 0, -150], petRy: .45, petS: GS * .78, pf: [32, 0, -150], pfRy: -.45, pfS: GS * .82, pfMode: 'dance' }); PET.pose(T, { mode: 'shout', j: 1 }); herds(L, { z0: -70, z1: -118, gap: 3.5 });
    hasenAt(L, [[-9, -40, .5], [-12.5, -46, .6], [-8, -52, .7], [-14, -56, .5], [-10.5, -62, .6]], 'shout', { pose: {} }); kartsAt(L, [[9, -40, -.5], [12.5, -46, -.6], [8, -52, -.7], [14, -56, -.5], [10.5, -62, -.6]], 'dance');
    const me = put(ich, 0, 0, -38, 0); actuar(me, 0, [[0, 'hands_head']], { T }); cara(me, T, { expr: 'shock', eyes: 'wide', mouth: 'scream', noBlink: 1 });
    cam([0, 8, -16], [0, 15, -120], 62); sh(V(0, 0, -80), 130); FACES.push(me);
    finishCover(); shoutRings(PET, 1); FX2D.forEach(f => f(octx)); FX2D.length = 0;
    strokeTxt('IN DIESER STADT', W / 2, H * .16, 88, 'Bungee', ['#ffffff', '#ffe9c8'], '#1a0e00', 22, -.02);
    strokeTxt('LINKS', W * .25, H * .245, 104, 'Bungee', ['#ffb15a', '#f06a10'], '#2a1000', 22, -.05, W * .36); strokeTxt('oder', W * .5, H * .25, 70, 'Chewy', '#ffffff', '#111', 14, 0); strokeTxt('RECHTS?', W * .76, H * .245, 104, 'Bungee', ['#fff27a', '#f2b81a'], '#2a1800', 22, .05, W * .4);
    tagBox('…und ich wohne genau auf der Linie', W / 2, H * .86, 56, '#e8141e', '#ffffff', -.02);
  } else { strasse(L, { dusk: true, disco: true, noBunt: true, pet: [-21, 0, -150], petS: GS * .7, pfS: GS * .82, petRy: .45, petMode: 'cheer', petPose: { k: 1, face: { eyes: 'happy', mouth: 'grin' } }, pf: [24, 0, -150], pfRy: -PI / 2 + .5, pfMode: 'lean', pfPose: { k: .45 } }); setLights(1.4); herds(L, { z0: -80, z1: -118, gap: 3.5, mix: .2, hMode: 'dance', kMode: 'dance' });
    hasenAt(L, [[-9, -52, .5], [-12.5, -58, .6], [-8, -64, .7]], 'shock'); kartsAt(L, [[9, -52, -.5], [12.5, -58, -.6], [8, -64, -.7]], 'dance');
    const me = put(ich, 0, 0, -50, 0); actuar(me, 0, [[0, { aRx: 2.95, aRe: .05, aLz: .5, aLx: .3 }]], { T }); cara(me, T, { expr: 'grin', eyes: 'happy', mouth: 'grin', noBlink: 1 }); FACES.push(me);
    POST.push(() => { me.root.updateMatrixWorld(true); attach(JBL, me.aR.hand, [0, -.7, .5], [0, 0, 0], .45); }); confRain(V(0, 0, -60), 3, 70, 30, 30, 26);
    cam([0, 8, -28], [0, 15, -130], 62); sh(V(0, 0, -90), 120);
    finishCover(); notes(JBL.getWorldPosition(V(0, 0, 0)), 1.3, 7, 1.3); FX2D.forEach(f => f(octx)); FX2D.length = 0;
    strokeTxt('IN DIESER STADT', W / 2, H * .16, 88, 'Bungee', ['#ffffff', '#ffe0f0'], '#2a0020', 22, -.02);
    strokeTxt('PETRYK ODER', W / 2, H * .235, 104, 'Bungee', ['#ffb15a', '#f06a10'], '#2a1000', 22, .02); strokeTxt('PAPA FRITA?', W / 2, H * .3, 112, 'Bungee', ['#fff27a', '#f2b81a'], '#2a1800', 22, -.02);
    tagBox('Ich hatte eine bessere Idee', W / 2, H * .86, 56, '#ffffff', '#1a1a3a', .02); } };
