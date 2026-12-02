// ---------------------------------------------------------------- the cover (not part of the timeline)
// A new world for this one: golden hour over Rio — the Rocinha's hill glowing with the first lit windows, the
// statue on the peak against a peach-and-violet sky, kites in the air. Kauã in front, big and centred, waving with
// a R$ note fan in the other hand, the moto-táxi behind him. Title: the series question on a navy pill with a
// globe pin, then "FAVELA" huge in yellow on a tilted green sticker, "RIO DE JANEIRO" under it.
// Calm sky on top and calm street below for TikTok's UI.
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  const lt = 0.6;
  const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, '#3b2a6e'); g.addColorStop(0.45, '#c0558a'); g.addColorStop(0.8, '#ff9a5c'); g.addColorStop(1, '#ffd49a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { ctx.save(); ctx.globalAlpha = 0.3 + 0.4 * ((i * 37) % 10) / 10; cbSparkle((i * 211) % W, (i * 97) % 380, 4 + (i % 3) * 2); ctx.restore(); }
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(200, 1000, 700, '#ffcf8a', 0.55); ctx.restore();
  ctx.save(); ctx.translate(0, 120); cbRioMountains({ sunset: true }); ctx.restore();
  // the hill, lit
  ctx.save(); ctx.translate(0, 240); cbFavelaHill(540, 1180, 820, 820, 'coverHill', { night: true, rows: 17, wires: true, green: '#4f8a5a' }); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const w2 = ctx.createLinearGradient(0, 700, 0, 1500); w2.addColorStop(0, 'rgba(255,170,110,0.7)'); w2.addColorStop(1, 'rgba(80,40,120,0.4)'); ctx.fillStyle = w2; ctx.fillRect(0, 600, W, 900); ctx.restore();
  // kites
  for (const [kx, ky, c] of [[170, 820, '#ffd23f'], [930, 760, '#3dd6ff'], [820, 980, '#ff5f8f']]) { cbShape(cbP.poly([[kx, ky - 46], [kx + 34, ky], [kx, ky + 46], [kx - 34, ky]]), c, { bb: [ky - 46, ky + 46], shade: 5, lw: 4 }); cbLine([[kx, ky + 46], [kx + 26, ky + 130], [kx - 10, ky + 230]], { curve: true, w: 2, c: '#3a2a30' }); }
  // the street
  cbShape(cbP.rr(-20, 1500, W + 40, 500, 0), '#d8c9b4', { bb: [1500, 1920], shade: 0, lw: 6 });
  ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 30; i++) { ctx.fillStyle = '#8a7560'; ctx.beginPath(); ctx.arc((i * 173) % W, 1560 + (i * 89) % 320, 4, 0, TAU); ctx.fill(); } ctx.restore();
  // the moto-táxi behind him
  cbMoto(820, 1560, 0.85, 0.3, { speed: 0, brand: 'MOTO-TÁXI' });
  // reais in the air
  [[150, 1240, 50, -0.4], [960, 1250, 100, 0.35], [120, 1440, 20, 0.2], [300, 1110, 200, 0.25]].forEach(([x, y, v, r]) => cbReal(x, y, 0.6, v, r));
  // Kauã, big and centred
  const k = personAt(500, 1640, 1.15, KA(8, { eyes: 'happy', mouth: 'shout', arms: ['wave', 'front'], blush: 0.8, focus: undefined,
    hold: (x, shY) => cbRealFan(70, shY + 150, 0.55, 3, 100, 1, 0.3) }));
  cbCap(k, '#e0403a', 0);
  sparkRing(k.head[0], k.head[1], k.r * 2.0, 7, 18);
  // title: the series question + FAVELA sticker + RIO DE JANEIRO
  ctx.save(); ctx.translate(540, 330); ctx.rotate(-0.02);
  ctx.shadowColor = 'rgba(20,10,40,0.45)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12; ctx.fillStyle = '#1d2a5c'; ctx.beginPath(); ctx.roundRect(-430, -62, 860, 124, 62); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.stroke();
  cbText('ONDE VOCÊ VAI NASCER?', 30, 22, 58, { color: '#ffffff', stroke: 0 });
  cbPin(-370, 42, 0.5);
  ctx.restore();
  ctx.save(); ctx.translate(540, 520); ctx.rotate(-0.05);
  ctx.shadowColor = 'rgba(20,10,40,0.5)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 20;
  ctx.fillStyle = '#1fa36b'; ctx.beginPath(); ctx.roundRect(-430, -130, 860, 260, 46); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.save(); ctx.setLineDash([18, 16]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.roundRect(-400, -100, 800, 200, 32); ctx.stroke(); ctx.restore();
  cbText('FAVELA', 0, 75, 210, { color: CB.yellow, stroke: 18 });
  ctx.restore();
  ctx.save(); ctx.translate(560, 700); ctx.rotate(0.03);
  ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-300, -52, 600, 104, 52); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke();
  cbText('RIO DE JANEIRO', 0, 22, 60, { color: '#e0403a', stroke: 0 });
  ctx.restore();
  const v = ctx.createRadialGradient(540, 1100, 520, 540, 1100, 1300); v.addColorStop(0, 'rgba(20,10,40,0)'); v.addColorStop(1, 'rgba(20,10,40,0.3)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
