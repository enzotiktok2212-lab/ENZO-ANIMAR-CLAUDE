// ---------------------------------------------------------------- the cover (not part of the timeline)
// Carnival night over a summer beach: Duda (20) jumps in the middle with two sale bags, confetti and serpentines
// everywhere, the friends cheering at the sides. The title is a tilted purple ticket with FEVEREIRO huge and a white
// sticker under it. Calm sky on top and calm sand below for TikTok's UI.
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1; CAM25 = { dx: 0, dy: 0, z: 1 };
  const lt = 0.6;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a1650'); g.addColorStop(0.4, '#8e5bd9'); g.addColorStop(0.66, '#ff8fb8'); g.addColorStop(1, '#ffe0b0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 36; i++) { ctx.save(); ctx.globalAlpha = 0.3 + 0.4 * ((i * 37) % 10) / 10; cbSparkle((i * 211) % W, (i * 97) % 380, 5 + (i % 3) * 2); ctx.restore(); }
  // the sun setting into the sea, with rays
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 1250, 700, '#ffd08a', 0.75); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.3; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.moveTo(540, 1250); ctx.arc(540, 1250, 1100, a, a + 0.12); ctx.closePath(); ctx.fill(); } ctx.restore();
  cbShape(cbP.ell(540, 1250, 190, 190), '#ffd56a', { flat: true, shade: 0, lw: 0 });
  ctx.fillStyle = '#3f6fd0'; ctx.fillRect(0, 1250, W, 220);
  ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#bfe0ff'; ctx.lineWidth = 6; for (let r = 0; r < 4; r++) { ctx.beginPath(); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 1290 + r * 45 + Math.sin(x / 50 + r) * 6); ctx.stroke(); } ctx.restore();
  cbShape(cbP.poly([[-50, 1460], [W + 50, 1420], [W + 50, H + 50], [-50, H + 50]]), '#f3d39a', { bb: [1420, H], shade: 10 });
  // the hero jumps with two sale bags
  const b = personAt(540, 1560, 0.95, FV(20, { eyes: 'happy', mouth: 'shout', arms: ['high', 'high'], blush: 1, noShadow: true,
    hold: undefined }));
  cbShopBag(330, 1020, 0.95, '#e0403a', '-50%', -0.25); cbShopBag(750, 1020, 0.95, CB.yellow, '-50%', 0.25);
  sparkRing(b.head[0], b.head[1], b.r * 2.0, 7, 18);
  // friends cheering at the sides
  [[170, 1800, 1], [910, 1790, 3]].forEach(([x, y, i]) => personAt(x, y, 0.72, FRIEND(i, { age: 'adult', eyes: 'happy', mouth: 'grin', arms: ['up', 'down'], look: x < 540 ? 0.6 : -0.6, key: 'cv' + i })));
  carnival25(lt, { seed: 'cover', n: 70, serp: 6, y: 0 });
  // the title: a tilted purple ticket + a white sticker
  ctx.save(); ctx.translate(540, 420); ctx.rotate(-0.04);
  ctx.shadowColor = 'rgba(20,10,40,0.45)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 20;
  ctx.fillStyle = FEV; ctx.beginPath(); ctx.roundRect(-470, -200, 940, 400, 50); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.save(); ctx.setLineDash([18, 16]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.roundRect(-440, -170, 880, 340, 36); ctx.stroke(); ctx.restore();
  cbText('NASCER EM', 0, -80, 80, { color: '#ffffff', stroke: 12 });
  cbText('FEVEREIRO', 0, 95, 150, { color: CB.yellow, stroke: 16 });
  ctx.restore();
  for (const sx of [-1, 1]) { ctx.save(); ctx.translate(540 + sx * 430, 230); ctx.rotate(sx * 0.15); cbFevBadge(0, 0, 0.9, { day: sx < 0 ? '29' : '★' }); ctx.restore(); }
  ctx.save(); ctx.translate(560, 660); ctx.rotate(0.035);
  ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-370, -56, 740, 112, 56); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke();
  cbText('NÃO É TÃO RUIM ASSIM', 0, 24, 60, { color: FEV });
  ctx.restore();
  const v = ctx.createRadialGradient(540, 1100, 520, 540, 1100, 1300); v.addColorStop(0, 'rgba(20,10,40,0)'); v.addColorStop(1, 'rgba(20,10,40,0.3)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
