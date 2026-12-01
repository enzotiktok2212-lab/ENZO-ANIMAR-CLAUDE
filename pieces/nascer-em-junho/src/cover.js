// ---------------------------------------------------------------- the cover (not part of the timeline)
// The rain stopping over the neighbourhood: a grey sky clearing into blue, a big rainbow behind, wet street with
// puddles; the hero in his yellow raincoat jumping into a puddle (a splash crown), golden coins flying out of the
// splash; a clean white title card on top. Calm sky on top, calm ground below for TikTok's UI.
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  const HOR = 1180;
  const g = ctx.createLinearGradient(0, 0, 0, HOR); g.addColorStop(0, '#8a96aa'); g.addColorStop(0.45, '#8fd0ff'); g.addColorStop(1, '#e9f7ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(860, 820, 620, '#fff4c0', 0.6); ctx.restore();
  cbRainbow(540, HOR + 20, 760, 1, 0.95);
  cbShape(cbP.multi(cbP.ell(60, 230, 300, 120), cbP.ell(380, 170, 260, 120), cbP.ell(760, 210, 300, 120), cbP.ell(1040, 170, 240, 110)), '#9aa5b6', { bb: [60, 340], shade: 10, outer: true });
  const cols = ['#ffb4c8', '#9fe3cf', '#ffe08a', '#b89cff', '#ff9f80'];
  for (let i = 0; i < 5; i++) { const x = -80 + i * 260, h = 250 + (i % 2) * 60;
    cbShape(cbP.rr(x, HOR - h, 230, h, 6), cols[i], { bb: [HOR - h, HOR], shade: 10 });
    cbShape(cbP.poly([[x - 20, HOR - h + 4], [x + 115, HOR - h - 80], [x + 250, HOR - h + 4]]), '#d0705a', { bb: [HOR - h - 80, HOR - h], shade: 8 });
    cbWindow(x + 65, HOR - h + 60, 100, 90, (wx, wy, ww, wh) => { ctx.fillStyle = '#cfe9ff'; ctx.fillRect(wx, wy, ww, wh); }, { cross: true }); }
  const sg = ctx.createLinearGradient(0, HOR, 0, H); sg.addColorStop(0, '#7f8b9c'); sg.addColorStop(1, '#a3aebd'); ctx.fillStyle = sg; ctx.fillRect(0, HOR, W, H - HOR);
  ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#ffffff'; for (let i = 0; i < 6; i++) ctx.fillRect(-60 + i * 220, HOR + 40, 120, 700); ctx.restore();
  cbPuddle(200, 1700, 150, 0.4, 'cv1'); cbPuddle(900, 1720, 130, 0.4, 'cv2');
  // last drops of rain, thin
  cbRainH(0.4, 40, 0.45, { seed: 'cvr' });
  // the hero mid-jump over the splash, coins flying out
  cbPuddle(540, 1560, 260, 0.4, 'cvm');
  cbSplash(540, 1560, 1.6, 0.42);
  for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.32, d = 300 + (i % 3) * 70; if (i % 3 === 1) cbBill(540 + Math.cos(a) * d, 1450 + Math.sin(a) * d * 0.9, 0.6, i); else cbCoin(540 + Math.cos(a) * d, 1450 + Math.sin(a) * d * 0.9, 40, i * 0.7); }
  const b = personAt(540, 1440, 0.95, TH(6, { eyes: 'happy', mouth: 'shout', arms: ['high', 'high'], sq: -0.04, blush: 1 }));
  sparkRing(b.head[0], b.head[1], b.r * 1.9, 6, 16);
  // the title card
  ctx.save(); ctx.translate(540, 500); ctx.rotate(-0.025);
  ctx.shadowColor = 'rgba(30,50,90,0.3)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-420, -190, 840, 380, 46); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.stroke();
  cbText('NASCER EM', 0, -90, 82, { color: CB.line });
  cbText('JUNHO', 0, 70, 190, { color: JUN });
  ctx.restore();
  ctx.save(); ctx.translate(540, 715); ctx.rotate(0.02);
  ctx.shadowColor = 'rgba(0,0,0,0.2)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8; ctx.fillStyle = CB.yellow; ctx.beginPath(); ctx.roundRect(-330, -52, 660, 104, 52); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke();
  cbText('NÃO É TÃO RUIM?', 0, 22, 64, { color: CB.line });
  ctx.restore();
  const v = ctx.createRadialGradient(540, 1000, 500, 540, 1000, 1250); v.addColorStop(0, 'rgba(20,30,60,0)'); v.addColorStop(1, 'rgba(20,30,60,0.28)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
