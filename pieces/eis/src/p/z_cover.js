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
// 1: la plaza de hielo desde arriba: Mats boca abajo mirando a los Geister monstruosos de debajo; círculo rojo a una cara. «IN DIESER STADT · DER BODEN IST AUS EIS»
// 2: el campanario: Mats golpea el cielo de hielo con la grieta del hombre gordo; la luz azul entra por el agujero. «IN DIESER STADT · UNSER HIMMEL IST EIS»
window.renderCover = async v => { for (const f of ['Titan', 'Chewy']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 70.5, L = { T, lt: .5, k: .5, t0: 70, t1: 71, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; BIRDSON = 0; DOF = 0;
  if (v === 0) { stSet(); unterEis(L, 0, 0, 12, { sp: 5.5, cols: 4, var: .6, expr: 'angry' }); const g = GEIST.find(c => c.root.visible); const gp = hp(g);
    put(mats, gp.x + 1.4, .62, gp.z + 6.4, PI); mats.root.rotation.order = 'YXZ'; mats.root.rotation.set(PI / 2, PI, 0); mats.blob.visible = false; actuar(mats, 0, [[0, { aLx: 1.7, aRx: 1.7, aLe: 2.2, aRe: 2.2, aLz: -.35, aRz: -.35, headX: -.9 }]], { T }); cara(mats, T, { expr: 'gasp', noBlink: 1 });
    cam([gp.x + 1, 15, gp.z + 9], [gp.x + .6, -1.5, gp.z + 2.4], 50); sh(V(gp.x, 0, gp.z), 30);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 72, 'Titan', ['#ffffff', '#dff4ff'], '#04182a', 20, -.02);
    strokeTxt('DER BODEN IST AUS EIS', W / 2, H * .222, 92, 'Titan', ['#e8ffff', '#7ae8ff', '#1a9ad8'], '#021a2a', 26, .02);
    ringAt(gp, 120);
    tagBox('…und darunter sind SIE', W / 2, H * .862, 58, '#d8141e', '#ffffff', -.02);
  } else { himSet(); snowUpTo(9, L); HIM.setHole(5); HIM.rim.visible = true; HIM.beam.material.opacity = .12; const TOPc = V(-40, 79.6, -112.5); put(mats, TOPc.x, TOPc.y + 1.2, TOPc.z, .3); actuar(mats, 0, [[0, { aRx: 3.0, aRz: .1, aRe: .1, aLx: 2.6, aLz: .4, headX: -.7 }]], { T }); cara(mats, T, { expr: 'shout', mouth: 'talk_wide', noBlink: 1 });
    TL.intensity = 90; TL.position.set(TOPc.x + 3, TOPc.y + 5, TOPc.z + 5); maedchen.root.visible = false;
    cam([TOPc.x + 9, TOPc.y + 1, TOPc.z + 13], [TOPc.x - 1, TOPc.y + 6.6, TOPc.z - 1], 54); sh(V(TOPc.x, TOPc.y, TOPc.z), 30);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 72, 'Titan', ['#ffffff', '#dff4ff'], '#04182a', 20, -.02);
    strokeTxt('UNSER HIMMEL IST EIS', W / 2, H * .222, 96, 'Titan', ['#ffe680', '#ffc81a', '#ff6a1a'], '#2a1200', 26, .02);
    tagBox('…und jemand schaut runter', W / 2, H * .862, 56, '#1a9ad8', '#ffffff', .02); } };
