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
// 1: desde fuera, la ventana redonda de la cocina: Jonas y Lotte pegados al cristal, la raya, medusas y peces alrededor. «IN DIESER STADT · LEBEN WIR UNTER WASSER»
// 2: la sala de control: la pantalla gigante en rojo «90 MINUTEN NOTLUFT», Jonas, Lotte y Mira asustados delante. «IN DIESER STADT · NUR 90 MINUTEN LUFT»
window.renderCover = async v => { for (const f of ['Titan', 'Chewy']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 70.5, L = { T, lt: .5, k: .5, t0: 70, t1: 71, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; NUBEN.update(T); DOF = 0;
  if (v === 0) { kueche(); kneel(jonas, HX + 1.3, BY, BZ + .6, PI, L, { aRx: 2.6, aRz: .4, aRe: .4 }); cara(jonas, T, { expr: 'joy', noBlink: 1 }); kneel(lotte, HX - 1.4, BY, BZ + .6, PI, L, { aLx: 2.0, aLz: -.3, aLe: .2, aRx: 2.0, aRz: .3, aRe: .2 }); cara(lotte, T, { expr: 'joy', noBlink: 1 });
    show(ROCHEN, HX - 6, 18, HZ - 22, PI / 2 + .4); ROCHEN.swim(1.1); for (let i = 0; i < 8; i++) { const q = show(QUAL[i], HX - 8 + (i % 4) * 5.4, 4 + Math.floor(i / 4) * 12 + (i % 2) * 2, HZ - 18 - (i % 3) * 2, 0, 1.1); q.pulse(T, i); }
    cam([HX + .4, 9.4, HZ - 33], [HX, 9.6, HZ - 9], 52); sh(V(HX, 0, HZ - 10), 40);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 72, 'Titan', ['#ffffff', '#dff4ff'], '#04182a', 20, -.02);
    strokeTxt('LEBEN WIR UNTER WASSER', W / 2, H * .222, 92, 'Titan', ['#bff4ff', '#2ad8ff', '#1a6ad8'], '#02102a', 24, .02);
    tagBox('…bis die Luft knapp wird', W / 2, H * .862, 58, '#ffc81a', '#1a1200', -.02);
  } else { use('CR'); tech(.75, 45); sh(crp(0, 0, 0), 50); seatTechs(T, 8, 'shock'); CR.alarm(true, T); CR.BIG.draw('cov90b', (c, w, h) => { ui(c, w, h, null); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${h * .44}px ${FONT}`; c.fillStyle = '#ff3a2a'; c.shadowColor = '#ff3a2a'; c.shadowBlur = 30; c.fillText('90', w / 2, h * .62); c.shadowBlur = 0; c.font = `700 ${h * .08}px ${FONT}`; c.fillStyle = '#ffffff'; c.fillText('MINUTEN NOTLUFT', w / 2, h * .9); }); airPanels(90);
    for (const [c, x, e] of [[lotte, -2.6, 'scared'], [jonas, 0, 'shock'], [mira, 2.6, 'shock']]) { put(c, CRX + x, 0, -13, -x * .08); actuar(c, 0, [[0, c === jonas ? GEST.hands_head : c === lotte ? GEST.hug_self : GEST.shock]], { T }); cara(c, T, { expr: e, noBlink: 1 }); }
    cam([CRX, 13, 8], [CRX, 6.4, -18], 54); TINT = 'rgba(255,0,0,.06)';
    finishCover(T); octx.fillStyle = TINT; octx.fillRect(0, 0, W, H);
    strokeTxt('IN DIESER STADT', W / 2, H * .145, 72, 'Titan', ['#ffffff', '#ffe0e0'], '#2a0000', 20, -.02);
    strokeTxt('NUR 90 MINUTEN LUFT', W / 2, H * .205, 98, 'Titan', ['#ffd0c0', '#ff5a3a', '#d81a1a'], '#2a0000', 26, .02);
    tagBox('…und die schwarze Flut kommt', W / 2, H * .87, 54, '#111111', '#ffffff', .02); } };
