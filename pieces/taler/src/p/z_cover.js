// ---------- portadas (fuera del vídeo; 1080×1920; lo importante entre y = 250 y 1480, 60 px libres a la derecha) ----------
// Tipografía de este vídeo: Rammetto One (título, con relieve y degradado) + Carter One (etiqueta).
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .86) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 26; c.shadowOffsetY = 12;
  for (let d = 9; d > 0; d -= 1.5) { c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, d); c.fillStyle = stroke; c.fillText(t, 0, d); } c.shadowColor = 'transparent';
  c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0);
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); fill.forEach((f, i) => g.addColorStop(i / (fill.length - 1), f)); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0);
  c.globalAlpha = .35; c.fillStyle = '#ffffff'; c.save(); c.beginPath(); c.rect(-tw, -size * .55, tw * 2, size * .32); c.clip(); c.fillText(t, 0, 0); c.restore(); c.restore(); }
function tagBox(t, x, y, size, bg, fg, rot = 0) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px Carter`; const w = c.measureText(t).width + size * .9, h = size * 1.45; c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillStyle = '#0a0a12'; c.beginPath(); c.roundRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, h * .3); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h * .26); c.fill();
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 0, 4); c.restore(); }
function ringAt(p3, r) { const [x, y] = proj(p3), c = octx; c.save(); c.lineWidth = 30; c.strokeStyle = '#111'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.lineWidth = 18; c.strokeStyle = '#ff1a1a'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.restore(); }
function finishCover(T) { while (POST.length) POST.shift()(); grade.uniforms.sharp.value = 1.3; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.35; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; camera.updateProjectionMatrix();
  const dir = new THREE.Vector3(); camera.getWorldDirection(dir); const ctr = camera.position.clone().addScaledVector(dir, 14); AIR.update(T, ctr, 'nieve', 1); FILL.position.copy(camera.position).add(V(0, 3, 0));
  for (const g of GLOWS) { const on = SETS.MG.visible && Math.abs(g.p.x) < 400; g.s.visible = g.cone.visible = g.pool.visible = on; } const near = GLOWS.filter(g => g.s.visible).map(g => [g.p.distanceTo(ctr), g]).sort((a, b) => a[0] - b[0]); LL.forEach((l, j) => { const n = near[j]; if (n) { l.position.copy(n[1].p).add(V(0, -1, 0)); l.intensity = 55 * LITK.k; } });
  sky.sky.position.copy(camera.position); ao.enabled = true; bokeh.enabled = true; bokeh.uniforms.focus.value = camera.position.distanceTo(CAMT); bokeh.uniforms.aperture.value = .0011; bokeh.uniforms.maxblur.value = .008; composer.render(); ao.enabled = false; bokeh.uniforms.maxblur.value = .01;
  octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H);
  if (TINT) { octx.fillStyle = TINT; octx.fillRect(0, 0, W, H); } const g = octx.createLinearGradient(0, 0, 0, H * .26); g.addColorStop(0, 'rgba(0,0,8,.75)'); g.addColorStop(1, 'rgba(0,0,8,0)'); octx.fillStyle = g; octx.fillRect(0, 0, W, H * .26);
  const g2 = octx.createLinearGradient(0, H, 0, H * .74); g2.addColorStop(0, 'rgba(0,0,8,.8)'); g2.addColorStop(1, 'rgba(0,0,8,0)'); octx.fillStyle = g2; octx.fillRect(0, H * .74, W, H * .26); }
// 1: Tim en primer plano en la calle nevada, con el Glückstaler brillando en la mano y cara de miedo; detrás, desenfocados, cazadores con linternas, focos y perros
// 2: el alcalde Graf le pone el Taler a Papa en la mano, sonrisa de político; detrás la multitud con antorchas y el bombo
window.renderCover = async v => { for (const f of ['Rammetto', 'Carter']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 30.4, L = { T, lt: .5, k: .5, t0: 30, t1: 31, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; NUBEN.update(T); blink(T); DOF = 0;
  if (v === 0) { gasse(L, { fog: .011 }); put(tim, 0, 0, 8, .12); actuar(tim, 0, [[0, { aRx: 1.9, aRz: .2, aRe: .5, aLx: .9, aLz: -.2, aLe: 1.6, lean: -.08, headX: -.08, headY: -.1 }]], { T }); cara(tim, T, { expr: 'fear', eyes: 'terror', mouth: 'o', noBlink: 1 }); breath(tim, T);
    inHand(TALER, tim, 'R', [0, -1.25, .3], [.1, .5, 0], .8);
    hunters(L, -2, -14, 12, 5, { ry: 0, r0: 2, r1: 10, face: PT(0, 0, 40), beams: 6, gap: 0, mode: 'walk', speed: 0 }); HUNDE.forEach((h, i) => { show(h, -6 + i * 5, 0, -4 + (i % 2) * 2, 0); h.headG.rotation.x = -.1; });
    show(RG2, 8, 0, -22, -.3); RG2.spots.forEach(s => s.material.emissiveIntensity = 3.4); POST.push(() => { RG2.spots.forEach((s, j) => { const p = wpos(s); beam(p, p.clone().add(V(-6 + j * 4, -6, 40)), .35, .9); }); const p = wpos(TALER); glowAt(p, 160, 0xffc040, 2); });
    cam([.6, 6.3, 17.2], [1.4, 5.0, 8], 46); sh(V(0, 0, 4), 40);
    finishCover(T); POST.length = 0; { const p = wpos(TALER); FX2D.length = 0; rays(p, T, .55); sparkle(p, T, 14, 150); FX2D.forEach(f => f(octx)); FX2D.length = 0; }
    strokeTxt('IN DIESER STADT', W / 2, 330, 62, 'Rammetto', ['#ffffff', '#cfe0ff'], '#050814', 16, -.02);
    strokeTxt('WIR HABEN', W / 2, 432, 104, 'Rammetto', ['#ffffff', '#e8eeff'], '#050814', 22, .01);
    strokeTxt('GEWONNEN', W / 2, 560, 132, 'Rammetto', ['#fff4b0', '#ffc81a', '#e07a10'], '#2a1000', 26, -.015);
    tagBox('…jetzt jagt uns die Stadt', W / 2, 1480, 52, '#d81a2a', '#ffffff', -.02);
  } else { gasse(L); const P0 = V(0, 0, -6);
    put(papa, -2.2, 0, -7, .35); put(graf, 2.4, 0, -6.6, -.45); actuar(papa, 0, [[0, { aRx: .95, aRz: -.25, aRe: .7, headX: .2 }]], { T }); actuar(graf, 0, [[0, { aRx: .95, aRz: -.25, aRe: .7, aLx: .5, aLz: .5, aLe: 1.2 }]], { T });
    cara(papa, T, { expr: 'fear', eyes: 'scared', mouth: 'grimace', noBlink: 1 }); cara(graf, T, { expr: 'smug', eyes: 'squint', mouth: 'grin', noBlink: 1 }); breath(papa, T); breath(graf, T);
    inHand(TALER, graf, 'R', [0, -1.25, .35], [PI / 2, 0, 0], .62);
    crowdAt(L, 0, -2, 14, 7, 15, 61, { mode: i => i % 3 ? 'torch' : 'stare', face: V(0, 4, -7), gap: 1.6 }); show(TROMMEL, -10, 0, -14, PI / 4, .85);
    POST.push(() => { const p = wpos(TALER); glowAt(p, 160, 0xffc040, 2); });
    cam([.2, 6.4, 8.5], [.1, 6.2, -6.8], 44); sh(V(0, 0, -6), 30);
    finishCover(T); POST.length = 0; { const p = wpos(TALER); FX2D.length = 0; rays(p, T, .5); sparkle(p, T, 12, 140); FX2D.forEach(f => f(octx)); FX2D.length = 0; ringAt(p, 80); }
    strokeTxt('IN DIESER STADT', W / 2, 330, 62, 'Rammetto', ['#ffffff', '#cfe0ff'], '#050814', 16, -.02);
    strokeTxt('1 JAHR', W / 2, 438, 112, 'Rammetto', ['#ffffff', '#e8eeff'], '#050814', 22, .01);
    strokeTxt('GLÜCK', W / 2, 570, 140, 'Rammetto', ['#fff4b0', '#ffc81a', '#e07a10'], '#2a1000', 26, -.015);
    tagBox('…oder eine Nacht Jagd', W / 2, 1470, 54, '#ffc81a', '#1a1200', .02); } };
