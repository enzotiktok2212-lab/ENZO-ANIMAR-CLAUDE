// ---------------------------------------------------------------- the cover (not part of the timeline)
// Sunrise over the mountains: the zodiac wheel rises like a sun behind the peak, Áries lit red at the top; Rafa
// stands on the peak planting the red ♈ flag, the friends climbing after him. The title is a tilted red ticket with
// ÁRIES huge and a white sticker under it. Calm sky on top and calm slope below for TikTok's UI.
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1; CAM25 = { dx: 0, dy: 0, z: 1 };
  const lt = 0.6;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3b2a6e'); g.addColorStop(0.35, '#c4588a'); g.addColorStop(0.62, '#ff9a6a'); g.addColorStop(1, '#ffe0b0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 36; i++) { ctx.save(); ctx.globalAlpha = 0.3 + 0.4 * ((i * 37) % 10) / 10; cbSparkle((i * 211) % W, (i * 97) % 380, 5 + (i % 3) * 2); ctx.restore(); }
  // the zodiac wheel rising like a sun, with rays
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 1120, 760, '#ffd08a', 0.7); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.35; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.moveTo(540, 1120); ctx.arc(540, 1120, 1100, a, a + 0.12); ctx.closePath(); ctx.fill(); } ctx.restore();
  cbZodiacWheel(540, 1120, 1.12, 0, 0, 1);
  // mountains: two side ranges + the big peak in front
  for (const [mx, mh, c] of [[90, 640, '#7a5a9a'], [1000, 600, '#7a5a9a']]) cbShape(cbP.poly([[mx - 420, H], [mx, H - mh - 260], [mx + 420, H]]), c, { bb: [H - mh - 260, H], shade: 10 });
  cbShape(cbP.poly([[-300, H + 100], [540, 1330], [1380, H + 100]]), '#5fa36a', { bb: [1330, H], shade: 14 });
  cbShape(cbP.poly([[452, 1440], [540, 1330], [628, 1440], [590, 1415], [560, 1450], [515, 1410]]), '#ffffff', { flat: true, shade: 0, lw: 5 });
  // the hero on the peak with the flag
  const b = personAt(500, 1345, 0.8, RF(25, { eyes: 'happy', mouth: 'shout', arms: ['wave', 'high'], blush: 1, noShadow: true }));
  cbFlag(610, 1345, 1.05, 1, lt);
  sparkRing(b.head[0], b.head[1], b.r * 2.0, 7, 18);
  // friends climbing after him
  [[230, 1760, 0], [850, 1740, 2]].forEach(([x, y, i]) => personAt(x, y, 0.72, FRIEND(i, { age: 'adult', eyes: 'happy', mouth: 'grin', arms: ['up', 'down'], look: x < 540 ? 0.6 : -0.6, key: 'cv' + i })));
  // the title: a tilted red ticket + a white sticker
  ctx.save(); ctx.translate(540, 420); ctx.rotate(-0.04);
  ctx.shadowColor = 'rgba(20,10,40,0.45)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 20;
  ctx.fillStyle = ARI; ctx.beginPath(); ctx.roundRect(-440, -200, 880, 400, 50); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.save(); ctx.setLineDash([18, 16]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.roundRect(-410, -170, 820, 340, 36); ctx.stroke(); ctx.restore();
  cbText('SER DE', 0, -80, 80, { color: '#ffffff', stroke: 12 });
  cbText('ÁRIES', 0, 105, 210, { color: CB.yellow, stroke: 18 });
  cbAriesGlyph(-330, 10, 0.9, '#ffffff', 14); cbAriesGlyph(330, 10, 0.9, '#ffffff', 14);
  ctx.restore();
  ctx.save(); ctx.translate(560, 660); ctx.rotate(0.035);
  ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-370, -56, 740, 112, 56); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke();
  cbText('NÃO É TÃO RUIM ASSIM', 0, 24, 60, { color: ARI });
  ctx.restore();
  const v = ctx.createRadialGradient(540, 1100, 520, 540, 1100, 1300); v.addColorStop(0, 'rgba(20,10,40,0)'); v.addColorStop(1, 'rgba(20,10,40,0.3)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
