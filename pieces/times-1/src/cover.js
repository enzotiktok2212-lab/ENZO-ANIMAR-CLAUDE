// ---------------------------------------------------------------- the cover (not part of the timeline)
// «Times 1» — a different look from the Nomes covers: a sunny stadium full of mixed colours, the title on a LED
// scoreboard at the top (Titan One, yellow on black), three fans doing their joke on the grass: the Palmeiras fan
// hugging the palm tree, the Grêmio baby on granny's lap with the pacifier, the Flamengo «Dutchman» in front of
// the windmill. Each joke has its real crest on a white disc and the punch word on a pennant.
// SAFE ZONES (TikTok): faces, tags and title between y 280 and 1480; the right column x > 940 holds only scenery.
function cvTag(x, y, rot, k, word, c) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.font = `58px Titan, ${CB.font}`; const w = ctx.measureText(word).width + 60;
  // pennant under the crest
  ctx.shadowColor = 'rgba(10,20,10,0.45)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10;
  ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-w / 2, 40, w, 92, 46); ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  ctx.lineWidth = 12; ctx.strokeStyle = '#141414'; ctx.strokeText(word, 0, 108); ctx.fillStyle = '#ffffff'; ctx.fillText(word, 0, 108);
  // crest on a white disc
  ctx.shadowColor = 'rgba(10,20,10,0.4)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  cbShape(cbP.ell(0, -30, 88, 88), '#ffffff', { flat: true, shade: 0, lw: 7 }); ctx.shadowColor = 'transparent';
  t1LogoImg(k, 0, -30, 136);
  ctx.restore();
}
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.6; F = 18; B = 5; DEFER = null; E0 = -1; PLX = PLX0; PH_HIST = null; PH_MODE = 0;
  const lt = 0.6;
  // ---- the stadium, crowd in everybody's colours, sun glow from the top right
  t1Stadium(lt, ['#1f8a4a', '#d0202a', '#2a8ad8', '#ffffff', '#1a1a1a', '#ffd23f'], { jump: 1 });
  { const g = ctx.createRadialGradient(900, 200, 40, 900, 200, 900); g.addColorStop(0, 'rgba(255,245,200,0.55)'); g.addColorStop(1, 'rgba(255,245,200,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1300); }
  // ---- scenery props of the jokes
  t1Windmill(965, 1330, 1.15, lt);
  t1Tulips(700, 1800, 7);
  // ---- Palmeiras (left): hugs the palm tree
  hum(175, 1800, 1.0, P_(fan('pal', 0), { focus: null, eyes: 'happy', mouth: 'grin', arms: [[2.1, 0.5], [2.1, 0.5]], lean: 0.14, noShadow: true }));
  cbPalm(300, 1640, 1.45, lt);
  s5Hearts(200, 900, 0.4, 5);
  // ---- Flamengo (right): the Dutchman, clogs and all, cheering
  hum(800, 1800, 0.98, P_(T1.holandes, { focus: null, eyes: 'happy', mouth: 'shout', arms: ['cheer', 'wave'], noShadow: true }));
  // ---- Grêmio (middle, in front): granny with the gremista baby and the pacifier
  const g = hum(520, 1860, 1.12, P_(T1.mae, { focus: null, eyes: 'happy', mouth: 'smile', arms: ['hold', 'hold'], lean: 0.04, noShadow: true }));
  if (g && g.head) {
    const b = hum(530, g.head[1] + 560, 0.5, P_(fan('gre', 0), { focus: null, eyes: 'closed', mouth: 'o', arms: ['up', 'wave'], noShadow: true }));
    if (b && b.head) t1Pacifier(b.head[0], b.head[1] + b.r * 0.45, 1.1);
    sparkRing(g.head[0], g.head[1], g.r * 2.1, 7, 18);
  }
  // ---- the three tags: real crest + the punch word
  cvTag(205, 690, -0.06, 'pal', 'ÁRVORE', '#1f8a4a');
  cvTag(520, 760, 0.03, 'gre', 'COLINHO', '#2a8ad8');
  cvTag(800, 690, 0.06, 'fla', 'HOLANDÊS', '#d0202a');
  // ---- title on a LED scoreboard (y 290–560)
  ctx.save(); ctx.translate(540, 425);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14;
  ctx.fillStyle = '#2b2f38'; ctx.beginPath(); ctx.roundRect(-505, -140, 1010, 280, 30); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.fillStyle = '#0b0d12'; ctx.beginPath(); ctx.roundRect(-480, -118, 960, 236, 18); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.05)'; for (let x = -470; x < 480; x += 14) for (let y = -110; y < 115; y += 14) ctx.fillRect(x, y, 6, 6);
  for (const sx of [-1, 1]) { ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(sx * 455, -95, 9, 0, TAU); ctx.fill(); }
  ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  for (const [str, y, size, c] of [['O QUE O NOME DO SEU TIME', -22, 64, '#ffffff'], ['QUERIA DIZER?', 78, 100, '#ffd23f']]) {
    ctx.font = `${size}px Titan, ${CB.font}`; const m = ctx.measureText(str).width, k = Math.min(1, 900 / m); ctx.save(); ctx.scale(k, k);
    ctx.shadowColor = c; ctx.shadowBlur = 26; ctx.fillStyle = c; ctx.fillText(str, 0, y / k); ctx.shadowColor = 'transparent'; ctx.fillText(str, 0, y / k); ctx.restore();
  }
  ctx.restore();
  const v = ctx.createRadialGradient(540, 960, 600, 540, 960, 1300); v.addColorStop(0, 'rgba(10,20,30,0)'); v.addColorStop(1, 'rgba(10,20,30,0.35)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = async () => { await window.TITAN_READY; await window.FONT_READY; await window.LOGOS_READY; const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
