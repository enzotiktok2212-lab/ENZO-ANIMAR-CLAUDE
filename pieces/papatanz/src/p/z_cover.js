// ---------- portadas (fuera del vídeo; node cover.mjs) ----------
// 1: la calle de día: todo el pueblo baila bajo la lluvia de euros; yo en el centro con los brazos arriba (círculo rojo). «JEDER TANZ = 1 €»
// 2: atardecer: yo de espaldas señalo la colina; de la cima sale un chorro de billetes al cielo. «WOHER KOMMT DAS GELD?»
function strokeTxt(t, x, y, size, font, fill, stroke, lw, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
function coverShot(fn, camF) { const i = S.length; S.push({ t0: 0, t1: 1, tr: null, zoom: null, fn, sfx: [] }); COVER = { cam: camF }; renderShot(i, 30.3, null, 0); COVER = null; S.pop();
  octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.drawImage(renderer.domElement, 0, 0, W, H); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; DOF = 0;
  if (v === 0) {
    coverShot(L => { stadt(L, { rain: 1.5 }); put(ich, 0, 0, 30, 0); actuar(ich, 0, [[0, { aLx: 2.9, aRx: 2.9, aLz: .5, aRz: .5, lLx: .3, lLk: .5 }]], { T: L.T }); cara(ich, L.T, { expr: 'joy' });
      [[EX[0], -5, 27, .5], [EX[2], 5, 27, -.5], [oma, -7.5, 22, .4], [post, 7.5, 22, -.4]].forEach(([c, x, z, r], i) => { put(c, x, 0, z, r); tanz(c, L, i, { sync: true }); });
      tanzCrowd(L, 0, 8, 10, 4, 14, 41, { sync: true }); coinBurst(V(0, 1, 26), 0, .35, 18); },
      () => cam([0, 6.4, 47], [0, 5.2, 27], 50));
    const [mx, my] = proj(hp(ich)); ringMark(mx, my + 60, 130, 175);
    strokeTxt('JEDER TANZ', W / 2, H * .2, 140, 'Lucky', ['#ffffff', '#ffe07a'], '#10142a', 28); strokeTxt('= 1 €', W / 2, H * .2 + 150, 170, 'Lucky', ['#9aff9a', '#1ab84a'], '#04300e', 30);
    strokeTxt('…ABER WER BEZAHLT?', W / 2, H * .85, 84, 'Lilita', '#ffffff', '#10142a', 18); }
  else {
    coverShot(L => { stadt(L, { dusk: 1, rain: 1 }); put(ich, 2, 0, 40, PI - .35); actuar(ich, 0, [[0, { aRx: 2.7, aRz: .3, aRe: .05, headX: -.4 }]], { T: L.T });
      const a = EX[3], b = EX[5]; put(a, -5, 0, 34, PI + .3); put(b, 7, 0, 33, PI - .3); actuar(a, 0, [[0, 'shock']], { T: L.T }); actuar(b, 0, [[0, 'point']], { T: L.T });
      billsAlong(140, L.T, (i, T) => { const r = RNG(i * 7 + 9), k = (T * .35 + i / 140) % 1, an = r() * 6.283; return [Math.cos(an) * k * 70 + (r() - .5) * 4, 128 + k * 80 - k * k * 30, HZ + 6 + Math.sin(an) * k * 40 + k * 140, 8]; }); },
      () => cam([-1, 5, 60], [0, 66, -300], 48));
    strokeTxt('WOHER KOMMT', W / 2, H * .55, 130, 'Lucky', ['#ffffff', '#ffe07a'], '#10142a', 26); strokeTxt('DAS GELD?', W / 2, H * .55 + 140, 160, 'Lucky', ['#fff6a0', '#ffb020'], '#2a1400', 30);
    const [mx, my] = proj(V(0, 150, HZ + 30)); ringMark(mx, Math.max(my, 470), 150, 220); }
};
