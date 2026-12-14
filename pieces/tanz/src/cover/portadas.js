// ---------- portadas (fuera del vídeo; node cover.mjs) ----------
// 1: el valle: ES gigante con los brazos arriba entre casitas; la plaza llena de gente bailando; círculo rojo en ES. «WER AUFHÖRT ZU TANZEN…» / «WIRD GEFRESSEN»
// 2: la carnicería: el OJO de ES llena la ventana; Bruno, aterrado, sigue bailando. «NUR 1 SONG PAUSE…»
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function finishCover() { grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; bloom.strength = .14; bloom.threshold = .88; camera.updateProjectionMatrix();
  SKY.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; while (POST.length) POST.shift()(); composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 1.2, L = { T, lt: .8, k: 1, t0: .4, t1: 1.45, d: 1 }; hideAll(); BAD_.length = 0; FX2D.length = 0; DOF = 0;
  if (v === 0) { talS(L, 'day'); giant(TX, 0, -10, 9, 0, 'gigante', .25, { jaw: .55, tongue: true, pupil: 1.3 });
    crowdDance(L, EX.slice(0, 20), grid(TX - 30, TX + 30, 40, 66, 6, 3, 0, 1.5, 7), {});
    const c = gc(); cam([TX + 10, 70, 290, c.x, c.y - 4, c.z], [c.x, c.y - 4, c.z], 46); cam([TX + 10, 70, 290], [c.x, c.y - 4, c.z], 46);
    finishCover(); const e = proj(eyeW()); ringMark(e[0], e[1] + 10, 150, 165);
    strokeTxt('WER AUFHÖRT', W / 2, 300, 120, 'Lucky', ['#ffffff', '#ffe46a'], '#0e1226', 26, -.03); strokeTxt('ZU TANZEN…', W / 2, 430, 120, 'Lucky', ['#ffffff', '#ffe46a'], '#0e1226', 26, -.03);
    strokeTxt('WIRD GEFRESSEN!', W / 2, 1560, 110, 'Lucky', ['#ff6a6a', '#d6202f'], '#3a0008', 24, .02); }
  else { metzS(L); eyeAt(V(MZX, 15, -31), 7, 0, { jaw: 0, pupil: .7, blink: .3, look: [0, -.2] }); dput(bruno, MZX + .5, 0, 7, -.15, 'savage', L, 0, { off: .9, expr: 'shock', mouth: 'grimace', eyes: 'wide' }); sweat(bruno, T, 2);
    ES.eye.children[0].material.emissiveIntensity = 1.0; cam([MZX + 1.5, 6.5, 21], [MZX, 9.5, -16], 62);
    finishCover(); ES.eye.children[0].material.emissiveIntensity = .35; const e = proj(eyeW()); ringMark(e[0], e[1], 190, 140);
    strokeTxt('NUR 1 SONG', W / 2, 280, 130, 'Lucky', ['#ffffff', '#ffe46a'], '#0e1226', 26, -.03); strokeTxt('PAUSE…', W / 2, 410, 130, 'Lucky', ['#ff6a6a', '#d6202f'], '#3a0008', 26, -.03); }
};
