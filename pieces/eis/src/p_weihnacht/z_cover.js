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
// 1: Nochebuena en la plaza: Theo (casco rosa) junto a la rama más baja del gran árbol, su bola ROJA con un círculo; niños señalando. «IN DIESER STADT · 4 JAHRE HEILIGABEND»
// 2: el Rodelberg: Theo grita desde lo alto de la Schanze, la ciudad mira; Jonte con la corona abajo. «IN DIESER STADT · DER OFENHOCKER»
window.renderCover = async v => { for (const f of ['Titan', 'Chewy']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 70.5, L = { T, lt: .5, k: .5, t0: 70, t1: 71, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; NUBEN.update(T); BIRDSON = 0; DOF = 0;
  if (v === 0) { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); put(theo, b.x + 2.2, 0, b.z + 2.6, .15); actuar(theo, 0, [[0, { aLx: 1.4, aLz: .6, aLe: .3, aRx: 2.6, aRz: .3, aRe: .3 }]], { T }); cara(theo, T, { expr: 'happy', eyes: 'happy', mouth: 'open_smile', noBlink: 1 });
    for (let i = 0; i < 6; i++) { const c = KIDS[i * 5 % 34]; const s = i % 2 ? 1 : -1; put(c, b.x + s * (5 + (i >> 1) * 2.2), 0, b.z + 4 + (i >> 1) * 1.6, -s * .5); actuar(c, 0, [[0, i % 3 ? GEST.point : GEST.shock]], { T }); cara(c, T, { expr: 'shock', mouth: 'o', noBlink: 1 }); }
    cam([b.x + 1.2, 5.6, b.z + 17], [b.x + 1, 4, b.z], 48); sh(V(0, 0, 10), 30);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 72, 'Titan', ['#ffffff', '#fff0c0'], '#1a0e00', 20, -.02);
    strokeTxt('4 JAHRE HEILIGABEND', W / 2, H * .222, 96, 'Titan', ['#ffe680', '#ffc81a', '#ff3a1a'], '#3a0000', 26, .02);
    ringAt(b, 115);
    tagBox('…wegen EINER Kugel', W / 2, H * .862, 58, '#d8141e', '#ffffff', -.02);
  } else { rbSet(); const p = TOP(); put(theo, p.x - 1, p.y, p.z + 5, 0); actuar(theo, 0, [[0, { aLx: 2.2, aRx: 2.2, aLe: 2.2, aRe: 2.2, aLz: -.3, aRz: -.3, lean: .2 }]], { T }); cara(theo, T, { expr: 'shout', mouth: 'o', noBlink: 1 });
    for (let i = 0; i < 12; i++) { const c = i < 10 ? KIDS[i * 3 % 34] : ELT[i]; const z = p.z + 34 + (i >= 6 ? 5 : 0), x = p.x - 12 + (i % 6) * 5; put(c, x, RB.hgt(z), z, PI); applyPose(c, { headX: -.5, aRx: i % 2 ? 2.6 : .9, aRe: .1 }); cara(c, T, { expr: 'shock', mouth: 'o', noBlink: 1 }); }
        cam([p.x + 2.5, p.y - .5, p.z + 17], [p.x - 1, p.y + 4.2, p.z + 5], 46); sh(V(p.x, p.y, p.z + 10), 40);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 72, 'Titan', ['#ffffff', '#dff4ff'], '#04182a', 20, -.02);
    strokeTxt('DER OFENHOCKER', W / 2, H * .222, 104, 'Titan', ['#ffd0ec', '#ff7ab8', '#d8146a'], '#2a0016', 26, .02);
    tagBox('…muss es zugeben', W / 2, H * .862, 60, '#ffc81a', '#1a1200', .02); } };
