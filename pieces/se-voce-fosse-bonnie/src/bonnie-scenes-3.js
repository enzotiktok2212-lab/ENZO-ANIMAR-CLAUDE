// =====================================================================
//  SCENES «Se você fosse… Bonnie Blue» — v2 (user notes: a new illustration every ≤1.5 s, 5 shots in the hook,
//  NO flat backgrounds: every panel stands in a real place — a photo studio, a penthouse, a theatre stage, a gym,
//  the Gold Coast beach, an airport, a dressing room, a street, a cell, a court). Overrides the scenes of
//  bonnie-scenes-1/2 (their helpers are reused). seq(name, cam, [panel functions]) — one function per panel.
// =====================================================================
function seq(name, cam, panels) { scene(name, cam, (p, lt) => panels[Math.min(p.panel, panels.length - 1)](p, lt, pk(p, 0.3))); }
const FIXP = () => focusAt(540, 960, 1, 'FIX');

// ---------------------------------------------------------------- the places
function envStudio(lt, c = '#2f63d8') {   // a photo studio: grey walls, a paper backdrop rolled down, two softboxes on stands
  lRoom('#5a5f6a', '#3a3e46', { pattern: 'panel', fy: 1330, boards: false });
  cbShape(cbP.smooth([[60, -900], [1020, -900], [1020, 1180], [1060, 1360], [1200, 1500], [-120, 1500], [20, 1360], [60, 1180]]), c, { bb: [-900, 1500], shade: 10, lw: 6 });
  cbGlow(540, 700, 640, cbTone(c, 0.45), 0.45);
  for (const sd of [-1, 1]) { const x = 540 + sd * 560; cbLine([[x, 520], [x, 1420]], { w: 12, c: '#2a2e34' }); for (const a of [-0.5, 0, 0.5]) cbLine([[x, 1420], [x + a * 160, 1500]], { w: 10, c: '#2a2e34' });
    ctx.save(); ctx.translate(x, 420); ctx.rotate(-sd * 0.35); cbShape(cbP.rr(-130, -110, 260, 220, 18), '#1f2228', { bb: [-110, 110], shade: 6, lw: 6 }); cbShape(cbP.rr(-110, -90, 220, 180, 12), '#fffbe8', { flat: true, shade: 0, lw: 4 }); ctx.restore(); cbGlow(x - sd * 60, 460, 260, '#fffbe8', 0.35); }
  if (mod(lt * 1.4, 1) < 0.07) fx(() => { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fillRect(0, 0, W, H); ctx.restore(); });
}
function envPenthouse(lt) {   // a luxury penthouse at night: floor-to-ceiling windows on the city, a gold lamp, a white sofa
  lRoom('#2a2438', '#4a3a3a', { pattern: 'panel', fy: 1260 });
  for (let i = 0; i < 3; i++) epWindow(-260 + i * 520, -260, 460, 1100, (x, y, w, h) => { skyNight(x, y, w, h); lSkyline(y + h, '#141a30', '#ffd27a', 'ph' + i, 600); }, { light: 'rgba(120,150,255,0.12)' });
  cbShape(cbP.rr(-300, 1080, 620, 200, 50), '#f2eee6', { bb: [1080, 1280], shade: 10 }); cbShape(cbP.rr(-320, 980, 660, 130, 50), '#fbf8f2', { bb: [980, 1110], shade: 8 });
  cbLine([[1180, 1260], [1180, 700]], { w: 10, c: '#c9a03a' }); cbShape(cbP.poly([[1080, 700], [1280, 700], [1230, 560], [1130, 560]]), '#f2d27a', { bb: [560, 700], shade: 6 }); cbGlow(1180, 640, 300, '#ffe08a', 0.5);
}
function envStage(lt, c = '#b8202e') {   // a theatre stage: red curtains, footlights, two spots
  s5Grad(['#120a14', '#1e1020', '#2a1428']); for (let i = 0; i < 14; i++) { const x = -560 + i * 170; cbShape(cbP.smooth([[x, -900], [x + 170, -900], [x + 160, 1240], [x + 10, 1240]]), i % 2 ? cbTone(c, -0.12) : c, { bb: [-900, 1240], shade: 6, lw: 3 }); }
  for (const sd of [-1, 1]) cbShape(cbP.smooth([[540 + sd * 1100, -900], [540 + sd * 460, -900], [540 + sd * 520, 300], [540 + sd * 700, 1240], [540 + sd * 1100, 1240]]), cbTone(c, -0.05), { bb: [-900, 1240], shade: 10 });
  cbShape(cbP.rr(-600, -900, 2300, 220, 0), cbTone(c, -0.2), { flat: true, shade: 0, lw: 5 });
  lRoomFloor('#8a5a32', 1240); for (let i = 0; i < 9; i++) cbGlow(-120 + i * 170, 1250, 70, '#ffe08a', 0.7);
  cbSpot(300, -300, 0.5); cbSpot(780, -300, 0.5);
}
function envBeach(lt) {   // the Gold Coast: high-rises on the beach, palms, the sea
  s5Grad(['#5fc0f0', '#9fdcf8', '#d8f2fc'], -900, 900); s5Sun(880, 160, 90, lt); s5Clouds(lt, 200, 3, 0.8);
  lSkyline(900, '#8fa8c8', '#ffffff', 'gc', 760);
  const sea = ctx.createLinearGradient(0, 880, 0, 1120); sea.addColorStop(0, '#2aa8c8'); sea.addColorStop(1, '#5fd0e0'); ctx.fillStyle = sea; ctx.fillRect(-600, 880, 2400, 260);
  for (let k = 0; k < 4; k++) cbLine([[-600, 940 + k * 50 + Math.sin(lt * 2 + k) * 6], [1700, 940 + k * 50 + Math.sin(lt * 2 + k) * 6]], { w: 5, c: 'rgba(255,255,255,0.6)' });
  s5Ground(1120, '#f4e2b4', '#e8cf94', {}); lPalm(-60, 1240, 1.1, lt); lPalm(1140, 1240, 1.2, lt);
}
function envAirport(lt) {   // a departure lounge: a huge window on the runway, a plane taking off, a departures board, seats
  lRoom('#dfe6ee', '#9aa4b0', { pattern: 'panel', fy: 1250, boards: false });
  epWindow(-300, -300, 1680, 1000, (x, y, w, h) => { s5Grad(['#7fc4f0', '#cfeaf8'], y, y + h); s5Ground(y + h - 120, '#8a9098', '#6a7078', {}); const u = mod(lt * 0.25, 1); cbPlane(lerp(-200, 1300, u), lerp(y + h - 150, y + 120, u), 1.2, -0.25); }, { light: 'rgba(255,255,255,0.2)' });
  cbShape(cbP.rr(80, 760, 440, 200, 12), '#1b1d24', { bb: [760, 960], shade: 6, lw: 6 }); for (let k = 0; k < 4; k++) cbText(['SYDNEY  ✈ 09:40', 'FIJI    ✈ 11:15', 'LONDON  ✈ 13:05', 'BALI    ✈ 16:30'][k], 300, 810 + k * 42, 26, { color: '#ffd23f', stroke: 0 });
  for (let i = 0; i < 4; i++) { cbShape(cbP.rr(600 + i * 120, 1140, 100, 110, 16), '#3a6ab8', { bb: [1140, 1250], shade: 6 }); }
}
function envSydney(lt) {   // Sydney harbour: the opera house sails, the bridge, a kangaroo road sign
  s5Grad(['#ff9a6a', '#ffc08a', '#ffe0b0'], -900, 900); s5Sun(300, 380, 110, lt, '#ffe08a');
  const sea = ctx.createLinearGradient(0, 900, 0, 1200); sea.addColorStop(0, '#2a7ab8'); sea.addColorStop(1, '#5aa8d8'); ctx.fillStyle = sea; ctx.fillRect(-600, 900, 2400, 400);
  ctx.save(); ctx.lineWidth = 16; ctx.strokeStyle = '#4a4f58'; ctx.beginPath(); ctx.arc(1100, 1200, 520, Math.PI * 1.08, Math.PI * 1.6); ctx.stroke(); ctx.restore();
  for (let i = 0; i < 5; i++) cbShape(cbP.smooth([[220 + i * 90, 920], [300 + i * 90, 640 + i * 20], [380 + i * 90, 920]]), '#fbf8f0', { bb: [640, 920], shade: 8, lw: 5 });
  s5Ground(1240, '#c8b89a', '#a8987a', {}); ctx.save(); ctx.translate(900, 1240); cbLine([[0, 0], [0, -320]], { w: 12, c: '#6a6e76' }); ctx.rotate(Math.PI / 4); cbShape(cbP.rr(-90, -90 - 320 * 0.7, 180, 180, 14), '#f2c440', { flat: true, shade: 0, lw: 6 }); ctx.restore(); cbText('🦘', 900, 980, 90, { stroke: 0 });
}
function envVillage(lt) { setVillage(lt, {}); ctx.save(); ctx.translate(980, 1240); cbShape(cbP.rr(-70, -330, 140, 330, 10), '#d8202a', { bb: [-330, 0], shade: 8, lw: 6 }); for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) cbShape(cbP.rr(-54 + c * 56, -300 + r * 66, 48, 56, 4), '#bfe0f0', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
function envImmigration(lt, sign = 'IMIGRAÇÃO') { lRoom('#e4ecf2', '#b8b0a0', { pattern: 'panel', fy: 1250 }); cbShape(cbP.rr(260, 160, 560, 120, 14), '#1f3a6a', { bb: [160, 280], shade: 6, lw: 6 }); cbText(sign, 540, 245, 54, { color: '#ffffff', stroke: 0 });
  for (let i = 0; i < 3; i++) cbShape(cbP.rr(-200 + i * 520, 900, 420, 360, 10), '#c8ccd4', { bb: [900, 1260], shade: 8, lw: 6 }); cbLine([[960, 1250], [960, 500]], { w: 8, c: '#8a8e96' }); ctx.save(); ctx.translate(1060, 560); cbShape(cbP.rr(-90, -60, 180, 120, 6), '#1f3a8a', { flat: true, shade: 0, lw: 4 }); cbText('★', 40, 30, 50, { color: '#ffffff', stroke: 0 }); ctx.restore(); }
function ukFlag(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-150, -100, 300, 200, 8), '#1f3a8a', { flat: true, shade: 0, lw: 6 }); ctx.save(); ctx.beginPath(); ctx.rect(-150, -100, 300, 200); ctx.clip();
  for (const a of [0.588, -0.588]) { ctx.save(); ctx.rotate(a); ctx.fillStyle = '#ffffff'; ctx.fillRect(-200, -22, 400, 44); ctx.fillStyle = '#d8202a'; ctx.fillRect(-200, -9, 400, 18); ctx.restore(); }
  ctx.fillStyle = '#ffffff'; ctx.fillRect(-150, -34, 300, 68); ctx.fillRect(-34, -100, 68, 200); ctx.fillStyle = '#d8202a'; ctx.fillRect(-150, -20, 300, 40); ctx.fillRect(-20, -100, 40, 200); ctx.restore(); ctx.restore(); }
const camFlash = (i) => (hx, hy) => cbCamera(hx, hy - 30, 0.55, { flash: mod(TT * 2 + i * 0.3, 1) < 0.15 ? 1 : 0 });
function paparazzi(lt, n = 4, y = G + 60) { for (let i = 0; i < n; i++) { const x = [100, 290, 790, 980][i]; hum(x, y, 0.8, P2(PEOPLE(i), { arms: ['hold', 'hold'], eyes: 'open', mouth: 'o', flip: x > 540, focus: null, hold: camFlash(i) })); } }
const money = (n = 24, s = 'm') => bBillRain(TT, n, s);
const BABY = (hx, hy) => cbBaby(hx - 30, hy - 20, 1.0, { blanket: '#9fd0ff', bow: '#2f63d8' });

// ---------------------------------------------------------------- HOOK: five shots in «A sua vida… se você fosse Bonnie Blue»
seq('hook', { fixed: true }, [
  (p, lt) => { bCurtains(lt); [[150, G - 40, 0.92], [380, G - 90, 0.86], [700, G - 90, 0.86], [930, G - 40, 0.92], [40, G + 60, 1.0], [1040, G + 60, 1.0]].forEach(([x, y, s], i) => hum(x, y, s, P2(MASKED(i), { arms: [['cross', 'cross'], ['hold', 'down'], ['down', 'down'], ['hip', 'hold'], ['down', 'down'], ['cross', 'cross']][i], look: (540 - x) / 900, focus: null, hold: i === 1 ? bPhoneHold(lt + i) : null })));
    hum(560, G + 1050, 2.7, B2({ arms: ['down', 'up'], eyes: 'happy', mouth: 'grin', look: 0.15, hold: bPhoneHold(lt), _tilt: -0.06 })); flashPop(PT(p), 0.05); FIXP(); },
  (p, lt) => { envStudio(lt); hum(540, G + 2350, 3.6, B2({ arms: ['down', 'down'], eyes: 'closed', mouth: 'smirk', look: 0.1, _tilt: 0.05 })); flashPop(PT(p), 0); FIXP(); },
  (p, lt) => { setAwards(lt); paparazzi(lt); const w = pk(p, 0.4); hum(lerp(420, 560, w), G + 20, 1.15, B2({ arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', walk: 1 })); flashPop(PT(p), 0.1); speedLines(lt, 0.15); FIXP(); },
  (p, lt) => { bCurtains(lt); for (let i = 0; i < 7; i++) hum(-20 + i * 185, G + 140, 1.05, P2(MASKED(i + 2), { arms: ['cheer', 'cheer'], eyes: 'open', mouth: 'o', focus: null, jump: -Math.abs(Math.sin(lt * 8 + i)) * 30 })); epCard('1.057', 540, 600, 110, pk(p, 0.2), '#ffffff', '#e0303a'); FIXP(); },
  (p, lt) => { envStudio(lt); hum(540, G + 330, 1.55, B2({ arms: ['down', 'down'], eyes: 'wide', mouth: 'flat', look: 0 })); fx(() => blueName('BONNIE BLUE', 540, 470, 1, pk(p, 0.25))); flashPop(PT(p), 0); speedLines(lt, 0.18); FIXP(); },
]);
seq('h1057', { fixed: true }, [
  (p, lt) => { lRoom('#f6f4f0', '#d8d2c6', { pattern: 'stripes' }); bDoor(980, G + 10, 1.1, '', {}); bQueue(lt, 7, G + 40, 0.95, { x0: 820, gap: 140, walk: true }); FIXP(); },
  (p, lt) => { bCurtains(lt); bQueue(lt, 8, G + 120, 0.85, { x0: 1150, gap: 150 }); bCounter(countUp(1057, PT(p) / 1.0), 540, 560, 160, pk(p, 0.25), '#e0303a'); FIXP(); },
  (p, lt) => { bCurtains(lt); for (let i = 0; i < 4; i++) hum(130 + i * 270, G + 700, 2.0, P2(MASKED(i + 1), { arms: ['cross', 'cross'], eyes: 'open', mouth: 'o', focus: null })); epCard('HOMENS', 540, 560, 100, pk(p, 0.25), '#2f63d8', '#ffffff'); FIXP(); },
  (p, lt) => { setNightBedroom(lt, false); bClockSpin(540, 760, 1.9, lt, 14); bRed('1 DIA', 540, 1180, 110, pk(p, 0.3)); FIXP(); },
]);
seq('hmilhao', { fixed: true }, [
  (p, lt) => { envPenthouse(lt); cbTable(1240, 160, 920, '#e8dcc8'); cbMoneyStack(300, 1240, 1.1, 5, 1); cbMoneyStack(780, 1240, 1.1, 6, 1); hum(540, G + 260, 1.1, B2({ arms: ['hold', 'hold'], eyes: 'happy', mouth: 'smirk', hold: (hx, hy) => cbBill(hx, hy - 20, 1.0, 0.2) })); moneyTag(540, 470, 1.3, 1000000, pk(p, 0.2), { pre: 'US$ ', count: PT(p) / 1.0 }); FIXP(); },
  (p, lt) => { envPenthouse(lt); money(30, 'mi2'); hum(540, G + 200, 1.2, B2({ arms: ['cheer', 'cheer'], eyes: 'happy', mouth: 'grin', jump: -Math.abs(Math.sin(PT(p) * 6)) * 50 })); epCard('POR MÊS', 540, 520, 90, pk(p, 0.3), '#2a8a4a', '#ffffff'); FIXP(); },
]);
seq('hdesafio', { fixed: true }, [
  (p, lt) => { envStage(lt, '#1f3a8a'); bBox(660, G + 40, 1.15, lt, 0, 0.15); hum(250, G + 40, 1.05, B2({ arms: ['hip', 'down'], eyes: 'open', mouth: 'flat', look: 0.8 })); bLabel('UM DESAFIO…', 540, 520, 80, lt, 0.1); FIXP(); },
  (p, lt) => { envStage(lt, '#1f3a8a'); bBox(540, G + 80, 1.35, lt, 0, pk(p, 0.6)); bRed('MUDOU TUDO', 540, 520, 86, pk(p, 0.3)); FIXP(); },
  (p, lt) => { envStage(lt, '#1f3a8a'); cbGlow(540, 900, 600, '#fff2a8', 0.5); hum(540, G + 2150, 3.4, B2({ arms: ['down', 'down'], eyes: 'wide', mouth: 'o', look: 0 })); epCard('PRA SEMPRE', 540, 520, 90, pk(p, 0.3), '#ffd23f'); FIXP(); },
]);
// ---------------------------------------------------------------- 1999 → 18
seq('nasce', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt) => { const m = bMap(BOX.uk, lt); bPinAt(m(LL.notts), PT(p), 0.15); ukFlag(860, 420, 0.8); FIXP(); },
  (p, lt) => { setNursery({}); cbCrib(540, 1240, 1.2, true, {}); cbCalendar(820, 520, 0.8, 1999, { month: 'ANO', head: '#2f63d8' }); if (mod(lt * 2, 1) < 0.6) cbText('BUÁÁ!', 540, 960, 56, { color: '#e0303a', stroke: 8 }); },
  (p, lt) => { envVillage(lt); hum(500, G, 1.05, P2(MOM_B, { arms: ['hold', 'hold'], eyes: 'happy', mouth: 'grin', look: 0.3, walk: 0.8, hold: BABY })); cbHearts(440, 860, lt, 5); },
  (p, lt) => { envVillage(lt); ukFlag(540, 640, 1.3 + 0.1 * Math.sin(lt * 3)); bLabel('INGLATERRA', 540, 1180, 90, lt, 0); FIXP(); },
]);
seq('nhs', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt) => { setHome({}); cbTable(1250, 200, 880, '#c98a5e'); cbCake(540, 1150, 1.0, {}); hum(540, G, 1.0, P2(BB_TEEN, { arms: ['cheer', 'down'], eyes: 'happy', mouth: 'grin' })); epCard('18', 820, 560, 120, pk(p, 0.3), '#ffffff', '#2f63d8'); cbConfetti('b18', 20); },
  (p, lt, k) => { setModernOffice(lt); cbTable(1180, 120, 960, '#e8e4dc'); cbLaptop(760, 1120, 0.9, { screen: bLaptopScreen('CURRÍCULOS', ['Nome: ______', 'Vaga: enfermeira', 'Vaga: médico'], '#005eb8') }); hum(470, G + 60, 1.05, P2(BB_NHS, { arms: ['hold', 'point'], eyes: 'happy', mouth: 'smile', look: 0.4, hold: holdPaper('CV') })); epCard('NHS', 540, 520, 110, k, '#005eb8', '#ffffff'); },
  (p, lt, k) => { setClinic(lt); for (let i = 0; i < 2; i++) hum([300, 780][i], G + 40, 1.0, P2({ ...PEOPLE(i + 1), cloth: { type: 'tunic', color: '#7fc8d8', belt: false, trim: '#ffffff' }, pants: '#7fc8d8' }, { arms: ['hold', 'wave'], eyes: 'happy', mouth: 'smile', focus: null, flip: i > 0 })); epCard('= SUS INGLÊS', 540, 520, 80, k, '#2a8a4a', '#ffffff'); },
  (p, lt, k) => { setModernOffice(lt); cbTable(1180, 120, 960, '#e8e4dc'); bClockSpin(780, 560, 1.3, lt, 3); hum(450, G + 60, 1.05, P2(BB_NHS, { arms: ['hold', 'hold'], eyes: 'closed', mouth: 'o', look: 0.2, _tilt: 0.15 })); epCard('9 → 5', 300, 560, 90, k); },
]);
seq('casa', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt, k) => { setOutside({}); cbArch(540, G + 20, 1.2); hum(420, G, 1.0, P2(BB_BRIDE, { arms: ['hold', 'down'], eyes: 'happy', mouth: 'grin', look: 0.5 })); hum(660, G, 1.05, P2(HUSB_B, { cloth: { type: 'tunic', color: '#2a2f3a' }, outfit: 'suit', tie: '#2f63d8', arms: ['down', 'hold'], eyes: 'happy', mouth: 'grin', look: -0.5, flip: true })); cbHearts(540, 760, lt, 8); cbConfetti('wed', 30); epCard('VOCÊ CASA', 540, 520, 80, k, '#ffffff', '#e0303a'); },
  (p, lt) => { envAirport(lt); const w = pk(p, 1.0); hum(lerp(200, 520, w), G + 20, 1.0, B2({ arms: ['hold', 'wave'], eyes: 'happy', mouth: 'grin', walk: w < 1 ? 1 : 0, hold: (hx, hy) => s5Bag(hx + 20, hy + 120, 0.8, '#2f63d8') })); hum(lerp(60, 380, w), G + 20, 1.0, P2(HUSB_B, { arms: ['hold', 'down'], eyes: 'happy', mouth: 'smile', walk: w < 1 ? 1 : 0, hold: (hx, hy) => s5Bag(hx + 20, hy + 120, 0.8, '#6a4a2a') })); },
  (p, lt, k) => { envSydney(lt); hum(400, G, 1.0, B2({ arms: ['cheer', 'hip'], eyes: 'happy', mouth: 'grin' })); bLabel('AUSTRÁLIA', 540, 520, 90, lt, 0); },
]);
seq('salario', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt, k) => { setModernOffice(lt); hum(540, G, 1.05, P2(BB_HOME, { arms: ['hold', 'hold'], eyes: 'open', mouth: 'flat', hold: (hx, hy) => { ctx.save(); ctx.translate(hx - 30, hy - 60); cbShape(cbP.rr(-80, -50, 160, 100, 6), '#e8f4e0', { bb: [-50, 50], shade: 4, lw: 4 }); cbText('$', 0, 20, 50, { color: '#2a8a4a', stroke: 0 }); ctx.restore(); } })); epCard('SALÁRIO', 540, 520, 80, k); },
  (p, lt) => { setHome({}); cbTable(1250, 200, 880, '#c98a5e'); cbPiggy(700, 1130, 1.2, lt, 0); hum(380, G, 1.05, P2(BB_HOME, { arms: ['hold', 'down'], eyes: 'teary', mouth: 'frown', look: 0.6 })); stamp('NUNCA RICA', 540, 560, 80, PT(p), 0.15); },
]);
seq('segredo', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt) => { setNightBedroom(lt, false); bBox(760, G - 60, 0.6, lt, 0, 0.3); hum(400, G + 60, 1.05, B2({ arms: ['point', 'down'], eyes: 'wide', mouth: 'o', look: 0.6 })); },
  (p, lt, k) => { setVlog(lt); ringLight(880, 860, 0.9, lt); hum(460, G + 40, 1.15, B2({ arms: ['point', 'down'], eyes: 'happy', mouth: 'smirk', look: 0 })); epCard('O SEGREDO', 540, 520, 86, k); cbText('🤫', 820, 560, 90, { stroke: 0 }); },
  (p, lt, k) => { setDressing(lt); hum(540, G + 40, 1.1, B2({ arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smile' })); epCard('BONITA', 540, 540, 100, k, '#ffffff', '#ff4f9a'); if (PT(p) > 0.35) fx(() => cbLine([[300, 620], [780, 460]], { w: 22, c: '#e0303a' })); },
  (p, lt, k) => { envStage(lt); cbRays(540, 900, 1500, 1500, lt * 0.5, 0.12); hum(540, G + 40, 1.1, B2({ arms: ['cheer', 'hip'], eyes: 'happy', mouth: 'grin', jump: hopM(PT(p), 0.05, 40) })); epCard('POLÊMICA ⚡', 540, 520, 100, k, '#e0303a', '#ffffff'); for (let i = 0; i < 4; i++) notif(220 + (i % 2) * 640, 760 + i * 140, 0.8, pk(p, 0.3, 0.2 + i * 0.12), 'Bonnie Blue', ['😱', '🔥', 'QUÊ?!', '👀'][i], '#e0303a', '!'); },
]);
seq('regra', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt, k) => { setSchool(['REGRA Nº 1:', 'CHOCAR'], {}); hum(760, G + 40, 1.05, B2({ arms: ['point', 'hip'], eyes: 'happy', mouth: 'smirk', look: -0.7 })); epCard('A REGRA', 300, 560, 80, k); },
  (p, lt, k) => { envStage(lt); hum(540, G + 40, 1.15, B2({ arms: ['hold', 'cheer'], eyes: 'happy', mouth: 'roar', hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 40); ctx.rotate(-0.5); cbShape(cbP.poly([[-30, -20], [30, -60], [30, 60], [-30, 20]]), '#e0303a', { bb: [-60, 60], shade: 6, lw: 5 }); ctx.restore(); } })); epCard('ANUNCIAR', 540, 520, 90, k, '#ffd23f'); speedLines(lt, 0.2); },
  (p, lt, k) => { setAngryStreet(lt); for (let i = 0; i < 4; i++) hum(160 + i * 250, G + (i % 2) * 30, 0.95, P2(FAN(i), { arms: ['up', 'up'], eyes: 'wide', mouth: 'o', focus: null })); epCard('ALGO ABSURDO', 540, 520, 80, k, '#e0303a', '#ffffff'); },
  (p, lt) => { setNightBedroom(lt, false); cbPhone(540, 980, 2.4, { screen: () => { s5Grad(['#ffffff', '#eef2fa'], -110, 110); } }); for (let i = 0; i < 6; i++) notif(540 + (i % 2 ? 160 : -160), 560 + i * 130, 0.85, pk(p, 0.2, i * 0.08), ['@ana', '@joao', '@mark', '@lu', '@tom', '@bia'][i], ['😱😱', 'NÃO ACREDITO', '🔥🔥🔥', 'QUE ISSO', 'kkkkk', '???'][i], '#2f63d8', '💬'); FIXP(); },
  (p, lt, k) => { setLA(lt); for (let i = 0; i < 4; i++) hum(160 + i * 250, G + (i % 2) * 30, 0.9, P2(FAN(i + 2), { arms: ['hold', 'hold'], eyes: 'happy', mouth: 'grin', focus: null, hold: bPhoneHold(lt + i, false) })); epCard('TODO MUNDO COMENTA', 540, 520, 64, k); },
  (p, lt, k) => { setAngryStreet(lt); for (let i = 0; i < 4; i++) hum(160 + i * 250, G + (i % 2) * 30, 0.9, P2(FAN(i), { arms: ['hold', 'hold'], eyes: 'open', mouth: 'roar', brows: 0.9, focus: null, hold: bPhoneHold(lt + i, false) })); epCard('ATÉ QUEM TE ODEIA', 540, 520, 64, k, '#1b1b20', '#ff5050'); },
  (p, lt) => { envPenthouse(lt); hum(540, G + 120, 1.15, B2({ arms: ['hold', 'cheer'], eyes: 'closed', mouth: 'grin', hold: bPhoneHold(lt), jump: -Math.abs(Math.sin(lt * 10)) * 12 })); cbText('kkkk', 820, 620, 70, { color: '#ffd23f', stroke: 8 }); },
]);
// ---------------------------------------------------------------- 25: Schoolies → the visa → Fiji
seq('schoolies', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt) => { envStage(lt); hum(380, G + 40, 1.1, B2({ arms: ['point', 'hip'], eyes: 'happy', mouth: 'smirk', look: 0.6 })); placard(720, 640, 1.1, 'DESAFIO #1', lt, '#ffd23f'); },
  (p, lt) => { const m = bMap(BOX.aus, lt, { hi: [LL.gold, 160] }); bPinAt(m(LL.gold), PT(p), 0.1); epCard('GOLD COAST', 540, 520, 80, pk(p, 0.3)); FIXP(); },
  (p, lt, k) => { envBeach(lt); ctx.save(); ctx.translate(540, 560); cbLine([[-400, 40], [-400, 700]], { w: 12, c: '#8a6a48' }); cbLine([[400, 40], [400, 700]], { w: 12, c: '#8a6a48' }); cbShape(cbP.rr(-440, -60, 880, 160, 20), '#ff8a2a', { bb: [-60, 100], shade: 6, lw: 6 }); cbText('SCHOOLIES', 0, 50, 100, { color: '#ffffff', stroke: 8 }); ctx.restore(); FIXP(); },
  (p, lt, k) => { envBeach(lt); for (let i = 0; i < 5; i++) cbBalloon(200 + i * 170, 600 + Math.sin(lt * 2 + i) * 20, ['#ff8a2a', '#ffd23f', '#2f63d8', '#ff4f9a', '#2a8a4a'][i], 1.2); cbConfetti('sch', 30); epCard('FESTA DE FORMATURA', 540, 520, 64, k); FIXP(); },
  (p, lt, k) => { envBeach(lt); for (let i = 0; i < 6; i++) { const u = mod(lt * 0.8 + i / 6, 1); ctx.save(); ctx.translate(140 + i * 160, 1100 - u * 700); ctx.rotate(u * 6 + i); cbShape(cbP.poly([[-60, 0], [0, -30], [60, 0], [0, 30]]), '#1b1b20', { flat: true, shade: 0, lw: 4 }); cbLine([[40, 0], [50, 50]], { w: 5, c: '#ffd23f' }); ctx.restore(); } epCard('FORMATURA', 540, 520, 90, k, '#1b1b20', '#ffd23f'); FIXP(); },
  (p, lt, k) => { setHome({}); cbCalendar(540, 860, 1.6, 18, { month: 'ANIVERSÁRIO', circle: clamp(PT(p) / 0.8), head: '#ff8a2a' }); FIXP(); },
  (p, lt, k) => { setAngryStreet(lt); for (let i = 0; i < 3; i++) hum([200, 540, 880][i], G + 40, 0.95, P2(FAN(i + 1), { arms: ['point', 'hip'], eyes: 'wide', mouth: 'o', brows: 0.9, focus: null })); bRed('ACABOU DE FAZER 18', 540, 520, 62, k); },
]);
seq('explode', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt, k) => { setAngryStreet(lt); for (let i = 0; i < 4; i++) { const u = pk(p, 0.4, i * 0.1); if (u > 0) bNews(260 + (i % 2) * 560, 760 + Math.floor(i / 2) * 560, 0.85 * u, [-0.2, 0.15, 0.12, -0.18][i], ['ESCÂNDALO', 'ABSURDO', 'POLÊMICA', 'PROIBAM!'][i]); } epBig('O PAÍS EXPLODE', 540, 520, 70, k, '#e0303a'); FIXP(); },
  (p, lt, k) => { setAngryStreet(lt); bPetition(540, 860, 1.1, Math.floor(PT(p) * 10), lt); for (let i = 0; i < 3; i++) hum([150, 930, 820][i], G + 60, 0.9, P2(FAN(i + 1), { arms: ['point', 'hip'], eyes: 'open', mouth: 'roar', brows: 0.9, flip: i > 0, focus: null })); epCard('PETIÇÃO', 540, 520, 80, k, '#e0303a', '#ffffff'); },
  (p, lt) => { envImmigration(lt); cbCalendar(540, 860, 1.4, 7, { month: 'DIAS', head: '#2f63d8', flip: 1 - pk(p, 0.4) }); epCard('UMA SEMANA', 540, 520, 80, pk(p, 0.3)); FIXP(); },
  (p, lt) => { envImmigration(lt); cbTable(1200, 100, 980, '#8a6a48'); bPassport(540, 960, 1.2, -0.05); cbStamp('VISTO CANCELADO', 540, 1000, 70, pk(p, 0.2), '#e0303a', -0.2); FIXP(); },
]);
seq('fiji', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt) => { envAirport(lt); hum(540, G + 20, 1.05, B2({ arms: ['hold', 'wave'], eyes: 'happy', mouth: 'smirk', walk: 1, hold: (hx, hy) => s5Bag(hx + 20, hy + 120, 0.8, '#2f63d8') })); bLabel('FIJI', 540, 520, 100, lt, cue(p, 'Fiji')); },
  (p, lt) => { envBeach(lt); const w = pk(p, 1.2); hum(lerp(600, 1000, w), G, 1.05, B2({ arms: ['hold', 'down'], eyes: 'open', mouth: 'frown', look: 0.6, walk: w < 1 ? 1 : 0, hold: (hx, hy) => s5Bag(hx + 20, hy + 120, 0.8, '#2f63d8') })); hum(260, G, 1.0, P2(COP_B(0), { arms: ['point', 'hip'], eyes: 'open', mouth: 'flat', look: 0.6 })); stamp('EXPULSA', 540, 560, 100, PT(p), 0.2); },
]);
seq('nome', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt) => { tvStudio(lt, '#1f3a7a'); cbGlobe(540, 860, 360, mod(lt * 40, 360) - 180, 10); for (let i = 0; i < 4; i++) notif(540 + (i % 2 ? 300 : -300), 700 + i * 150, 0.75, pk(p, 0.2, i * 0.08), 'BONNIE BLUE', ['🇬🇧', '🇺🇸', '🇧🇷', '🇦🇺'][i], '#2f63d8', '🔔'); epCard('RESULTADO?', 540, 520, 80, pk(p, 0.3)); FIXP(); },
  (p, lt) => { setAngryStreet(lt); for (let i = 0; i < 4; i++) { const u = pk(p, 0.3, i * 0.08); if (u > 0) bNews(260 + (i % 2) * 560, 800 + Math.floor(i / 2) * 520, 0.8 * u, [-0.15, 0.12, 0.1, -0.12][i], 'BONNIE BLUE'); } FIXP(); },
  (p, lt) => { setAwards(lt); paparazzi(lt); hum(540, G + 20, 1.1, B2({ arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin' })); flashPop(PT(p), 0); fx(() => blueName('BONNIE BLUE', 540, 480, 0.9, pk(p, 0.3))); },
]);
seq('aquecimento', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt) => { setGym(lt); hum(540, G + 40, 1.15, B2({ cloth: { type: 'top', color: '#2f63d8' }, sequins: false, arms: [mod(lt * 2, 1) < 0.5 ? 'up' : 'cheer', mod(lt * 2, 1) < 0.5 ? 'cheer' : 'up'], eyes: 'happy', mouth: 'grin', jump: -Math.abs(Math.sin(lt * 6)) * 30 })); },
  (p, lt, k) => { setGym(lt); hum(540, G + 40, 1.15, B2({ cloth: { type: 'top', color: '#2f63d8' }, sequins: false, arms: ['hip', 'cheer'], eyes: 'happy', mouth: 'smirk' })); for (let i = 0; i < 5; i++) cbFlame(260 + i * 140, 1320, 0.7); epCard('SÓ O AQUECIMENTO', 540, 520, 72, k, '#e0303a', '#ffffff'); },
]);
// ---------------------------------------------------------------- London: the queue, the count
seq('londres', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt) => { setWinterHome({}); cbSnow(lt, 40); cbCalendar(540, 860, 1.5, 'JAN', { month: 'JANEIRO', head: '#2f63d8' }); FIXP(); },
  (p, lt) => { setWinterHome({}); cbSnow(lt, 40); cbCalendar(540, 860, 1.5, 2025, { month: 'JANEIRO', head: '#2f63d8', flip: 1 - pk(p, 0.4) }); FIXP(); },
  (p, lt) => { bLondon(lt); hum(320, G, 1.0, B2({ arms: ['hold', 'wave'], eyes: 'happy', mouth: 'smirk', look: 0.4, walk: 0.9, hold: (hx, hy) => s5Bag(hx + 20, hy + 120, 0.8, '#2f63d8') })); bLabel('LONDRES', 540, 520, 100, lt, 0); },
]);
seq('vagas', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt) => { setNightBedroom(lt, false); cbTable(1200, 120, 960, '#c98a5e'); cbLaptop(620, 1150, 1.35, { screen: bLaptopScreen('INSCRIÇÕES', ['Nome: ______', 'Idade: 18+', 'Documento ✓'], '#2f63d8') }); hum(260, G + 60, 1.0, B2({ arms: ['point', 'down'], eyes: 'happy', mouth: 'grin', look: 0.8 })); },
  (p, lt, k) => { setNightBedroom(lt, false); cbLaptop(540, 1050, 2.2, { screen: bLaptopScreen('VAGAS ABERTAS', ['✓ ✓ ✓ ✓ ✓', '✓ ✓ ✓ ✓', '✓ ✓ ✓'], '#2a8a4a') }); epCard('VAGAS', 540, 520, 90, k); FIXP(); },
  (p, lt) => { setNightBedroom(lt, false); cbPhone(540, 960, 2.4, { screen: () => { s5Grad(['#ffffff', '#eef2fa'], -110, 110); cbText(countUp(9999, PT(p) / 0.8), 0, 10, 34, { color: '#2f63d8', stroke: 0 }); cbText('inscritos', 0, 50, 22, { color: '#3a4050', stroke: 0 }); } }); FIXP(); },
]);
seq('fila', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt) => { bLondon(lt); bDoor(1000, G + 10, 1.0, '', { c: '#2a2e3a' }); bQueue(lt, 8, G + 60, 0.9, { x0: 870, gap: 120, walk: true }); },
  (p, lt, k) => { bLondon(lt); for (let i = 0; i < 4; i++) hum(130 + i * 270, G + 600, 1.8, P2(MASKED(i + 3), { arms: ['cross', 'cross'], eyes: 'open', mouth: 'o', focus: null, flip: true })); epCard('NA PORTA', 540, 520, 90, k); FIXP(); },
  (p, lt, k) => { lRoom('#f6f4f0', '#d8d2c6', { pattern: 'stripes' }); bClockSpin(540, 780, 2.0, lt, 10); epBig('12 HORAS', 540, 1180, 90, k, '#e0303a'); FIXP(); },
  (p, lt, k) => { lRoom('#f6f4f0', '#d8d2c6', { pattern: 'stripes' }); bDoor(840, G + 10, 1.0, '', {}); bTally(140, 560, 0.9, Math.min(40, Math.floor(PT(p) * 14))); hum(420, G + 40, 1.1, B2({ arms: ['hold', 'point'], eyes: 'open', mouth: 'o', look: 0.6 })); epCard('UM POR UM', 540, 520, 80, k); },
]);
seq('lembra', { fixed: true }, [
  (p, lt, k) => { bCurtains(lt); bQueue(lt, 7, G + 40, 0.95, { x0: 820, gap: 140 }); ctx.save(); ctx.fillStyle = 'rgba(120,90,40,0.35)'; ctx.fillRect(-600, -900, 2400, 3400); ctx.restore(); epCard('LEMBRA?', 540, 520, 100, k); FIXP(); },
  (p, lt) => { bLondon(lt); bDoor(540, G + 60, 1.4, 'AQUI', {}); bLabel('FOI AQUI', 540, 520, 90, lt, 0); FIXP(); },
  (p, lt, k) => { bCurtains(lt); bQueue(lt, 8, G + 140, 0.8, { x0: 1150, gap: 150 }); bCounter(countUp(1057, PT(p) / 0.5), 540, 600, 180, k, '#e0303a'); FIXP(); },
  (p, lt, k) => { envStage(lt); cbRays(540, 900, 1600, 1600, lt * 0.6, 0.2); bCounter('1.057', 540, 860, 220, 1, '#e0303a', 'HOMENS · 12 HORAS'); speedLines(lt, 0.3); FIXP(); },
]);
seq('prova', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt, k) => { tvStudio(lt, '#5a1f2a'); bCounter('1.057', 540, 560, 140, 1, '#e0303a'); cbStamp('PROVA? ✗', 540, 760, 76, k, '#ffd23f', -0.15); hum(540, G + 260, 0.95, B2({ arms: ['shrug', 'shrug'], eyes: 'happy', mouth: 'smirk' })); },
  (p, lt, k) => { tvStudio(lt, '#3a1f5a'); hum(540, G + 200, 1.0, B2({ arms: ['shrug', 'shrug'], eyes: 'happy', mouth: 'grin' })); cbStamp('DESMENTE? ✗', 540, 640, 76, k, '#ffd23f', -0.15); },
  (p, lt, k) => { envPenthouse(lt); cbMoneyStack(540, G + 40, 1.6, 8, k); FIXP(); },
  (p, lt, k) => { envPenthouse(lt); money(34, 'ex2'); hum(540, G + 120, 1.1, B2({ arms: ['cheer', 'cheer'], eyes: 'happy', mouth: 'grin' })); epBig('$$$', 540, 520, 120, k, '#2a8a4a'); FIXP(); },
]);
seq('parar', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt, k) => { envPenthouse(lt); hum(540, G + 40, 1.15, B2({ arms: ['shrug', 'shrug'], eyes: 'happy', mouth: 'grin', look: 0 })); epCard('POR QUE PARAR?', 540, 520, 80, k); },
]);
seq('zoo', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt) => { envStage(lt, '#3a1f5a'); hum(540, G + 40, 1.1, B2({ arms: ['point', 'hip'], eyes: 'happy', mouth: 'smirk' })); epCard('O PRÓXIMO…', 540, 520, 80, pk(p, 0.3)); },
  (p, lt, k) => { envStage(lt, '#3a1f5a'); bGlassBox(540, G + 40, 1.2, lt); epCard('ZOOLÓGICO HUMANO', 540, 520, 70, k, '#ff8a2a', '#ffffff'); FIXP(); },
  (p, lt) => { envStage(lt, '#3a1f5a'); bGlassBox(540, G + 40, 1.3, lt); hum(540, G - 20, 1.0, B2({ arms: ['up', 'up'], eyes: 'open', mouth: 'o' })); },
  (p, lt, k) => { envStage(lt, '#3a1f5a'); bGlassBox(540, G + 40, 1.3, lt); hum(540, G - 20, 1.0, B2({ arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smirk' })); epCard('CAIXA DE VIDRO', 540, 520, 70, k); },
  (p, lt, k) => { lRoom('#2a2630', '#1f1c24', { pattern: 'panel' }); epBig(String(Math.max(0, 24 - Math.floor(PT(p) * 6))).padStart(2, '0') + ':00:00', 540, 860, 150, k, '#ff3a3a'); FIXP(); },
  (p, lt, k) => { bLondon(lt); bQueue(lt, 9, G + 80, 0.8, { x0: 1300, gap: 130, walk: true }); FIXP(); },
  (p, lt, k) => { bCurtains(lt); bQueue(lt, 8, G + 140, 0.8, { x0: 1150, gap: 150 }); bCounter(countUp(2000, PT(p) / 0.6), 540, 560, 150, k, '#e0303a', 'HOMENS'); FIXP(); },
]);
seq('banida', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt) => { envStage(lt, '#3a1f5a'); bGlassBox(540, G + 40, 1.2, lt); cbText('⚠', 540, 700, 200, { color: '#ffd23f', stroke: 10 }); FIXP(); },
  (p, lt) => { setModernOffice(lt); bSiteLogo(540, 720, 1.2, 'ONLYFANS', '#00aff0'); hum(540, G + 80, 1.0, P2({ ...PEOPLE(4), cloth: { type: 'tunic', color: '#1f2a3a', belt: false }, outfit: 'suit', tie: '#00aff0', key: 'exec' }, { arms: ['point', 'hip'], eyes: 'open', mouth: 'roar', brows: 0.9 })); },
  (p, lt, k) => { setModernOffice(lt); bSiteLogo(540, 720, 1.2, 'ONLYFANS', '#00aff0'); epCard('CHEGA!', 540, 1000, 120, k, '#e0303a', '#ffffff'); FIXP(); },
  (p, lt, k) => { setNightBedroom(lt, false); cbPhone(540, 900, 2.4, { screen: () => { s5Grad(['#e8f6ff', '#bfe6fa'], -110, 110); cbText('CONTA', 0, -10, 30, { color: '#00aff0', stroke: 0 }); cbText('BANIDA', 0, 30, 30, { color: '#e0303a', stroke: 0 }); } }); cbStamp('BANIDA', 540, 900, 120, k, '#e0303a', -0.2); FIXP(); },
  (p, lt, k) => { setNightBedroom(lt, false); for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(540, 900); ctx.rotate(i * 0.5); cbLine([[-700, 0], [700, 0]], { w: 22, c: '#8a8e96' }); ctx.restore(); } cbShape(cbP.rr(420, 860, 240, 200, 30), '#d8b040', { bb: [860, 1060], shade: 8, lw: 7 }); epBig('PRA SEMPRE', 540, 520, 100, k, '#e0303a'); FIXP(); },
]);
seq('site', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt, k) => { lRoom('#e8eef8', '#c8b8a0', {}); bDoor(220, G + 10, 1.0, 'ONLYFANS', { tc: '#00aff0', ts: 30 }); bDoor(880, G + 10, 1.0, 'FANSLY', { tc: '#2f63d8', ts: 36 }); const w = pk(p, 1.0); hum(lerp(330, 760, w), G + 20, 1.0, B2({ arms: ['hold', 'hold'], eyes: 'happy', mouth: 'smirk', look: 0.5, walk: w < 1 ? 1 : 0, hold: (hx, hy) => cbBox(hx - 20, hy + 20, 0.6) })); epCard('OUTRO SITE', 540, 520, 80, k); },
]);
// ---------------------------------------------------------------- 26: the documentary → the van → Bali
seq('filme', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt, k) => { tvStudio(lt, '#1f3a7a'); clapper(780, 640, 1.0, Math.abs(Math.sin(lt * 3)), 'MIL HOMENS E EU'); hum(420, G + 40, 1.05, B2({ arms: ['wave', 'hip'], eyes: 'happy', mouth: 'grin' })); epCard('CHANNEL 4', 540, 520, 80, k, '#1b1b20', '#ffffff'); },
  (p, lt, k) => { setHome({}); cbShape(cbP.rr(160, 640, 760, 460, 20), '#1b1d24', { bb: [640, 1100], shade: 6, lw: 7 }); ctx.save(); ctx.beginPath(); ctx.rect(190, 670, 700, 400); ctx.clip(); s5Grad(['#2f63d8', '#1f3a7a'], 670, 1070); hum(540, 1600, 1.0, B2({ focus: null, eyes: 'happy', mouth: 'smile' })); ctx.restore(); cbText('CHANNEL 4', 760, 1050, 28, { color: '#ffffff', stroke: 4 }); epCard('«MIL HOMENS E EU»', 540, 520, 64, k); for (let i = 0; i < 3; i++) hum(260 + i * 280, G + 300, 0.9, P2(FAN(i), { arms: ['hold', 'down'], eyes: 'wide', mouth: 'o', focus: null, look: 0 })); FIXP(); },
  (p, lt) => { setHome({}); lPic(380, 300, 320, 240, (X, Y, WW, HH) => { s5Grad(['#ffd9e8', '#fff0f4'], Y, Y + HH); hum(X + 110, Y + HH + 120, 0.32, P2(BB_BRIDE, { focus: null, eyes: 'happy', mouth: 'grin' })); hum(X + 210, Y + HH + 120, 0.33, P2(HUSB_B, { focus: null, eyes: 'happy', mouth: 'grin' })); }); if (PT(p) > 0.5) cbLine([[420, 320], [520, 420], [480, 480], [600, 540]], { w: 7, c: CB.line }); hum(540, G, 1.0, P2(HUSB_B, { arms: ['hold', 'down'], eyes: 'open', mouth: 'frown', look: 0})); },
  (p, lt, k) => { setAngryStreet(lt); for (let i = 0; i < 4; i++) hum(160 + i * 250, G + (i % 2) * 30, 0.9, P2(FAN(i + 1), { arms: ['hold', 'hold'], eyes: 'wide', mouth: 'o', focus: null, hold: (hx, hy) => cbPhone(hx, hy - 70, 0.55, { screen: () => { s5Grad(['#1f3a7a', '#3a5aa0'], -110, 110); cbText('▶', 0, 20, 60, { color: '#ffffff', stroke: 0 }); } }) })); epCard('O MUNDO ASSISTE', 540, 520, 70, k); },
  (p, lt, k) => { setOutside({ grey: true }); const w = pk(p, 1.2); hum(lerp(600, 1100, w), G, 1.0, P2(HUSB_B, { arms: ['hold', 'down'], eyes: 'open', mouth: 'frown', look: 0.6, walk: w < 1 ? 1 : 0, hold: (hx, hy) => s5Bag(hx + 20, hy + 120, 0.8, '#6a4a2a') })); hum(300, G, 1.0, B2({ arms: ['down', 'down'], eyes: 'teary', mouth: 'flat', look: 0.5 })); stamp('FIM DO CASAMENTO', 540, 560, 64, PT(p), 0.2); },
]);
seq('van', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt) => { setNightBedroom(lt, false); hum(400, G + 40, 1.05, B2({ arms: ['point', 'down'], eyes: 'happy', mouth: 'smirk', look: 0.5 })); cbShape(cbP.ell(780, 560, 160, 120), '#ffffff', { bb: [440, 680], shade: 4, lw: 6 }); bVan(780, 620, 0.4, 0); },
  (p, lt) => { setStreetClose(lt); const u = pk(p, 0.6); bVan(lerp(-300, 640, u), G + 80, 1.15, lt * (1 - u)); hum(200, G + 40, 1.0, B2({ arms: ['point', 'hip'], eyes: 'happy', mouth: 'grin', look: 0.7 })); epCard('A VAN', 540, 520, 100, pk(p, 0.3), '#8fc4ff', '#1b1d24'); },
  (p, lt) => { const m = bMap(BOX.uk, lt); const C = ['glasgow', 'newcastle', 'leeds', 'sheffield', 'notts'].map((c) => m(LL[c])); const u = pk(p, 1.2) * (C.length - 1); ctx.save(); ctx.setLineDash([20, 14]); ctx.lineWidth = 8; ctx.strokeStyle = '#2f63d8'; ctx.beginPath(); C.forEach((c, i) => { if (i <= u) i ? ctx.lineTo(c[0], c[1]) : ctx.moveTo(c[0], c[1]); }); ctx.stroke(); ctx.restore(); C.forEach((c, i) => { if (i <= u + 0.01) cbShape(cbP.ell(c[0], c[1], 16, 16), '#e0303a', { flat: true, shade: 0, lw: 4 }); }); FIXP(); },
  (p, lt) => { const m = bMap(BOX.uk, lt); const C = ['notts', 'lincoln', 'cambridge', 'oxford', 'london'].map((c) => m(LL[c])); const u = pk(p, 1.2) * (C.length - 1); ctx.save(); ctx.setLineDash([20, 14]); ctx.lineWidth = 8; ctx.strokeStyle = '#2f63d8'; ctx.beginPath(); C.forEach((c, i) => { if (i <= u) i ? ctx.lineTo(c[0], c[1]) : ctx.moveTo(c[0], c[1]); }); ctx.stroke(); ctx.restore(); C.forEach((c, i) => { if (i <= u + 0.01) cbShape(cbP.ell(c[0], c[1], 16, 16), '#e0303a', { flat: true, shade: 0, lw: 4 }); }); epCard('FACULDADES', 540, 520, 70, pk(p, 0.3)); FIXP(); },
  (p, lt, k) => { setCampus(lt); bVan(540, G + 80, 1.0, lt); epCard('SEMANA DOS CALOUROS', 540, 520, 56, k); },
  (p, lt, k) => { setCampus(lt); const g = pk(p, 0.5); for (const sd of [-1, 1]) { ctx.save(); ctx.translate(540 + sd * lerp(500, 150, g), 900); for (let b = 0; b < 4; b++) cbLine([[sd * b * 70, -300], [sd * b * 70, 360]], { w: 14, c: '#2a2e34' }); cbLine([[0, -300], [sd * 210, -300]], { w: 14, c: '#2a2e34' }); ctx.restore(); } cbStamp('PROIBIDA', 540, 760, 100, pk(p, 0.2, 0.3), '#e0303a', -0.18); },
  (p, lt, k) => { setAngryStreet(lt); for (let i = 0; i < 3; i++) placard(240 + i * 300, 760, 1.0, ['NÃO!', 'FORA!', 'CANCELA!'][i], lt, '#ffffff', i); cbStamp('CANCELADO', 540, 1000, 100, pk(p, 0.2, 0.2), '#e0303a', -0.18); },
  (p, lt) => { setStreetClose(lt); bVan(760, G + 80, 1.0, 0); hum(320, G, 1.05, B2({ arms: ['hold', 'cheer'], eyes: 'happy', mouth: 'grin', hold: (hx, hy) => cbCamera(hx, hy - 30, 0.6, { flash: mod(lt * 2, 1) < 0.15 ? 1 : 0 }) })); },
  (p, lt, k) => { envPenthouse(lt); money(26, 'van2'); hum(540, G + 120, 1.1, B2({ arms: ['cheer', 'cheer'], eyes: 'happy', mouth: 'grin' })); epCard('E LUCRA', 540, 520, 90, k, '#2a8a4a', '#ffffff'); },
]);
seq('bali', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt) => { const m = bMap(BOX.bali, lt); bRoute(m(LL.london), m(LL.bali), pk(p, 1.4), { arc: 300, ps: 0.6 }); FIXP(); },
  (p, lt) => { envAirport(lt); bVan(lerp(-200, 560, pk(p, 0.8)), G + 80, 0.9, lt); hum(860, G + 20, 1.0, B2({ arms: ['wave', 'hip'], eyes: 'happy', mouth: 'grin', look: -0.5, flip: true })); },
  (p, lt) => { envBeach(lt); bVan(540, G + 80, 1.1, lt); hum(820, G, 1.0, B2({ arms: ['cheer', 'hip'], eyes: 'happy', mouth: 'grin' })); bLabel('BALI', 540, 520, 100, lt, 0); },
  (p, lt, k) => { envBeach(lt); bVan(540, G + 80, 1.0, 0); fx(() => { for (const sd of [-1, 1]) cbLine([[160, 900 - sd * 380], [920, 900 + sd * 380]], { w: 60, c: '#e0303a' }); }); epBig('GRANDE ERRO', 540, 520, 100, k, '#e0303a'); FIXP(); },
]);
seq('cadeia', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt, k) => { setCourtE(lt); cbShape(cbP.rr(330, 640, 420, 480, 16), '#6a2a1e', { bb: [640, 1120], shade: 8, lw: 7 }); cbText('LEI', 540, 800, 90, { color: '#f2c440', stroke: 0 }); cbText('INDONÉSIA', 540, 900, 44, { color: '#f2c440', stroke: 0 }); bGavel(820, 1000, 1.2, Math.sin(lt * 8) * 0.3); epCard('PORNÔ', 540, 520, 90, k, '#e0303a', '#ffffff'); FIXP(); },
  (p, lt, k) => { setPrisonBlock(lt, {}); for (let b = 0; b < 8; b++) cbLine([[40 + b * 145, -600], [40 + b * 145, 2400]], { w: 18, c: 'rgba(80,88,96,0.9)' }); epBig('= CADEIA', 540, 860, 110, k, '#e0303a'); FIXP(); },
  (p, lt, k) => { setStreetClose(lt); for (let i = 0; i < 3; i++) hum(260 + i * 260, G + 20, 0.95, P2(COP_B(i), { arms: ['point', 'hip'], eyes: 'open', mouth: 'roar', walk: 1, focus: i === 0 ? 'cop' : null })); for (let i = 0; i < 2; i++) if (mod(lt * 3 + i * 0.5, 1) < 0.5) cbGlow(i ? 900 : 180, 300, 260, i ? '#3a6aff' : '#ff3a3a', 0.6); epCard('POLÍCIA!', 540, 520, 90, k, '#1b1b20', '#ffffff'); },
  (p, lt) => { lRoom('#f4eef4', '#c8b8a8', {}); ringLight(860, 860, 0.9, lt); const d = pk(p, 0.25); bDoor(220, G + 10, 1.0, '', {}); for (let i = 0; i < 2; i++) hum(lerp(200, 380 + i * 170, d), G + 20, 0.95, P2(COP_B(i), { arms: ['point', 'hip'], eyes: 'open', mouth: 'roar', look: 0.6, walk: d < 1 ? 1 : 0 })); hum(880, G + 40, 1.0, B2({ arms: ['up', 'up'], eyes: 'wide', mouth: 'o', look: -0.6, flip: true })); },
  (p, lt) => { envImmigration(lt, 'POLÍCIA · BALI'); hum(540, G + 60, 1.1, P2(BB_JAIL, { arms: ['hold', 'hold'], eyes: 'open', mouth: 'frown' })); cbCamera(900, 500, 1.0, { flash: mod(lt * 2, 1) < 0.15 ? 1 : 0 }); },
  (p, lt, k) => { setPrisonBlock(lt, {}); hum(540, G + 80, 1.15, P2(BB_JAIL, { arms: ['hold', 'hold'], eyes: 'teary', mouth: 'frown' })); for (let b = 0; b < 8; b++) cbLine([[40 + b * 145, -600], [40 + b * 145, 2400]], { w: 18, c: 'rgba(80,88,96,0.9)' }); epBig('15 ANOS', 540, 520, 120, k, '#e0303a'); },
]);
seq('multa', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt, k) => { setCourtE(lt); hum(540, G - 120, 1.0, P2({ ...PEOPLE(3), cloth: { type: 'robe', color: '#15151a', belt: false }, key: 'judge' }, { arms: ['hold', 'down'], eyes: 'open', mouth: 'flat' })); bGavel(760, 1040, 1.1, Math.sin(lt * 10) * 0.4); epCard('A PENA FINAL?', 540, 520, 80, k); },
  (p, lt, k) => { setCourtE(lt); cbTable(1100, -300, 1400, '#6a3a1e'); cbShape(cbP.ell(540, 980, 170, 170), '#e8b830', { bb: [810, 1150], shade: 10, lw: 8 }); cbShape(cbP.ell(540, 980, 130, 130), '#f2c440', { flat: true, shade: 0, lw: 4 }); cbText('$', 540, 1030, 150, { color: '#8a6210', stroke: 0 }); epBig('US$ 12', 540, 560, 130, k, '#2a8a4a'); FIXP(); },
  (p, lt, k) => { envPenthouse(lt); hum(540, G + 140, 1.1, B2({ arms: ['cheer', 'hip'], eyes: 'happy', mouth: 'grin' })); moneyTag(540, 560, 1.3, 12, 1, { pre: 'US$ ', count: PT(p) / 0.6 }); },
  (p, lt, k) => { envPenthouse(lt); cbStopwatch(540, 860, 1.8, PT(p) * 4); epBig('30 SEGUNDOS', 540, 520, 100, k, '#e0303a'); FIXP(); },
]);
// ---------------------------------------------------------------- the last challenge → the baby
seq('ultimo', { fixed: true }, [
  (p, lt) => { envStage(lt, '#1f3a8a'); bBox(540, G + 60, 1.2, lt, 0, 0.3); FIXP(); },
  (p, lt, k) => { envStage(lt, '#1f3a8a'); bBox(540, G + 60, 1.35, lt, 0, 0.5 + pk(p, 0.8) * 0.5); epCard('O ÚLTIMO DESAFIO', 540, 520, 76, k, '#e0303a', '#ffffff'); FIXP(); },
]);
seq('quatrocentos', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt, k) => { lRoom('#f6f4f0', '#d8d2c6', { pattern: 'stripes' }); bDoor(1000, G + 10, 1.0, '', {}); bQueue(lt, 7, G + 60, 0.9, { x0: 860, gap: 130, walk: true, seed: 3 }); bCounter(countUp(400, PT(p) / 0.8), 540, 560, 160, k, '#e0303a', 'HOMENS'); FIXP(); },
  (p, lt, k) => { setClinic(lt); cbNoSign(540, 860, 300, k); epBig('SEM PROTEÇÃO', 540, 1180, 80, k, '#e0303a'); FIXP(); },
  (p, lt, k) => { setNursery({}); for (let r = 4; r > 0; r--) cbShape(cbP.ell(540, 860, r * 100, r * 100), r % 2 ? '#e0303a' : '#ffffff', { flat: true, shade: 0, lw: 6 }); epCard('O OBJETIVO?', 540, 520, 90, k); FIXP(); },
  (p, lt, k) => { setNursery({}); cbCrib(540, 1240, 1.3, false, {}); for (let i = 0; i < 6; i++) cbHeart(300 + i * 90, 600 + Math.sin(lt * 3 + i) * 30, 1.0, '#ff8ab0'); epCard('ENGRAVIDAR', 540, 520, 90, k, '#ff4f9a', '#ffffff'); FIXP(); },
]);
seq('barriga', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt, k) => { setAwards(lt); paparazzi(lt); hum(540, G + 20, 1.1, P2(BB_BELLY, { arms: ['hold', 'wave'], eyes: 'happy', mouth: 'grin' })); flashPop(PT(p), 0.1); },
  (p, lt, k) => { setAwards(lt); hum(540, G + 900, 2.2, P2(BB_BELLY, { arms: ['hold', 'hold'], eyes: 'happy', mouth: 'grin' })); epCard('GRÁVIDA?!', 540, 520, 90, k, '#ff8ab0', '#ffffff'); FIXP(); },
  (p, lt, k) => { setDressing(lt); cbTable(1150, 100, 980, '#e8e4dc'); cbShape(cbP.ell(540, 1050, 220, 150), '#f4d2bc', { bb: [900, 1200], shade: 10, lw: 7 }); cbShape(cbP.rr(700, 900, 200, 90, 12), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('SILICONE', 800, 960, 30, { color: '#e0303a', stroke: 0 }); cbStamp('FALSA', 540, 700, 120, pk(p, 0.2, 0.2), '#e0303a', -0.15); FIXP(); },
  (p, lt, k) => { setAngryStreet(lt); for (let i = 0; i < 4; i++) hum(160 + i * 250, G + (i % 2) * 30, 0.9, P2(FAN(i), { arms: ['hold', 'hold'], eyes: 'wide', mouth: 'o', focus: null, hold: bPhoneHold(lt + i, false) })); epCard('SÓ PRA CHAMAR ATENÇÃO', 540, 520, 58, k, '#e0303a', '#ffffff'); },
]);
seq('hospital', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt) => { setMaternity(lt); cbCalendar(540, 860, 1.4, 'AGO', { month: 'AGOSTO', head: '#2f63d8' }); FIXP(); },
  (p, lt) => { setMaternity(lt); cbCalendar(540, 860, 1.4, 2026, { month: 'AGOSTO', head: '#2f63d8', flip: 1 - pk(p, 0.4) }); FIXP(); },
  (p, lt) => { s5Grad(['#cfe0f0', '#e8f0f8']); lSkyline(1200, '#9aa6b8', '#ffffff', 'lw', 500); s5Ground(1240, '#b8b4ac', '#9a968e', {}); cbShape(cbP.rr(140, 280, 800, 960, 10), '#f2ead8', { bb: [280, 1240], shade: 8, lw: 7 }); bDoor(540, 1240, 1.2, '', { c: '#3a4a6a' }); cbText('LINDO WING', 540, 560, 46, { color: '#3a4a6a', stroke: 0 }); paparazzi(lt, 4); },
  (p, lt, k) => { setMaternity(lt); ctx.save(); ctx.translate(540, 640); ctx.scale(1.6, 1.6); cbShape(cbP.poly([[-80, 40], [-80, -30], [-40, 10], [0, -50], [40, 10], [80, -30], [80, 40]]), '#f2c440', { bb: [-50, 40], shade: 6, lw: 5 }); ctx.restore(); epCard('O HOSPITAL DOS PRÍNCIPES', 540, 520, 52, k, '#2f63d8', '#ffffff'); FIXP(); },
  (p, lt, k) => { setPalace(lt); hum(540, G + 40, 1.05, P2(RICHGUEST(1), { hat: 'crown', arms: ['wave', 'hip'], eyes: 'happy', mouth: 'smile' })); epCard('PRÍNCIPE WILLIAM', 540, 1180, 70, k, '#ffffff', '#2f63d8'); },
  (p, lt, k) => { setMaternity(lt); cbHearts(540, 760, lt, 6); hum(540, G + 40, 1.15, P2(BB_MOM, { arms: ['hold', 'hold'], eyes: 'happy', mouth: 'smile', hold: BABY })); epCard('UM BEBÊ', 540, 520, 90, k, '#ffffff', '#2f63d8'); },
  (p, lt) => { setMaternity(lt); hum(540, G + 1350, 2.6, P2(BB_MOM, { arms: ['hold', 'hold'], eyes: 'happy', mouth: 'smile', hold: BABY })); FIXP(); },
  (p, lt) => { envStage(lt, '#1f3a8a'); bBox(540, G + 60, 1.3, lt, pk(p, 0.8), 1); FIXP(); },
  (p, lt, k) => { envStage(lt, '#1f3a8a'); bBox(540, G + 60, 1.3, lt, 1, 1); ctx.save(); ctx.translate(540, G - 460); cbBaby(0, 0, 1.2, { blanket: '#9fd0ff', bow: '#2f63d8' }); ctx.restore(); epCard('MUDOU TUDO', 540, 520, 80, k, '#e0303a', '#ffffff'); FIXP(); },
  (p, lt) => { setMaternity(lt); cbGlow(540, 900, 600, '#fff2a8', 0.5); hum(540, G + 1600, 2.9, P2(BB_MOM, { arms: ['hold', 'hold'], eyes: 'closed', mouth: 'smile', hold: BABY })); bLabel('PRA SEMPRE', 540, 520, 90, lt, 0); FIXP(); },
]);
seq('pai', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt, k) => { bLondon(lt); bQueue(lt, 9, G + 80, 0.8, { x0: 1180, gap: 130 }); fx(() => { ctx.save(); ctx.translate(540, 760); ctx.scale(k, k); cbText('?', 0, 120, 420, { color: '#ffd23f', stroke: 14 }); ctx.restore(); }); epCard('E O PAI?', 540, 520, 90, k); FIXP(); },
  (p, lt, k) => { setMaternity(lt); hum(540, G + 40, 1.15, P2(BB_MOM, { arms: ['hold', 'shrug'], eyes: 'happy', mouth: 'smirk', hold: BABY })); for (let i = 0; i < 3; i++) cbText('?', [200, 260, 330][i], [620, 900, 760][i] + Math.sin(lt * 3 + i) * 20, 120, { color: '#2f63d8', stroke: 8 }); epCard('NEM VOCÊ SABE', 540, 520, 76, k, '#e0303a', '#ffffff'); },
]);
seq('fim', { z1: 1.0, z2: 1.3, ty: 900 }, [
  (p, lt, k) => { envPenthouse(lt); hum(540, G + 40, 1.15, P2(BB, { arms: ['hold', 'hold'], eyes: 'happy', mouth: 'grin', hold: BABY })); epCard('MÃE', 540, 520, 90, k, '#ff8ab0', '#ffffff'); },
  (p, lt, k) => { envPenthouse(lt); money(26, 'fim'); cbMoneyStack(220, G + 60, 1.2, 5, 1); cbMoneyStack(880, G + 60, 1.2, 6, 1); hum(540, G + 40, 1.15, P2(BB, { arms: ['hold', 'hold'], eyes: 'happy', mouth: 'grin', hold: BABY })); epCard('MILIONÁRIA', 540, 520, 90, k, '#2a8a4a', '#ffffff'); },
  (p, lt, k) => { setAngryStreet(lt); for (let i = 0; i < 6; i++) hum(60 + i * 192, G + 140, 0.72, P2(PEOPLE(i), { arms: ['hold', 'hold'], eyes: 'open', mouth: 'o', flip: i > 2, look: i > 2 ? -0.4 : 0.4, focus: null, hold: bPhoneHold(lt + i) })); epCard('O MUNDO ESPERA…', 540, 520, 70, k); },
  (p, lt, k) => { setAngryStreet(lt); for (let i = 0; i < 3; i++) placard(240 + i * 300, 760, 1.0, ['E AGORA?', '#?', 'QUAL É?'][i], lt, '#ffd23f', i); epCard('ESPERA…', 540, 520, 80, k); },
  (p, lt, k) => { envStage(lt, '#1f3a8a'); bBox(540, G - 40, 0.9, lt, 0, 0.6); hum(240, G + 60, 1.0, B2({ arms: ['point', 'hip'], eyes: 'happy', mouth: 'smirk', look: 0.6 })); fx(() => blueName('BONNIE BLUE', 540, 480, 0.9, k)); epCard('PRÓXIMO DESAFIO?', 540, 700, 64, pk(p, 0.3, 0.4), '#e0303a', '#ffffff'); FIXP(); },
]);
