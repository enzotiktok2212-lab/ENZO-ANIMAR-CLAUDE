// ---------------------------------------------------------------- the cover (not part of the timeline)
// «Times 1» v2 — professional thumbnail look: a night stadium BLURRED behind (depth), floodlight glow, warm rim light
// on the hero (the Palmeiras fan hugging the palm tree, big in front), the Grêmio granny with the baby and the Flamengo
// «Dutchman» smaller at the sides; real crests with one word each; title in Anton, italic, 3D extrusion and gradient.
// SAFE ZONES (TikTok): faces, tags and title between y 280 and 1480; the right column x > 940 holds only scenery.
function cvText(str, x, y, size, fill, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.transform(1, 0, -0.12, 1, 0, 0);
  ctx.font = `${size}px Anton, ${CB.font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const m = ctx.measureText(str).width, k = Math.min(1, (o.maxW || 940) / m); ctx.scale(k, k);
  const d = Math.round(size * 0.07);
  for (let i = d; i > 0; i--) { ctx.fillStyle = o.deep || '#0a1a10'; ctx.fillText(str, i * 0.6, i); }
  ctx.lineWidth = size * 0.11; ctx.strokeStyle = '#06100a'; ctx.strokeText(str, 0, 0);
  const g = ctx.createLinearGradient(0, -size * 0.8, 0, 0); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); ctx.fillStyle = g; ctx.fillText(str, 0, 0);
  ctx.globalAlpha = 0.35; ctx.fillStyle = '#ffffff'; ctx.save(); ctx.beginPath(); ctx.rect(-m, -size * 0.78, 2 * m, size * 0.2); ctx.clip(); ctx.fillText(str, 0, 0); ctx.restore();
  ctx.restore();
}
function cvTag(x, y, k, word, c) {
  ctx.save(); ctx.translate(x, y);
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
  cbShape(cbP.ell(0, 0, 70, 70), '#ffffff', { flat: true, shade: 0, lw: 6 }); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 6; ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.stroke();
  t1LogoImg(k, 0, 0, 104);
  ctx.restore();
  cvText(word, x, y + 135, 66, ['#ffffff', '#dfe6ee'], { maxW: 300 });
}
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.6; F = 18; B = 5; DEFER = null; E0 = -1; PLX = PLX0; PH_HIST = null; PH_MODE = 0;
  const lt = 0.6, main = ctx;
  // ---- background: the night stadium on its own canvas, then blurred behind everything
  const bg = document.createElement('canvas'); bg.width = W; bg.height = H; ctx = bg.getContext('2d');
  t1Stadium(lt, ['#1f8a4a', '#d0202a', '#2a8ad8', '#ffffff', '#1a1a1a', '#ffd23f'], { night: true });
  ctx = main; ctx.save(); ctx.filter = 'blur(9px) saturate(1.15)'; ctx.drawImage(bg, -30, -30, W + 60, H + 60); ctx.restore();
  for (const [x, y] of [[120, 125], [960, 125]]) { const g = ctx.createRadialGradient(x, y, 10, x, y, 520); g.addColorStop(0, 'rgba(255,250,220,0.85)'); g.addColorStop(0.25, 'rgba(255,240,200,0.3)'); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  // warm rim light behind the hero
  { const g = ctx.createRadialGradient(520, 1250, 80, 520, 1250, 760); g.addColorStop(0, 'rgba(255,200,90,0.55)'); g.addColorStop(1, 'rgba(255,200,90,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  // ---- side characters (smaller, behind)
  const g = hum(185, 1760, 0.82, P_(T1.mae, { focus: null, eyes: 'happy', mouth: 'smile', arms: ['hold', 'hold'], noShadow: true }));
  if (g && g.head) { const b = hum(195, g.head[1] + 470, 0.42, P_(fan('gre', 0), { focus: null, eyes: 'closed', mouth: 'o', arms: ['up', 'wave'], noShadow: true })); if (b && b.head) t1Pacifier(b.head[0], b.head[1] + b.r * 0.45, 0.95); }
  t1Windmill(1010, 1500, 0.8, lt);
  cbPalm(620, 1900, 1.5, lt);
  hum(885, 1740, 0.82, P_(T1.holandes, { focus: null, eyes: 'happy', mouth: 'shout', arms: ['cheer', 'wave'], noShadow: true }));
  // ---- the hero: Palmeiras fan hugging the palm tree
  hum(440, 2000, 1.3, P_(fan('pal', 0), { focus: null, eyes: 'happy', mouth: 'grin', arms: [[2.1, 0.5], [2.1, 0.5]], lean: 0.14, noShadow: true }));
  // ---- dark bands top / bottom
  { let g2 = ctx.createLinearGradient(0, 0, 0, 760); g2.addColorStop(0, 'rgba(4,8,16,0.85)'); g2.addColorStop(1, 'rgba(4,8,16,0)'); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 760);
    g2 = ctx.createLinearGradient(0, 1560, 0, H); g2.addColorStop(0, 'rgba(4,8,16,0)'); g2.addColorStop(1, 'rgba(4,8,16,0.75)'); ctx.fillStyle = g2; ctx.fillRect(0, 1560, W, H - 1560); }
  // ---- crests + word
  cvTag(185, 830, 'gre', 'COLINHO', '#2a8ad8');
  cvTag(500, 760, 'pal', 'ÁRVORE', '#1f8a4a');
  cvTag(845, 830, 'fla', 'HOLANDÊS', '#d0202a');
  // ---- title
  cvText('O QUE O NOME', 530, 420, 132, ['#ffffff', '#d8e0ea']);
  cvText('DO SEU TIME', 530, 548, 132, ['#fff6b0', '#ffb800'], { deep: '#3a2400' });
  cvText('QUERIA DIZER?', 530, 676, 132, ['#ffffff', '#d8e0ea']);
  const v = ctx.createRadialGradient(540, 1000, 560, 540, 1000, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.45)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = async () => { await window.TITAN_READY; await window.FONT_READY; await window.LOGOS_READY; const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
