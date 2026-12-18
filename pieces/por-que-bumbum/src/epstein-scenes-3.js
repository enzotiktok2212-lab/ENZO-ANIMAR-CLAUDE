// =====================================================================
//  SCENES «Se você fosse… Jeffrey Epstein» — part 3 (panels): the runway → the safe → the cell → the cameras → Barr
//  → after his death (Maxwell, JPMorgan, Andrew, Virginia, Congress) → the boy at the piano → the end.
//  His death is never shown: a closed cell door, a report. Virginia appears only as an adult.
// =====================================================================
// ---------------------------------------------------------------- «Mas onze anos depois, | o seu jatinho pousa, voltando de Paris… | e o FBI está te esperando na pista»
scene('pista', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { lRoom('#2a2e38', '#1e2028', { pattern: 'panel' }); const y = 2008 + Math.min(11, Math.floor(PT(p) / 0.12)); epBig(String(y), 540, 860, 160, 1, '#e0403a', '11 ANOS DEPOIS'); focusAt(540, 960, 1, 'FIX'); }
  else if (P === 1) {   // night sky: the jet descends through clouds, gear down, landing lights
    s5Grad(['#0b1030', '#2a3060', '#6a6a98']); s5Stars(40, 0.7); s5Clouds(lt, 700, 4, 0.5); const u = EZ.io(clamp(PT(p) / 1.6)); epJet(lerp(1300, 300, u), lerp(400, 900, u), 1.1, 0.12, { flip: true }); cbGlow(lerp(1300, 300, u) - 400, lerp(400, 900, u) + 30, 120, '#ffffff', 0.8);
    epCard('O JATINHO POUSA', 540, 1240, 54, k, '#ffd23f'); }
  else if (P === 2) {   // Paris at dusk: the Eiffel tower, his jet takes off past it
    s5Grad(['#ff9a6a', '#ffc89a', '#6a7aa8'], -900, 900); lSkyline(1180, '#4a4a6a', '#ffe28a', 'par', 380);
    ctx.save(); ctx.translate(300, 1180); cbShape(cbP.poly([[-160, 0], [-40, -700], [40, -700], [160, 0], [90, 0], [0, -300], [-90, 0]]), '#5a4a3a', { bb: [-700, 0], shade: 6 }); cbLine([[-110, -260], [110, -260]], { w: 12, c: '#5a4a3a' }); cbLine([[-60, -500], [60, -500]], { w: 10, c: '#5a4a3a' }); ctx.restore();
    const u = EZ.io(clamp(PT(p) / 2.2)); epJet(lerp(500, 1500, u), lerp(1000, 300, u), 0.9, -0.3); epCard('PARIS → NOVA YORK', 640, 420, 50, k, '#ffffff', '#2f4a7a');
  } else { setTarmac(lt, {}); epJet(700, 1050, 1.0, 0, { flip: true });
    for (let i = 0; i < 4; i++) { const w = clamp((PT(p) - i * 0.12) / 0.6); hum(lerp(-300, 60 + i * 150, EZ.o3(w)), G + 60, 0.86, P2(AGENT_F(i), { arms: ['point', 'hip'], eyes: 'open', mouth: 'flat', brows: 0.6, look: 0.6, walk: w < 1 ? 1.4 : 0, focus: i === 1 ? 'fbi' : null })); }
    cbCar(-200, G + 120, 0.9, lt, { color: '#141418' }); for (let i = 0; i < 2; i++) if (mod(lt * 3 + i * 0.5, 1) < 0.5) cbGlow(-260 + i * 120, G - 60, 120, i ? '#ff2a2a' : '#2a5aff', 0.6);
    epRed('FBI NA PISTA', 540, 420, 64, PT(p), 0.3); }
});
// ---------------------------------------------------------------- «Na sua mansão, eles acham | centenas de fotos íntimas de garotas… | algumas menores de idade» — evidence only, nothing shown
scene('fotos', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) {   // the agents ram the townhouse door
    setTownhouse(lt, 7); for (let i = 0; i < 3; i++) hum(260 + i * 200, G, 0.95, P2(AGENT_F(i + 1), { arms: ['hold', 'point'], eyes: 'open', mouth: 'shout', brows: 0.6, look: 0.6, lean: 0.15, focus: i === 1 ? 'fbi' : null, hold: (hx, hy) => cbShape(cbP.rr(hx - 70, hy - 20, 140, 40, 8), '#5a5a60', { flat: true, shade: 0, lw: 3 }) }));
    if (mod(PT(p), 0.5) < 0.12) flashOver(PT(p), Math.floor(PT(p) / 0.5) * 0.5, 0.1, 0.4); epCard('BUSCA NA MANSÃO', 540, 420, 54, k, '#e0303a', '#ffffff');
  } else if (P === 1) { lRoom('#3a2a24', '#2a1c16', { pattern: 'panel' }); for (let kk = 0; kk < 4; kk++) epShaft(-200 + kk * 460, -200, 60, 1800, 0.2, 'rgba(200,220,255,0.12)');
    cbShape(cbP.rr(160, 1060, 760, 60, 6), '#5a3a26', { bb: [1060, 1120], shade: 4 }); const n = Math.min(14, Math.floor(PT(p) * 9));
    for (let i = 0; i < n; i++) { const R = RNG('env' + i); ctx.save(); ctx.translate(300 + R.r(0, 480), 1040 - i * 10); ctx.rotate(R.r(-0.2, 0.2)); cbShape(cbP.rr(-110, -40, 220, 80, 4), '#d9b57a', { bb: [-40, 40], shade: 3, lw: 3 }); cbText('EVIDÊNCIA', 0, 12, 24, { color: '#7a2a2a', stroke: 0 }); ctx.restore(); }
    hum(900, G + 40, 0.94, P2(AGENT_F(2), { arms: ['hold', 'hip'], eyes: 'open', mouth: 'flat', brows: 0.6, look: -0.6, flip: true, hold: (hx, hy) => cbShape(cbP.rr(hx - 60, hy - 30, 120, 70, 6), '#c8aa7a', { flat: true, shade: 0, lw: 3 }) }));
    epBig('CENTENAS', 540, 460, 90, k, '#1b1b20');
  } else { lRoom('#1a1a22', '#121218', { pattern: 'stripes' }); ctx.save(); ctx.translate(540, 900); ctx.scale(1.3, 1.3); cbShape(cbP.rr(-220, -160, 440, 320, 10), '#c8aa7a', { bb: [-160, 160], shade: 6, lw: 6 }); cbText('FBI', 0, -60, 60, { color: '#3a2a1a', stroke: 0 }); cbText('EVIDÊNCIA', 0, 20, 40, { color: '#7a2a2a', stroke: 0 }); ctx.restore();
    stamp('MENORES DE IDADE', 540, 1260, 56, PT(p), 0.15); epGrade('#304070', 0.2, 0.65); focusAt(540, 960, 1, 'FIX'); }
  epGrade('#304070', 0.2, 0.65);
});
// ---------------------------------------------------------------- «E aquela história de agente secreto? | No seu cofre tem | setenta mil dólares em dinheiro vivo, | quarenta e oito diamantes… | e um passaporte falso, | com a sua foto e o nome de outra pessoa»
function epSafe(lt, fill, pk) { lRoom('#2a2a30', '#1e1e24', { pattern: 'panel' }); cbGlow(540, 600, 600, '#ffe0a0', 0.15);
  ctx.save(); ctx.translate(540, 900); ctx.scale(1.25, 1.25); cbShape(cbP.rr(-360, -360, 720, 720, 20), '#4a4e58', { bb: [-360, 360], shade: 10, lw: 7 }); cbShape(cbP.rr(-300, -300, 600, 600, 10), '#1a1a20', { flat: true, shade: 0, lw: 5 }); cbGlow(0, 0, 360, '#ffe8a0', 0.45); fill(); ctx.restore(); }
scene('cofre', { fixed: true }, (p, lt) => {
  const P = p.panel, k = pin(p), ls = PT(p);
  if (P === 0) {   // callback: the young «secret agent» in dark glasses, then his face ages into 66
    lRoom('#141826', '#0e1018', { pattern: 'stripes' }); epShaft(540, -300, 260, 1900, 0, 'rgba(160,190,255,0.2)');
    hum(540, G, 1.05, P2(ls < 1.0 ? EP_BANK : EP, { tie: '#1b1b20', cloth: { type: 'tunic', color: '#3a3428', belt: '#1b1b20' }, outfit: 'blazer', pants: '#141418', arms: ['cross', 'cross'], eyes: 'open', mouth: 'smirk', look: 0 }));
    if (ls > 0.9 && ls < 1.1) flashOver(ls, 0.9, 0.2, 0.7); stamp('AGENTE SECRETO?', 540, 440, 60, ls, 0.1);
  } else if (P === 1) {   // the dial spins, the heavy door swings open
    lRoom('#2a2a30', '#1e1e24', { pattern: 'panel' }); ctx.save(); ctx.translate(540, 900); ctx.scale(1.25, 1.25); cbShape(cbP.rr(-360, -360, 720, 720, 20), '#5a5e68', { bb: [-360, 360], shade: 10, lw: 7 });
    ctx.save(); ctx.rotate(ls * 6); cbShape(cbP.ell(0, 0, 120, 120), '#8a8e98', { bb: [-120, 120], shade: 6, lw: 6 }); for (let i = 0; i < 12; i++) cbLine([[Math.cos(i / 12 * TAU) * 90, Math.sin(i / 12 * TAU) * 90], [Math.cos(i / 12 * TAU) * 110, Math.sin(i / 12 * TAU) * 110]], { w: 4 }); ctx.restore(); ctx.restore();
    epCard('O COFRE', 540, 300, 70, k, '#ffd23f');
  } else if (P === 2) { epSafe(lt, () => { cbMoneyStack(-120, 220, 1.2, 7, 1); cbMoneyStack(120, 220, 1.2, 6, 1); }); epBig('US$ 70 MIL', 540, 300, 90, k, '#2a8a3a', 'EM DINHEIRO VIVO'); }
  else if (P === 3) { epSafe(lt, () => { for (let i = 0; i < 12; i++) { const kk = inK(ls, i * 0.05, 0.2); ctx.save(); ctx.translate(-200 + (i % 4) * 130, 60 + Math.floor(i / 4) * 90); ctx.scale(kk * 1.4, kk * 1.4); cbShape(cbP.poly([[-24, -10], [-12, -26], [12, -26], [24, -10], [0, 26]]), '#bfefff', { bb: [-26, 26], shade: 4, lw: 3 }); cbSparkle(14, -24, 8 + 4 * Math.sin(lt * 9 + i)); ctx.restore(); } }); epBig('48 DIAMANTES', 540, 300, 84, k, '#3a8ac8'); }
  else { epSafe(lt, () => { const kk = EZ.back(clamp(ls / 0.4)); ctx.save(); ctx.translate(0, 0); ctx.rotate(-0.08); ctx.scale(kk * 1.7, kk * 1.7); cbShape(cbP.rr(-150, -110, 300, 220, 12), '#8a2030', { bb: [-110, 110], shade: 6, lw: 6 }); cbText('PASSAPORTE', 0, -60, 28, { color: '#f2d070', stroke: 0 });
      cbShape(cbP.rr(-130, -40, 110, 130, 6), '#e8e0d0', { flat: true, shade: 0, lw: 3 }); ctx.save(); ctx.beginPath(); ctx.rect(-126, -36, 102, 122); ctx.clip(); hum(-75, 160, 0.26, P2(EP_BANK, { arms: ['hip', 'hip'], focus: null })); ctx.restore();
      if (P === 5) { cbText('NOME:', 60, -10, 22, { color: '#f2d070', stroke: 0 }); cbText('???', 60, 40, 44, { color: '#ffffff', stroke: 0 }); } ctx.restore(); });
    if (P === 4) epCard('PASSAPORTE', 540, 300, 70, k, '#ffd23f'); else stamp('FALSO', 760, 560, 90, ls, 0.3); }
  epGrade('#806040', 0.12, 0.6);
});
// ---------------------------------------------------------------- «Um mês depois, numa madrugada de agosto… | você é encontrado morto na sua cela» — only the closed door, the clock, the light
scene('morto', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) {   // calendar pages flip: one month later
    lRoom('#2a2e38', '#1e2028', { pattern: 'panel' }); const d = 6 + Math.min(30, Math.floor(PT(p) * 26)); epBig(d > 31 ? 'AGOSTO' : (d + ' JUL'), 540, 860, 120, 1, '#e0403a', '1 MÊS DEPOIS'); focusAt(540, 960, 1, 'FIX'); }
  else if (P === 1) {   // the calendar: AGOSTO, day 10; the moon; the clock creeping toward dawn
    s5Grad(['#0b1030', '#1a1e48']); s5Stars(50, 0.8); s5Moon(860, 300, 80); cbClock(300, 420, 1.2, 3 + PT(p) * 1.5, mod(PT(p) * 90, 60));
    epBig('10 AGO', 540, 980, 120, k, '#e0403a', '2019 · MADRUGADA'); focusAt(540, 960, 1, 'FIX');
  } else { setPrisonBlock(lt, { dark: true }); cbShape(cbP.rr(320, 380, 440, 860, 8), '#4a5258', { bb: [380, 1240], shade: 8, lw: 7 }); cbShape(cbP.rr(470, 480, 140, 110, 6), '#0a0e10', { flat: true, shade: 0, lw: 5 }); epShaft(540, 590, 160, 900, 0, 'rgba(255,255,255,0.16)');
    const w = clamp(PT(p) / 0.6); hum(lerp(1300, 900, w), G, 0.98, P2(GUARD_E(0), { arms: ['point', 'up'], eyes: 'wide', mouth: 'shout', look: -0.7, flip: true, walk: w < 1 ? 1.5 : 0 }));
    epRed('ENCONTRADO MORTO', 540, 1120, 54, PT(p), 0.5); }
  epGrade('#203040', 0.25, 0.7);
});
// ---------------------------------------------------------------- «Oficialmente: suicídio.»
scene('oficial', { fixed: true }, (p, lt) => {
  const tS = cue(p, 'suicídio'); lRoom('#2a2e34', '#1e2024', { pattern: 'panel' }); cbTable(1300, -300, 1400, '#4a3a2e'); cbLamp(800, 200);
  ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.04); cbShape(cbP.rr(-300, -400, 600, 800, 8), '#f4f2ea', { bb: [-400, 400], shade: 6, lw: 6 });
  cbText('RELATÓRIO OFICIAL', 0, -320, 40, { color: '#1b1b20', stroke: 0 }); for (let i = 0; i < 8; i++) cbLine([[-240, -240 + i * 50], [i % 3 ? 240 : 140, -240 + i * 50]], { w: 4, c: '#b8b4a8' }); ctx.restore();
  if (lt > tS - 0.1) stamp('SUICÍDIO', 540, 1000, 80, lt, tS - 0.1); epGrade('#304050', 0.2, 0.65);
});
// ---------------------------------------------------------------- «Mas lembra das câmeras? | Naquela noite, quase nenhuma gravou.»
scene('cameras', { fixed: true }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) {   // flashback to the hook: the camera with its red light, an old-film tint
    lRoom('#3a4440', '#2a302c', { pattern: 'brick' }); ctx.save(); ctx.translate(540, 760); ctx.scale(2.4, 2.4); ctx.rotate(0.15); cbShape(cbP.rr(-110, -50, 220, 100, 16), '#d8dce0', { bb: [-50, 50], shade: 6 }); cbShape(cbP.rr(100, -32, 50, 64, 8), '#2a2e34', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(-70, -10, 14, 14), '#ff2a2a', { flat: true, shade: 0, lw: 3 }); ctx.restore();
    fx(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(160,130,90,0.6)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }); epCard('LEMBRA?', 540, 420, 80, k, '#ffd23f');
  } else { setCCTV(lt, 1); epRed('QUASE NENHUMA GRAVOU', 540, 1160, 54, PT(p), 0.6); }
});
// ---------------------------------------------------------------- «Os guardas que deviam te olhar a cada meia hora | passam horas sem olhar… | e falsificam os registros»
scene('guardas', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const P = p.panel, k = pin(p); setPrisonBlock(lt, {}); cbShape(cbP.rr(140, 1080, 800, 60, 6), '#5a5a60', { bb: [1080, 1140], shade: 4 });
  const awake = P === 0, faking = P === 2;
  if (P === 0) { cbClock(540, 380, 1.1, 0, mod(PT(p) * 20, 30)); epCard('A CADA 30 MIN', 540, 600, 52, k, '#ffd23f'); }
  if (P === 1) { cbClock(540, 380, 1.1, mod(lt * 4, 12), mod(lt * 48, 60)); fx(() => { for (let i = 0; i < 3; i++) cbText('Z', 380 + i * 40 + Math.sin(lt * 3 + i) * 8, 600 - i * 50 - mod(lt * 40, 40), 60 - i * 10, { color: '#ffffff', stroke: 6 }); }); epCard('HORAS SEM OLHAR', 540, 1120, 50, k, '#1b1b20', '#ffd23f'); }
  for (let i = 0; i < 2; i++) hum([330, 760][i], G, 0.98, P2(GUARD_E(i), { arms: faking && i === 0 ? ['hold', 'hip'] : awake ? ['point', 'hip'] : ['cross', 'cross'], eyes: awake || (faking && i === 0) ? 'open' : 'closed', mouth: faking && i === 0 ? 'smirk' : 'flat', look: i ? -0.4 : 0.4, flip: i > 0, lean: awake || (faking && i === 0) ? 0 : 0.12 + Math.sin(lt * 1.5 + i) * 0.03,
    hold: (hx, hy) => { cbShape(cbP.rr(hx - 50, hy - 70, 100, 130, 6), '#f4eede', { flat: true, shade: 0, lw: 3 }); for (let kk = 0; kk < 4; kk++) cbLine([[hx - 34, hy - 50 + kk * 26], [hx + 34, hy - 50 + kk * 26]], { w: 3, c: '#8a8a90' }); cbLine([[hx - 30, hy + 30], [hx + 30, hy - 40]], { w: 5, c: '#e0303a' }); } }));
  if (faking) stamp('REGISTRO FALSO', 540, 640, 56, PT(p), 0.3);
  epGrade('#60a080', 0.15, 0.6);
});
// ---------------------------------------------------------------- «E no vídeo divulgado anos depois… | falta um minuto»
scene('minuto', { fixed: true }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) {   // a TV news studio: BREAKING, the jail video on the screen
    lRoom('#1a2238', '#141a2a', { pattern: 'stripes' }); cbShape(cbP.rr(120, 300, 840, 560, 16), '#0e1218', { flat: true, shade: 0, lw: 8 }); ctx.save(); ctx.beginPath(); ctx.rect(140, 320, 800, 520); ctx.clip(); ctx.fillStyle = '#2a3430'; ctx.fillRect(140, 320, 800, 520); for (let kk = 0; kk < 4; kk++) cbShape(cbP.rr(200 + kk * 190, 420, 140, 360, 4), '#1a2220', { flat: true, shade: 0, lw: 3 }); ctx.restore();
    cbShape(cbP.rr(-560, 900, 2300, 120, 0), '#c8203a', { flat: true, shade: 0, lw: 0, line: false }); cbText('URGENTE: O VÍDEO DA CELA', 540, 980, 56, { color: '#ffffff', stroke: 0 });
    hum(540, G + 120, 0.95, P2(PEOPLE(4), { cloth: { type: 'tunic', color: '#2a3a6a', belt: false }, outfit: 'blazer', arms: ['hip', 'point'], eyes: 'open', mouth: 'shout', look: 0, focus: null }));
  } else { lFill('#0c1014'); cbShape(cbP.rr(80, 380, 920, 640, 16), '#1b2026', { flat: true, shade: 0, lw: 6 });
    ctx.save(); ctx.beginPath(); ctx.rect(100, 400, 880, 600); ctx.clip(); ctx.fillStyle = '#2a3430'; ctx.fillRect(100, 400, 880, 600); for (let kk = 0; kk < 4; kk++) cbShape(cbP.rr(160 + kk * 220, 520, 160, 400, 4), '#1a2220', { flat: true, shade: 0, lw: 3 }); ctx.restore();
    const jump = PT(p) > 0.5; cbText(jump ? '00:00:00' : '23:58:59', 540, 470, 64, { color: jump ? '#ff6a6a' : '#9affb0', stroke: 0 });
    cbShape(cbP.rr(80, 1100, 920, 40, 20), '#2a2e34', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(80, 1100, 920 * 0.62, 40, 20), '#3fa0ff', { flat: true, shade: 0, lw: 0, line: false });
    if (jump) { cbShape(cbP.rr(80 + 920 * 0.6, 1080, 60, 80, 8), '#e0303a', { flat: true, shade: 0, lw: 4 }); stamp('FALTA 1 MINUTO', 540, 1300, 66, PT(p), 0.5); flashOver(PT(p), 0.5, 0.15, 0.5); } }
});
// ---------------------------------------------------------------- «E quem é o ministro da Justiça | dos Estados Unidos nessa noite?»
scene('ministro', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { setDOJ(lt); hum(540, G, 1.04, P2(BARR_W, { arms: ['hip', 'hip'], eyes: 'open', mouth: 'flat', look: 0, focus: 'wbarr' }));
    fx(() => { ctx.save(); ctx.fillStyle = 'rgba(10,10,16,0.92)'; ctx.beginPath(); ctx.ellipse(540, 560, 150, 200, 0, 0, TAU); ctx.fill(); cbText('?', 540, 620, 180, { color: '#ffd23f', stroke: 10 }); ctx.restore(); });
    epCard('MINISTRO DA JUSTIÇA', 540, 1120, 50, k, '#ffd23f'); }
  else { s5Grad(['#0b1030', '#1a1e48']); s5Stars(50, 0.8); s5Moon(860, 260, 70); cbLine([[540, 1300], [540, 420]], { w: 12, c: '#8a8a90' }); ctx.save(); ctx.translate(640, 480); ctx.rotate(Math.sin(lt * 2) * 0.05); cbFlagUS(0, 0, 1.4); ctx.restore(); s5Ground(1300, '#1a2030', '#141820', {});
    epCard('NESSA NOITE?', 540, 1120, 60, k, '#1b1b20', '#ffd23f'); }
});
// ---------------------------------------------------------------- «William Barr. | O filho do Donald Barr… | o diretor daquela escola onde tudo começou»
scene('williambarr', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { setDOJ(lt); hum(540, G, 1.04, P2(BARR_W, { arms: ['hip', 'point'], eyes: 'open', mouth: 'flat', look: 0 })); flashPop(PT(p), 0); fx(() => nameCard('WILLIAM BARR', 540, 420, 0.9, k, { rot: -0.03 })); }
  else if (P === 1) { lRoom('#2a2230', '#1e1824', { pattern: 'panel' });
    hum(300, G, 1.0, P2(BARR_W, { arms: ['hip', 'point'], eyes: 'open', mouth: 'flat', look: 0.5 }));
    const u = EZ.o3(clamp(PT(p) / 0.5)); ctx.save(); ctx.translate(lerp(1400, 800, u), 700); ctx.rotate(0.04); lPic(-150, -180, 300, 360, (x, y, w, h) => { s5Grad(['#4a3a2a', '#2a1e16'], y, y + h); hum(x + w / 2, y + h + 250, 0.55, P2(BARR_D, { arms: ['hip', 'hip'], eyes: 'open', mouth: 'flat', focus: null })); }, '#c8a040'); cbText('DONALD BARR', 0, 240, 36, { color: '#ffd23f', stroke: 6 }); ctx.restore();
    if (u > 0.9) { ctx.save(); ctx.lineWidth = 6; ctx.strokeStyle = '#e0303a'; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(400, 620); ctx.quadraticCurveTo(560, 520, 660, 600); ctx.stroke(); ctx.restore(); }
    epCard('PAI E FILHO', 540, 1120, 58, k, '#ffd23f');
  } else {   // flashback: the elite school hall from the start, young Epstein at the board, old-film tint
    setSchool60(lt, () => cbChalk(540, 470, 800, 300, ['a² + b² = c²'], {})); hum(540, G, 1.0, P2(EP_YOUNG, { arms: ['hip', 'up'], eyes: 'open', mouth: 'smirk', look: -0.5 }));
    fx(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(160,130,90,0.65)'; ctx.fillRect(0, 0, W, H); ctx.restore(); });
    epCard('ONDE TUDO COMEÇOU', 540, 1120, 54, k, '#ffd23f'); }
  epGrade('#506080', 0.15, 0.55);
});
// ---------------------------------------------------------------- «Você morre sem ir a julgamento. | Mas os seus segredos não morrem com você.»
scene('julgamento', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { setCourtE(lt); cbShape(cbP.rr(420, 1000, 240, 260, 20), '#5a3a26', { bb: [1000, 1260], shade: 8 }); cbShape(cbP.rr(400, 1180, 280, 70, 12), '#6a4430', { bb: [1180, 1250], shade: 5 }); epPool(540, 1320, 360, 90, 'rgba(255,230,180,0.45)');
    stamp('SEM JULGAMENTO', 540, 640, 58, PT(p), 0.3); focusAt(540, 960, 1, 'FIX'); }
  else {   // a locked file cabinet bursts open: folders fly out
    lRoom('#2a2a30', '#1e1e24', { pattern: 'panel' }); cbShape(cbP.rr(330, 560, 420, 680, 10), '#6a7078', { bb: [560, 1240], shade: 8, lw: 6 }); for (let i = 0; i < 3; i++) cbShape(cbP.rr(360, 590 + i * 210, 360, 180, 6), '#7a8088', { bb: [590 + i * 210, 770 + i * 210], shade: 5 });
    for (let i = 0; i < 14; i++) { const R = RNG('sec' + i), u = clamp((PT(p) - i * 0.04) / 0.8); ctx.save(); ctx.translate(lerp(540, R.r(-100, 1180), u), lerp(700, R.r(200, 1300), EZ.o3(u))); ctx.rotate(R.r(-1, 1) * u); cbShape(cbP.rr(-70, -46, 140, 92, 4), '#d9b57a', { bb: [-46, 46], shade: 3, lw: 3 }); ctx.restore(); }
    epCard('OS SEGREDOS', 540, 420, 64, k, '#ffd23f'); }
  epGrade('#a07040', 0.12, 0.6);
});
// ---------------------------------------------------------------- «A sua parceira, Ghislaine Maxwell, | pega vinte anos de prisão | por recrutar meninas pra você»
scene('maxwell', { z1: 1.0, z2: 1.3, ty: 920, closeKey: 'max' }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) {   // her arrest: agents walk her out, handcuffs
    s5Grad(['#4a5a7a', '#8a9ab8']); lSkyline(1100, '#3a4458', '#ffe8b0', 'mx', 600); s5Ground(1240, '#7a8088', '#5a6068', {}); cbCar(1000, G + 80, 1.0, lt, { color: '#141418' });
    hum(540, G, 1.02, P2(MAXWELL, { arms: ['down', 'down'], eyes: 'open', mouth: 'flat', look: 0, walk: 0.8 })); hum(320, G, 0.98, P2(AGENT_F(0), { arms: ['point', 'hip'], eyes: 'open', mouth: 'flat', look: 0.4, focus: null, walk: 0.8 }));
    fx(() => nameCard('GHISLAINE MAXWELL', 540, 420, 0.8, k, { rot: -0.03 }));
  } else if (P === 1) { setCourtE(lt); hum(540, G, 1.02, P2(MAXWELL, { arms: ['down', 'down'], eyes: 'open', mouth: 'frown', look: 0, brows: 0.6 }));
    hum(1000, G - 40, 0.92, P2(JUDGE_E, { arms: ['hold', 'hip'], eyes: 'open', mouth: 'flat', look: -0.6, flip: true, hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 20); ctx.rotate(PT(p) > 0.3 && PT(p) < 0.5 ? 0.8 : -0.3); cbShape(cbP.rr(-14, -80, 28, 90, 6), '#6a4430', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.rr(-40, -110, 80, 40, 10), '#6a4430', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } }));
    flashOver(PT(p), 0.35, 0.12, 0.4); epBig('20 ANOS', 540, 420, 110, k, '#e0303a', 'DE PRISÃO');
  } else { setPrisonBlock(lt, {}); hum(540, G, 1.0, P2({ ...MAXWELL, cloth: { type: 'tunic', color: '#7a8a6a', belt: false }, pants: '#7a8a6a' }, { arms: ['hold', 'hold'], eyes: 'open', mouth: 'flat', look: 0, hold: (hx, hy) => cbLine([[hx, hy - 200], [hx, hy + 100]], { w: 14, c: '#9aa4a8' }) }));
    epCard('RECRUTAVA MENINAS', 540, 1120, 52, k, '#e0303a', '#ffffff'); }
});
// ---------------------------------------------------------------- «O JPMorgan, | o banco do seu dinheiro, | paga duzentos e noventa milhões de dólares às vítimas»
function epBank(lt) { setWallSt(lt); ctx.save(); ctx.translate(540, 1240); ctx.scale(1.5, 1.5); ctx.translate(0, -1240); cbShape(cbP.rr(-300, 640, 600, 600, 6), '#2a3a4a', { bb: [640, 1240], shade: 8 }); cbShape(cbP.rr(-320, 600, 640, 90, 6), '#1a2a3a', { flat: true, shade: 0, lw: 5 }); cbText('JPMORGAN', 0, 664, 54, { color: '#e8e0c8', stroke: 0 }); cbShape(cbP.rr(-80, 980, 160, 260, 6), '#141c24', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
scene('jpmorgan', { fixed: true }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { epBank(lt); epCard('O MAIOR BANCO DOS EUA', 540, 300, 48, k, '#ffd23f'); }
  else if (P === 1) {   // a vault drawer labelled EPSTEIN, full of cash
    lRoom('#3a3e48', '#2a2e34', { pattern: 'panel' }); for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) cbShape(cbP.rr(-40 + c * 230, 260 + r * 200, 200, 170, 10), '#b8a070', { bb: [260 + r * 200, 430 + r * 200], shade: 5, lw: 4 });
    const u = EZ.o3(clamp(PT(p) / 0.5)); ctx.save(); ctx.translate(420, 660 + u * 120); cbShape(cbP.rr(-120, -90, 240, 200, 10), '#d8b878', { bb: [-90, 110], shade: 6, lw: 5 }); cbText('EPSTEIN', 0, -30, 34, { color: '#3a2a1a', stroke: 0 }); cbMoneyStack(0, 100, 0.7, 4, 1); ctx.restore();
    epCard('A SUA CONTA', 540, 1180, 56, k, '#ffd23f');
  } else if (P === 2) { epBank(lt); const v = Math.floor(290 * EZ.o3(clamp(PT(p) / 1.2))); for (let i = 0; i < 18; i++) { const R = RNG('jp' + i), u = mod(PT(p) * 0.9 + R.r(0, 1), 1); cbBill(lerp(540, R.r(-100, 1180), u), lerp(1100, R.r(1300, 1500), u) - Math.sin(u * Math.PI) * 500, 0.6, u * 6 + i); }
    fx(() => { ctx.save(); ctx.translate(540, 360); cbShape(cbP.rr(-360, -90, 720, 180, 24), '#1b2430', { bb: [-90, 90], shade: 6, lw: 7 }); cbText('US$ ' + v + ' MILHÕES', 0, 30, 72, { color: '#3fe06a', stroke: 0 }); ctx.restore(); }); }
  if (P === 3) { lRoom('#e8eef4', '#a8b0b8', { pattern: 'tiles' }); const kk = EZ.back(clamp(PT(p) / 0.4)); ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.04); ctx.scale(kk * 1.3, kk * 1.3); cbShape(cbP.rr(-380, -170, 760, 340, 12), '#e8f4e0', { bb: [-170, 170], shade: 6, lw: 6 }); cbText('JPMORGAN', -220, -110, 30, { color: '#2a3a4a', stroke: 0 }); cbText('PAGUE A: AS VÍTIMAS', 0, -20, 40, { color: '#1b1b20', stroke: 0 }); cbText('US$ 290.000.000', 0, 70, 58, { color: '#2a6a2a', stroke: 0 }); ctx.restore(); focusAt(540, 960, 1, 'FIX'); }
});
// ---------------------------------------------------------------- «O príncipe Andrew faz um acordo milionário com a Virginia… | e o rei Charles, o próprio irmão, | tira dele o título de príncipe»
const CHARLES = { ...ANDREW, hair: { style: 'bald', color: '#c8c4bc' }, cloth: { type: 'robe', color: '#8a1a2a', belt: false }, key: 'charles', focus: 'charles' };
scene('andrewtitulo', { z1: 1.0, z2: 1.3, ty: 920, closeKey: 'andrew' }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) {   // Andrew signs a settlement; a briefcase of money slides across the table
    lRoom('#3a2430', '#2a1820', { pattern: 'panel' }); cbShape(cbP.rr(140, 1060, 800, 60, 8), '#5a3a24', { bb: [1060, 1120], shade: 5 });
    hum(330, G, 1.0, P2(ANDREW, { arms: ['hip', 'hold'], eyes: 'open', mouth: 'flat', look: 0.5, hat: 'crown', hold: holdPen(lt) })); const u = EZ.o3(clamp(PT(p) / 0.8)); ctx.save(); ctx.translate(lerp(380, 760, u), 1010); cbShape(cbP.rr(-90, -60, 180, 120, 10), '#3a2418', { bb: [-60, 60], shade: 5 }); ctx.restore(); cbMoneyStack(lerp(380, 760, u), 980, 0.6, 3, 1);
    epCard('ACORDO MILIONÁRIO', 540, 420, 52, k, '#ffd23f');
  } else if (P === 1) { lRoom('#2a2420', '#1e1814', { pattern: 'panel' }); ctx.save(); ctx.translate(540, 880); ctx.rotate(-0.03); ctx.scale(1.2, 1.2); cbShape(cbP.rr(-300, -380, 600, 760, 8), '#fbf6ea', { bb: [-380, 380], shade: 5, lw: 6 }); cbText('PROCESSO', 0, -300, 50, { color: '#1b1b20', stroke: 0 }); cbText('VIRGINIA', 0, -200, 54, { color: '#c8203a', stroke: 0 }); cbText('×', 0, -130, 50, { color: '#1b1b20', stroke: 0 }); cbText('PRÍNCIPE ANDREW', 0, -60, 44, { color: '#2a3a7a', stroke: 0 }); for (let i = 0; i < 4; i++) cbLine([[-230, 40 + i * 60], [230, 40 + i * 60]], { w: 5, c: '#c8c0b0' }); ctx.restore(); stamp('ACORDO', 640, 1180, 70, PT(p), 0.3); focusAt(540, 960, 1, 'FIX'); }
  else if (P === 2) { setPalace(lt); const w = pin(p, 0.9); hum(lerp(1300, 760, w), G, 1.04, P2(CHARLES, { arms: ['hip', 'point'], eyes: 'open', mouth: 'flat', look: -0.6, flip: true, hat: 'crown', walk: w < 1 ? 1 : 0 }));
    hum(330, G, 1.0, P2(ANDREW, { arms: ['hip', 'hip'], eyes: 'wide', mouth: 'o', look: 0.5, hat: 'crown' })); fx(() => nameCard('REI CHARLES', 760, 460, 0.75, k, { rot: 0.04 }));
  } else { setPalace(lt); const off = clamp(PT(p) / 0.7);
    hum(400, G, 1.0, P2(ANDREW, { arms: ['up', 'up'], eyes: 'wide', mouth: 'o', look: 0.5 })); ctx.save(); ctx.translate(lerp(400, 820, EZ.io(off)), lerp(530, 620, off) - Math.sin(off * Math.PI) * 140); ctx.rotate(off * 0.5); svHat('crown', 0, 0, 60, {}); ctx.restore();
    hum(820, G, 1.02, P2(CHARLES, { arms: ['hold', 'hip'], eyes: 'open', mouth: 'flat', look: -0.6, flip: true, hat: 'crown' })); epRed('SEM TÍTULO', 540, 1120, 64, PT(p), 0.5); }
});
// ---------------------------------------------------------------- «Mas a Virginia não chega a ver isso.» — an adult woman by a rainy window
scene('naove', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const tV = cue(p, 'Virginia'), tN = cue(p, 'chega');
  lRoom('#4a4a5a', '#3a3440', { pattern: 'stripes' }); epWindow(300, 220, 480, 560, skyNight, { ang: 0, light: 'rgba(180,200,255,0.2)' });
  fx(() => { ctx.save(); ctx.globalAlpha = 0.6; for (let i = 0; i < 20; i++) { const R = RNG('wr' + i), y = mod(lt * 200 + R.r(0, 560), 560); cbLine([[300 + R.r(0, 480), 220 + y], [300 + R.r(0, 480), 240 + y]], { w: 3, c: '#c8d8ff' }); } ctx.restore(); });
  hum(540, G, 1.02, P2(VIRGINIA, { arms: ['down', 'down'], eyes: 'closed', mouth: 'flat', look: 0, focus: 'vir' }));
  if (lt > tV) fx(() => nameCard('VIRGINIA', 540, 420, 0.7, inK(lt, tV, 0.3), { rot: -0.03 })); if (lt > tN) epLabel('NÃO CHEGA A VER', 540, 1120, 52, lt, tN, 0.04);
  epGrade('#4050a0', 0.22, 0.6);
});
// ---------------------------------------------------------------- «Ela passa a vida lutando pra ser ouvida… | e morre em dois mil e vinte e cinco, | com quarenta e um anos»
scene('luta', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { setPress(lt); lectern(540, 1); hum(540, G - 60, 1.0, P2(VIRGINIA, { arms: ['point', 'hip'], eyes: 'open', mouth: 'shout', look: 0, brows: 0.5 }));
    for (let i = 0; i < 6; i++) if (mod(lt * 2.6 + i * 0.31, 1) < 0.1) fx(() => cbGlow([80, 1000, 150, 940, 60, 1020][i], [400, 460, 1200, 1150, 800, 900][i], 160, '#ffffff', 0.9));
    epCard('PRA SER OUVIDA', 540, 1120, 52, k, '#ffd23f'); }
  else { s5Grad(['#0e0a14', '#1a1220']); cbFlame(540, 960, 1.6, 1, Math.sin(lt * 3) * 0.15, 1); cbShape(cbP.rr(490, 960, 100, 220, 10), '#f4eede', { bb: [960, 1180], shade: 5 }); cbGlow(540, 900, 420, '#ffb040', 0.45);
    if (P === 1) epBig('2025', 540, 520, 120, k, '#ffffff'); else epBig('41', 540, 520, 140, k, '#ffd23f', 'ANOS'); focusAt(540, 960, 1, 'FIX'); }
  epGrade('#6050a0', 0.12, 0.55);
});
// ---------------------------------------------------------------- «Antes, deixa um pedido: | se eu morrer, publiquem | o meu livro mesmo assim»
scene('pedido', { z1: 1.0, z2: 1.35, ty: 930 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { lRoom('#3a2e28', '#2a2018', { pattern: 'panel' }); cbLamp(760, 220); cbShape(cbP.rr(380, 1060, 760, 60, 8), '#5a3a24', { bb: [1060, 1120], shade: 5 });
    hum(420, G, 1.0, P2(VIRGINIA, { arms: ['hip', 'hold'], eyes: 'open', mouth: 'flat', look: 0.6, hold: holdPen(lt) })); epCard('UM PEDIDO', 540, 420, 64, k, '#ffd23f'); }
  else { lRoom('#3a2e28', '#2a2018', { pattern: 'panel' }); cbTable(1250, -300, 1400, '#6a4a30'); cbLamp(540, 200);
    ctx.save(); ctx.translate(540, 880); ctx.rotate(-0.03); cbShape(cbP.rr(-320, -380, 640, 760, 8), '#fbf6ea', { bb: [-380, 380], shade: 5, lw: 6 });
    const lines = P === 1 ? ['Se eu morrer,', 'publiquem'] : ['o meu livro', 'mesmo assim.'];
    lines.forEach((s, i) => { const kk = clamp((PT(p) - i * 0.45) / 0.4); if (kk > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-300, -200 + i * 160 - 70, 600 * kk, 130); ctx.clip(); cbText(s, 0, -160 + i * 160, 72, { color: '#2a3a7a', stroke: 0 }); ctx.restore(); } });
    if (P === 2) cbText('— V.', 200, 300, 48, { color: '#2a3a7a', stroke: 0 }); ctx.restore(); focusAt(540, 960, 1, 'FIX'); }
  epGrade('#ff9050', 0.15, 0.6);
});
// ---------------------------------------------------------------- «Seis meses depois, ele sai. | O título? A garota de ninguém.»
scene('livro', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) {   // a printing press: copies roll out
    lRoom('#4a4a52', '#3a3a40', { pattern: 'brick' }); cbShape(cbP.rr(140, 760, 800, 480, 14), '#5a6068', { bb: [760, 1240], shade: 8 });
    for (let i = 0; i < 6; i++) { const u = mod(PT(p) * 0.8 + i / 6, 1); ctx.save(); ctx.translate(lerp(200, 900, u), 740); cbShape(cbP.rr(-60, -80, 120, 80, 4), '#2a3a5a', { bb: [-80, 0], shade: 4, lw: 3 }); ctx.restore(); }
    epBig('6 MESES', 540, 420, 100, k, '#e0403a', 'DEPOIS');
  } else { setBookstore(lt); const kk = EZ.back(clamp(PT(p) / 0.5)); ctx.save(); ctx.translate(540, 820); ctx.scale(kk * 1.1 + 0.001, 1.1);
    cbShape(cbP.rr(-220, -320, 440, 640, 10), '#f4efe6', { bb: [-320, 320], shade: 8, lw: 7 }); cbShape(cbP.rr(-220, -320, 440, 220, [10, 10, 0, 0]), '#2a3a5a', { flat: true, shade: 0, lw: 7 });
    if (lt > cue(p, 'garota') - 0.1) { cbText('A GAROTA', 0, -10, 62, { color: '#1b1b20', stroke: 0 }); cbText('DE NINGUÉM', 0, 70, 62, { color: '#c8203a', stroke: 0 }); }
    cbText('VIRGINIA ROBERTS GIUFFRE', 0, 240, 26, { color: '#5a5a60', stroke: 0 }); ctx.restore(); focusAt(540, 960, 1, 'FIX'); }
});
// ---------------------------------------------------------------- «E o Congresso vota pra abrir os seus arquivos: | quatrocentos e vinte e sete votos a um»
scene('congresso', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { setCapitol(lt); for (let i = 0; i < 5; i++) hum(100 + i * 220, G + 60, 0.8, P2(LAWYER(i), { arms: PT(p) > 0.8 + i * 0.1 ? ['up', 'hip'] : ['hip', 'hip'], eyes: 'open', mouth: 'flat', look: 0, focus: i === 2 ? 'vote' : null })); epCard('O CONGRESSO VOTA', 540, 400, 56, k, '#ffd23f'); }
  else if (P === 1) { lRoom('#3a3e48', '#2a2e34', { pattern: 'panel' }); for (let i = 0; i < 6; i++) cbShape(cbP.rr(80 + (i % 3) * 320, 760 + Math.floor(i / 3) * 240, 280, 220, 8), '#c8aa7a', { bb: [760, 1240], shade: 5, lw: 4 }); cbText('ARQUIVOS EPSTEIN', 540, 700, 54, { color: '#ffd23f', stroke: 8 });
    const o = clamp(PT(p) / 0.6); ctx.save(); ctx.translate(540, 520); cbShape(cbP.rr(-70, -50, 140, 110, 14), '#d8b040', { bb: [-50, 60], shade: 6, lw: 5 }); ctx.lineWidth = 18; ctx.strokeStyle = '#8a8e98'; ctx.beginPath(); ctx.arc(0, -50 - o * 50, 50, Math.PI, 0); ctx.stroke(); ctx.restore(); epCard('ABRIR OS ARQUIVOS', 540, 300, 54, k, '#ffd23f'); focusAt(540, 960, 1, 'FIX'); }
  else { lRoom('#3a2a24', '#2a1c16', { pattern: 'panel' }); cbGlow(540, 600, 700, '#ffe0a0', 0.2);
    ctx.save(); ctx.translate(540, 760); cbShape(cbP.rr(-440, -300, 880, 600, 20), '#14181e', { bb: [-300, 300], shade: 6, lw: 8 }); cbText('ARQUIVOS EPSTEIN', 0, -200, 46, { color: '#ffd23f', stroke: 0 });
    const yes = Math.floor(427 * EZ.o3(clamp(PT(p) / 1.0))); cbText('SIM', -200, -60, 50, { color: '#3fe06a', stroke: 0 }); cbText(String(yes), -200, 110, 150, { color: '#3fe06a', stroke: 0 });
    cbText('NÃO', 220, -60, 50, { color: '#ff5a5a', stroke: 0 }); cbText(lt > cue(p, 'um') ? '1' : '0', 220, 110, 150, { color: '#ff5a5a', stroke: 0 }); ctx.restore();
    if (lt > cue(p, 'um')) cbConfetti('vote', 30); focusAt(540, 960, 1, 'FIX'); }
});
// ---------------------------------------------------------------- «Saem mais de três milhões de páginas… | e a cada página, cai mais alguém»
scene('paginas', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P < 2) { setDOJ(lt); for (let i = 0; i < 40; i++) { const R = RNG('pg' + i), u = mod(lt * 0.5 + R.r(0, 1), 1); ctx.save(); ctx.translate(lerp(540, R.r(-200, 1280), u), lerp(900, R.r(1200, 1500), u) - Math.sin(u * Math.PI) * R.r(200, 600)); ctx.rotate(u * R.r(-6, 6)); cbShape(cbP.rr(-50, -66, 100, 132, 3), '#f8f6ee', { bb: [-66, 66], shade: 2, lw: 3 }); ctx.restore(); }
    if (P === 1) epBig('3.000.000', 540, 420, 90, k, '#e0403a', 'DE PÁGINAS'); else epCard('SAEM DOS ARQUIVOS', 540, 420, 54, k, '#ffd23f'); }
  else { lRoom('#2a2a34', '#1e1e26', { pattern: 'stripes' }); for (let i = 0; i < 5; i++) { const f = clamp((PT(p) - i * 0.2) / 0.4); ctx.save(); ctx.translate(80 + i * 230, G + 80); ctx.rotate(f * 1.35); hum(0, 0, 0.75, P2(RICHGUEST(i), { arms: ['up', 'up'], eyes: f > 0 ? 'wide' : 'open', mouth: f > 0 ? 'o' : 'flat', focus: i === 2 ? 'dom' : null, noShadow: true })); ctx.restore(); }
    epRed('CAI MAIS ALGUÉM', 540, 420, 60, PT(p), 0.1); }
});
// ---------------------------------------------------------------- «O menino que tocava piano no Brooklyn… | construiu uma vida inteira | pra que ninguém fizesse perguntas»
scene('menino', { z1: 1.0, z2: 1.35, ty: 940 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { setPianoRoom(lt); epPiano(700, G - 60, 0.95, lt, 1); hum(560, G - 20, 0.86, P2(EP_KID, { arms: ['hold', 'hold'], eyes: 'closed', mouth: 'smile', look: 0.5 })); cbShape(cbP.rr(430, G - 160, 240, 60, 10), '#5a3420', { bb: [G - 160, G - 100], shade: 4 });
    fx(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(160,130,90,0.6)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }); cbNotes(760, 640, lt, 6, '#ffd23f'); }
  else if (P === 1) {   // he lays golden bricks into a high wall around himself
    s5Grad(['#2a2430', '#1a1620']); s5Ground(1240, '#3a3440', '#2a2430', {}); const n = Math.min(24, Math.floor(PT(p) * 14));
    for (let i = 0; i < n; i++) cbShape(cbP.rr(60 + (i % 6) * 160 + (Math.floor(i / 6) % 2) * 80, 1160 - Math.floor(i / 6) * 90, 150, 80, 6), '#d8b040', { bb: [0, 2000], shade: 6, lw: 4 });
    hum(540, G - Math.floor(n / 6) * 90 - 20, 0.9, P2(EP, { arms: ['hold', 'hip'], eyes: 'open', mouth: 'smirk', look: 0.3, hold: (hx, hy) => cbShape(cbP.rr(hx - 60, hy - 30, 120, 60, 6), '#d8b040', { flat: true, shade: 0, lw: 3 }) })); epCard('UMA VIDA INTEIRA', 540, 380, 56, k, '#ffd23f');
  } else { s5Grad(['#1a1620', '#2a2430']); for (let i = 0; i < 4; i++) { const kk = inK(PT(p), i * 0.12, 0.25); fx(() => { ctx.save(); ctx.translate(200 + i * 220, 560 - (i % 2) * 80); ctx.scale(kk, kk); cbText('?', 0, 0, 120, { color: '#ffffff', stroke: 8 }); cbLine([[-70, -80], [70, 50]], { w: 14, c: '#e0303a' }); ctx.restore(); }); }
    hum(540, G, 1.02, P2(EP, { arms: ['cross', 'cross'], eyes: 'open', mouth: 'smirk', look: 0 })); epCard('NINGUÉM PERGUNTA', 540, 1120, 54, k, '#1b1b20', '#ffd23f'); }
  epGrade('#a08060', 0.25, 0.6);
});
// ---------------------------------------------------------------- «Mas as meninas que ninguém quis ouvir… | hoje são ouvidas | pelo mundo inteiro» — grown women together at sunrise
const WOMEN = (i) => ({ ...VIRGINIA, hair: { style: 'long', color: ['#c89a5a', '#3a2216', '#7a4a2a', '#1b120c', '#d8b070'][i] }, skin: ['#f3d2b6', '#c98a5e', '#f0c9a8', '#7a4a30', '#e2ad85'][i], cloth: { type: 'tunic', color: ['#e8e0d4', '#7a9cc0', '#c87a6a', '#6a8a6a', '#a87ac0'][i], belt: false }, key: 'w' + i });
scene('meninas', { z1: 1.0, z2: 1.25, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { s5Grad(['#0e0a14', '#1a1424']); epShaft(540, -300, 300, 2000, 0, 'rgba(255,240,220,0.12)');
    for (let i = 0; i < 5; i++) hum(120 + i * 210, G + (i % 2) * 40, 0.86, P2(WOMEN(i), { arms: ['down', 'down'], eyes: 'open', mouth: 'flat', look: 0, focus: i === 2 ? 'w' : null, tint: ['#101020', 0.55] }));
    epCard('NINGUÉM QUIS OUVIR', 540, 420, 52, k, '#1b1b20', '#ffffff'); }
  else if (P === 1) { setSunrise(lt); for (let i = 0; i < 5; i++) hum(120 + i * 210, G + (i % 2) * 40, 0.86, P2(WOMEN(i), { arms: ['up', 'hip'], eyes: 'happy', mouth: 'smile', look: 0, focus: i === 2 ? 'w' : null, hold: i === 2 ? (hx, hy) => lMic(hx, hy, 0.8, -0.4) : null }));
    for (let i = 0; i < 3; i++) { const u = mod(PT(p) * 0.8 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.lineWidth = 8; ctx.strokeStyle = '#ffffff'; ctx.beginPath(); ctx.arc(540, 700, 120 + u * 600, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.restore(); }
    epCard('HOJE SÃO OUVIDAS', 540, 420, 56, k, '#ffd23f'); }
  else { s5Grad(['#0e1230', '#2a3a6a', '#e8a07a']); s5Stars(40, 0.6); cbGlobe(540, 900, 380, lt * 20, 10, {}); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + lt * 0.3; cbGlow(540 + Math.cos(a) * 300, 900 + Math.sin(a) * 300, 40, '#ffe8a0', 0.8); }
    epCard('O MUNDO INTEIRO', 540, 1400, 60, k, '#ffd23f'); focusAt(540, 960, 1, 'FIX'); }
});
