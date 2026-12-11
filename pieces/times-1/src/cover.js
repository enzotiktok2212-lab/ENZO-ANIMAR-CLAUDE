// ---------------------------------------------------------------- the cover (not part of the timeline)
// «Nomes 5» — a different look from Nomes 4 (wooden boards + Lilita plaque on top): ONE sunny Brazilian street scene, the
// whole frame is scenery. Ana as the granny in front (glasses, grey bun, knitting, the VÓ tag), Bruna on the left
// flipping her NEW blonde hair with the dye bottle, Lucas on the right riding the elephant. Name tags are coloured
// ribbons with a little icon; the title is Luckiest Guy, tilted, on a dark ribbon in the lower-middle band.
// SAFE ZONES (TikTok): faces, tags and title between y 280 and 1480; the right column x > 940 holds only scenery.
function cvRibbon(x, y, rot, name, sub, c, icon) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.font = `86px Lucky, ${CB.font}`; const wn = ctx.measureText(name).width; ctx.font = `46px Lucky, ${CB.font}`; const ws = ctx.measureText(sub).width;
  const w = Math.max(wn, ws) + 150, h = 170;
  ctx.shadowColor = 'rgba(30,15,10,0.45)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12;
  ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-w / 2 - 40, -h / 2); ctx.lineTo(w / 2 + 40, -h / 2); ctx.lineTo(w / 2 + 10, 0); ctx.lineTo(w / 2 + 40, h / 2); ctx.lineTo(-w / 2 - 40, h / 2); ctx.lineTo(-w / 2 - 10, 0); ctx.closePath(); ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  ctx.font = `86px Lucky, ${CB.font}`; ctx.lineWidth = 14; ctx.strokeStyle = '#1e1410'; ctx.strokeText(name, 20, -2); ctx.fillStyle = '#ffffff'; ctx.fillText(name, 20, -2);
  ctx.font = `46px Lucky, ${CB.font}`; ctx.lineWidth = 10; ctx.strokeText(sub, 20, 58); ctx.fillStyle = '#ffe14a'; ctx.fillText(sub, 20, 58);
  ctx.save(); ctx.translate(-w / 2 + 30, 0); cbShape(cbP.ell(0, 0, 54, 54), '#ffffff', { flat: true, shade: 0, lw: 6 }); icon(); ctx.restore();
  ctx.restore();
}
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.6; F = 18; B = 5; DEFER = null; E0 = -1; PLX = PLX0; PH_HIST = null; PH_MODE = 0;
  // ---- sky, sun rays, a colourful street
  s5Grad(['#2f8fe0', '#7fcaf8', '#ffe8b8'], 0, 1300);
  ctx.save(); ctx.translate(820, 520); for (let i = 0; i < 22; i++) { ctx.rotate(TAU / 22); ctx.fillStyle = i % 2 ? 'rgba(255,250,200,0.22)' : 'rgba(255,255,255,0.06)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-120, -1600); ctx.lineTo(120, -1600); ctx.fill(); } ctx.restore();
  s5Sun(820, 520, 110, 0.6);
  for (let k = 0; k < 6; k++) s5Blocks(-120 + k * 230, 760 + (k % 2) * 70, 220, 900, ['#ffd23f', '#ff8fb5', '#7fd6ff', '#9be37a', '#ffb46a', '#c8a8ff'][k], { bh: 80, bw: 70 });
  cbBunting(540, 780, 1200, 'party');
  s5Ground(1240, '#d8d0c4', '#b8ae9e', { stones: '#e6dfd2' });
  { const g = ctx.createRadialGradient(540, 1050, 60, 540, 1050, 700); g.addColorStop(0, 'rgba(255,240,190,0.6)'); g.addColorStop(1, 'rgba(255,240,190,0)'); ctx.fillStyle = g; ctx.fillRect(0, 300, W, 1500); }
  // ---- Lucas on the elephant (right, behind)
  n5Elephant(800, 1300, 0.95, 0.6, { trunk: 0.95, flip: true });
  hum(770, 920, 0.62, P_(N5.lucas, { focus: null, eyes: 'happy', mouth: 'grin', arms: ['cheer', 'wave'], noShadow: true }));
  // ---- Bruna (left): the blonde flip, the dye bottle up, sparkles
  const br = hum(200, 1720, 1.0, P_(N5.brunaLoira, { focus: null, eyes: 'happy', mouth: 'grin', arms: [[2.7, 0.4], 'hip'], lean: 0.06, noShadow: true }));
  n5Dye(122, 945, 0.7, -0.2);
  if (br && br.head) sparkRing(br.head[0], br.head[1] - 40, br.r * 1.8, 6, 18);
  // ---- Ana (middle, in front): the granny with the knitting, shocked
  n5Rocker(560, 1800, 1.5, 0);
  const an = hum(540, 1800, 1.18, P_(N5.anaVo, { focus: null, eyes: 'wide', mouth: 'o', brows: 0.5, arms: ['hold', 'hold'], noShadow: true, hold: (hx, hy) => (hx < 540 ? n5Yarn(hx + 60, hy + 40, 62) : 0) }));
  if (an && an.head) { sparkRing(an.head[0], an.head[1], an.r * 2.1, 7, 18); }
  for (const [a, b, c, d] of [[300, 880, 255, 850], [290, 950, 240, 945], [790, 880, 835, 850]]) cbLine([[a, b], [c, d]], { w: 7, c: '#ffffff' });
  // ---- the name ribbons
  cvRibbon(560, 800, -0.03, 'ANA', '= NOME DE VÓ', '#8a5ab8', () => { cbShape(cbP.ell(0, 6, 22, 18), '#c8c8d0', { flat: true, shade: 0, lw: 4 }); for (const sd of [-1, 1]) { ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(sd * 16, -6, 12, 0, TAU); ctx.stroke(); } });
  cvRibbon(270, 560, -0.07, 'BRUNA', '= MORENA?', '#e0607a', () => n5Dye(0, 30, 0.25, 0));
  cvRibbon(680, 300, 0.05, 'LUCAS', '= ELEFANTE', '#2fa89c', () => { cbShape(cbP.ell(0, 0, 32, 28), '#9aa0ae', { flat: true, shade: 0, lw: 4 }); cbLine([[-20, 10], [-30, 40]], { w: 10, c: '#9aa0ae' }); });
  // ---- title: Luckiest Guy on a dark tilted ribbon, lower-middle band (y 1270–1470)
  ctx.save(); ctx.translate(540, 1410); ctx.rotate(-0.04);
  ctx.shadowColor = 'rgba(20,10,5,0.5)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = '#1e2440'; ctx.beginPath(); ctx.roundRect(-500, -105, 1000, 210, 26); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 7; ctx.strokeStyle = '#ffe14a'; ctx.stroke();
  ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  for (const [str, y, size, c] of [['O QUE O SEU NOME', -18, 78, '#ffffff'], ['QUERIA DIZER?', 72, 92, '#ffe14a']]) { ctx.font = `${size}px Lucky, ${CB.font}`; const m = ctx.measureText(str).width, k = Math.min(1, 900 / m); ctx.save(); ctx.scale(k, k);
    ctx.fillStyle = '#0c0c18'; ctx.fillText(str, 4 / k, (y + 6) / k); ctx.lineWidth = 12; ctx.strokeStyle = '#0c0c18'; ctx.strokeText(str, 0, y / k); ctx.fillStyle = c; ctx.fillText(str, 0, y / k); ctx.restore(); }
  ctx.restore();
  const v = ctx.createRadialGradient(540, 960, 600, 540, 960, 1300); v.addColorStop(0, 'rgba(20,10,30,0)'); v.addColorStop(1, 'rgba(20,10,30,0.35)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = async () => { await window.LUCKY_READY; await window.FONT_READY; const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
