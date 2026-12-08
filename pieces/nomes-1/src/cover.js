// ---------------------------------------------------------------- the cover (not part of the timeline)
// «Nomes 1» — a thumbnail-style cover: ONE hero close up (Maria biting a lemon, the sourest face, a rain cloud over her —
// «Maria = amarga»), a soft-focus background (the sunny fruit market) for depth, a warm glow behind her, a clean three-line title in Inter Display Black with one gold word, one small label, a vignette and dark
// bands top and bottom. SAFE ZONES (TikTok): title and face between y 280 and 1480, nothing important at x > 940.
function drawCover(cv) {
  const main = cv.getContext('2d'); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1; PLX = PLX0;
  // ---- background on its own canvas, then blurred (depth of field): the sunny fruit market of scene 1
  const bg = document.createElement('canvas'); bg.width = W; bg.height = H;
  ctx = bg.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.save(); ctx.translate(540, 900); ctx.scale(1.35, 1.35); ctx.translate(-540, -900);
  n1Sky('#7ec8f2', '#c8ecff', '#ffe8c8'); s5Sun(860, 300, 70, 0.4, '#fff2b0'); n1Roofs(1000, 9, 'm1', '#f2e2c8', '#d0603a', 0.9);
  for (const [x, c1, c2] of [[-260, '#ffffff', '#3f8f5a'], [1060, '#ffffff', '#2f6fb3']]) { cbShape(cbP.rr(x, 760, 300, 420, 6), '#c49a6a', { bb: [760, 1180], shade: 8, lw: 5 }); n1Awning(x - 20, 700, 340, c1, c2, 0.4); }
  s5Ground(1240, '#d8c4a0', '#b8a07a', { stones: '#e8d8b8' }); n1Awning(110, 560, 860, '#ffe14a', '#ffffff', 0.4);
  cbShape(cbP.rr(140, 1020, 800, 230, 8), '#a8743f', { bb: [1020, 1250], shade: 8, lw: 5 }); n1Crate(300, 1020, 240, 80, '#b07a44', '#ffe14a'); n1Crate(780, 1020, 240, 80, '#b07a44', '#9be37a');
  ctx.restore();
  ctx = main; ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.save(); ctx.filter = 'blur(10px) saturate(1.15)'; ctx.drawImage(bg, -30, -30, W + 60, H + 60); ctx.restore();
  { const g = ctx.createRadialGradient(540, 1150, 80, 540, 1150, 760); g.addColorStop(0, 'rgba(255,240,140,0.55)'); g.addColorStop(1, 'rgba(255,220,90,0)'); ctx.fillStyle = g; ctx.fillRect(0, 300, W, 1620); }
  // ---- the hero: Maria, big, biting the lemon, the sourest face, a little rain cloud over her head
  ctx.save(); ctx.translate(540, 2050); ctx.scale(2.05, 2.05); ctx.translate(-540, -G);
  const hero = hum(540, G, 1, P_(C1.maria, { focus: null, eyes: 'closed', mouth: 'wavy', brows: -0.6, red: 0.3, arms: ['hip', [2.25, -1.85]], hold: (hx, hy) => n1Lemon(hx, hy - 10, 0.85, 1), noShadow: true }));
  ctx.restore();
  n1Cloud(540, 850, 1.1, '#5a5a6a'); n1Rain(0.4, 420, 660, 900, 1000, 14);
  for (const [x, y, r] of [[230, 1060, -0.5], [850, 1040, 0.5]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); cbShape(cbP.poly([[0, -40], [10, 0], [0, 40], [-10, 0]]), '#ffe14a', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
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
  line('NOME', 540, 190, '#fff6b0', '#ffae00', '#b8420a');
  line('QUERIA DIZER?', 684, 112, '#ffffff', '#c9f2ff', '#0d7a8a');
  // ---- one small label: the answer for this hero (pink gradient pill, white lettering)
  { ctx.save(); ctx.translate(540, 1450); ctx.rotate(-0.03); ctx.font = `58px "Inter Display Black", ${CB.font}`; const str = 'MARIA = AMARGA', w = ctx.measureText(str).width + 90;
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 12; const g = ctx.createLinearGradient(0, -56, 0, 50); g.addColorStop(0, '#9be37a'); g.addColorStop(1, '#3f9a2a'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.roundRect(-w / 2, -58, w, 104, 52); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff'; ctx.fillText(str, 0, 14); ctx.restore(); }
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
