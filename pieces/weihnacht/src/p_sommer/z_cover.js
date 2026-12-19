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
// 1: el Schultor: Emil (sombrero, manguitos) entre los dos tarros, con su piedra en alto, la cola de niños; círculo en el tarro NICHT BEREIT. «IN DIESER STADT · 5 JAHRE SOMMER»
// 2: el Freibad: Emil en la punta del Sprungturm, la ciudad entera mirando, Leon con la corona abajo. «IN DIESER STADT · DER STUBENHOCKER»
window.renderCover = async v => { for (const f of ['Titan', 'Chewy']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 70.5, L = { T, lt: .5, k: .5, t0: 70, t1: 71, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; NUBEN.update(T); BIRDSON = 0; DOF = 0;
  if (v === 0) { sgSet(.06, .75); put(emil, SGX, 0, 1.2, 0); actuar(emil, 0, [[0, { aRx: 2.7, aRz: .15, aRe: .2, aLx: .4, aLz: .5, lean: -.05 }]], { T }); cara(emil, T, { expr: 'shock', eyes: 'wide', mouth: 'o', noBlink: 1 });
    POST.push(() => { const h = handW(emil); show(STEINE[0], h.x, h.y + .5, h.z, 0, 1.6); });
    for (let i = 0; i < 6; i++) { const c = KIDS[i * 5 % 34]; kid(c, SGX + (i % 2 ? 1 : -1) * (3.6 + (i >> 1) * 1.6), 3.2 + (i >> 1) * 1.4, L, i, i % 3 ? 'point' : 'shock', { face: V(SGX, 3, 1) }); }
    cam([SGX + .4, 5.8, 21], [SGX, 4.2, -1], 48); sh(V(SGX, 0, -2), 34);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 72, 'Titan', ['#ffffff', '#fff0c0'], '#1a0e00', 20, -.02);
    strokeTxt('5 JAHRE SOMMER', W / 2, H * .222, 108, 'Titan', ['#ffe680', '#ffc81a', '#ff7a1a'], '#3a1000', 26, .02);
    ringAt(sgp(-2.6, 4.2, -4), 125);
    tagBox('…weil einer nicht bereit ist', W / 2, H * .862, 54, '#e8202a', '#ffffff', -.02);
  } else { fbSet(); put(emil, FBX, 16.1, -10.4, 0); actuar(emil, 0, [[0, { aRx: 2.3, aRe: 2.4, aRz: -.3, aLx: .6, aLz: .7 }]], { T }); cara(emil, T, { expr: 'determined', eyes: 'closed', mouth: 'flat', noBlink: 1 });
    for (let i = 0; i < 12; i++) { const c = i < 10 ? KIDS[i * 3 % 34] : ELT[i]; kid(c, FBX - 12.5 + (i % 6) * 5, 14.2 + (i >= 6 ? 2.2 : 0), L, i, i % 2 ? 'point' : 'shock', { face: V(FBX, 16, -10) }); applyPose(c, { headX: -.5, aRx: i % 2 ? 2.6 : .9, aRe: .1 }); }
    put(leon, FBX + 1, 0, 12.6, PI); applyPose(leon, { headX: -.6 }); cara(leon, T, { expr: 'shock', mouth: 'o', noBlink: 1 });
    cam([FBX + 4, 3.4, 30], [FBX + .6, 14.6, -9], 50); sh(V(FBX, 0, 0), 50);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 72, 'Titan', ['#ffffff', '#dff4ff'], '#04182a', 20, -.02);
    strokeTxt('DER STUBENHOCKER', W / 2, H * .222, 100, 'Titan', ['#bff4ff', '#2ad8ff', '#1a6ad8'], '#02102a', 26, .02);
    tagBox('…muss springen', W / 2, H * .862, 60, '#ffc81a', '#1a1200', .02); } };
