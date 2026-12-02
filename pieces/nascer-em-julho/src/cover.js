// ---------------------------------------------------------------- the cover (not part of the timeline)
// A new world for this one: dusk on a beach in the Northeast, fireworks bursting over the sea (the storm of the
// hook turned into a party), reflections on the water, palms; Davi in the middle holding his birthday cake, reais
// fluttering around him. The title is a tilted orange ticket with the month huge and a yellow sticker under it.
// Calm sky on top and calm sand below for TikTok's UI.
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  const HOR = 1080, lt = 0.55;
  // dusk sky: deep violet → coral → peach at the horizon
  const g = ctx.createLinearGradient(0, 0, 0, HOR); g.addColorStop(0, '#2b2160'); g.addColorStop(0.5, '#a54b8a'); g.addColorStop(0.82, '#ff8a5c'); g.addColorStop(1, '#ffd09a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { ctx.save(); ctx.globalAlpha = 0.35 + 0.4 * ((i * 37) % 10) / 10; cbSparkle((i * 211) % W, (i * 97) % 420, 5 + (i % 3) * 2); ctx.restore(); }
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, HOR, 700, '#ffcf8a', 0.55); ctx.restore();
  // fireworks over the sea
  [[220, 820, 210, 0.55, '#ffd23f'], [860, 780, 240, 0.5, '#ff5f8f'], [540, 900, 150, 0.62, '#5bc0ff'], [120, 1000, 120, 0.4, '#9be37a'], [980, 980, 130, 0.45, '#ffb27a']].forEach(([x, y, r, u, c], i) => cbFirework(x, y, r, u, c, i));
  // the sea with the fireworks' reflections
  const sea = ctx.createLinearGradient(0, HOR, 0, HOR + 330); sea.addColorStop(0, '#3a3f86'); sea.addColorStop(1, '#2fa0b8'); ctx.fillStyle = sea; ctx.fillRect(0, HOR, W, 360);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; for (const [x, c] of [[220, '#ffd23f'], [860, '#ff5f8f'], [540, '#ffcf8a']]) { ctx.globalAlpha = 0.45; for (let k = 0; k < 7; k++) { ctx.fillStyle = c; ctx.fillRect(x - 60 + Math.sin(k * 2) * 30, HOR + 20 + k * 40, 120 - k * 10, 8); } } ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let r = 0; r < 4; r++) { ctx.beginPath(); for (let x = -20; x <= W + 20; x += 24) { const yy = HOR + 60 + r * 75 + Math.sin(x * 0.025 + r) * 9; x === -20 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
  ctx.restore();
  cbShape(cbP.smooth([[-60, HOR + 330], [300, HOR + 350], [700, HOR + 320], [1140, HOR + 345], [1140, HOR + 400], [-60, HOR + 400]]), '#ffffff', { flat: true, shade: 0, line: false });
  const sd = ctx.createLinearGradient(0, HOR + 360, 0, H); sd.addColorStop(0, '#f2c98e'); sd.addColorStop(1, '#f8e2bd'); ctx.fillStyle = sd; ctx.fillRect(0, HOR + 370, W, H);
  ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 40; i++) { ctx.fillStyle = '#c9965a'; ctx.beginPath(); ctx.arc((i * 173) % W, HOR + 420 + (i * 89) % 420, 4, 0, TAU); ctx.fill(); } ctx.restore();
  cbPalm(70, 1560, 1.25, lt); cbPalm(1020, 1540, 1.15, lt, true);
  // string lights between the palms
  cbFairyLights(1060, lt, W + 80);
  // reais fluttering around the hero
  [[230, 1180, 50, -0.4], [860, 1150, 100, 0.35], [170, 1420, 20, 0.2], [920, 1420, 50, -0.3], [330, 1000, 100, 0.25], [760, 990, 20, -0.2]].forEach(([x, y, v, r]) => cbReal(x, y, 0.62, v, r));
  // the hero with his cake (15), a party hat, sparkles
  const b = personAt(540, 1560, 1.08, DV(15, { top: { type: 'shirt', color: '#ff7a3c' }, eyes: 'happy', mouth: 'shout', arms: ['front', 'front'], blush: 1,
    hold: (x, shY) => cbCake(0, shY + 250, 0.42, { lines: [['15', 110, JUL]], candles: 5, lit: 1, c1: '#ffe0b8', c2: '#ffffff' }) }));
  cbPartyHat(b.head[0] + 14, b.top + 12, 1.0, 0.14, '#ffd23f');
  sparkRing(b.head[0], b.head[1], b.r * 2.0, 7, 18);
  // the title: a tilted orange ticket + a yellow sticker
  ctx.save(); ctx.translate(540, 470); ctx.rotate(-0.04);
  ctx.shadowColor = 'rgba(20,10,40,0.45)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 20;
  ctx.fillStyle = JUL; ctx.beginPath(); ctx.roundRect(-440, -200, 880, 400, 50); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.save(); ctx.setLineDash([18, 16]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.roundRect(-410, -170, 820, 340, 36); ctx.stroke(); ctx.restore();
  cbText('NASCER EM', 0, -80, 80, { color: '#ffffff', stroke: 12 });
  cbText('JULHO', 0, 105, 210, { color: CB.yellow, stroke: 18 });
  ctx.restore();
  ctx.save(); ctx.translate(560, 720); ctx.rotate(0.035);
  ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-370, -56, 740, 112, 56); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke();
  cbText('NÃO É TÃO HORRÍVEL?', 0, 24, 62, { color: '#e0403a' });
  ctx.restore();
  const v = ctx.createRadialGradient(540, 1100, 520, 540, 1100, 1300); v.addColorStop(0, 'rgba(20,10,40,0)'); v.addColorStop(1, 'rgba(20,10,40,0.3)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
