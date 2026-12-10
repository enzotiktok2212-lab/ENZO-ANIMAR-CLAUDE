// ---------------------------------------------------------------- the cover (not part of the timeline)
// «Schuften vs Zocken»: a DIAGONAL split (not the buttons, not a straight split): upper left the supermarket, Jonas
// sweating under a tower of cartons; lower right the LED room, Kevin lying in bed with the controller, money raining.
// The title on the Nomes blue plaque (Lilita): «3.000 € FÜR 30 SEK.?», and a wooden «???» price tag between them.
// SAFE: everything that matters between y 300 and 1640 (the 3:4 profile crop of 1080x1920 is y 240–1680).
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.6; F = 18; B = 5; DEFER = null; E0 = -1; PLX = PLX0; PH_HIST = null; PH_MODE = 0;
  const seam = [[-100, 1420], [1180, 760]];
  // ---- upper left: the aisle + Jonas
  ctx.save(); ctx.beginPath(); ctx.moveTo(-100, -100); ctx.lineTo(1180, -100); ctx.lineTo(...seam[1]); ctx.lineTo(...seam[0]); ctx.closePath(); ctx.clip();
  ctx.save(); ctx.translate(-120, -120); setAisle({ label: 'KONSERVEN', dept: '#7b5cff', seed: 'cv' }); ctx.restore();
  const wob = 0.05;
  hum(330, 1500, 0.95, P_(KJ.jonas, { focus: null, arms: ['up', 'up'], eyes: 'wide', mouth: 'frown', brows: -0.7, sweat: 2, tired: 0.3, lean: wob, noShadow: true,
    hold: (hx, hy) => { ctx.save(); ctx.translate(hx - 90, hy + 20); ctx.rotate(-wob); for (let i = 0; i < 3; i++) kjCarton(Math.sin(i * 1.7) * 8, -i * 92, 170, 92, { c: i % 2 ? '#c99a62' : '#d4a86e', label: i % 2 === 0 }); ctx.restore(); } }));
  ctx.restore();
  // ---- lower right: the game room + Kevin in bed
  ctx.save(); ctx.beginPath(); ctx.moveTo(...seam[0]); ctx.lineTo(...seam[1]); ctx.lineTo(1180, 2020); ctx.lineTo(-100, 2020); ctx.closePath(); ctx.clip();
  ctx.save(); ctx.translate(0, 300); setGameRoom(0.6, { day: 0.2, led: '#c04dff' }); ctx.restore();
  kjDesk(870, 1560, 0.45, 0.6);
  kevBed(700, 1800, 1.0, 0.6, { hold: (hx, hy) => controller(hx, hy), P: { brows: 0.2, eyes: 'happy', mouth: 'grin' }, duvet: '#5bc0ff' });
  kjMoneyRain(1.4, 0, 18, 'cv');
  ctx.restore();
  // the seam: white + ink
  cbLine(seam, { w: 22, c: '#ffffff' }); cbLine(seam, { w: 7 });
  // the two labels
  const tag = (x, y, str, bg, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const w = cbTextW(str, 58) + 70; cbShape(cbP.rr(-w / 2, -50, w, 100, 50), bg, { flat: true, shade: 0, lw: 7 }); cbText(str, 0, 21, 58, { color: '#ffffff', stroke: 0 }); ctx.restore(); };
  tag(760, 820, '14 STD. SCHUFTEN', '#2f6fb3', -0.08);
  tag(330, 1530, 'ZOCKEN IM BETT', '#9146ff', -0.08);
  // ---- title plaque (the Nomes blue board, Lilita), level, centred
  ctx.save(); ctx.translate(540, 420);
  for (const x of [-330, 330]) cbLine([[x, -400], [x, -110]], { w: 7, c: '#5a3a26' });
  ctx.shadowColor = 'rgba(40,20,10,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = '#2f5a8a'; ctx.beginPath(); ctx.roundRect(-470, -130, 940, 260, 44); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.save(); ctx.setLineDash([18, 14]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.roundRect(-442, -102, 884, 204, 32); ctx.stroke(); ctx.restore();
  ctx.font = `112px Lilita, ${CB.font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  for (const [str, y, c] of [['3.000 € FÜR', -10, '#ffffff'], ['30 SEKUNDEN?', 98, '#ffd23f']]) { const m = ctx.measureText(str).width, k = Math.min(1, 840 / m); ctx.save(); ctx.scale(k, k); ctx.lineWidth = 18; ctx.strokeStyle = '#14243a'; ctx.strokeText(str, 0, y / k); ctx.fillStyle = c; ctx.fillText(str, 0, y / k); ctx.restore(); }
  ctx.restore();
  // the wooden price tag «???» on the seam
  ctx.save(); ctx.translate(560, 1120); ctx.rotate(-0.25); svBoard('??? €', null, 300, 130, {}, 0); ctx.restore();
  const v = ctx.createRadialGradient(540, 960, 600, 540, 960, 1300); v.addColorStop(0, 'rgba(40,20,10,0)'); v.addColorStop(1, 'rgba(40,20,10,0.3)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
