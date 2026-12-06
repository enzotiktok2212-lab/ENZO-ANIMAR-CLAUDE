// ---------------------------------------------------------------- the cover (not part of the timeline)
// The village square at golden hour; the four best surnames hang on carved boards around the title, each with its
// "meaning" tag: SILVA = SELVA, FERREIRA = FERRO, LOPES = FILHO DO LOBO, REIS ≠ REI. The Silva father pops out of a
// bush in the middle with a leaf on his head, the smith on one side and the wolf-hooded Lopes on the other.
// Title on top: "O QUE SEU SOBRENOME" / "QUERIA DIZER?" Calm sky on top and calm cobbles below for TikTok's UI.
function drawCover(cv) {
  // «Sobrenomes» curto: the hook as the cover — Ferreira waist-deep in the tub of pee, the hot iron hissing, the neighbour
  // pouring her chamber pot; "XIXI!" arrow; three more famous surnames hang around (SANTOS, SOUZA, SILVA).
  // SAFE ZONES (TikTok): everything that matters in y 280..1480, nothing important at x>940.
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  ctx.save(); ctx.translate(540, 960); ctx.scale(1.12, 1.12); ctx.translate(-540, -1000);
  setSmithy(0.4);
  rpTub(470, 1330, 1.05, '#e8d24a', 0.4);
  const g = svHuman(470, 1200, 1.05, P_(RC.smith, { eyes: 'wide', mouth: 'shout', red: 0.5, arms: ['up', [2.2, -0.3]], brows: -0.2, noShadow: true, hold: (hx, hy) => rpTongs(hx, hy, 2.6, 1) }));
  rpTubFront(470, 1330, 1.05);
  rpSteam(640, 1080, 0.3, 0.8); rpStink(470, 1040, 0.4, 3);
  const gn = svHuman(860, 1390, 0.95, P_(RC.neighbor, { eyes: 'happy', mouth: 'grin', arms: [[-1.5, -0.6], 'hip'] }));
  rpPot(gn.head[0] - 150, gn.head[1] + 150, 0.85, -1.5); rpPour(gn.head[0] - 210, gn.head[1] + 140, 640, 1100, 1);
  ctx.restore();
  cbBubble('ECA!', 250, 640, 400, 760, { size: 92, t: 1 });
  rpArrowTag('XIXI!', 300, 1060, 1.5, -0.12);
  // the hanging boards
  const board = (x, y, name, sub, rot, k) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); svBoard(name, sub, Math.max(380, cbTextW(sub || '', 46) + 110), sub ? 180 : 140, {}, 0); ctx.restore(); };
  for (const x of [380, 700]) cbLine([[x, 0], [x, 330]], { w: 7, c: '#2e2a2a' });
  board(540, 410, 'FERREIRA', '= FERRO', -0.03, 1.1);
  board(175, 560, 'SANTOS', null, -0.08, 0.62); board(860, 590, 'SOUZA', null, 0.07, 0.6);
  // title: Montserrat, middle-low band, on a dark ribbon
  ctx.save(); ctx.translate(540, 1370); ctx.rotate(-0.025);
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12; ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.roundRect(-500, -120, 1000, 230, 30); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 9; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  for (const [str, y, size, col] of [['SEU SOBRENOME', -32, 70, '#2b2b30'], ['VEIO DO XIXI?', 70, 104, '#c4302a']]) { ctx.font = `700 ${size}px Montserrat, Lilita, ${CB.font}`; const m = ctx.measureText(str).width, k = Math.min(1, 920 / m); ctx.save(); ctx.scale(k, k); ctx.fillStyle = col; ctx.fillText(str, 0, y / k); ctx.restore(); }
  ctx.restore();
  const v = ctx.createRadialGradient(540, 960, 600, 540, 960, 1300); v.addColorStop(0, 'rgba(20,10,5,0)'); v.addColorStop(1, 'rgba(20,10,5,0.3)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
