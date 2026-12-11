// ---------- portadas (fuera del vídeo) ----------
// Tipografía nueva para este vídeo: Titan One (redonda y gorda), con Lilita para la etiqueta. Hora dorada (1) y noche con foco (2).
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function tagBox(t, x, y, size, bg, fg, rot = 0) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px Lilita`; const w = c.measureText(t).width + size * .9, h = size * 1.35; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18; c.shadowOffsetY = 8;
  c.fillStyle = '#111'; c.beginPath(); c.roundRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, h * .3); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h * .26); c.fill();
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 0, 3); c.restore(); }
function burst(t, x, y, r, rot = 0) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18; c.beginPath(); for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283, rr = i % 2 ? r * .74 : r; c.lineTo(Math.cos(a) * rr * 1.25, Math.sin(a) * rr); } c.closePath();
  c.fillStyle = '#ffd23f'; c.fill(); c.shadowColor = 'transparent'; c.lineWidth = 10; c.strokeStyle = '#1a1a1a'; c.stroke(); c.font = `${r * .55}px Titan`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 12; c.strokeStyle = '#ffffff'; c.strokeText(t, 0, 4); c.fillStyle = '#e8192c'; c.fillText(t, 0, 4); c.restore(); }
function sparkle(x, y, r, col = '#fff6c0') { const c = octx; c.save(); c.translate(x, y); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 20; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * .28 : r; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fill(); c.restore(); }
function finishCover() { while (POST.length) POST.shift()(); clearFaces(); grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.5; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; camera.updateProjectionMatrix();
  sky.sky.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
// 1: hora dorada en la plaza: Tim delante del tarro gigante lanzando su euro, la campana suena, los vecinos señalan. «IN DIESER STADT · 1 € PRO EX».
// 2: de noche, foco sobre Tim y Lena junto a la fuente, ella con su moneda en la mano y la cara roja; el tarro brilla detrás. «IN DIESER STADT · 3.650 € … UND SIE?».
window.renderCover = async v => { await document.fonts.load('80px Titan'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 30.3, L = { T, lt: .5, k: .5, t0: 30, t1: 31, d: 1 }; hideAll(); BAD_.length = 0; BIRDSON = 0; DOF = 0;
  if (v === 0) { markt(L, { dusk: true }); GL.bell.rotation.z = .35; const p = V(-.6, 0, 13.6);
    const t = put(tim, p.x, 0, p.z, .55); actuar(t, 0, [[0, { aRx: 2.7, aRz: -.15, aRe: .2, aLx: .6, aLz: .3, lean: .06, headX: -.05 }]], { T }); cara(t, T, { expr: 'worried', mouth: 'grimace', noBlink: 1 });
    POST.push(() => { t.root.updateMatrixWorld(true); const hnd = wpos(t.aR.hand); show(BIGCOIN, hnd.x, hnd.y + 1.1, hnd.z + .2, .4, 1.8); });
    [[EX[8], 5.2, 14.4, -.7], [EX[9], 7.6, 11.2, -.9], [EX[2], -6.4, 14.6, .7]].forEach(([c, x, z, ry], i) => { put(c, x, 0, z, ry); actuar(c, 0, [[0, i === 2 ? 'point' : 'point_l']], { T }); cara(c, T + i, { expr: 'shock', mouth: 'o', noBlink: 1 }); });
    cam([.8, 3.6, 31], [-.2, 5.6, 6], 44); sh(V(0, 0, 10), 30); FACES.push(t);
    finishCover(); const hd = proj(hp(t));
    strokeTxt('IN DIESER STADT', W / 2, H * .165, 96, 'Titan', ['#ffffff', '#ffe9c8'], '#2a1400', 22, -.02);
    strokeTxt('1 € PRO EX', W / 2, H * .245, 150, 'Titan', ['#ffe066', '#ffa400'], '#3a1800', 28, .015, W * .86);
    burst('DING!', W * .78, H * .37, 105, .12); tagBox('…und alle hören es', W / 2, H * .845, 62, '#ffffff', '#1a1a3a', -.02); sparkle(W * .14, H * .34, 26); sparkle(W * .9, H * .14, 20);
  } else { markt(L, { night: true }); const lx = -28, lz = 31.5; FLASHL.intensity = 80; FLASHL.position.set(lx + 4, 26, lz + 10); FLASHL.target.position.set(lx + 2, 0, lz); FLASHL.target.updateMatrixWorld();
    const l = put(lena, lx + .4, 0, lz + .6, .35), t = put(tim, lx + 4.2, 0, lz, -.75);
    actuar(l, 0, [[0, { aRx: 1.7, aRe: 1.3, aRz: -.35, aLx: .5, aLe: 1.4 }]], { T }); cara(l, T, { expr: 'shy', mouth: 'tight', blush: 1.3, noBlink: 1 });
    actuar(t, 0, [[0, { ...GEST.shock }]], { T }); cara(t, T, { expr: 'shock', mouth: 'o', noBlink: 1 });
    POST.push(() => { l.root.updateMatrixWorld(true); const q = wpos(l.aR.hand).add(V(0, .5, .2)); show(BIGCOIN, q.x, q.y, q.z, .6, 1.3); });
    cam([lx - 3.5, 4.4, lz + 14], [lx + 2.4, 4.6, lz], 44); sh(V(lx + 2, 0, lz), 20); FACES.push(l, t);
    finishCover(); const c = proj(BIGCOIN.position.clone());
    strokeTxt('IN DIESER STADT', W / 2, H * .165, 96, 'Titan', ['#ffffff', '#dfe6ff'], '#0d1030', 22, -.02);
    strokeTxt('3.650 €', W / 2, H * .245, 150, 'Titan', ['#ffe066', '#ffa400'], '#3a1800', 28, .015);
    strokeTxt('…UND SIE?', W / 2, H * .315, 110, 'Titan', ['#ff9ab0', '#e8192c'], '#3a0010', 24, -.015);
    tagBox('+1 €', c[0] + 120, c[1] - 90, 60, '#ffd23f', '#3a1800', .1); sparkle(W * .12, H * .28, 24); sparkle(W * .88, H * .2, 20); } };
