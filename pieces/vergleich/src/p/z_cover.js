// ---------- portadas (fuera del vídeo) ----------
// Tipografía nueva para este vídeo: Bangers (cómic), con Lilita para la línea pequeña. Pegatinas 2D por encima, AO y luz de tarde.
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function tagBox(t, x, y, size, bg, fg, rot = 0) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px Lilita`; const w = c.measureText(t).width + size * .9, h = size * 1.35; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18; c.shadowOffsetY = 8;
  c.fillStyle = '#111'; c.beginPath(); c.roundRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, h * .3); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h * .26); c.fill();
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 0, 3); c.restore(); }
function finishCover() { grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; camera.updateProjectionMatrix();
  sky.sky.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
function sparkle(x, y, r, col = '#fff6c0') { const c = octx; c.save(); c.translate(x, y); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 20; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * .28 : r; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fill(); c.restore(); }
function flagSticker(kind, x, y, w, rot) { const c = octx, h = w * .62; c.save(); c.translate(x, y); c.rotate(rot); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 16; c.fillStyle = '#fff'; c.fillRect(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20); c.shadowColor = 'transparent';
  const cols = kind === 'de' ? ['#111111', '#dd0000', '#ffce00'] : ['#c8102e', '#ffffff', '#c8102e']; cols.forEach((col, i) => { c.fillStyle = col; c.fillRect(-w / 2, -h / 2 + i * h / 3, w, h / 3 + 1); }); c.restore(); }

// 1: en el hueco del Schlagbaum: Max en el centro, alemanes con banderas a la izquierda y austriacos a la derecha gritándose a través de él.
// 2: las dos pantallas gigantes en rojo «DIE GRENZE WIRD … GESCHLOSSEN»; Max y Jonas, uno a cada lado del cristal, con las manos en el vidrio.
window.renderCover = async v => { await document.fonts.load('80px Bang'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 20.3, L = { T, lt: 1, k: 1, t0: 20, t1: 21 }; hideAll(); BAD_.length = 0; BIRDSON = 0; DOF = 0;
  if (v === 0) { town(L, { dusk: true, noVI: true }); GS.SB.visible = false; const p = V(0, 0, 24.5);
    const m = put(max, p.x, 0, p.z, .42); actuar(m, 0, [[0, { ...GEST.shock, headX: -.05 }]], { T }); cara(m, T, { expr: 'shock', mouth: 'o', noBlink: 1 });
    [[-1, DE], [1, AT]].forEach(([s, list]) => [[3.4, 21.5], [6.2, 23.6], [4.8, 18.4], [8.6, 20.2], [10.6, 17]].forEach(([dx, z], i) => { const c = put(list[i + 3], s * dx, 0, z, -s * .55); flagWave(c, s < 0 ? 'de' : 'at', L, i, { l: i % 2 === 0 }); cara(c, T + i, { expr: 'angry', eyes: 'angry', mouth: i % 2 ? 'talk_wide' : 'grimace', noBlink: 1 }); }));
    cam([p.x + 6.4, 5.6, p.z + 14], [p.x - .4, 4.9, p.z], 44); sh(V(0, 0, 22), 30); FACES.push(m); clearFaces();
    finishCover();
    const hd = proj(hp(m).add(V(0, .3, 0))), ft = proj(V(p.x, 0, p.z)); ringMark(hd[0], hd[1] + (ft[1] - hd[1]) * .3, 165, (ft[1] - hd[1]) * .52);
    strokeTxt('IN DIESER STADT', W / 2, H * .17, 104, 'Bang', ['#ffffff', '#dfe8ff'], '#0d1030', 24, -.02);
    flagSticker('de', W * .17, H * .255, 120, -.12); flagSticker('at', W * .83, H * .255, 120, .12);
    strokeTxt('LINKS DEUTSCH', W / 2, H * .25, 120, 'Bang', ['#ffe066', '#ffb000'], '#2a1400', 26, -.02, W * .62);
    strokeTxt('RECHTS ÖSTERREICH', W / 2, H * .315, 116, 'Bang', ['#ffffff', '#ffb8b8'], '#5a0010', 26, .015, W * .74);
    tagBox('…und ich bin dazwischen', W / 2, H * .8, 64, '#ffd23f', '#14143a', -.02);
    sparkle(W * .08, H * .16, 26); sparkle(W * .92, H * .19, 22);
  } else { town(L, { dusk: true, noScreens: true, noBunt: true }); for (const i of [0, 1]) { const q = GS.SCR[i]; drawWarn(q.cv.getContext('2d'), 800, 450, 1, 0.07); q.tx.needsUpdate = true; } GS.SB.visible = false;
    const m = put(max, -21.4, 0, -31.5, .05), j = put(jonas, -25, 0, -31, .2);
    actuar(m, 0, [[0, { ...GEST.shock }]], { T }); actuar(j, 0, [[0, { aRx: 2.6, aRz: -.1, aRe: .2, aLx: .4, headX: -.05 }]], { T }); cara(m, T, { expr: 'shock', mouth: 'o', noBlink: 1 }); cara(j, T, { expr: 'shock', mouth: 'grimace', noBlink: 1 });
    cam([-22.6, 5.8, -17], [-23.6, 8.8, -46], 54); sh(V(-23, 0, -31), 30); FACES.push(m, j); clearFaces();
    finishCover();
    strokeTxt('IN DIESER STADT', W / 2, H * .47, 104, 'Bang', ['#ffffff', '#ffe2e2'], '#2a0008', 24, -.02);
    strokeTxt('GRENZE ZU!', W / 2, H * .82, 160, 'Bang', ['#ff6a6a', '#d0001a'], '#2a0000', 30, .02); sparkle(W * .1, H * .64, 24); sparkle(W * .9, H * .7, 20); } };
