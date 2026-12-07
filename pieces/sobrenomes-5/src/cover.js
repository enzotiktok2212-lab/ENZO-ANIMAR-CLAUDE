// ---------------------------------------------------------------- the cover (not part of the timeline)
// «Sobrenomes 5» (v2, pedido do usuário: outra fonte e estilo, ~3 sobrenomes na capa): o bispo no caldeirão em primeiro
// plano, praia desfocada atrás; título em Luckiest Guy inclinado com relevo 3D (SOBRENOME em ouro) e TRÊS etiquetas de
// sobrenome em Lilita One com ícone, e os personagens de cada um fazendo sua ação: Pimenta morde a pimenta e solta fogo,
// Leite bebe leite e fica verde, o Bispo está no caldeirão. Fontes em fonts/
// (instalar em ~/.fonts antes de tools/cover.mjs). ZONAS SEGURAS (TikTok): título e rosto entre y 280 e 1480, nada em x > 940.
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
  s5Cauldron(540, 1935, 1.5, 0.4, { inside: () => { hero = svHuman(0, 20, 0.78, P_(C5.bispo, { eyes: 'wide', mouth: 'o', brows: -0.4, blush: 0.3, arms: [[2.75, -0.7], [2.75, -0.7]], noShadow: true })); s5Mitre(hero); s5Sweat(hero, 0.4);
    for (const [x, y, c, r] of [[-200, -380, '#ff8a2a', 0.5], [190, -400, '#f2e6c8', -0.4], [-110, -350, '#9be37a', 0.2], [120, -345, '#ff8a2a', -0.9]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); cbShape(cbP.rr(-16, -36, 32, 72, 14), c, { flat: true, shade: 0, lw: 4 }); ctx.restore(); } } });
  // steam curls
  ctx.save(); ctx.globalAlpha = 0.55; ctx.lineCap = 'round'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 22;
  for (const x of [230, 850]) { ctx.beginPath(); for (let i = 0; i <= 14; i++) { const y = 1330 - i * 22; i ? ctx.lineTo(x + Math.sin(i * 0.5) * 30, y) : ctx.moveTo(x, y); } ctx.stroke(); } ctx.restore();
  // ---- the two side characters, each doing the action that identifies them (mid-ground, a touch smaller than the bishop)
  { const p = svHuman(165, 2060, 1.22, P_(C5.pimenta, { eyes: 'closed', mouth: 'o', red: 0.55, brows: 0.3, arms: [[2.9, -0.7], [1.2, 2.2]], hold: (hx, hy) => s5Pepper(hx - 10, hy - 10, 1.3, -0.5) }));
    { ctx.save(); ctx.translate(p.head[0] + 60, p.head[1] + 80); ctx.rotate(-0.45);   // a cartoon fire breath from his mouth
      for (const [L, Wd, c] of [[185, 66, '#e0302a'], [148, 45, '#ff8a2a'], [104, 26, '#ffd23f']]) cbShape(cbP.smooth([[0, -Wd * 0.25], [L * 0.45, -Wd], [L * 0.8, -Wd * 0.6], [L, -Wd * 0.9], [L * 0.85, 0], [L, Wd * 0.9], [L * 0.8, Wd * 0.6], [L * 0.45, Wd], [0, Wd * 0.25]]), c, { flat: true, shade: 0, lw: L === 185 ? 7 : 0 });
      ctx.restore(); } s5Sweat(p, 0.4); }
  { const l = svHuman(905, 2060, 1.22, P_(C5.leiteNow, { flip: true, eyes: 'wide', mouth: 'wavy', tint: ['#7fd06a', 0.35], brows: 0.4, arms: ['hip', [1.2, 2.2]], hold: (hx, hy) => s5Glass(hx, hy + 20, 1.15, 0.35) }));
    s5Sweat(l, 0.2); }
  // ---- vignette and the dark bands (top / bottom)
  { const v = ctx.createRadialGradient(540, 980, 480, 540, 980, 1200); v.addColorStop(0, 'rgba(20,5,15,0)'); v.addColorStop(1, 'rgba(20,5,15,0.6)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }
  { const g = ctx.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, 'rgba(12,4,10,0.9)'); g.addColorStop(1, 'rgba(12,4,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 640);
    const g2 = ctx.createLinearGradient(0, H - 460, 0, H); g2.addColorStop(0, 'rgba(12,4,10,0)'); g2.addColorStop(1, 'rgba(12,4,10,0.9)'); ctx.fillStyle = g2; ctx.fillRect(0, H - 460, W, 460); }
  // ---- the title (v2): Luckiest Guy, tilted, white / GOLD / cyan, a thick dark outline and a deep stacked 3D extrusion
  const LG = `"Luckiest Guy", ${CB.font}`, LO = `"Lilita One", ${CB.font}`;
  const line = (str, y, size, c1, c2, ext, rot) => { ctx.save(); ctx.font = `${size}px ${LG}`; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
    const m = ctx.measureText(str).width, k = Math.min(1, 940 / m); ctx.translate(540, y); ctx.rotate(rot); ctx.scale(k, k);
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 28; ctx.shadowOffsetY = 18;
    const dep = Math.round(size * 0.12); for (let d = dep; d > 0; d -= 1.5) { ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#140818'; ctx.strokeText(str, d * 0.35, d); ctx.fillStyle = ext; ctx.fillText(str, d * 0.35, d); if (d < dep) ctx.shadowColor = 'transparent'; }
    ctx.shadowColor = 'transparent'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#140818'; ctx.strokeText(str, 0, 0);
    const g = ctx.createLinearGradient(0, -size * 0.8, 0, 0); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillText(str, 0, 0);
    ctx.save(); ctx.beginPath(); ctx.rect(-m, -size * 0.8, 2 * m, size * 0.26); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fillText(str, 0, 0); ctx.restore();
    ctx.restore(); };
  line('O QUE O SEU', 392, 110, '#ffffff', '#dfe9ff', '#3b2a8a', -0.035);
  line('SOBRENOME', 560, 178, '#fff7a8', '#ffb000', '#a8380a', -0.035);
  line('QUERIA DIZER?', 716, 116, '#ffffff', '#9ff0ff', '#0b6b86', -0.035);
  // ---- three surname badges (Lilita One): the name big, the meaning under it, a little icon, each tilted its own way
  const badge = (x, y, rot, name, mean, c1, c2, icon) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.font = `66px ${LO}`; const w1 = ctx.measureText(name).width; ctx.font = `36px ${LO}`; const w2 = ctx.measureText(mean).width; const w = Math.max(w1, w2) + 140, h = 136;
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = '#140818'; ctx.beginPath(); ctx.roundRect(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16, 34); ctx.fill(); ctx.shadowColor = 'transparent';
    const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 28); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 6, w - 16, h * 0.36, 22); ctx.fill();
    ctx.save(); ctx.translate(-w / 2 + 62, 4); icon(); ctx.restore();
    ctx.textAlign = 'center'; const cx = 40; ctx.lineJoin = 'round'; ctx.font = `66px ${LO}`; ctx.lineWidth = 12; ctx.strokeStyle = '#140818'; ctx.strokeText(name, cx, 6); ctx.fillStyle = '#ffffff'; ctx.fillText(name, cx, 6);
    ctx.font = `36px ${LO}`; ctx.lineWidth = 8; ctx.strokeText(mean, cx, 54); ctx.fillStyle = '#fff3a0'; ctx.fillText(mean, cx, 54); ctx.restore(); };
  badge(285, 868, -0.08, 'PIMENTA', '= VALE OURO', '#ff5a3a', '#c0201a', () => s5Pepper(0, 0, 1.0, -0.6));
  badge(745, 880, 0.07, 'LEITE', '= INTOLERANTE', '#4fb6ff', '#1d62c8', () => s5Glass(0, 34, 1.0, 0.8));
  badge(540, 1478, -0.04, 'BISPO', '= FOI COMIDO', '#ffb02e', '#e0600a', () => { ctx.font = `90px ${LG}`; ctx.textAlign = 'center'; ctx.lineWidth = 10; ctx.strokeStyle = '#140818'; ctx.strokeText('!', 0, 30); ctx.fillStyle = '#ffffff'; ctx.fillText('!', 0, 30); });
  STYLE.post();
}
window.renderCover = async () => { await Promise.all(['100px "Luckiest Guy"', '100px "Lilita One"'].map((f) => document.fonts.load(f))); const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
