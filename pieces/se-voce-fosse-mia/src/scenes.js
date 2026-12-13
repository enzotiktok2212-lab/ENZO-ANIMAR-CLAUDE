// =====================================================================
//  the shots, in story order. shot('words it starts on', draw(u, dur), cam). age(n) sets the hanging tag.
//  A new action every 1–2 s: things pop in on the words that name them (wt('word')).
// =====================================================================

// ---------- the hook: a film set, five dark crew figures around her
function filmSet(u, o = {}) {
  ctx.fillStyle = '#2b2430'; ctx.fillRect(-400, -400, W + 800, H + 800);
  for (let x = -400; x < W + 400; x += 150) { ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fillRect(x, -400, 70, FLOOR + 400); }   // studio flats
  ground('#3a3036'); ctx.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 6; i++) ctx.fillRect(-400, FLOOR + 40 + i * 90, W + 800, 4);
  beam(160, 420, W / 2, 330, 0.22); beam(920, 420, W / 2, 330, 0.22);
  spotlight(160, 380, 0.9, 0.5); spotlight(920, 380, 0.9, -0.5);
  ell(W / 2, FLOOR + 40, 330, 60, 'rgba(255,246,207,0.18)', 0);
}
function crewRing(u, o = {}) {   // the five crew figures, each doing its job
  const C1 = P.crew, C2 = P.crewD;
  // camera operator (left, behind the camera)
  person(150, FLOOR + 120, { crew: C2, hair: 'cap', pose: 'hold', seed: 21, s: 1.05 });
  filmCamera(250, FLOOR + 150, 0.9);
  // boom operator (right back), the boom swings over her head
  person(860, FLOOR - 10, { crew: C1, hair: 'short', pose: 'up', seed: 22, s: 0.92 });
  boom(860, FLOOR - 560, -330, -0.15 + Math.sin(TT * 1.3) * 0.05);
  // director (front right) with the clapperboard
  const snap = o.snap ?? 0.9, open = TT < snap ? 1 : Math.max(0, 1 - (TT - snap) * 12);
  person(900, FLOOR + 190, { crew: C2, hair: 'curly', pose: 'point', seed: 23, s: 1.08, hold: () => {} });
  clapper(780, FLOOR - 150, 0.75, open);
  // light tech (left back) and the script girl (far left front)
  person(330, FLOOR - 30, { crew: C1, hair: 'bun', pose: 'phone', seed: 24, s: 0.88 });
  person(720, FLOOR + 40, { crew: C1, hair: 'short', pose: 'cross', seed: 25, s: 0.95, flip: true });
}
age(null);
shot(0, (u) => {
  filmSet(u);
  crewRing(u, { snap: 0.95 });
  const f = TT < 1.0 ? 'shock' : TT < wt('mia') ? 'smile' : 'happy';
  person(W / 2, FLOOR + 80, { ...MIA, top: '#3a3d48', hood: true, face: f, pose: TT > wt('mia') - 0.1 ? 'wave' : 'down', look: TT < 1.0 ? 0.6 : 0 });
  if (TT > 0.95 && TT < 1.25) { ctx.save(); ctx.globalAlpha = 1 - (TT - 0.95) / 0.3; txt('TAC!', 650, 1080, 70, { color: '#fff', stroke: 12 }); ctx.restore(); }
  popLabel(wt('mia'), 'MIA KHALIFA', W / 2, 520, { size: 84 });
}, { z0: 1.0, z1: 1.12, y0: H / 2, y1: H / 2 + 60 });

// ---------- born in 1993
shot('você nasce', (u) => {
  wall('#e6ecef', '#b9c7cf', { base: '#d5dde2' });
  rr(310, 900, 460, 300, 30, '#f7d9e4', LW); rr(290, 880, 500, 60, 20, '#f2b8cc', LW);   // the crib
  for (let i = 0; i < 7; i++) line(340 + i * 66, 950, 340 + i * 66, 1180, 6);
  at(540, 940, 1 + Math.sin(TT * 10) * 0.02, Math.sin(TT * 6) * 0.05, () => { ell(0, 30, 120, 70, '#fff4d8', LW); circ(0, -20, 62, P.skin, LW); line(-24, -20, -10, -20, 6); line(10, -20, 24, -20, 6); ell(0, 8, 14, 12, '#5a1f1f', 5); });
  if (TT > wt('nasce') + 0.2) { const k = (TT * 2) % 1; ctx.save(); ctx.globalAlpha = 1 - k; txt('BUÁÁ!', 780 + k * 30, 800 - k * 40, 64, { color: P.red, stroke: 10, strokeCol: '#fff' }); ctx.restore(); }
  stampIn(wt('1993'), '1993', W / 2, 560, { size: 110 });
}, { z0: 1.08, z1: 1.0 });
shot('em beirute', (u) => {
  mapLebanon();
  pin(610, 820, wt('beirute') + 0.05); pulse(610, 790, wt('beirute') + 0.2);
  popLabel(wt('beirute') + 0.1, 'BEIRUTE', 360, 720, { rot: -0.08 });
  popLabel(wt('libano') + 0.05, 'LÍBANO', 820, 1080, { rot: 0.05, size: 54 });
}, { z0: 1.25, z1: 1.0, x0: 600, x1: W / 2, y0: 840, y1: H / 2 });
shot('e se chama', (u) => {
  wall('#e6ecef', '#b9c7cf', { base: '#d5dde2' });
  person(400, FLOOR + 40, { ...MOM, face: 'happy', pose: 'hold', holdL: () => {} });
  at(400, 1010, 1, 0, () => { ell(0, 0, 90, 55, '#fff4d8', LW); circ(-40, -10, 44, P.skin, LW); [-1, 1].forEach((sd) => { path(() => ctx.arc(-40 + sd * 16, -12, 7, Math.PI * 1.1, Math.PI * 1.9)); ctx.lineWidth = 5; ctx.stroke(); }); });
  person(720, FLOOR + 40, { ...DAD, face: 'happy', pose: 'point' });
  pop(wt('sarah'), W / 2, 560, () => { paper(0, 0, 640, 230, -0.03, () => { txt('SARAH JOE', 0, -14, 70); txt('CHAMOUN', 0, 66, 70, { color: P.red }); }); tape(-280, -110, 80, -0.5); tape(280, -110, 80, 0.5); });
}, { z0: 1.0, z1: 1.08, y: 900 });
shot('sua familia', (u) => {
  wall(); // church window behind them
  rr(430, 300, 220, 330, 110, '#7aa0d8', LW); line(540, 300, 540, 630, 6); line(430, 470, 650, 470, 6);
  line(540, 660, 540, 800, 14, '#8a5a32'); line(490, 700, 590, 700, 14, '#8a5a32');
  const strict = TT > wt('conservadora') - 0.1;
  person(300, FLOOR + 40, { ...DAD, face: strict ? 'angry' : 'neutral', pose: strict ? 'cross' : 'down' });
  person(540, FLOOR + 60, { ...MIA_KID, face: strict ? 'worry' : 'smile', pose: TT > wt('catolica') ? 'hold' : 'down' });
  person(780, FLOOR + 40, { ...MOM, face: strict ? 'angry' : 'smile', pose: strict ? 'hips' : 'down' });
  popLabel(wt('catolica'), 'CATÓLICA', 300, 900, { rot: -0.06, size: 56 });
  popLabel(wt('conservadora'), 'CONSERVADORA', 700, 980, { rot: 0.05, size: 56 });
}, { z0: 1.0, z1: 1.06, y: 1000 });

// ---------- school in French, fear in the country
shot('voce estuda', (u) => {
  wall('#efe4cf');
  board(270, 380, 540, 300, [['Bonjour !', 76, 130], ['le français', 44, 220]]);
  person(330, FLOOR + 40, { hair: 'bun', hairCol: '#5a3b2a', skin: '#efc7a5', glasses: true, top: '#5f8a73', bottom: '#2f3a3a', face: 'happy', pose: 'point', seed: 31 });
  const raise = TT > wt('frances') - 0.2;
  person(720, FLOOR + 80, { ...MIA_KID, face: raise ? 'happy' : 'smile', pose: raise ? 'wave' : 'down' });
  rr(600, FLOOR - 120, 260, 30, 6, '#b58353', LW); line(620, FLOOR - 90, 620, FLOOR + 30, 10, '#8a5a32'); line(840, FLOOR - 90, 840, FLOOR + 30, 10, '#8a5a32');
  popLabel(wt('frances'), 'FRANCÊS', 760, 800, { rot: 0.06 });
}, { z0: 1.0, z1: 1.07, y: 950 });
shot('mas o pais', (u) => {
  mapLebanon();
  const tc = wt('conflito');
  ctx.save(); ctx.globalAlpha = 0.35 + 0.15 * Math.sin(TT * 6); poly([[620, 1000], [740, 960], [720, 1080], [640, 1090]], P.red, 0); ctx.restore();
  pulse(680, 1040, wt('medo')); if (TT > tc) pulse(650, 1060, tc);
  if (TT > tc) for (let i = 0; i < 3; i++) { const k = ((TT - tc) * 1.4 + i * 0.33) % 1; ctx.save(); ctx.globalAlpha = 1 - k; circ(640 + i * 40, 1030 - k * 80, 20 + k * 30, '#777', 0); ctx.restore(); }
  popLabel(wt('medo'), 'MEDO', 380, 760, { rot: -0.06 });
  popLabel(tc, 'CONFLITO NO SUL', W / 2, 1180, { size: 54, rot: 0.03 });
}, { z0: 1.0, z1: 1.3, x0: W / 2, x1: 640, y0: H / 2, y1: 1000 });

// ---------- 7 years old: leaving everything
age(7);
shot('e aos 7 anos', (u) => {
  wall();
  rr(150, 520, 260, 220, 10, '#cfe3ef', LW); line(280, 520, 280, 740, 6); line(150, 630, 410, 630, 6);   // a window, a family photo
  paper(800, 560, 160, 130, 0.08, () => { rr(-60, -45, 120, 90, 4, '#a7c8a0', 3); });
  const sad = TT > wt('larga') - 0.1;
  person(330, FLOOR + 40, { ...DAD, face: sad ? 'sad' : 'worry', pose: sad ? 'hold' : 'down' });
  person(560, FLOOR + 80, { ...MIA_KID, face: sad ? 'sad' : 'worry' });
  person(780, FLOOR + 40, { ...MOM, face: sad ? 'cry' : 'sad', pose: 'down' });
  pop(wt('larga') + 0.15, 420, FLOOR + 160, () => suitcase(0, 0, '#c0473f'));
  pop(wt('tudo') + 0.05, 880, FLOOR + 170, () => suitcase(0, 0, '#4f7fb5', 0.9));
}, { z0: 1.0, z1: 1.08, y: 1000 });
shot('e se muda', (u) => {
  worldMap(() => {
    const a = [800, 700], b = [60, 640], k = EZ.io(clamp((TT - wt('muda')) / 1.4));
    ctx.save(); ctx.setLineDash([18, 16]); ctx.lineWidth = 8; ctx.strokeStyle = P.red; path(() => { for (let i = 0; i <= 40 * k; i++) { const s = i / 40, x = lerp(a[0], b[0], s), y = lerp(a[1], b[1], s) - Math.sin(s * Math.PI) * 220; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } }); ctx.stroke(); ctx.restore();
    const s = k, px = lerp(a[0], b[0], s), py = lerp(a[1], b[1], s) - Math.sin(s * Math.PI) * 220;
    at(px, py, 1, Math.PI + 0.3 - s * 0.6, () => { poly([[40, 0], [-30, -14], [-36, 0], [-30, 14]], '#fff', 5); poly([[0, 0], [-14, -40], [-24, -40], [-16, 0]], '#fff', 4); poly([[0, 0], [-14, 40], [-24, 40], [-16, 0]], '#fff', 4); });
    pin(800, 700, wt('muda')); pin(60, 640, wt('maryland'));
  });
  popLabel(wt('estados'), 'ESTADOS UNIDOS', 420, 420, { rot: -0.05, size: 56 });
  popLabel(wt('maryland'), 'MARYLAND', 300, 900, { rot: 0.06 });
}, { z0: 1.0, z1: 1.12, x0: W / 2, x1: 400, y0: 760, y1: 720 });

// ---------- 21: the error (used for the look check; the full middle comes next)
age(21);
shot('escolhe um nome', (u) => {
  wall('#e9dfcb');
  const tm = wt('mia', 2), tk = wt('khalifa', 2);
  person(330, FLOOR + 60, { ...MIA, face: TT > tk ? 'happy' : 'think', pose: TT > tk ? 'point' : 'think' });
  pop(tm, 690, 640, () => { rr(-250, -90, 500, 180, 22, '#fff', LW); rr(-250, -90, 500, 46, 22, P.red, LW); txt(TT > tk ? 'MIA KHALIFA' : 'MIA ____', 0, 60, 66); });
  pop(tm + 0.2, 800, FLOOR + 140, () => { ell(0, 0, 70, 44, '#c9874d', LW); circ(60, -50, 40, '#c9874d', LW); ell(36, -70, 14, 26, '#8e5a2e', 4); circ(70, -52, 6, LINE, 0); circ(96, -42, 8, LINE, 0); line(-70, -10, -100, -40 + Math.sin(TT * 18) * 14, 10, '#c9874d'); });
  popLabel(tm + 0.1, 'SUA CACHORRA', 760, 930, { size: 46, rot: 0.04 });
}, { z0: 1.0, z1: 1.06, y: 950 });
shot('esse e o erro', (u) => {
  wall('#e9dfcb');
  person(330, FLOOR + 60, { ...MIA, face: 'happy', pose: 'hips' });
  at(690, 640, 1, 0, () => { rr(-250, -90, 500, 180, 22, '#fff', LW); rr(-250, -90, 500, 46, 22, P.red, LW); txt('MIA KHALIFA', 0, 60, 66); });
  stampIn(wt('erro') + 0.05, 'O ERRO', 760, 860, { size: 80 });
}, { z0: 1.0, z1: 1.1, x: 600, y: 900 });

// ---------- the end: the girl beside the woman
age(null);
shot('hoje ela decide', (u) => {
  wall('#eee3cd');
  person(360, FLOOR + 80, { ...MIA_KID, face: 'smile', pose: 'hold' });
  person(700, FLOOR + 40, { ...MIA, top: '#8e2b33', dress: '#8e2b33', face: 'smile', pose: 'hand' });
  popLabel(wt('hoje', 1), 'HOJE ELA DECIDE', W / 2, 420, { size: 64 });
  pop(wt('proprio nome'), W / 2, 590, () => { rr(-280, -70, 560, 140, 20, '#fff', LW); rr(-280, -70, 560, 36, 20, P.red, LW); txt('MIA KHALIFA', 0, 48, 64); });
}, { z0: 1.0, z1: 1.06, y: 950 });
