// ---------- portadas (fuera del vídeo; node cover.mjs) ----------
// 1: el pinar: yo agachado tras el tronco, aterrado; detrás, dos criaturas gigantes con ojos rojos sobre huellas rojas. «FOLGE NIEMALS» / «ROTEN SPUREN»
// 2: nuestra calle de noche: yo en la puerta con la linterna del móvil; dos rastros ROJOS salen de casa, huellas azules y verdes alrededor. «ROT = LAUF!»
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function finishCover() { grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; bloom.strength = .14; bloom.threshold = .88; camera.updateProjectionMatrix();
  SKY.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; while (POST.length) POST.shift()(); composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 1.2, L = { T, lt: .8, k: 1, t0: .4, t1: 1.45, d: 1 }; hideAll(); BAD_.length = 0; FX2D.length = 0; DOF = 0;
  if (v === 0) { waldS(L); const X = KWX; bestia(mama, L, X - 5.5, -26, .35, 1, { eyes: 1, headX: .3, lean: .2 }); bestia(papa, L, X + 5.5, -28, -.35, 1, { eyes: 1, headX: .3, lean: .2 });
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; SP.one(X + Math.cos(a) * 10, 0, -27 + Math.sin(a) * 7, a, 'rot', 3 + (i % 3) * .6, 1, 'shoe', 1.6); } SP.commit(); glowAt(0, X, 3, -20, 'rot', 60, 34);
    const m = put(ich, X, 0, -9.5, .15); actuar(m, 0, [[0, { ...runP(.3, 0), aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, headY: .5, headX: -.1 }]], { T }); cara(m, T, { expr: 'shock', eyes: 'wide', mouth: 'o', noBlink: 1 });
    cam([X + 1, 7.6, 9], [X, 7.6, -16], 58); sh(V(X, 0, -16), 34); finishCover();
    strokeTxt('FOLGE NIEMALS', W / 2, H * .5, 108, 'Lucky', ['#ffffff', '#ffe0d0'], '#3a0008', 26, -.02); strokeTxt('ROTEN SPUREN!', W / 2, H * .57, 122, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 28, -.02);
    const hd = proj(hp(m).add(V(0, .5, 0))), ft = proj(m.root.position.clone()); ringMark((hd[0] + ft[0]) / 2, (hd[1] + ft[1]) / 2 - 10, 190, (ft[1] - hd[1]) / 2 + 70);
  } else { mondS(L, { dark: true }); const p = doorP(); MD.pv.rotation.y = -1.55; const a = [[p.x + 1, p.z - 2.6], [p.x + 8, p.z - 5], [MX - 1, p.z - 14], [MX - .5, p.z - 60]], b = a.map(([x, z]) => [x + 1.6, z + 1.2]);
    SP.trail(a, { col: 'rot', t: T, seed: 61, hk: 1.5 }); SP.trail(b, { col: 'rot', t: T + 1, seed: 62, hk: 1.5, s: 1.1 }); SP.trail([[MX + 8, p.z + 20], [MX + 6, p.z - 40]], { col: 'blau', t: T, seed: 5 }); SP.trail([[MX + 11, p.z + 10], [MX + 10, p.z - 30]], { col: 'gruen', kind: 'paw', t: T, seed: 7, stride: .8, side: .3 }); SP.commit();
    const m = put(ich, p.x + 1.4, .5, p.z - 1.8, PI / 2 + .35); actuar(m, 0, [[0, { ...HANDP, aRx: 1.2, aLx: .9, aLz: .5, aLe: 1.9, lean: -.08 }]], { T }); cara(m, T, { expr: 'shock', eyes: 'wide', mouth: 'o', noBlink: 1 }); handy(m, 1);
    glowAt(0, p.x + 6, 1, p.z - 6, 'rot', 60, 24); cam([p.x + 14, 6.4, p.z - 9], [p.x + 2.6, 4.6, p.z - 3.4], 50); sh(V(p.x + 4, 0, p.z - 4), 30); finishCover();
    strokeTxt('IN DIESER STADT', W / 2, H * .14, 92, 'Lilita', ['#ffffff', '#d8e8ff'], '#0a1430', 22);
    strokeTxt('LEUCHTEN SPUREN', W / 2, H * .195, 100, 'Lucky', ['#d8ffff', '#2ad8f0'], '#03283a', 24, -.02);
    const hd = proj(hp(m).add(V(0, .5, 0))), ft = proj(m.root.position.clone()); ringMark((hd[0] + ft[0]) / 2, (hd[1] + ft[1]) / 2 - 10, 170, (ft[1] - hd[1]) / 2 + 60);
    strokeTxt('ROT = LAUF!', W / 2, H * .285, 140, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 30, -.02); strokeTxt('…AUS UNSEREM HAUS?!', W / 2, H * .83, 84, 'Lucky', ['#ffffff', '#ffd0d0'], '#4a0010', 22, -.02); } };
