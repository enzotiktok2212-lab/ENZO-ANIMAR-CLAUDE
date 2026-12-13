// =====================================================================
//  SCENES «Se você fosse… Mia Khalifa» — part 1: the hook → childhood → 7 years old.
//  Every action is cut into 1.2–2 s shots (src/timeline.js); something new HAPPENS on every word the voice says.
//  scene(name, cam, (p, lt) => …): lt = seconds since the action began, cue(p, 'word') = when that word is said,
//  p.setup = which shot of the action (1..n): change the composition per shot.
// =====================================================================
const hopM = (lt, t0, a = 50, d = 0.4) => (lt > t0 && lt < t0 + d ? -Math.sin((lt - t0) / d * Math.PI) * a : 0);
const bobM = (lt, a = 8, f = 6) => -Math.abs(Math.sin(lt * f)) * a;
const slideM = (lt, t0, x0, x1, d = 0.5) => lerp(x0, x1, EZ.o3(clamp((lt - t0) / d)));
const talkM = (lt, f = 7) => (mod(lt * f, 1) < 0.5 ? 'o' : 'smile');
const ylabel = (str, x, y, size, lt, t0, rot = -0.04, bg = CB.yellow, fg = CB.line) => label(str, x, y, size, inK(lt, t0, 0.3), bg, fg, rot);
function stamp(str, x, y, size, lt, t0, c = '#e0403a', rot = -0.14) { if (lt < t0) return; const u = clamp((lt - t0) / 0.16), k = lerp(2.4, 1, EZ.i2(u)); cbDefer(() => { ctx.save(); ctx.globalAlpha = clamp(u * 3); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); const w = cbTextW(str, size) + 80, h = size * 1.5; cbShape(cbP.rr(-w / 2, -h / 2, w, h, 16), 'rgba(255,255,255,0.94)', { flat: true, shade: 0, lw: 10, c }); ctx.strokeStyle = c; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 16); ctx.stroke(); ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 10); ctx.stroke(); cbText(str, 0, size * 0.36, size, { color: c }); ctx.restore(); }); }
// a big white name card with a red band (her name, written on a card)
function nameCard(str, x, y, s, k, o = {}) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || -0.03); ctx.scale(s * k, s * k); const w = Math.max(420, cbTextW(str, 76) + 90);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowOffsetY = 14; ctx.shadowBlur = 16; cbShape(cbP.rr(-w / 2, -95, w, 190, 26), '#ffffff', { flat: true, shade: 0, lw: 7 }); ctx.restore();
  cbShape(cbP.rr(-w / 2, -95, w, 190, 26), '#ffffff', { bb: [-95, 95], shade: 6, lw: 7 }); ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2, -95, w, 190, 26); ctx.clip(); ctx.fillStyle = '#e0403a'; ctx.fillRect(-w / 2, -95, w, 52); ctx.restore();
  ctx.beginPath(); ctx.roundRect(-w / 2, -95, w, 190, 26); ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.stroke(); cbText(str, 0, 62, 76, { color: CB.line }); ctx.restore(); }

// ---------------------------------------------------------------- the film set (hook)
function filmSet(lt, o = {}) {
  s5Grad(['#1c1826', '#2e2840', '#3f3654']);
  ctx.save(); ctx.globalAlpha = 0.5; for (let x = -300; x < 1400; x += 180) { cbShape(cbP.rr(x, -400, 110, 1600, 0), '#2a2438', { flat: true, shade: 0, line: false }); } ctx.restore();   // studio drapes
  s5Ground(1180, '#4a4058', '#2a2436', {});
  cbShape(cbP.ell(540, 1420, 520, 120), 'rgba(255,240,200,0.16)', { flat: true, shade: 0, line: false });
  cbRays(200, 300, 700, 1400, 0.35, 0.16); cbRays(880, 300, 700, 1400, -0.35, 0.16);
  for (const [x, a] of [[170, 0.45], [910, -0.45]]) { ctx.save(); ctx.translate(x, 330); cbLine([[0, 0], [-70, 520]], { w: 12, c: '#3a3f48' }); cbLine([[0, 0], [70, 520]], { w: 12, c: '#3a3f48' }); ctx.rotate(a); cbShape(cbP.rr(-80, -70, 160, 120, 18), '#3a3d48', { bb: [-70, 50], shade: 8, lw: 6 }); cbShape(cbP.ell(0, 50, 66, 20), '#fff4c2', { flat: true, shade: 0, lw: 5 }); cbGlow(0, 60, 120, '#fff2b0', 0.6); ctx.restore(); }
}
function clapper(x, y, s, open, label = 'CENA 1') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-120, -10, 240, 150, 10), '#222228', { bb: [-10, 140], shade: 6, lw: 6 });
  for (let i = 0; i < 3; i++) cbLine([[-100, 30 + i * 38], [100, 30 + i * 38]], { w: 3, c: 'rgba(255,255,255,0.6)' });
  cbText(label, 0, 70, 34, { color: '#ffffff' });
  ctx.save(); ctx.translate(-120, -10); ctx.rotate(-open * 0.55);
  cbShape(cbP.rr(0, -46, 240, 46, 8), '#222228', { flat: true, shade: 0, lw: 6 });
  ctx.save(); ctx.beginPath(); ctx.rect(0, -46, 240, 46); ctx.clip(); ctx.fillStyle = '#f4f4f4'; for (let i = -1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(i * 48 + 10, -46); ctx.lineTo(i * 48 + 34, -46); ctx.lineTo(i * 48 + 14, 0); ctx.lineTo(i * 48 - 10, 0); ctx.fill(); } ctx.restore();
  ctx.restore(); ctx.restore();
}
function boomMic(x, y, len, ang) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); cbLine([[0, 0], [len, 0]], { w: 12, c: '#3a3f48' }); cbShape(cbP.rr(len - 10, -30, 150, 60, 30), '#6d6f7a', { bb: [-30, 30], shade: 6, lw: 5 }); for (let i = 0; i < 6; i++) cbLine([[len + 12 + i * 20, -24], [len + 12 + i * 20, 24]], { w: 3, c: '#4b4d58' }); ctx.restore(); }
function flashPop(lt, t0) { const u = (lt - t0) / 0.3; if (u < 0 || u > 1) return; cbDefer(() => { ctx.save(); ctx.fillStyle = `rgba(255,255,255,${0.8 * (1 - u)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }); }

// four shots, one per phrase: the clapper («A sua…»), the camera viewfinder («vida…»), Mia close under the lights
// with the crew around her («se você fosse»), the wide reveal with the flashes and her name («Mia Khalifa»)
scene('hook', { fixed: true, z1: 1, z2: 1, ty: 960 }, (p, lt) => {
  const tV = cue(p, 'vida'), tF = cue(p, 'fosse'), tM = cue(p, 'Mia'), tK = cue(p, 'Khalifa'), sh = p.setup, ls = TT - p.st;   // ls: time inside this shot
  filmSet(lt);
  if (sh === 1) {   // the clapperboard, huge: «AÇÃO!»
    const snap = 0.3;
    hum(540, 2500, 2.2, P2(CREW(4), { arms: ['hold', 'hold'], eyes: 'open', mouth: ls > snap ? 'shout' : 'flat', focus: null }));
    clapper(540, 700, 2.1, ls < snap ? 1 - ls / snap * 0.3 : Math.max(0, 0.7 - (ls - snap) * 12));
    if (ls > snap) { fx(() => bigText('AÇÃO!', 540, 470, 130, EZ.back(clamp((ls - snap) / 0.15)), { rot: -0.08 })); flashOver(ls, snap, 0.15, 0.5); }
    focusAt(540, 760, 400, 'clap');
  } else if (sh === 2) {   // through the camera: REC
    hum(260, G - 40, 0.8, P2(CREW(2), { arms: ['hold', 'point'], eyes: 'open', mouth: 'o', look: 0.5, focus: null, hold: (hx, hy) => cbLine([[hx, hy], [hx + 30, hy - 70]], { w: 10, c: '#2b2b30' }) }));
    hum(820, G - 40, 0.8, P2(CREW(3), { arms: ['cross', 'cross'], eyes: 'open', mouth: 'flat', look: -0.5, flip: true, focus: null }));
    hum(540, G + 20, 1.0, P2(MIA_HOOD, { arms: ['down', 'wave'], eyes: 'open', mouth: 'smile', look: 0.3 }));
    fx(() => { ctx.save(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 10; const m = 90, L = 120; for (const [x, y, dx, dy] of [[m, 260, 1, 1], [W - m, 260, -1, 1], [m, H - 300, 1, -1], [W - m, H - 300, -1, -1]]) { ctx.beginPath(); ctx.moveTo(x, y + dy * L); ctx.lineTo(x, y); ctx.lineTo(x + dx * L, y); ctx.stroke(); }
      ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(500, 960); ctx.lineTo(580, 960); ctx.moveTo(540, 920); ctx.lineTo(540, 1000); ctx.stroke();
      if (mod(lt * 2, 1) < 0.6) { ctx.fillStyle = '#ff2a2a'; ctx.beginPath(); ctx.arc(170, 340, 20, 0, TAU); ctx.fill(); } cbText('REC', 250, 356, 46, { color: '#ffffff', stroke: 0 });
      cbText('00:00:0' + Math.floor(lt % 10) + ':' + String(Math.floor(lt * 24) % 24).padStart(2, '0'), 800, 356, 40, { color: '#ffffff', stroke: 0 }); ctx.restore(); });
  } else if (sh === 3) {   // close on Mia: makeup brush, the boom swings in, the lights flare
    cbGlow(540, 600, 500, '#fff2b0', 0.35);
    hum(150, 2050, 1.55, P2(CREW(2), { arms: ['down', 'point'], eyes: 'happy', mouth: 'smile', look: 0.6, focus: null, hold: (hx, hy) => { cbLine([[hx, hy], [hx + 50, hy - 60]], { w: 10, c: '#2b2b30' }); cbShape(cbP.ell(hx + 60, hy - 76, 22, 16), '#ff9fb5', { flat: true, shade: 0, lw: 3 }); } }));
    hum(540, 2080, 1.7, P2(MIA_HOOD, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: -0.2, jump: hopM(ls, 0.05, 20) }));
    boomMic(1250, 180, -520, slideM(ls, 0, -0.6, 0.35, 0.35));
    hum(960, 2120, 1.5, P2(CREW(1), { arms: ['up', 'up'], eyes: 'open', mouth: 'grin', look: -0.6, flip: true, focus: null }));
    focusAt(540, 900, 300, 'mia');
  } else {   // the wide reveal: everyone cheers, flashes, her name; she turns to the camera on «Khalifa»
    hum(150, G - 60, 0.82, P2(CREW(0), { arms: ['hold', 'cheer'], eyes: 'happy', mouth: 'grin', look: 0.6 })); cbMovieCam(250, G + 40, 0.62, lt);
    hum(930, G - 70, 0.8, P2(CREW(1), { arms: ['up', 'up'], eyes: 'happy', mouth: 'grin', look: -0.6, flip: true })); boomMic(900, G - 700, -330, 0.12 + Math.sin(lt * 1.7) * 0.05);
    hum(330, G - 120, 0.74, P2(CREW(2), { arms: ['cheer', 'cheer'], eyes: 'happy', mouth: 'grin', look: 0.5, jump: -Math.abs(Math.sin(lt * 8)) * 20 }));
    hum(760, G - 110, 0.74, P2(CREW(3), { arms: ['cheer', 'wave'], eyes: 'happy', mouth: 'grin', look: -0.5, flip: true, jump: -Math.abs(Math.sin(lt * 8 + 1)) * 20 }));
    hum(540, G + 40, 1.0, P2(MIA_HOOD, { eyes: 'happy', mouth: 'grin', arms: lt > tK ? ['hip', 'cheer'] : ['hip', 'wave'], look: lt > tK ? 0 : -0.7, jump: hopM(lt, tK, 40) }));
    hum(900, G + 150, 0.86, P2(CREW(4), { arms: ['cheer', 'point'], eyes: 'happy', mouth: 'grin', flip: true, focus: null }));
    flashPop(ls, 0); if (lt > tK) { flashPop(lt, tK); speedLines(lt, 0.25); }
    for (let i = 0; i < 4; i++) if (mod(lt * 3 + i * 0.31, 1) < 0.1) fx(() => cbGlow([120, 960, 220, 860][i], [700, 760, 1100, 1150][i], 160, '#ffffff', 0.9));
    fx(() => nameCard('MIA KHALIFA', 540, 470, 1, inK(ls, 0, 0.3)));
    fx(() => { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + lt; cbSparkle(540 + Math.cos(a) * 360, 470 + Math.sin(a) * 160, 24 + 8 * Math.sin(lt * 9 + i)); } });
    focusAt(540, 1000, 500, 'wide');
  }
});

// ---------------------------------------------------------------- 1993: a baby cries in Beirut
scene('nasce', { z1: 1.12, z2: 1.28, ty: 1000 }, (p, lt) => {
  const tY = cue(p, '1993'), sh = p.setup;
  setNursery({});
  cbCrib(540, 1240, 1.25, true, {}); focusAt(540, 1080, 300, 'crib');
  hum(270, G, 0.92, P2(MAE_M, { focus: null, arms: ['hold', 'hold'], eyes: 'happy', mouth: 'grin', look: 0.6, cloth: { type: 'dress', color: '#f2e6d8' } }));
  hum(815, G + hopM(lt, tY, 50), 0.95, P2(PAI_M, { focus: null, arms: lt > tY ? ['cheer', 'cheer'] : ['hip', 'point'], eyes: lt > tY ? 'happy' : 'wide', mouth: lt > tY ? 'grin' : 'o', look: -0.6, flip: true }));
  if (mod(lt * 2.2, 1) < 0.7) { ctx.save(); ctx.translate(545, 1000); ctx.rotate(-0.08 + Math.sin(lt * 20) * 0.04); cbText('BUÁÁÁ!', 0, 0, 50, { color: '#e0403a', stroke: 9 }); ctx.restore(); }
  ylabel('1993', 540, 470, 120, lt, tY - 0.05, -0.05);
});
// ---------------------------------------------------------------- the map: Beirut, Lebanon
function levantMap(lt, k = 1) {
  s5Grad(['#8ec7e0', '#9fd2e6', '#b4def0']);
  ctx.save(); ctx.globalAlpha = 0.35; for (let i = 0; i < 9; i++) cbLine([[-300, 100 + i * 230 + Math.sin(lt + i) * 6], [1400, 100 + i * 230 + Math.sin(lt + i) * 6]], { w: 4, c: '#ffffff' }); ctx.restore();
  const land = [[600, -400], [1500, -400], [1500, 2400], [760, 2400], [790, 1700], [720, 1450], [660, 1250], [620, 1080], [630, 930], [580, 760], [540, 600], [490, 420], [400, 260], [320, 60], [200, -100], [220, -400]];
  cbShape(cbP.smooth(land), '#efe2c4', { bb: [-400, 2400], shade: 10, lw: 7 });
  cbShape(cbP.smooth([[580, 600], [660, 560], [720, 720], [760, 960], [720, 1060], [660, 1090], [630, 930], [590, 780]]), '#ffd23f', { bb: [560, 1090], shade: 8, lw: 7 });
  cbShape(cbP.smooth([[-300, 1320], [60, 1240], [200, 1290], [90, 1390], [-300, 1410]]), '#efe2c4', { bb: [1240, 1410], shade: 6, lw: 6 });
}
scene('beirute', { fixed: false, z1: 0.9, z2: 1.2, ty: 900, wide: true }, (p, lt) => {
  const tB = cue(p, 'Beirute'), tL = cue(p, 'Líbano');
  levantMap(lt); focusAt(620, 820, 300, 'map');
  if (lt > tB) { const k = inK(lt, tB, 0.3); ctx.save(); ctx.translate(615, 820); ctx.scale(k, k); cbPin(0, 0, 1.3); ctx.restore(); for (let i = 0; i < 3; i++) { const u = mod((lt - tB) * 0.9 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.lineWidth = 8; ctx.strokeStyle = '#e0403a'; ctx.beginPath(); ctx.arc(615, 800, 20 + u * 130, 0, TAU); ctx.stroke(); ctx.restore(); } }
  ylabel('BEIRUTE', 360, 700, 72, lt, tB, -0.06);
  ylabel('LÍBANO', 760, 1060, 60, lt, tL, 0.05);
});

// ---------------------------------------------------------------- 7 years old: the family leaves everything
scene('partida', { z1: 0.92, z2: 1.3, ty: 880 }, (p, lt) => {
  const tL = cue(p, 'larga'), tT = cue(p, 'tudo'), sad = lt > tL - 0.05, sh = p.setup;
  setHome({});
  hum(260, G, 0.95, P2(PAI_M, { arms: sad ? ['hold', 'down'] : ['down', 'down'], eyes: sad ? 'teary' : 'open', mouth: sad ? 'frown' : 'flat', brows: 0.6, look: 0.4, hold: sad ? (hx, hy) => s5Bag(hx + 10, hy + 130, 0.8, '#c0473f') : null }));
  hum(540, G + 30, 0.74, P2(MIA_KID, { arms: ['hold', 'down'], eyes: sad ? 'teary' : 'wide', mouth: sad ? 'frown' : 'o', brows: 0.7, jump: hopM(lt, tT, 20) }));
  hum(820, G, 0.92, P2(MAE_M, { arms: sad ? ['down', 'hold'] : ['cross', 'cross'], eyes: 'teary', mouth: 'wavy', brows: 0.7, look: -0.4, flip: true, holdL: sad ? (hx, hy) => s5Bag(hx - 10, hy + 130, 0.75, '#4f7fb5') : null }));
  if (lt > tT) for (let i = 0; i < 3; i++) { const k = inK(lt, tT + i * 0.1, 0.3); if (k > 0) { ctx.save(); ctx.translate([400, 680, 980][i], 1480); ctx.scale(k, k); cbBox(0, 0, 0.8, {}); ctx.restore(); } }
  ylabel('VOCÊS VÃO EMBORA', 540, 470, 58, lt, tL, -0.04);
});

// ---------------------------------------------------------------- 21: the name, the error
scene('erro', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tE = cue(p, 'erro'), tN = cue(p, 'ninguém'), sh = p.setup;
  s5Grad(['#3a2f4a', '#4a3a5c', '#5a4868']);
  s5Ground(1180, '#5a4868', '#3a2f4a', {});
  cbRays(540, 200, 900, 1500, 0, 0.12);
  hum(540, G + 20, 1.0, P2(MIA, { arms: lt > tE ? ['hold', 'hold'] : ['hip', 'wave'], eyes: lt > tE ? 'wide' : 'happy', mouth: lt > tE ? 'o' : 'grin', brows: lt > tE ? 0.6 : 0, jump: hopM(lt, tE, 30) }));
  fx(() => nameCard('MIA KHALIFA', 540, 470, 1.05, 1 + 0.03 * Math.sin(lt * 5)));
  stamp('O ERRO', 660, 640, 84, lt, tE - 0.03);
  if (lt > tN) for (let i = 0; i < 4; i++) { const u = mod(lt * 0.8 + i / 4, 1); ctx.save(); ctx.globalAlpha = (1 - u) * 0.8; cbText('?', 300 + i * 160, 900 - u * 200, 80, { color: '#ffd23f', stroke: 8 }); ctx.restore(); }
});

// ---------------------------------------------------------------- the end: the girl beside the woman
scene('fim', { z1: 0.92, z2: 1.25, ty: 880, wide: true }, (p, lt) => {
  const tH = cue(p, 'Hoje'), tN = cue(p, 'nome'), tS = cue(p, 'sozinha');
  setHome({});
  hum(360, G + 30, 0.74, P2(MIA_KID, { arms: ['down', 'hold'], eyes: 'happy', mouth: 'smile', look: 0.5 }));
  hum(700, G, 1.0, P2(MIA_RED, { arms: lt > tS ? ['hip', 'cheer'] : ['hold', 'down'], eyes: 'open', mouth: 'smile', look: -0.4 }));
  ylabel('HOJE ELA DECIDE', 540, 420, 64, lt, tH - 0.05, -0.03);
  if (lt > tN - 0.1) fx(() => nameCard('MIA KHALIFA', 540, 590, 0.9, inK(lt, tN - 0.1, 0.3)));
});
