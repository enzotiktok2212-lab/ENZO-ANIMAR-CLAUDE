// ---------- portadas (1080×1920, lo importante entre y = 240 y 1680) — Titan One + Chewy ----------
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24; c.shadowOffsetY = 12; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); fill.forEach((f, i) => g.addColorStop(i / (fill.length - 1), f)); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function tagBox(t, x, y, size, bg, fg, rot = 0) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px Chewy`; const w = c.measureText(t).width + size * .9, h = size * 1.4; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18; c.shadowOffsetY = 8;
  c.fillStyle = '#111'; c.beginPath(); c.roundRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, h * .3); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h * .26); c.fill();
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 0, 4); c.restore(); }
function ringAt(p3, r) { const [x, y] = proj(p3), c = octx; c.save(); c.lineWidth = 30; c.strokeStyle = '#111'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.lineWidth = 18; c.strokeStyle = '#ff1a1a'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.restore(); }
function finishCover(T) { while (POST.length) POST.shift()(); for (const u of UPD) u(T); grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .55; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; camera.updateProjectionMatrix();
  sky.sky.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
// 1: el valle: el pueblo corre hacia cámara, la Walze gigante detrás; Paul es el único parado, con el círculo rojo. «IN DIESER STADT · NIE STEHEN BLEIBEN!»
// 2: atardecer: Paul en lo alto de la Walze, la espiral de capas a su lado. «IN DIESER STADT · WER SCHIEBT DIE WALZE?»
window.renderCover = async v => { for (const f of ['Titan', 'Chewy']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 70.5, L = { T, lt: .5, k: .5, t0: 70, t1: 71, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; NUBEN.update(T); BIRDSON = 0; DOF = 0;
  if (v === 0) { valle(L, { m: 'grau', zW: -60, v: 0, n: 30, spread: 120, steine: 12 }); pueblo(L, 0, 52, 24, 26, 22, { seed: 3, expr: 'scared' }); RUN.concat(KIDS).forEach(c => { if (c.root.visible && Math.abs(c.root.position.x) < 4 && c.root.position.z > 52) c.root.position.x += 7; });
    put(paul, 0, 0, 62, 0); actuar(paul, 0, [[0, { ...GEST.fists, lLx: .15, lRx: -.15 }]], { T }); cara(paul, T, { expr: 'determined', noBlink: 1 });
    cm([0, 7, 84, 0, 4.5, 50, 50], [0, 7, 84, 0, 4.5, 50, 50], 0); sh(V(0, 0, 60), 50);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .17, 72, 'Titan', ['#ffffff', '#fff0c0'], '#1a0e00', 20, -.02);
    strokeTxt('NIE STEHEN BLEIBEN!', W / 2, H * .24, 96, 'Titan', ['#ffe680', '#ffc81a', '#ff3a1a'], '#3a0000', 26, .02);
    ringAt(hp(paul).add(V(0, -1.0, 0)), 240);
    tagBox('…außer mir', W / 2, H * .84, 64, '#d8141e', '#ffffff', -.02);
  } else { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); SUNDISK.position.set(-900, 330, -1400); const top = 2 * WALZE.R; put(paul, 738, top, zW + 4, 1.1); actuar(paul, 0, [[0, { aRx: 2.4, aRz: .2, aRe: .2, aLx: .3, headX: -.1 }]], { T }); cara(paul, T, { expr: 'shock', mouth: 'o', noBlink: 1 });
    cm([762, top + 4, zW + 22, 736, top + .5, zW + 1, 50], [762, top + 4, zW + 22, 736, top + .5, zW + 1, 50], 0); sh(V(738, top, zW), 30);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .17, 72, 'Titan', ['#ffffff', '#ffe8f4'], '#2a0016', 20, -.02);
    strokeTxt('WER SCHIEBT', W / 2, H * .235, 104, 'Titan', ['#ffd0ec', '#ff7ab8', '#d8146a'], '#2a0016', 26, .02);
    strokeTxt('DIE WALZE?', W / 2, H * .3, 104, 'Titan', ['#ffd0ec', '#ff7ab8', '#d8146a'], '#2a0016', 26, -.01);
    tagBox('…niemand hat nachgesehen', W / 2, H * .84, 58, '#ffc81a', '#1a1200', .02); } };
