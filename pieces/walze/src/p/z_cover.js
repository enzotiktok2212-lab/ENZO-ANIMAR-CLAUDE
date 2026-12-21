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
// 1: la Walze de piedra gigante rodando por el valle, vista de tres cuartos (se ve que es un rodillo), polvo y piedras; delante el pueblo huye corriendo
//    con las casas sobre ruedas; Paul, el único que se para, con círculo rojo. «IN DIESER STADT · DARFST DU NIE STEHEN BLEIBEN» + «SONST…» con flecha a la Walze
// 2: el secreto: la cara lateral de la Walze con la espiral y casas atrapadas entre las capas; Paul arriba señalando. «WAS IST IN DER WALZE?»
window.renderCover = async v => { for (const f of ['Titan', 'Chewy']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 70.5, L = { T, lt: .5, k: .5, t0: 70, t1: 71, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; NUBEN.update(T); BIRDSON = 0; DOF = 0;
  if (v === 0) { const zW = valle(L, { m: 'day', zW: -100, v: 0, n: 34, spread: 120, ss: 2.2, steine: 20, mo: { fog: .0004 } }); SUNDISK.visible = false; TAL.deco.visible = false; WALZE.scale.x = .14;
    zugHaus(L, 0, -16, 120); zugHaus(L, 1, 14, 132); pueblo(L, 0, 182, 30, 30, 34, { seed: 3, expr: 'scared', k: 1.2 });
    RUN.concat(KIDS).forEach(c => { if (c.root.visible) { c.root.rotation.y = .15; if (Math.abs(c.root.position.x - 15) < 5 && c.root.position.z > 195) c.root.position.x -= 10; cara(c, T, { expr: 'scared', mouth: 'o', noBlink: 1 }); } });
    put(paul, 15, 0, 206, .45); actuar(paul, 0, [[0, { ...GEST.fists, lLx: .15, lRx: -.15 }]], { T }); cara(paul, T, { expr: 'determined', noBlink: 1 });
    cm([34, 7, 246, -6, 26, 150, 62], [34, 7, 246, -6, 26, 150, 62], 0); sh(V(0, 0, 190), 60);
    finishCover(T);
    strokeTxt('IN DIESER STADT DARFST DU', W / 2, H * .145, 64, 'Titan', ['#ffffff', '#fff0c0'], '#1a0e00', 18, -.02);
    strokeTxt('NIE STEHEN BLEIBEN!', W / 2, H * .21, 100, 'Titan', ['#ffe680', '#ffc81a', '#ff3a1a'], '#3a0000', 26, .02);
    ringAt(hp(paul).add(V(0, -1.2, 0)), 120);
    tagBox('…sonst kommt DIE WALZE', W / 2, H * .868, 60, '#d8141e', '#ffffff', -.02);
  } else { use('SCH'); dusk(); renderer.toneMappingExposure = 1.15; hemi.intensity = 1.6; const hs = []; SCH.g.updateMatrixWorld(true); SCH.g.traverse(o => { if (o.door) { const p = o.getWorldPosition(V(0, 0, 0)); if (Math.abs(p.y - 22.4) < 1 && Math.abs(p.x - SCHX) < 120) hs.push(p); } });
    hs.sort((a, b) => Math.abs(a.x - SCHX) - Math.abs(b.x - SCHX)); const h0 = hs[0] || V(SCHX, 22.4, -18); const cx = h0.x;
    FILL.intensity = 140; FILL.color.setRGB(1, .86, .66); FILL.position.set(cx + 2, 30, 6);
    put(paul, cx + 6, 22.4, -4, -.5); actuar(paul, 0, [[0, { aLx: 2.4, aLz: .5, aLe: .1, aRx: .3, headX: .1, headY: .5 }]], { T }); cara(paul, T, { expr: 'shock', mouth: 'o', noBlink: 1 });
    cm([cx + 8, 29, 26, cx + 3, 26.5, -12, 50], [cx + 8, 29, 26, cx + 3, 26.5, -12, 50], 0); sh(V(cx, 22, -10), 30);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .14, 72, 'Titan', ['#ffffff', '#ffe8f4'], '#2a0016', 20, -.02);
    strokeTxt('HÄUSER IN', W / 2, H * .205, 104, 'Titan', ['#ffd0ec', '#ff7ab8', '#d8146a'], '#2a0016', 26, .02);
    strokeTxt('DER WALZE?!', W / 2, H * .27, 104, 'Titan', ['#ffd0ec', '#ff7ab8', '#d8146a'], '#2a0016', 26, -.01);
        tagBox('…ganze Dörfer!', W / 2, H * .845, 62, '#ffc81a', '#1a1200', .02); } };
