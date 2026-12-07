// ---------------------------------------------------------------- the cover (not part of the timeline)
// «Sobrenomes 4» — a thumbnail-style cover: ONE hero close up (Soares, shocked, hugging the pig — «Soares = porqueiro»),
// a soft-focus background (the farm at sunset, with Batista and Marques blurred in the distance) for depth, a warm rim
// light, a clean three-line title in Inter Display Black with one word highlighted, one small label, a vignette and dark
// bands top and bottom. SAFE ZONES (TikTok): title and face between y 280 and 1480, nothing important at x > 940.
function drawCover(cv) {
  const main = cv.getContext('2d'); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  // ---- background on its own canvas, then blurred (depth of field)
  const bg = document.createElement('canvas'); bg.width = W; bg.height = H;
  ctx = bg.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.save(); ctx.translate(540, 300); ctx.scale(1.25, 1.25); ctx.translate(-540, -300); setPigsty(0.4); ctx.restore();
  svHuman(170, 1420, 0.75, P_(C4.batista, { eyes: 'happy', mouth: 'grin', arms: ['hip', [2.75, -2.0]] }));
  svHuman(930, 1420, 0.75, P_(C4.marques, { eyes: 'wide', mouth: 'o', flip: true, arms: ['up', 'up'] }));
  ctx = main; ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.save(); ctx.filter = 'blur(9px) saturate(1.15)'; ctx.drawImage(bg, -30, -30, W + 60, H + 60); ctx.restore();
  // warm grade + a rim light behind the hero
  { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(60,10,40,0.35)'); g.addColorStop(0.5, 'rgba(255,120,40,0.08)'); g.addColorStop(1, 'rgba(40,10,20,0.45)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  { const g = ctx.createRadialGradient(540, 1050, 60, 540, 1050, 640); g.addColorStop(0, 'rgba(255,225,150,0.75)'); g.addColorStop(0.5, 'rgba(255,170,80,0.28)'); g.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = g; ctx.fillRect(0, 300, W, 1500); }
  // ---- the hero: Soares, big, shocked, hugging the pig against his chest
  const hero = svHuman(540, 2330, 2.05, P_(C4.soares, { eyes: 'wide', mouth: 'o', brows: -0.35, blush: 0.4, arms: ['hold', 'hold'] }));
  { const [l, r] = [hero.hand(-1), hero.hand(1)]; ctx.save(); ctx.translate((l[0] + r[0]) / 2 + 20, (l[1] + r[1]) / 2 - 40); ctx.rotate(-0.08); s4Pig(0, 0, 1.25, 0.4, { mouth: true }); ctx.restore(); }
  // sweat drops of surprise
  for (const [x, y, s] of [[hero.head[0] + 200, hero.head[1] - 140, 1], [hero.head[0] - 215, hero.head[1] - 90, 0.8]]) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.smooth([[0, -34], [20, 0], [14, 22], [0, 28], [-14, 22], [-20, 0]]), '#8fd8ff', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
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
  line('O QUE O SEU', 400, 104, '#ffffff', '#e9e2ff', '#5a2a8a');
  line('SOBRENOME', 560, 168, '#fff6b0', '#ffae00', '#b8420a');
  line('ESCONDE?', 712, 118, '#ffffff', '#ffd6e6', '#c2185b');
  // ---- one small label: the answer for this hero (pink gradient pill, white lettering)
  { ctx.save(); ctx.translate(540, 1450); ctx.rotate(-0.03); ctx.font = `58px "Inter Display Black", ${CB.font}`; const str = 'SOARES = PORQUEIRO', w = ctx.measureText(str).width + 90;
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 12; const g = ctx.createLinearGradient(0, -56, 0, 50); g.addColorStop(0, '#ff4f9a'); g.addColorStop(1, '#c2185b'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.roundRect(-w / 2, -58, w, 104, 52); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff'; ctx.fillText(str, 0, 14); ctx.restore(); }
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
