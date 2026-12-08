// ---------------------------------------------------------------- the cover (not part of the timeline)
// «Sobrenomes 5» — a thumbnail-style cover: ONE hero close up (the bishop in the cauldron, eyes wide, sweating, hands up —
// «Bispo = foi comido»), a soft-focus background (the wreck beach at sunset, palms, the boat) for depth, a hot fire glow
// from below, a clean three-line title in Inter Display Black with one gold word, one small label, a vignette and dark
// bands top and bottom. SAFE ZONES (TikTok): title and face between y 280 and 1480, nothing important at x > 940.
function drawCover(cv) {
  const main = cv.getContext('2d'); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  // ---- background on its own canvas, then blurred (depth of field)
  const bg = document.createElement('canvas'); bg.width = W; bg.height = H;
  ctx = bg.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.save(); ctx.translate(540, 900); ctx.scale(1.3, 1.3); ctx.translate(-540, -900); setWreckBeach(0.4); ctx.restore();
  ctx = main; ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.save(); ctx.filter = 'blur(10px) saturate(1.2)'; ctx.drawImage(bg, -30, -30, W + 60, H + 60); ctx.restore();
  // dusk grade + the fire glow from below
  { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(40,10,60,0.4)'); g.addColorStop(0.55, 'rgba(255,120,40,0.05)'); g.addColorStop(1, 'rgba(60,10,0,0.4)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  { const g = ctx.createRadialGradient(540, 1250, 80, 540, 1250, 700); g.addColorStop(0, 'rgba(255,200,110,0.7)'); g.addColorStop(0.5, 'rgba(255,130,50,0.25)'); g.addColorStop(1, 'rgba(255,110,40,0)'); ctx.fillStyle = g; ctx.fillRect(0, 400, W, 1520); }
  // ---- the hero: the bishop in the big cauldron, hands up, steam, carrots and onions floating around him
  let hero = null;
  s5Cauldron(540, 1930, 1.75, 0.4, { inside: () => { hero = svHuman(0, 20, 0.78, P_(C5.bispo, { eyes: 'wide', mouth: 'o', brows: -0.4, blush: 0.3, arms: [[2.75, -0.7], [2.75, -0.7]], noShadow: true })); s5Mitre(hero); s5Sweat(hero, 0.4);
    for (const [x, y, c, r] of [[-200, -380, '#ff8a2a', 0.5], [190, -400, '#f2e6c8', -0.4], [-110, -350, '#9be37a', 0.2], [120, -345, '#ff8a2a', -0.9]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); cbShape(cbP.rr(-16, -36, 32, 72, 14), c, { flat: true, shade: 0, lw: 4 }); ctx.restore(); } } });
  // steam curls
  ctx.save(); ctx.globalAlpha = 0.55; ctx.lineCap = 'round'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 22;
  for (const x of [250, 830]) { ctx.beginPath(); for (let i = 0; i <= 20; i++) { const y = 1250 - i * 22; i ? ctx.lineTo(x + Math.sin(i * 0.5) * 30, y) : ctx.moveTo(x, y); } ctx.stroke(); } ctx.restore();
  // ---- vignette and the dark bands (top / bottom)
  { const v = ctx.createRadialGradient(540, 980, 480, 540, 980, 1200); v.addColorStop(0, 'rgba(20,5,15,0)'); v.addColorStop(1, 'rgba(20,5,15,0.6)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }
  { const g = ctx.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, 'rgba(12,4,10,0.9)'); g.addColorStop(1, 'rgba(12,4,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 640);
    const g2 = ctx.createLinearGradient(0, H - 460, 0, H); g2.addColorStop(0, 'rgba(12,4,10,0)'); g2.addColorStop(1, 'rgba(12,4,10,0.9)'); ctx.fillStyle = g2; ctx.fillRect(0, H - 460, W, 460); }
  // ---- the title: clean, heavy, white with one highlighted word
  // a heavy lettering: dark outline, a 3D extrusion, a vertical gradient fill and a thin top highlight
  const line = (str, y, size, c1, c2, ext) => { ctx.save(); ctx.font = `${size}px "Inter Display Black", "Inter Display", ${CB.font}`; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
    const m = ctx.measureText(str).width, k = Math.min(1, 960 / m); ctx.translate(540, y); ctx.scale(k, k);
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14;
    for (let d = Math.round(size * 0.09); d > 0; d -= 2) { ctx.fillStyle = ext; ctx.lineWidth = size * 0.17; ctx.strokeStyle = '#12060c'; ctx.strokeText(str, 0, d); if (d > 2) ctx.shadowColor = 'transparent'; }
    ctx.shadowColor = 'transparent'; ctx.lineWidth = size * 0.17; ctx.strokeStyle = '#12060c'; ctx.strokeText(str, 0, 0);
    const g = ctx.createLinearGradient(0, -size * 0.75, 0, size * 0.05); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillText(str, 0, 0);
    ctx.save(); ctx.beginPath(); ctx.rect(-m, -size * 0.75, 2 * m, size * 0.22); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillText(str, 0, 0); ctx.restore();
    ctx.restore(); };
  line('O QUE O SEU', 380, 104, '#ffffff', '#e2f4ff', '#1d4f8a');
  line('SOBRENOME', 540, 168, '#fff6b0', '#ffae00', '#b8420a');
  line('QUERIA DIZER?', 684, 112, '#ffffff', '#c9f2ff', '#0d7a8a');
  // ---- one small label: the answer for this hero (pink gradient pill, white lettering)
  { ctx.save(); ctx.translate(540, 1450); ctx.rotate(-0.03); ctx.font = `58px "Inter Display Black", ${CB.font}`; const str = 'BISPO = FOI COMIDO', w = ctx.measureText(str).width + 90;
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 12; const g = ctx.createLinearGradient(0, -56, 0, 50); g.addColorStop(0, '#ff7a2a'); g.addColorStop(1, '#d0400a'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.roundRect(-w / 2, -58, w, 104, 52); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff'; ctx.fillText(str, 0, 14); ctx.restore(); }
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
