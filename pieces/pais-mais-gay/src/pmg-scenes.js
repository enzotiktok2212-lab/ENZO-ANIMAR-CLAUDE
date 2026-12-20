// =====================================================================
//  «Qual é o país mais gay da América Latina?» — SCENES. Map scenes (fixed, own camera: src/pmg-map.js) alternate with
//  character scenes (Sobrenomes body, auto-framed by the engine camera). Each action follows the words of its sentence.
// =====================================================================
const VIEW = (k) => (typeof k === 'string' ? (AMR[k] ? autoView(k) : CTRY[k]) : k);
const RANK = {};   // scene -> [iso, rank label] for the top badge (src/render.js drawTag)
// cfg: { v, from, focus, dark, dim, rings, card:[rank, big, sub, gold], grid:[n, label], extra(p, ls, r, lt) }
function mapPanel(p, lt, c) {
  const ls = PT(p), fly = c.from ? EZ.io(clamp(ls / (c.flyT || 0.75))) : 1;
  const v0 = mixView(VIEW(c.from || c.v), VIEW(c.v), fly), push = 1 + 0.045 * ls;
  const v = { c: v0.c, z: v0.z * push };
  const pr = mapView(v, lt), up = c.from ? clamp((ls - (c.flyT || 0.75) + 0.15) / 0.35) : clamp(ls / 0.3);
  const r = mapDraw(lt, pr, { focus: c.focus, k: up, dark: c.dark, dim: c.dim, noFlag: c.noFlag });
  if (r && c.rings !== false) mapRings(r.cx, r.cy, Math.min(300, (r.b[2] - r.b[0]) * 0.55 + 80), lt, clamp(up));
  if (r && c.pin) { const d = clamp((ls - 0.35) / 0.35); if (d > 0) cbPin(r.cx, r.cy - 160 * (1 - EZ.back(d)), 1.1, '#e0403a'); }
  if (c.card) rankCard(inK(ls, c.cardT ?? 0.35, 0.35), c.card[0], c.focus, c.card[1], c.card[2], { gold: c.card[3], name: c.card[4], flag: c.card[5] });
  if (c.grid) peopleGrid(540, 1000, 0.74, c.grid[0], clamp((ls - 0.3) / 0.9), { label: c.grid[1] });
  if (c.extra) c.extra(p, ls, r, lt, pr);
  return r;
}
function mapScene(name, cfgs, rk) { if (rk) RANK[name] = rk; scene(name, { fixed: true }, (p, lt) => mapPanel(p, lt, cfgs[Math.min(p.panel, cfgs.length - 1)])); }

// ---------------------------------------------------------------- 1. HOOK: the globe at night → the map of Latin America
scene('pmHook', { fixed: true }, (p, lt) => {
  const ls = PT(p);
  if (p.panel === 0) {
    setSpace(lt); const r = 560 + 90 * ls;
    cbGlobe(540, 980, r, -70 + lt * 6, 8);
    // city lights twinkling over the Americas
    const R = RNG('lights'); for (let i = 0; i < 40; i++) { const [px, py, pz] = geoXYZ(R.r(-110, -40), R.r(-35, 30), -70 + lt * 6, 8); if (pz < 0.1) continue; ctx.save(); ctx.globalAlpha = 0.6 + 0.4 * Math.sin(lt * 4 + i); cbShape(cbP.ell(540 + px * r, 980 - py * r, 7, 7), ['#ff5ab0', '#ffd23f', '#5bc0ff', '#9be37a', '#c88bff'][i % 5], { flat: true, shade: 0, lw: 0 }); ctx.restore(); }
    rainbowFlag(700, 880, 0.9 + 0.05 * Math.sin(lt * 2), lt);
    epBig('O PAÍS MAIS GAY', 540, 560, 96, inK(ls, 0.1, 0.35), '#ff3b6b');
  } else {
    const u = EZ.io(clamp(ls / 0.9)), pr = mapView({ c: [-78, -6], z: lerp(4.2, 7.6, u) * (1 + 0.03 * ls) }, lt);
    mapDraw(lt, pr, {});
    const R = RNG('qq'); for (let i = 0; i < 6; i++) { const k = inK(ls, 0.2 + i * 0.12, 0.3); if (k <= 0) continue; const x = R.r(250, 830), y = R.r(450, 1250); fx(() => { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cbText('?', 0, 0, 120, { color: '#ffffff', stroke: 16 }); ctx.restore(); }); }
    bmL('AMÉRICA LATINA', inK(ls, 0.15, 0.3), { y: 470, bg: '#ffd23f' });
  }
});
// ---------------------------------------------------------------- 2. «E não… não é a Argentina.»
mapScene('mArgNo', [{ v: 'ARG', from: 'LAT', focus: 'ARG', flyT: 0.6, extra: (p, ls, r) => { if (r) cbStamp('NÃO', r.cx, r.cy, 150, inK(ls, bmT(p, 'Argentina'), 0.25)); } }]);
// ---------------------------------------------------------------- 3. «Ela chegou perto.» — the Argentine climbs the podium, reaches for the top step, slips back to 2
scene('pmPodioPerto', { z1: 0.68, ty: 980 }, (p, lt) => {
  const ls = PT(p); setAwards(lt);
  const pod = pmPodium(540, G + 40, 1.0), [x2, y2] = pod.top(0), [x1, y1] = pod.top(1);
  const u = clamp(ls / 0.7), reach = clamp((ls - 0.6) / 0.5), slip = clamp((ls - 1.15) / 0.25);
  const x = lerp(x2, lerp(x2 + 80, x2 + 10, slip), u), y = y2;
  hum(x, y, 0.82, P3(TANO, { arms: reach > 0 && slip < 1 ? [[2.6, -0.3], [2.2 * reach, -0.2]] : ['cheer', 'down'], lean: lerp(0, 0.18, reach) - 0.3 * slip, mouth: slip > 0 ? 'o' : 'smile', eyes: slip > 0 ? 'wide' : 'happy', jump: hopM(ls, 0.1, 40, 0.3) }));
  cbGlow(x1, y1 - 120, 140 + 20 * Math.sin(lt * 5), '#ffd23f', 0.45);
  bmL('CHEGOU PERTO…', inK(ls, 0.25, 0.3), { y: 470, bg: '#74acdf', fg: '#ffffff' });
});
// ---------------------------------------------------------------- 4. «Mas o primeiro lugar esconde um número | que nem o governo conseguiu explicar.»
function pmSafe(x, y, s, open, lt, inside) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-230, -460, 460, 460, 26), '#5a6a7a', { bb: [-460, 0], shade: 12, lw: 8 });
  cbShape(cbP.rr(-190, -420, 380, 380, 16), '#2a3240', { flat: true, shade: 0, lw: 5 });
  if (open > 0 && inside) inside();
  ctx.save(); ctx.translate(-190, 0); ctx.scale(1 - 0.9 * open, 1); cbShape(cbP.rr(0, -420, 380, 380, 16), '#7a8a9a', { bb: [-420, -40], shade: 10, lw: 7 });
  cbShape(cbP.ell(190, -230, 90, 90), '#c8d2dc', { flat: true, shade: 0, lw: 7 }); ctx.save(); ctx.translate(190, -230); ctx.rotate(lt * (open > 0 ? 6 : 0.6)); for (let k = 0; k < 6; k++) { ctx.rotate(TAU / 6); cbLine([[0, 0], [0, -70]], { w: 10, c: '#5a6a7a' }); } ctx.restore(); ctx.restore();
  ctx.restore(); }
scene('pmSegredo', { z1: 0.85, ty: 920 }, (p, lt) => {
  const ls = PT(p); setPress(lt);
  if (p.panel === 0) {
    pmSafe(640, G + 40, 1.0, 0, lt); cbText('?', 640, G - 520 + Math.sin(lt * 4) * 10, 200, { color: '#ffd23f', stroke: 18 });
    hum(330, G + 40, 0.95, P3(GOV, { arms: [[0.9, -1.4], 'hip'], lean: 0.08, mouth: 'flat', eyes: 'narrow', look: 0.5 }));
    bmL('O 1.º LUGAR ESCONDE UM NÚMERO', inK(ls, 0.15, 0.3), { y: 470, size: 52 });
  } else {
    const sc = Math.sin(lt * 9) * 0.25;
    pmSafe(700, G + 40, 0.9, 0, lt); cbText('?', 700, G - 480, 180, { color: '#ffd23f', stroke: 18 });
    hum(420, G + 40, 1.05, P3(GOV, { arms: [armHead, [2.2 + sc, 0.4]], lean: -0.05, mouth: 'wavy', eyes: 'wide', look: 0.3, tilt: sc * 0.3 }));
    fx(() => cbText('?', 270, 560 + Math.sin(lt * 5) * 8, 110, { color: '#ffffff', stroke: 14 })); fx(() => cbText('?', 560, 520 + Math.cos(lt * 5) * 8, 80, { color: '#ffffff', stroke: 12 }));
    bmL('NEM O GOVERNO EXPLICA', inK(ls, 0.15, 0.3), { y: 470, bg: '#ff6b6b', fg: '#ffffff' });
  }
});
// ---------------------------------------------------------------- 5. Peru, the least
mapScene('mPeru', [
  { v: 'PER', from: 'LAT', focus: 'PER', pin: true, card: ['O MENOS GAY', '', '', false], cardT: 0.9 },
  { v: autoView('PER', { h: 1100, w: 1100 }), focus: 'PER', rings: false, dim: 0.6, grid: [4, '4 EM CADA 100'] },
], ['PER', 'O MENOS']);
// ---------------------------------------------------------------- 6. «Ou isso… ou o peruano só não contou pra pesquisa.»
scene('pmPeru', { z1: 0.85, z2: 1.2, ty: 920 }, (p, lt) => {
  const ls = PT(p); setAndes(lt);
  if (p.panel === 0) {   // the pollster asks; he smiles and puts a finger on his lips
    hum(290, G + 40, 0.92, P3(PESQ, { arms: [[1.0, -1.6], 'down'], hold: (hx, hy) => pmTablet(hx, hy - 30, 0.9, '#3a7ad8', 'PESQUISA'), mouth: 'o', eyes: 'open', look: 0.5, lean: 0.05 }));
    const g = hum(640, G + 40, 0.95, P3(PERUANO, { arms: [[2.7, -2.6], 'down'], mouth: 'smirk', eyes: 'narrow', look: -0.4 })); pmChullo(g);
    pmLlama(920, G + 60, 0.9, lt, { flip: true, look: Math.sin(lt * 2) * 0.1 });
    fx(() => { ctx.save(); ctx.translate(520, 600); ctx.scale(inK(ls, 0.3, 0.3), inK(ls, 0.3, 0.3)); cbText('SHHH…', 0, 0, 80, { color: '#ffffff', stroke: 14 }); ctx.restore(); });
  } else {   // he hides behind the llama; the llama squints at the camera
    const hide = EZ.io(clamp(ls / 0.5));
    const g = hum(lerp(520, 700, hide), G + 40 - 30 * hide, 0.92, P3(PERUANO, { arms: ['hold', 'hold'], lean: -0.12 * hide, mouth: 'smile', eyes: 'happy', look: -0.6 })); pmChullo(g);
    pmLlama(560, G + 120, 1.15, lt, { squint: ls > 0.6, look: -0.12 });
    hum(150, G + 40, 0.85, P3(PESQ, { arms: [[1.0, -1.6], [2.4, 0.3]], hold: (hx, hy) => pmTablet(hx, hy - 30, 0.85, '#3a7ad8', ''), mouth: 'frown', eyes: 'narrow', look: 0.6, focus: null }));
    bmL('NÃO CONTOU PRA PESQUISA', inK(ls, 0.15, 0.3), { y: 470, bg: '#d91023', fg: '#ffffff' });
  }
});
// ---------------------------------------------------------------- 7. 5th: Mexico
mapScene('mMex', [{ v: 'MEX', from: 'PER', focus: 'MEX', pin: true, card: ['5.º LUGAR', '', '', false], cardT: 0.85, flyT: 0.7 }], ['MEX', '5.º']);
// ---------------------------------------------------------------- 8. «Porque o governo foi contar de casa em casa… | e achou 5 milhões»
scene('pmCasa', { z1: 0.85, z2: 1.15, ty: 920 }, (p, lt) => {
  const ls = PT(p); setMexStreet(lt);
  if (p.panel === 0) {   // the census taker walks door to door and knocks
    const walk = ls < 1.0, x = lerp(80, 560, clamp(ls / 1.0)), knock = !walk ? Math.abs(Math.sin((ls - 1) * 14)) : 0;
    hum(x, G + 40, 0.95, P3(INEGI, { walk: walk ? 1.1 : 0, arms: walk ? ['swing', 'hold'] : [[2.4 - knock * 0.5, -1.6], 'hold'], hold: (hx, hy) => pmTablet(hx, hy - 20, 0.8, '#8a1c3a', 'INEGI'), mouth: 'smile', eyes: 'open', look: 0.4 }));
    if (!walk) fx(() => cbText('TOC TOC', 760, 640, 70, { color: '#ffffff', stroke: 14 }));
    bmL('DE CASA EM CASA', inK(ls, 0.15, 0.3), { y: 470, bg: '#006847', fg: '#ffffff' });
  } else {   // people pop out of every door, the counter runs up to 5 million
    for (let i = 0; i < 5; i++) { const k = inK(ls, 0.05 + i * 0.12, 0.3); if (k <= 0) continue; hum(-150 + i * 250 + 125, G - 40 + (1 - k) * 60, 0.62, P3(MEXI(i), { arms: ['wave', 'down'], mouth: 'smile', eyes: 'happy', jump: hopM(ls, 0.2 + i * 0.12, 26, 0.3) })); }
    hum(540, G + 140, 0.95, P3(INEGI, { arms: [[1.2, -1.4], 'hold'], hold: (hx, hy) => pmTablet(hx, hy - 20, 0.8, '#8a1c3a', 'INEGI'), mouth: 'o', eyes: 'wide', look: 0 }));
    const n = 5000000 * EZ.o3(clamp(ls / 1.0)); counterCard(inK(ls, 0.05, 0.3), 'CONTAGEM OFICIAL · INEGI', Math.round(n).toLocaleString('pt-BR'), 540, 520, { flag: 'MEX' });
  }
});
// ---------------------------------------------------------------- 9. «Parece muito, né?»
scene('pmMuito', { z1: 0.8, z2: 1.0, ty: 1000 }, (p, lt) => {
  const ls = PT(p); setTVRoom(lt);
  hum(540, G + 40, 1.0, P3(SOLTEIRO, { arms: [armHead, armHead], mouth: 'o', eyes: 'wide', lean: -0.08, jump: hopM(ls, 0.15, 50, 0.35) }));
  epBig('5 MILHÕES!', 540, 470, 110, inK(ls, 0.1, 0.3), '#3ad07a'); speedLines(lt, 0.15, '#ffffff');
});
// ---------------------------------------------------------------- 10. «Só que… só 5 em cada 100.»
mapScene('mMexPct', [{ v: autoView('MEX', { h: 900, w: 1150 }), focus: 'MEX', rings: false, dim: 0.6, grid: [5, 'SÓ 5 EM CADA 100'] }], ['MEX', '5.º']);
// ---------------------------------------------------------------- 11. «E o próximo país tem o dobro.» — a ×2 flies south
mapScene('mDobro', [{ v: 'SUL', from: { c: [-95, 10], z: 9 }, flyT: 1.4, rings: false, extra: (p, ls, r, lt, pr) => {
  const u = EZ.io(clamp(ls / 1.4)), [ax, ay] = pr.P(-100, 22), [bx, by] = pr.P(-71, -35), x = lerp(ax, bx, u), y = lerp(ay, by, u) - Math.sin(u * Math.PI) * 220;
  fx(() => { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(lt * 6) * 0.1); ctx.scale(1 + 0.15 * Math.sin(lt * 8), 1 + 0.15 * Math.sin(lt * 8)); cbShape(cbP.ell(0, 0, 110, 110), '#ff3b6b', { flat: true, shade: 0, lw: 8 }); cbText('×2', 0, 32, 100, { color: '#ffffff', stroke: 0 }); ctx.restore(); });
  bmL('O DOBRO', inK(ls, 0.2, 0.3), { y: 470 }); } }]);
// ---------------------------------------------------------------- 12. 4th: Chile 10%
mapScene('mChile', [{ v: 'CHL', from: 'SUL', focus: 'CHL', pin: true, card: ['4.º LUGAR', '10 %', 'DIZEM SER LGBT', false], cardT: 0.8, flyT: 0.65 }], ['CHL', '4.º']);
// ---------------------------------------------------------------- 13. «Tanto que, desde 2022, | o chileno já pode casar.» (Valparaíso)
scene('pmCasamento', { z1: 0.85, z2: 1.2, ty: 920 }, (p, lt) => {
  const ls = PT(p); setValpo(lt);
  // a wedding arch of flowers
  ctx.save(); ctx.lineWidth = 26; ctx.strokeStyle = '#ffffff'; ctx.beginPath(); ctx.arc(540, G - 380, 330, Math.PI, 0); ctx.stroke(); ctx.restore();
  for (let k = 0; k <= 14; k++) { const a = Math.PI + k / 14 * Math.PI; cbShape(cbP.ell(540 + Math.cos(a) * 330, G - 380 + Math.sin(a) * 330, 30, 28), ['#ff8fb0', '#ffffff', '#ffd23f', '#e40303'][k % 4], { flat: true, shade: 0, lw: 4 }); }
  for (const sd of [-1, 1]) cbShape(cbP.rr(540 + sd * 330 - 14, G - 380, 28, 420, 6), '#ffffff', { bb: [0, 1], shade: 6, lw: 5 });
  if (p.panel === 0) {
    hum(410, G + 40, 0.95, P3(NOIVO_A, { arms: ['down', 'hip'], mouth: 'smile', eyes: 'happy', look: 0.5 }));
    hum(670, G + 40, 0.95, P3(NOIVO_B, { arms: ['hip', 'down'], mouth: 'smile', eyes: 'happy', look: -0.5 }));
    bmYear(540, 470, 0.7, 2022, inK(ls, bmT(p, '2022'), 0.3));
  } else {   // the rings, a hop, confetti and rice
    const jump = hopM(ls, 0.35, 60, 0.4);
    hum(420, G + 40, 1.0, P3(NOIVO_A, { arms: ['cheer', 'down'], mouth: 'shout', eyes: 'happy', jump }));
    hum(660, G + 40, 1.0, P3(NOIVO_B, { arms: ['down', 'cheer'], mouth: 'shout', eyes: 'happy', jump }));
    if (ls > 0.35) cbConfetti('wed', 50, -100);
    bmL('JÁ PODE CASAR', inK(ls, 0.1, 0.3), { y: 470, bg: '#d52b1e', fg: '#ffffff' });
  }
});
// ---------------------------------------------------------------- 14. «Com empanada na festa e tudo.»
scene('pmEmpanada', { z1: 0.9, z2: 1.25, ty: 900 }, (p, lt) => {
  const ls = PT(p); setDining(lt);
  const bite = clamp((ls - 0.6) / 0.15) * 0.5 + clamp((ls - 1.0) / 0.15) * 0.5;
  hum(560, G + 40, 1.0, P3(NOIVO_B, { arms: ['down', [2.0, -1.9]], hold: (hx, hy) => pmEmpanada(hx - 10, hy - 30, 1.0, bite), mouth: ls > 0.55 ? 'o' : 'smile', eyes: 'happy', look: -0.2 }));
  hum(300, G + 40, 0.92, P3(NOIVO_A, { arms: ['cheer', 'down'], mouth: 'smile', eyes: 'happy', look: 0.5, focus: null }));
  // the table with the plate of empanadas in front
  cbShape(cbP.rr(-100, G - 40, 1280, 70, 10), '#b87a4a', { bb: [G - 40, G + 30], shade: 8, lw: 6 }); cbShape(cbP.rr(-100, G - 60, 1280, 30, 8), '#ffffff', { flat: true, shade: 0, lw: 5 });
  for (let k = 0; k < 6; k++) pmEmpanada(700 + (k % 3) * 120, G - 80 - Math.floor(k / 3) * 50, 1.0);
  bmL('COM EMPANADA E TUDO', inK(ls, 0.1, 0.3), { y: 470, bg: '#ffd23f' });
});
// ---------------------------------------------------------------- 15. «Mas o terceiro lugar passou o Chile por muito pouco.» — a photo finish of two bars
scene('pmCorrida', { fixed: true }, (p, lt) => {
  const ls = PT(p); pmBoard(lt, '#2a3a7a');
  const u = EZ.io(clamp(ls / 1.6)), ha = 10 * u, hb = 11 * clamp(u * 1.02);
  const base = 1320, k = 62;
  cbShape(cbP.rr(260, base - ha * k, 220, ha * k, [18, 18, 0, 0]), '#d52b1e', { bb: [0, 1], shade: 8, lw: 7 });
  cbShape(cbP.rr(600, base - hb * k, 220, hb * k, [18, 18, 0, 0]), '#2a2f4a', { bb: [0, 1], shade: 8, lw: 7 });
  flagChip('CHL', 310, base + 30, 120, 80); cbText('?', 710, base + 100, 100, { color: '#ffffff', stroke: 10 });
  cbText(Math.round(ha) + '%', 370, base - ha * k - 30, 70, { color: '#ffffff', stroke: 10 }); cbText(Math.round(hb) + '%', 710, base - hb * k - 30, 70, { color: '#ffffff', stroke: 10 });
  // the finish line
  ctx.save(); ctx.setLineDash([24, 18]); ctx.lineWidth = 8; ctx.strokeStyle = '#ff3b6b'; ctx.beginPath(); ctx.moveTo(200, base - 10 * k); ctx.lineTo(880, base - 10 * k); ctx.stroke(); ctx.restore();
  bmL('POR MUITO POUCO', inK(ls, 0.3, 0.3), { y: 470, bg: '#ff3b6b', fg: '#ffffff' });
});
// ---------------------------------------------------------------- 16. 3rd: Colombia 11%; «mais que o dobro do México»
mapScene('mColombia', [
  { v: 'COL', from: 'CHL', focus: 'COL', pin: true, card: ['3.º LUGAR', '11 %', 'DIZEM SER LGBT', false], cardT: 0.8, flyT: 0.7 },
  { v: { c: [-88, 12], z: 15 }, focus: 'COL', rings: false, extra: (p, ls) => {
    const u = EZ.o3(clamp(ls / 0.8)); fx(() => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 20; ctx.fillStyle = 'rgba(16,18,36,0.9)'; ctx.beginPath(); ctx.roundRect(150, 1040, 780, 300, 30); ctx.fill(); ctx.restore();
      for (const [y, iso, v] of [[1110, 'COL', 11], [1250, 'MEX', 5]]) { flagChip(iso, 180, y - 36, 100, 68); cbShape(cbP.rr(300, y - 30, 560 * (v / 11) * u, 60, 30), iso === 'COL' ? '#fcd116' : '#3ad07a', { flat: true, shade: 0, lw: 5 }); cbText(v + '%', 300 + 560 * (v / 11) * u - 60, y + 20, 44, { color: CB.line, stroke: 0 }); } });
    bmL('MAIS QUE O DOBRO', inK(ls, 0.3, 0.3), { y: 470 }); } },
], ['COL', '3.º']);
// ---------------------------------------------------------------- 17. «E mesmo assim, não chega nem perto do que a Argentina fez.»
mapScene('mColArg', [{ v: 'ARG', from: 'COL', focus: 'ARG', noFlag: true, flyT: 1.2, extra: (p, ls, r, lt) => {
  if (r) { cbGlow(r.cx, r.cy, 260, '#ffffff', 0.4 + 0.2 * Math.sin(lt * 6)); fx(() => cbText('?', 540, 620, 170, { color: '#ffd23f', stroke: 18 })); }
  bmL('O QUE A ARGENTINA FEZ?', inK(ls, 1.1, 0.3), { y: 470, bg: '#74acdf', fg: '#ffffff' }); } }]);
// ---------------------------------------------------------------- 18. 2nd: Argentina, 2010
mapScene('mArg', [
  { v: 'ARG', focus: 'ARG', pin: true, card: ['2.º LUGAR', '2010', '', false], cardT: 0.3 },
  { v: autoView('ARG', { h: 700, w: 900 }), focus: 'ARG', card: ['2.º LUGAR', '2010', '1.º PAÍS DA AMÉRICA LATINA', false], cardT: -1, extra: (p, ls) => { const k = inK(ls, 0.1, 0.35); if (k > 0) fx(() => { ctx.save(); ctx.translate(800, 620); ctx.scale(k, k); ctx.rotate(0.1); cbShape(cbP.ell(0, 0, 110, 110), '#ffd23f', { flat: true, shade: 0, lw: 8 }); cbText('1.º', 0, 28, 80, { color: CB.line, stroke: 0 }); ctx.restore(); }); } },
], ['ARG', '2.º']);
// the Congress in Buenos Aires: the crowd outside celebrates the law
scene('pmCongresso', { z1: 0.8, z2: 1.15, ty: 920, wide: true }, (p, lt) => {
  const ls = PT(p); setCapitol(lt);
  pmCrowd(lt, G - 120, 14, 0.42, 7, { flags: true });
  hum(380, G + 40, 0.95, P3(TANO, { arms: ['cheer', 'cheer'], mouth: 'shout', eyes: 'happy', jump: -Math.abs(Math.sin(lt * 7)) * 30 }));
  hum(680, G + 40, 0.95, P3(DRAG, { arms: ['wave', 'cheer'], mouth: 'smile', eyes: 'happy', jump: -Math.abs(Math.sin(lt * 7 + 1)) * 30, focus: null }));
  if (ls > 0.3) cbConfetti('cong', 40, -100);
  bmL('CASAMENTO IGUALITÁRIO', inK(ls, 0.1, 0.3), { y: 470, bg: '#74acdf', fg: '#ffffff' });
});
// «no país inteiro»: hearts pop all over the map of Argentina
mapScene('mArgInteiro', [{ v: autoView('ARG', { h: 820, w: 900, dy: -60 }), focus: 'ARG', rings: false, extra: (p, ls, r, lt, pr) => {
  const R = RNG('hearts'); for (let i = 0; i < 26; i++) { const lon = R.r(-71, -57), lat = R.r(-50, -23); const k = inK(ls, i * 0.04, 0.25); if (k <= 0) continue; const [x, y] = pr.P(lon, lat); ctx.save(); ctx.fillStyle = ['#ff3b6b', '#ff8fb0', '#ffd23f'][i % 3]; ctx.beginPath(); heartPath(x, y - 34, 24 * k); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore(); }
  bmL('NO PAÍS INTEIRO', inK(ls, 0.15, 0.3), { y: 470 }); } }], ['ARG', '2.º']);
// ---------------------------------------------------------------- 19. «E dois anos depois… uma das leis de identidade de gênero | mais avançadas do mundo.»
scene('pmDocumento', { z1: 0.85, z2: 1.2, ty: 920 }, (p, lt) => {
  const ls = PT(p); setCartorio(lt);
  const card = (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 30); ctx.rotate(-0.2); cbShape(cbP.rr(-80, -52, 160, 104, 10), '#eaf2ff', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-80, -52, 160, 26, [10, 10, 0, 0]), '#74acdf', { flat: true, shade: 0, lw: 0 }); cbShape(cbP.ell(-42, 12, 22, 24), '#c8b0a0', { flat: true, shade: 0, lw: 3 }); for (let k = 0; k < 3; k++) cbShape(cbP.rr(-6, -6 + k * 18, 70 - k * 14, 8, 4), '#9aa6bc', { flat: true, shade: 0, lw: 0 }); ctx.restore(); };
  if (p.panel === 0) {
    const give = EZ.io(clamp((ls - 0.3) / 0.5));
    hum(330, G + 40, 0.95, P3(GOV, { arms: ['down', [lerp(1.0, 1.5, give), -0.3]], hold: give < 0.95 ? card : null, mouth: 'smile', eyes: 'happy', look: 0.4, focus: null }));
    hum(690, G + 40, 0.95, P3(DRAG, { cloth: { type: 'top', color: '#5bc0ff', trim: '#ffffff' }, hair: { style: 'long', side: true, color: '#6a3a1e' }, hoops: false, arms: [give > 0.9 ? [1.6, -0.4] : 'down', 'down'], holdL: give > 0.9 ? card : null, mouth: give > 0.9 ? 'smile' : 'o', eyes: give > 0.9 ? 'happy' : 'open', look: -0.4 }));
    bmYear(540, 470, 0.7, 2012, inK(ls, 0.05, 0.3));
  } else {
    hum(540, G + 40, 1.0, P3(DRAG, { cloth: { type: 'top', color: '#5bc0ff', trim: '#ffffff' }, hair: { style: 'long', side: true, color: '#6a3a1e' }, hoops: false, arms: ['cheer', [2.4, -0.4]], hold: card, mouth: 'shout', eyes: 'happy', jump: hopM(ls, 0.15, 50, 0.35) }));
    cbGlow(540, 600, 260, '#ffd23f', 0.35);
    bmL('DAS MAIS AVANÇADAS DO MUNDO', inK(ls, 0.1, 0.3), { y: 470, size: 52, bg: '#74acdf', fg: '#ffffff' });
  }
});
// ---------------------------------------------------------------- 20. «Então, com tudo isso… | por que ela ficou em segundo?»
scene('pmPodioPorque', { z1: 0.8, z2: 1.25, ty: 920, closeKey: 'tano' }, (p, lt) => {
  const ls = PT(p); setAwards(lt);
  const pod = pmPodium(540, G + 40, 1.0), [x2, y2] = pod.top(0), [x1, y1] = pod.top(1);
  hum(x2, y2, 0.82, P3(TANO, { arms: p.panel === 0 ? [[1.1, -0.6], 'hip'] : [[2.2, -0.2], [2.2, 0.2]], mouth: p.panel ? 'frown' : 'flat', eyes: p.panel ? 'narrow' : 'open', look: 0.6, tilt: 0.1 }));
  cbText('?', x1, y1 - 130 + Math.sin(lt * 4) * 12, 200, { color: '#ffd23f', stroke: 18 });
  bmL(p.panel ? 'POR QUE SEGUNDO?' : 'COM TUDO ISSO…', inK(ls, 0.1, 0.3), { y: 470, bg: '#74acdf', fg: '#ffffff' });
});
// ---------------------------------------------------------------- 21. «Agora mesmo tem um argentino digitando: | "Como assim segundo, boludo?"»
scene('pmBoludo', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const ls = PT(p); setApartment({});
  const type = Math.sin(lt * 22) * 0.12;
  // a mate gourd on the table
  cbShape(cbP.rr(700, G - 220, 320, 40, 8), '#8a5a32', { bb: [0, 1], shade: 6, lw: 5 }); cbShape(cbP.ell(860, G - 260, 44, 50), '#6a8a3a', { bb: [G - 310, G - 210], shade: 7, lw: 5 }); cbLine([[870, G - 300], [890, G - 360]], { w: 8, c: '#c8c4be' });
  hum(480, G + 40, 1.0, P3(TANO, { arms: [[1.3 + type, -1.6], [1.3 - type, -1.6]], hold: (hx, hy) => pmPhone(hx - 40, hy - 40, 0.9, { lit: true }), mouth: p.panel ? 'shout' : 'frown', eyes: p.panel ? 'wide' : 'narrow', lean: p.panel ? -0.08 : 0.05, jump: p.panel ? hopM(ls, 0.1, 30, 0.25) : 0 }));
  const txt = 'Como assim segundo, boludo?', n = p.panel === 0 ? 0 : Math.floor(clamp(ls / 1.1) * txt.length);
  fx(() => { ctx.save(); ctx.translate(540, 560); const k = inK(ls, 0.05, 0.25); ctx.scale(k, k); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 20; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-410, -90, 820, 180, 40); ctx.fill(); ctx.shadowColor = 'transparent';
    flagChip('ARG', -380, -60, 70, 48); ctx.textAlign = 'left'; ctx.font = '600 28px sans-serif'; ctx.fillStyle = '#7a7f90'; ctx.fillText('el_tano_bsas', -296, -30);
    ctx.font = '800 44px sans-serif'; ctx.fillStyle = '#1b1d2a'; ctx.fillText(p.panel === 0 ? 'digitando' + '.'.repeat(1 + Math.floor(lt * 3) % 3) : txt.slice(0, n) + (Math.floor(lt * 4) % 2 ? '|' : ''), -380, 40); ctx.restore(); });
});
// ---------------------------------------------------------------- 22. «Antes… escreve aqui nos comentários | Já escreveu? | Então lá vai.»
scene('pmComenta', { fixed: true }, (p, lt) => {
  const ls = PT(p), pr = mapView({ c: [-75, -8], z: 7.2 * (1 + 0.02 * ls) }, lt);
  mapDraw(lt, pr, { dim: 0.7 });
  if (p.panel === 0) {
    const rows = [['el_tano_bsas', 'Argentina e não se discute', '#74acdf'], ['paisa.medellin', 'Colômbia, parceiro', '#fcd116'], ['lupita_mx', 'Eu digo México', '#ce1126'], ['carioca_22', 'Brasil, óbvio', '#009c3b']];
    rows.forEach(([u, t, c], i) => commentRow(540, 640 + i * 150, clamp((ls - 0.2 - i * 0.35) / 0.3), u, t, c, { liked: i === 3 }));
    bmL('COMENTA AÍ', inK(ls, 0.05, 0.3), { y: 470 });
  } else if (p.panel === 1) {
    fx(() => { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.roundRect(110, 860, 860, 130, 65); ctx.fill(); ctx.font = '600 44px sans-serif'; ctx.fillStyle = '#7a7f90'; ctx.textAlign = 'left'; ctx.fillText('Adicionar comentário…' + (Math.floor(lt * 4) % 2 ? '|' : ''), 160, 940);
      const pulse = 1 + 0.1 * Math.sin(lt * 10); ctx.translate(890, 925); ctx.scale(pulse, pulse); ctx.fillStyle = '#ff3b6b'; ctx.beginPath(); ctx.arc(0, 0, 50, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-18, -22); ctx.lineTo(24, 0); ctx.lineTo(-18, 22); ctx.closePath(); ctx.fill(); ctx.restore(); });
    epBig('JÁ ESCREVEU?', 540, 620, 100, inK(ls, 0.05, 0.3), '#ff3b6b');
  } else {   // the drum roll: a spotlight sweeps the dark map
    const a = Math.sin(lt * 3) * 260; ctx.save(); ctx.fillStyle = 'rgba(0,0,10,0.55)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(540 + a, 900, 20, 540 + a, 900, 300); g.addColorStop(0, 'rgba(255,240,180,0.5)'); g.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    epBig('LÁ VAI…', 540, 620, 110, inK(ls, 0.05, 0.3), '#ffd23f');
  }
});
// ---------------------------------------------------------------- 23. the mystery country: a dark silhouette, 15%
mapScene('mBrasilDark', [
  { v: 'BRA', from: 'LAT', focus: 'BRA', dark: true, flyT: 0.7, card: ['1.º LUGAR', '15 %', 'A MAIOR % DA AMÉRICA LATINA', true, '???', 'RAINBOW'], cardT: 1.0 },
  { v: autoView('BRA', { h: 1000, w: 1050 }), focus: 'BRA', dark: true, rings: false, dim: 0.5, grid: [15, '15 EM CADA 100'] },
]);
// ---------------------------------------------------------------- 24. «E a parada dele… | Guinness… a maior do mundo.» (the Paulista)
scene('pmParada', { z1: 0.8, z2: 1.1, ty: 920, wide: true }, (p, lt) => {
  const ls = PT(p); setPaulista(lt);
  // a giant rainbow flag carried over the crowd
  ctx.save(); ctx.translate(0, Math.sin(lt * 2) * 10); ctx.beginPath(); for (let k = 0; k <= 20; k++) ctx.lineTo(-200 + k * 74, G - 330 + Math.sin(lt * 3 + k * 0.6) * 18); for (let k = 20; k >= 0; k--) ctx.lineTo(-200 + k * 74, G - 160 + Math.sin(lt * 3 + k * 0.6) * 18); ctx.closePath(); ctx.clip(); drawFlag('RAINBOW', [-200, G - 360, 1300, G - 120]); ctx.restore();
  pmCrowd(lt, G - 60, 16, 0.5, 3, { flags: true });
  if (p.panel === 0) {
    hum(540, G + 120, 1.0, P3(DRAG, { arms: ['cheer', 'wave'], mouth: 'shout', eyes: 'happy', jump: -Math.abs(Math.sin(lt * 6)) * 30 }));
    bmL('PARADA DE SÃO PAULO', inK(ls, 0.1, 0.3), { y: 470, bg: '#009c3b', fg: '#ffffff' });
  } else {
    hum(540, G + 120, 1.0, P3(DRAG, { arms: ['cheer', 'cheer'], mouth: 'shout', eyes: 'happy', jump: hopM(ls, 0.1, 60, 0.4) }));
    const k = inK(ls, 0.05, 0.35); fx(() => { if (k <= 0) return; ctx.save(); ctx.translate(540, 620); ctx.scale(k, k); ctx.rotate(-0.04); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 24; ctx.fillStyle = '#16182a'; ctx.beginPath(); ctx.roundRect(-380, -150, 760, 300, 30); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 8; ctx.strokeStyle = '#ffd23f'; ctx.stroke();
      ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.moveTo(-300, -70); ctx.lineTo(-230, -70); ctx.lineTo(-240, 10); ctx.quadraticCurveTo(-265, 40, -290, 10); ctx.closePath(); ctx.fill(); ctx.fillRect(-275, 20, 20, 50); ctx.fillRect(-300, 66, 70, 16);
      cbText('GUINNESS', 60, -40, 70, { color: '#ffffff', stroke: 0 }); cbText('A MAIOR PARADA', 60, 30, 50, { color: '#ffd23f', stroke: 0 }); cbText('DO MUNDO', 60, 90, 50, { color: '#ffd23f', stroke: 0 }); ctx.restore(); });
  }
  if (ls > 0.2) cbConfetti('par' + p.panel, 30, -100);
});
// ---------------------------------------------------------------- 25. «É o Brasil!» — the reveal
mapScene('mBrasil', [{ v: 'BRA', focus: 'BRA', card: ['1.º LUGAR', '15 %', 'DIZEM SER LGBT', true], cardT: 0.15, extra: (p, ls, r, lt) => {
  if (!r) return; cbConfetti('bra', 70, -100); const d = EZ.back(clamp((ls - 0.05) / 0.4));
  fx(() => { ctx.save(); ctx.translate(540, 560); ctx.scale(d, d); ctx.rotate(Math.sin(lt * 3) * 0.06); cbLine([[-50, -200], [0, -60]], { w: 26, c: '#009c3b' }); cbLine([[50, -200], [0, -60]], { w: 26, c: '#ffdf00' }); cbShape(cbP.ell(0, 0, 110, 110), '#ffd23f', { flat: true, shade: 0, lw: 9 }); cbShape(cbP.ell(0, 0, 80, 80), '#ffc21a', { flat: true, shade: 0, lw: 5 }); cbText('1', 0, 36, 110, { color: '#ffffff', stroke: 12 }); ctx.restore(); }); } }], ['BRA', '1.º']);
// ---------------------------------------------------------------- 26. «Só que lembra do número que eu falei no começo?» — the safe opens
scene('pmLembra', { z1: 0.85, ty: 920 }, (p, lt) => {
  const ls = PT(p); setPress(lt); const op = EZ.io(clamp((ls - 0.6) / 0.6));
  pmSafe(640, G + 40, 1.0, op, lt, () => { cbGlow(640, G - 230, 200, '#ffd23f', 0.6 * op); cbText('2,9 M', 640, G - 200, 110, { color: '#ffd23f', stroke: 12 }); });
  hum(320, G + 40, 0.95, P3(GOV, { arms: op > 0.1 ? [armHead, armHead] : [[0.9, -1.4], 'hip'], mouth: op > 0.1 ? 'o' : 'smirk', eyes: op > 0.1 ? 'wide' : 'narrow', look: 0.5 }));
  bmL('LEMBRA DO NÚMERO?', inK(ls, 0.05, 0.3), { y: 470, bg: '#ffd23f' });
});
// ---------------------------------------------------------------- 27. «Quando o IBGE foi contar, | só 2,9 milhões admitiram.»
scene('pmIBGE', { z1: 0.85, z2: 1.15, ty: 920 }, (p, lt) => {
  const ls = PT(p); setSuburb(lt);
  if (p.panel === 0) {
    const walk = ls < 0.8, x = lerp(120, 520, clamp(ls / 0.8)), knock = !walk ? Math.abs(Math.sin((ls - 0.8) * 14)) : 0;
    hum(x, G + 40, 0.95, P3(IBGE, { walk: walk ? 1.1 : 0, arms: walk ? ['swing', 'hold'] : [[2.4 - knock * 0.5, -1.6], 'hold'], hold: (hx, hy) => pmTablet(hx, hy - 20, 0.8, '#1f5ab8', 'IBGE'), mouth: 'smile', eyes: 'open', look: 0.4 }));
    const n = 2900000 * EZ.o3(clamp(ls / 1.2)); counterCard(inK(ls, 0.05, 0.3), 'CONTAGEM OFICIAL · IBGE', (n / 1e6).toFixed(1).replace('.', ',') + ' M', 540, 520, { flag: 'BRA' });
  } else {
    hum(540, G + 40, 1.0, P3(IBGE, { arms: [[1.2, -1.4], 'hold'], hold: (hx, hy) => pmTablet(hx, hy - 20, 0.8, '#1f5ab8', 'IBGE'), mouth: 'o', eyes: 'wide', look: 0, tilt: 0.1 }));
    counterCard(1 + 0.05 * Math.sin(lt * 8), 'SÓ ADMITIRAM', '2,9 MILHÕES', 540, 520, { flag: 'BRA', line: '#ff3b6b' });
  }
});
// ---------------------------------------------------------------- 28. «Se fossem 15% dos adultos, seriam mais de 20 milhões.»
scene('pmVinte', { fixed: true }, (p, lt) => {
  const ls = PT(p); pmBoard(lt, '#1f5a3a');
  const u = EZ.io(clamp((ls - 0.5) / 1.0)), base = 1200, k = 26;
  cbShape(cbP.rr(240, base - 2.9 * k, 240, 2.9 * k, [16, 16, 0, 0]), '#1f5ab8', { bb: [0, 1], shade: 8, lw: 7 });
  ctx.save(); ctx.setLineDash([26, 18]); ctx.lineWidth = 9; ctx.strokeStyle = '#009c3b'; ctx.fillStyle = 'rgba(0,156,59,0.18)'; ctx.beginPath(); ctx.roundRect(600, base - 21 * k * u, 240, 21 * k * u, [16, 16, 0, 0]); ctx.fill(); ctx.stroke(); ctx.restore();
  cbText('2,9 M', 360, base - 2.9 * k - 30, 64, { color: '#ffffff', stroke: 10 }); if (u > 0.05) cbText((20 * u).toFixed(0) + ' M+', 720, base - 21 * k * u - 30, 64, { color: '#3ad07a', stroke: 10 });
  cbText('IBGE', 360, base + 80, 56, { color: '#ffffff', stroke: 8 }); cbText('15 %', 720, base + 80, 56, { color: '#3ad07a', stroke: 8 });
  bmL('MAIS DE 20 MILHÕES', inK(ls, 1.2, 0.3), { y: 470, bg: '#009c3b', fg: '#ffffff' });
});
// ---------------------------------------------------------------- 29. «Então, cadê o resto?»
scene('pmCade', { z1: 0.85, ty: 920 }, (p, lt) => {
  const ls = PT(p); setModernStreet(lt);
  const look = Math.sin(lt * 3);
  hum(540, G + 40, 1.0, P3(IBGE, { arms: [[2.6, -2.4], [2.6, -2.4]], hold: (hx, hy) => { cbShape(cbP.ell(hx - 30, hy - 30, 30, 30), '#1b1b20', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(hx + 30, hy - 30, 30, 30), '#1b1b20', { flat: true, shade: 0, lw: 5 }); }, mouth: 'o', eyes: 'open', look, lean: look * 0.06 }));
  bmL('CADÊ O RESTO?', inK(ls, 0.05, 0.3), { y: 470, bg: '#ff6b6b', fg: '#ffffff' });
});
// ---------------------------------------------------------------- 30. «Ainda está no armário.»
scene('pmArmario', { fixed: true }, (p, lt) => {
  const ls = PT(p); ctx.save(); ctx.translate(540, 960); ctx.scale(1.05 + 0.04 * ls, 1.05 + 0.04 * ls); ctx.translate(-540, -960); setBedroom({});
  const op = 0.35 + 0.1 * Math.sin(lt * 2);
  pmWardrobe(540, 1330, 1.05, op, lt, { inside: (k) => {
    const R = RNG('eyes'); for (let i = 0; i < 10; i++) { const x = R.r(-180, 180), y = R.r(-680, -120), bl = (Math.floor(lt * 2 + i) % 7) === 0; for (const sd of [-1, 1]) { cbShape(cbP.ell(x + sd * 16, y, 13, bl ? 2 : 13), '#ffffff', { flat: true, shade: 0, lw: 0 }); if (!bl) cbShape(cbP.ell(x + sd * 16 + Math.sin(lt + i) * 4, y + 2, 6, 6), '#1b1d2a', { flat: true, shade: 0, lw: 0 }); } }
    const k2 = inK(ls, 0.6, 0.3); if (k2 > 0) { ctx.save(); ctx.translate(-150 + 0, -340); ctx.scale(k2, k2); cbShape(cbP.ell(0, 0, 34, 34), '#efc6a2', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
  } });
  { const gw = 460 - 2 * 230 * (1 - 0.85 * op); ctx.save(); ctx.beginPath(); ctx.rect(540 - gw * 1.05 / 2, 1330 - 730 * 1.05, gw * 1.05, 700 * 1.05); ctx.clip();
    hum(540 + Math.sin(lt * 2) * 10, 1330, 0.95, P3(SOLTEIRO, { arms: ['wave', 'down'], mouth: 'smile', eyes: 'wide', look: 0.3, focus: null })); ctx.restore(); }
  ctx.restore();
  bmL('AINDA NO ARMÁRIO', inK(ls, 0.05, 0.3), { y: 470, bg: '#a02bd8', fg: '#ffffff' });
  fx(() => { const k = inK(ls, 0.6, 0.3); if (k > 0) { ctx.save(); ctx.translate(800, 700); ctx.scale(k, k); cbText('oi…', 0, 0, 70, { color: '#ffffff', stroke: 12 }); ctx.restore(); } });
});
// ---------------------------------------------------------------- 31. «E aí, no Brasil são 2,9 milhões ou mais de 20? | Comenta aí»
mapScene('pmFinal', [
  { v: 'BRA', focus: 'BRA', rings: false, extra: (p, ls, r, lt) => {
    counterCard(inK(ls, 0.3, 0.3), 'IBGE', '2,9 M', 300, 1130, { w: 440, h: 220, line: '#1f5ab8', vc: '#ffffff' });
    counterCard(inK(ls, bmT(p, 'mais'), 0.3), '15 %', '20 M+', 780, 1130, { w: 440, h: 220, line: '#009c3b', vc: '#3ad07a' });
    fx(() => cbText('OU', 540, 1160, 70, { color: '#ffd23f', stroke: 14 })); } },
  { v: autoView('BRA', { h: 520, w: 700 }), focus: 'BRA', rings: false, dim: 0.6, extra: (p, ls) => {
    const rows = [['carioca_22', 'Uns 20 milhões, fácil', '#009c3b'], ['sampa.oficial', '2,9 e olhe lá', '#2f6bff'], ['nordestino_rj', 'O resto tá no armário mesmo', '#ff8c00']];
    rows.forEach(([u, t, c], i) => commentRow(540, 640 + i * 150, clamp((ls - 0.05 - i * 0.25) / 0.3), u, t, c, { liked: i === 0 }));
    epBig('COMENTA AÍ!', 540, 1180, 110, inK(ls, 0.1, 0.3), '#ff3b6b'); } },
], ['BRA', '1.º']);

// a clean board background for the bar charts: deep gradient, soft spotlight, a floor line
function pmBoard(lt, c) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cbTone(c, 0.15)); g.addColorStop(1, cbTone(c, -0.35)); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
  ctx.save(); ctx.globalAlpha = 0.08; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; for (let y = 400; y < 1400; y += 80) { ctx.beginPath(); ctx.moveTo(120, y); ctx.lineTo(960, y); ctx.stroke(); } ctx.restore();
  const sp = ctx.createRadialGradient(540, 700, 50, 540, 700, 700); sp.addColorStop(0, 'rgba(255,255,255,0.18)'); sp.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = sp; ctx.fillRect(0, 0, W, H);
  cbLine([[140, 1322], [940, 1322]], { w: 8, c: 'rgba(255,255,255,0.7)' }); }
