// ---------------------------------------------------------------- the cover (not part of the timeline)
// The village square at golden hour; the four best surnames hang on carved boards around the title, each with its
// "meaning" tag: SILVA = SELVA, FERREIRA = FERRO, LOPES = FILHO DO LOBO, REIS ≠ REI. The Silva father pops out of a
// bush in the middle with a leaf on his head, the smith on one side and the wolf-hooded Lopes on the other.
// Title on top: "O QUE SEU SOBRENOME" / "QUERIA DIZER?" Calm sky on top and calm cobbles below for TikTok's UI.
function drawCover(cv) {
  // «Sobrenomes 3»: the payoff as the cover — the tax lion in a suit (LEÃO) leans over his desk with the bill, the tiny
  // fidalgo proudly shows his «ISENTO» paper; boards: FIDALGO = FILHO DE ALGO, with ROCHA and VIEIRA hanging aside.
  // Title: "SEU SOBRENOME / TE LIVRAVA DO IMPOSTO?"  SAFE ZONES (TikTok): what matters in y 280..1480, nothing at x>940.
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  ctx.save(); ctx.translate(540, 960); ctx.scale(0.95, 0.95); ctx.translate(-540, -700);
  setOffice(0.4);
  s3Lion(700, 1330, 0.92, 0.4, { eyes: 'open', mouth: 'smirk', glasses: true, arm: 0.25, hold: (hx, hy) => s3Paper(hx - 20, hy + 20, 0.7, 0.2, 'IMPOSTO', {}) }); s3Desk(700, 1390, 520, 1);
  const g = svHuman(250, 1420, 0.9, P_(C3.fidalgo, { eyes: 'happy', mouth: 'grin', arms: ['hip', [1.9, -0.2]], hold: (hx, hy) => s3Paper(hx + 40, hy - 80, 0.75, -0.1, 'FIDALGO', { stamp: 'ISENTO', stampK: 1 }) }));
  ctx.restore();
  const board = (x, y, name, sub, rot, k) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); svBoard(name, sub, Math.max(380, cbTextW(sub || '', 46) + 110), sub ? 180 : 140, {}, 0); ctx.restore(); };
  board(300, 720, 'FIDALGO', '= FILHO DE ALGO', -0.05, 0.72);
  
  ctx.save(); ctx.translate(540, 420); ctx.rotate(-0.025);
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12; ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.roundRect(-500, -120, 1000, 230, 30); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 9; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  for (const [str, y, size, col] of [['SEU SOBRENOME', -32, 70, '#2b2b30'], ['TE LIVRAVA DO IMPOSTO?', 70, 96, '#c4302a']]) { ctx.font = `700 ${size}px Montserrat, Lilita, ${CB.font}`; const m = ctx.measureText(str).width, k = Math.min(1, 920 / m); ctx.save(); ctx.scale(k, k); ctx.fillStyle = col; ctx.fillText(str, 0, y / k); ctx.restore(); }
  ctx.restore();
  const v = ctx.createRadialGradient(540, 960, 600, 540, 960, 1300); v.addColorStop(0, 'rgba(20,10,5,0)'); v.addColorStop(1, 'rgba(20,10,5,0.3)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
