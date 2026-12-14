// ---------- portadas (fuera del vídeo; 1080×1920, lo importante entre y = 240 y 1680) ----------
// Tipografía de este vídeo: Titan One (título) + Chewy (etiqueta).
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24; c.shadowOffsetY = 12; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); fill.forEach((f, i) => g.addColorStop(i / (fill.length - 1), f)); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function tagBox(t, x, y, size, bg, fg, rot = 0) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px Chewy`; const w = c.measureText(t).width + size * .9, h = size * 1.4; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18; c.shadowOffsetY = 8;
  c.fillStyle = '#111'; c.beginPath(); c.roundRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, h * .3); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h * .26); c.fill();
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 0, 4); c.restore(); }
function ringAt(p3, r) { const [x, y] = proj(p3), c = octx; c.save(); c.lineWidth = 30; c.strokeStyle = '#111'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.lineWidth = 18; c.strokeStyle = '#ff1a1a'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.restore(); }
function finishCover(T) { while (POST.length) POST.shift()(); autoBal(T); grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .55; grade.uniforms.sat.value = 1.5; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; camera.updateProjectionMatrix();
  sky.sky.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H);
  if (TINT) { octx.fillStyle = TINT; octx.fillRect(0, 0, W, H); } }
// 1: de día en la plaza: Paul y Ronja atados por el nudo gordo (círculo rojo), sus globos rojo y amarillo pegados; la gente los señala. «IN DIESER STADT · DER KNOTEN»
// 2: de noche en el cuarto: Ronja con la tijera abierta sobre la cuerda roja; Paul abre los ojos. «IN DIESER STADT · DIE SCHERE»
window.renderCover = async v => { for (const f of ['Titan', 'Chewy']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 52.4, L = { T, lt: .5, k: .5, t0: 52, t1: 53, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; NUBEN.update(T); BIRDSON = 0; DOF = 0;
  if (v === 0) { stadt(L); put(paul, -2.2, 0, 10, .3); put(ronja, 2.2, 0, 10, -.3); actuar(paul, 0, [[0, { aLx: .7, aLz: .2, aRx: .4, aRz: .6, aRe: 1.4 }]], { T }); actuar(ronja, 0, [[0, { aRx: .7, aRz: .2, aLx: 2.4, aLz: .3 }]], { T });
    cara(paul, T, { expr: 'shock', eyes: 'wide', mouth: 'o', noBlink: 1 }); cara(ronja, T, { eyes: 'happy', mouth: 'grin', noBlink: 1 });
    const kp = V(0, 3.6, 11.2); paar(paul, ronja, T, { k: 1, kp, ks: 1.4, up: 6.2, sway: 0 });
    crowdAt(L, 0, 6, 8, 9, 16, 31, { mode: 'point', face: V(0, 3, 10) });
    cam([0, 6.4, 29], [0, 7.4, 10], 50); sh(V(0, 0, 10), 40);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 70, 'Titan', ['#ffffff', '#fff0c0'], '#1a0e00', 20, -.02);
    strokeTxt('DER KNOTEN', W / 2, H * .218, 112, 'Titan', ['#ffe680', '#ffc81a', '#ff7a1a'], '#3a1000', 26, .02);
    ringAt(kp, 120);
    tagBox('…geht nie wieder auf', W / 2, H * .862, 56, '#e8202a', '#ffffff', -.02);
  } else { haus(L, { night: 1 }); TINT = 'rgba(10,14,60,.12)'; const X0 = PHX + 6, Z0 = 18;
    put(paul, X0 - 2.2, 0, Z0, .3); put(ronja, X0 + 2.2, 0, Z0, -.3); actuar(paul, 0, [[0, { aLx: .7, aLz: .2, aRx: .5, aRz: .5, aRe: 1.6, lean: -.1 }]], { T }); actuar(ronja, 0, [[0, { aRx: .7, aRz: .2, aLx: 1.5, aLz: -.4, aLe: .3, lean: .1 }]], { T });
    cara(paul, T, { expr: 'terror', noBlink: 1 }); cara(ronja, T, { expr: 'cry', noBlink: 1 }); tears(ronja, T);
    const kp = V(X0, 3.6, Z0 + 1.2); paar(paul, ronja, T, { k: .9, kp, ks: 1.3, up: 6.2, sway: 0 });
    POST.push(() => { const p = V(X0 - 1.3, 4.5, Z0 + 1.7); show(SCHERE2, p.x, p.y, p.z, 0, .95); SCHERE2.rotation.set(0, 0, PI - .35); SCHERE2.open(.9); });
    sterne(.5, 4, 3, .04, .14); sterne(1.1, 3, 8, .04, .14);
    cam([X0, 6.4, Z0 + 19], [X0, 7.4, Z0], 50); sh(V(X0, 0, Z0), 40);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 70, 'Titan', ['#ffffff', '#dfe4ff'], '#0a0a20', 20, -.02);
    FX2D.forEach(f => f(octx)); FX2D.length = 0; ringAt(V(PHX + 6 - .5, 3.9, 19.3), 118);
    strokeTxt('DIE SCHERE', W / 2, H * .218, 116, 'Titan', ['#ff9a8a', '#ff2a2a', '#b00010'], '#2a0004', 26, .02);
    tagBox('…an meiner Schnur', W / 2, H * .862, 58, '#ffc81a', '#1a1200', .02); } };
