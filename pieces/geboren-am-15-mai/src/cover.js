// ---------------------------------------------------------------- the cover (not part of the timeline)
// The Baltic beach in May: Maja (28) holding the May calendar with the 15th crowned. The title is
// Bowlby One SC, extruded in blue. The top 300 px and the bottom ~420 px stay calm for TikTok's UI.
function cv3D(str, x, y, size, o = {}) {   // extruded lettering: side layers, dark outline, gradient face, shine
  ctx.save(); ctx.font = `900 ${size}px ${CB.font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const w = ctx.measureText(str).width, sc = Math.min(1, (o.maxW || 960) / w); ctx.translate(x, y); ctx.scale(sc, sc);
  const d = o.depth ?? Math.round(size * 0.09);
  ctx.save(); ctx.shadowColor = o.glow || 'rgba(0,0,0,0)'; ctx.shadowBlur = 60; ctx.fillStyle = o.side || '#3a1a6e'; ctx.fillText(str, d * 0.5, d); ctx.restore();
  for (let i = d; i >= 1; i--) { ctx.lineWidth = size * 0.11; ctx.strokeStyle = CB.line; ctx.strokeText(str, i * 0.5, i); ctx.fillStyle = o.side || '#3a1a6e'; ctx.fillText(str, i * 0.5, i); }
  ctx.lineWidth = size * 0.11; ctx.strokeStyle = CB.line; ctx.strokeText(str, 0, 0);
  const g = ctx.createLinearGradient(0, -size * 0.8, 0, 0); (o.face || [['0', '#fff6c8'], ['0.55', '#ffd23f'], ['1', '#ff9f43']]).forEach(([k, c]) => g.addColorStop(+k, c));
  ctx.fillStyle = g; ctx.fillText(str, 0, 0);
  ctx.save(); ctx.beginPath(); ctx.rect(-w, -size, w * 2, size * 0.42); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillText(str, 0, 0); ctx.restore();
  ctx.restore();
}
function cvTitle(str, x, y, size, o = {}) {   // Bowlby One SC (loaded by tools/cover.mjs), extruded in blue, gradient face
  ctx.save(); const fam = '"CoverFont", ' + CB.font; ctx.font = `400 ${size}px ${fam}`; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  const w = ctx.measureText(str).width, sc = Math.min(1, (o.maxW || 940) / w); ctx.translate(x, y); ctx.scale(sc, sc); ctx.rotate(o.rot || 0);
  const d = Math.round(size * 0.1);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 16; ctx.fillStyle = o.side || MAI2; ctx.fillText(str, d * 0.4, d); ctx.restore();
  for (let i = d; i >= 1; i--) { ctx.lineWidth = size * 0.12; ctx.strokeStyle = '#14203a'; ctx.strokeText(str, i * 0.4, i); ctx.fillStyle = o.side || MAI2; ctx.fillText(str, i * 0.4, i); }
  ctx.lineWidth = size * 0.12; ctx.strokeStyle = '#14203a'; ctx.strokeText(str, 0, 0);
  const g = ctx.createLinearGradient(0, -size * 0.75, 0, 0); (o.face || [['0', '#ffffff'], ['0.5', '#fff2a8'], ['1', '#ffc81a']]).forEach(([k, c]) => g.addColorStop(+k, c)); ctx.fillStyle = g; ctx.fillText(str, 0, 0);
  ctx.restore();
}
function drawCover(cv) {
  // The Baltic beach on a May afternoon: grown-up Maja (28) in front, sunglasses on her head, holding up the May
  // calendar page with the 15th crowned; a striped Strandkorb, apple blossom framing the top, gulls, the sun.
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.55; F = 16; B = 8; DEFER = null; E0 = -1; CAM25 = { dx: 0, dy: 0, z: 1 };
  const lt = 0.55;
  L25(0.15, () => { const g = ctx.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, '#2f8ae8'); g.addColorStop(1, '#bfe8ff'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, 1600);
    cbSun(860, 760, 110, 0.3); cbCloudW(220, 820, 0.9, 0); const s = ctx.createLinearGradient(0, 1080, 0, 1260); s.addColorStop(0, '#1f6fc0'); s.addColorStop(1, '#5ab8e8'); ctx.fillStyle = s; ctx.fillRect(-400, 1080, W + 800, 200);
    ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 30; i++) { ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect((i * 97) % W, 1100 + (i * 37) % 160, 34, 5); } ctx.restore();
    const sand = ctx.createLinearGradient(0, 1260, 0, H); sand.addColorStop(0, '#f6e2b0'); sand.addColorStop(1, '#e2c07a'); ctx.fillStyle = sand; ctx.fillRect(-400, 1260, W + 800, H); }, 5, 'cvsky');
  L25(0.6, () => { cbStrandkorb(170, 1420, 0.75, CORAL); cbStrandkorb(930, 1400, 0.65, '#3fae5e'); }, 3, 'cvkorb');
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 1000, 620, '#fff0b0', 0.45); ctx.restore();
  const b = personAt(560, 1560, 1.08, MAJA(28, { top: { type: 'tee', color: RAPS }, eyes: 'happy', mouth: 'shout', arms: ['high', 'front'], look: -0.15, noShadow: true }));
  // the May calendar held up, the 15th with a crown
  ctx.save(); ctx.translate(250, 1010); ctx.rotate(-0.1); ctx.scale(0.5, 0.5); cbMaiCal(0, 0, 1, { crown: 1.4, k15: 1 }); ctx.restore();
  sparkRing(250, 1000, 200, 9, 22);
  cbBlossomBranch(-80, 300, 1.25, 0.5, 1, 'cvb1'); cbBlossomBranch(1160, 360, 1.05, 0.5, -1, 'cvb2');
  [[760, 880], [380, 780]].forEach(([x, y], i) => cbGull(x, y, 1.1, 0.3 + i, i * 2));
  cbPetals(1.3, 50, 'cvp', { a: 1, s: 1.2 });
  const tg = ctx.createLinearGradient(0, 0, 0, 300); tg.addColorStop(0, 'rgba(10,30,70,0.75)'); tg.addColorStop(1, 'rgba(10,30,70,0)'); ctx.fillStyle = tg; ctx.fillRect(0, 0, W, 300);
  const bg = ctx.createLinearGradient(0, 1500, 0, H); bg.addColorStop(0, 'rgba(40,30,10,0)'); bg.addColorStop(0.45, 'rgba(40,30,10,0.7)'); bg.addColorStop(1, 'rgba(40,30,10,0.9)'); ctx.fillStyle = bg; ctx.fillRect(0, 1500, W, H - 1500);
  // the title: AM 15. MAI (big, yellow on blue), GEBOREN ZU SEIN… (white), a coral pill: GAR NICHT SO SCHLIMM!
  cvTitle('AM 15. MAI', 540, 470, 168, { rot: -0.04 });
  ctx.save(); ctx.translate(540, 572); ctx.rotate(-0.02); ctx.font = `400 58px "CoverFont", ${CB.font}`; ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.lineWidth = 14; ctx.strokeStyle = '#14203a'; ctx.strokeText('GEBOREN ZU SEIN…', 0, 0); ctx.fillStyle = '#ffffff'; ctx.fillText('GEBOREN ZU SEIN…', 0, 0); ctx.restore();
  ctx.save(); ctx.translate(540, 672); ctx.rotate(0.025); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8; ctx.fillStyle = CORAL; ctx.beginPath(); ctx.roundRect(-410, -54, 820, 104, 52); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 7; ctx.strokeStyle = '#14203a'; ctx.stroke();
  ctx.font = `400 50px "CoverFont", ${CB.font}`; ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff'; ctx.fillText('GAR NICHT SO SCHLIMM!', 0, 18); ctx.restore();
  vignette25(0.22);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
