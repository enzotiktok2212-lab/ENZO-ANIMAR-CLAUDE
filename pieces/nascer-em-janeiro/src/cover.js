// ---------------------------------------------------------------- the cover (not part of the timeline)
// Snowy blue set, the title, the crying newborn in the middle with BUÁÁ, the 10 JANEIRO calendar, the hero in his beanie.
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  setDark('#7fb6e6', '#3f6fc0');
  ctx.save(); ctx.globalAlpha = 0.2; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(540, 1100); ctx.arc(540, 1100, 1700, a, a + TAU / 32); ctx.fill(); } ctx.restore();
  cbSnow(1.3, 70, 'cv', { s: 1.1 });
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowOffsetY = 10;
  cbText('NASCER EM', 540, 450, 120, { color: '#fff', stroke: 24 }); cbText('JANEIRO', 540, 610, 160, { color: CB.yellow, stroke: 28 }); cbText('NÃO É TÃO RUIM?', 540, 740, 92, { color: '#fff', stroke: 20 }); ctx.restore();
  cbCalendar(830, 1010, 0.62, 10, { month: 'JANEIRO', head: '#4f86d9', circle: 1, rot: 0.1 });
  ctx.save(); ctx.translate(500, 1180); ctx.scale(2.0, 2.0); cbBaby(0, 0, 1, { blanket: '#bfe3ff', skin: CB.skin.tan, eyes: 'closed', mouth: 'shout' }); ctx.restore();
  for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) { ctx.save(); ctx.fillStyle = '#8fd3ff'; ctx.strokeStyle = '#3a8fd0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(500 + sx * (110 + i * 60), 1080 + i * 40, 12, 18, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
  bigText('BUÁÁÁ!', 250, 930, 80, 1, { color: '#8fd3ff', rot: -0.12 });
  const b = personAt(180, 1500, 0.7, JOAO(11, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], focus: null })); cbBeanie(b.head[0], b.head[1], b.r);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
