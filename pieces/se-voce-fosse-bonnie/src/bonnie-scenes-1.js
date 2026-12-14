// =====================================================================
//  SCENES «Se você fosse… Bonnie Blue» — part 1: the hook → the English village → the NHS office → Australia →
//  OnlyFans → the rule of shock → Schoolies → Fiji → famous. Same panel engine as Epstein: every action is cut into
//  PANELS on the words (p.panel), each panel a new illustration where she DOES something. Nothing explicit: the
//  stunts are numbers, clocks, counters, a closed door and a queue of fully dressed men in blue balaclavas.
// =====================================================================
const bLabel = (str, x, y, size, lt, t0, rot = -0.04) => label(str, x, y, size, inK(lt, t0, 0.3), '#ffd23f', CB.line, rot);
const bBlue = (str, x, y, size, k, rot = -0.03) => epCard(str, x, y, size, k, '#2f63d8', '#ffffff', rot);
const bRed = (str, x, y, size, k, rot = -0.03) => epCard(str, x, y, size, k, '#e0303a', '#ffffff', rot);
const pk = (p, d = 0.45, from = 0) => EZ.o3(clamp((PT(p) - from) / d));
const after = (p, w, d = 0.35) => { const t = cue(p, w); return t > 0 ? inK(TT - p.base, t, d) : 0; };

// ---- maps from the real coastlines (Natural Earth via d3-geo, as in the earlier episodes)
const BMAP_CACHE = {};
function bProj(box) { const k = box.join(','); if (!BMAP_CACHE[k]) BMAP_CACHE[k] = D3.geoMercator().fitExtent([[-80, 260], [1160, 1620]], { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [[box[0], box[1]], [box[2], box[3]]] } }); return BMAP_CACHE[k]; }
function bMap(box, lt, o = {}) {
  const pr = bProj(box);
  s5Grad(['#9fd6f0', '#8ccbea', '#7cc0e4']); ctx.save(); ctx.globalAlpha = 0.3; for (let i = 0; i < 14; i++) cbLine([[-600, i * 200 - 700 + Math.sin(lt + i) * 6], [1700, i * 200 - 500 + Math.sin(lt + i) * 6]], { w: 3, c: '#ffffff' }); ctx.restore();
  ctx.save(); ctx.beginPath(); D3.geoPath(pr, ctx)(GEO_LAND); ctx.fillStyle = '#f0e4c6'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
  if (o.hi) { ctx.save(); ctx.beginPath(); D3.geoPath(pr, ctx)(GEO_LAND); ctx.clip(); const [x, y] = pr(o.hi[0]); const g = ctx.createRadialGradient(x, y, 10, x, y, o.hi[1]); g.addColorStop(0, 'rgba(255,210,63,0.9)'); g.addColorStop(1, 'rgba(255,210,63,0)'); ctx.fillStyle = g; ctx.fillRect(x - o.hi[1], y - o.hi[1], o.hi[1] * 2, o.hi[1] * 2); ctx.restore(); }
  return (ll) => pr(ll);
}
function bPinAt(xy, lt, t0, s = 1.3, c = '#e0403a') { if (lt < t0) return; const k = inK(lt, t0, 0.3); ctx.save(); ctx.translate(xy[0], xy[1]); ctx.scale(k, k); cbPin(0, 0, s, c); ctx.restore();
  for (let i = 0; i < 3; i++) { const u = mod((lt - t0) * 0.9 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.lineWidth = 7; ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(xy[0], xy[1], 16 + u * 120, 0, TAU); ctx.stroke(); ctx.restore(); } }
function bRoute(a, b, u, o = {}) {   // a dashed arc a → b, a plane flying along it (u 0..1)
  const mx = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - (o.arc ?? 260), q = (t) => [(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * mx + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * my + t * t * b[1]];
  ctx.save(); ctx.setLineDash([22, 18]); ctx.lineWidth = 9; ctx.strokeStyle = o.c || '#e0403a'; ctx.lineCap = 'round'; ctx.beginPath(); for (let t = 0; t <= u; t += 0.02) { const [x, y] = q(t); t ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
  if (o.plane !== false && u > 0.02) { const [x, y] = q(u), [x2, y2] = q(Math.min(1, u + 0.02)); cbPlane(x, y, o.ps || 0.7, Math.atan2(y2 - y, x2 - x)); }
}
const LL = { notts: [-1.15, 52.95], london: [-0.13, 51.5], gold: [153.4, -28.0], fiji: [178.0, -17.8], bali: [115.2, -8.65], sydney: [151.2, -33.9],
  glasgow: [-4.25, 55.86], newcastle: [-1.6, 54.97], leeds: [-1.55, 53.8], sheffield: [-1.47, 53.38], lincoln: [-0.54, 53.23], oxford: [-1.26, 51.75], cambridge: [0.12, 52.2] };
const BOX = { uk: [-8.5, 49.6, 2.6, 58.8], world: [-20, -46, 179.9, 62], aus: [112, -44, 179.9, -10], bali: [-12, -16, 135, 58] };

// ---- props
function bCounter(str, x, y, size, k, c = '#e0403a', sub) { epBig(str, x, y, size, k, c, sub); }
const countUp = (n, u) => Math.round(n * EZ.o3(clamp(u))).toLocaleString('pt-BR');
function bCurtains(lt) { lRoom('#f6f4f0', '#e8e2d8', { pattern: 'stripes', fy: 1300 }); for (let i = 0; i < 9; i++) { const x = -500 + i * 260 + Math.sin(lt * 0.8 + i) * 6; cbShape(cbP.smooth([[x, -900], [x + 120, -900], [x + 140, 1300], [x - 10, 1300]]), i % 2 ? '#ffffff' : '#f1efea', { bb: [-900, 1300], shade: 5, lw: 3 }); } }
function bPhoneHold(lt, lit = true) { return (hx, hy) => cbPhone(hx, hy - 70, 0.55, { screen: () => { s5Grad(['#2f63d8', '#6fa0ff'], -110, 110); if (lit && mod(lt * 2, 1) < 0.15) { ctx.fillStyle = '#ffffff'; ctx.fillRect(-60, -110, 120, 220); } } }); }
function bBox(x, y, s, lt, open = 0, glow = 0) {   // the mystery gift box: blue, a gold ribbon, a «?»
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(lt * 9) * 0.02 * glow);
  if (glow) { cbGlow(0, -160, 420 * glow, '#fff2a8', 0.6 * glow); cbRays(0, -160, 700, 700, lt * 0.3, 0.12 * glow); }
  cbShape(cbP.rr(-200, -260, 400, 260, 16), '#2f63d8', { bb: [-260, 0], shade: 10, lw: 7 }); cbShape(cbP.rr(-30, -260, 60, 260, 4), '#f2c440', { flat: true, shade: 0, lw: 5 });
  ctx.save(); ctx.translate(0, -260 - open * 160); ctx.rotate(-open * 0.5); cbShape(cbP.rr(-220, -70, 440, 80, 14), '#3f73e8', { bb: [-70, 10], shade: 8, lw: 7 }); cbShape(cbP.rr(-30, -70, 60, 80, 4), '#f2c440', { flat: true, shade: 0, lw: 5 });
  for (const sd of [-1, 1]) cbShape(cbP.smooth([[0, -70], [sd * 90, -150], [sd * 120, -90], [sd * 40, -66]]), '#f2c440', { bb: [-150, -66], shade: 5, lw: 5 }); ctx.restore();
  if (open < 0.3) cbText('?', 0, -70, 170, { color: '#ffffff', stroke: 10 });
  ctx.restore();
}
function bPortrait(lt, k) {   // the blue studio portrait (reference photo 2): blue backdrop, her straight to camera, sparkle
  s5Grad(['#3f7ae0', '#2f63d8', '#1f4fb8']); cbGlow(540, 760, 700, '#8fc0ff', 0.5); for (let i = 0; i < 14; i++) { const R = RNG('pt' + i); if (mod(lt * 1.3 + i * 0.37, 1) < 0.12) cbSparkle(R.r(80, 1000), R.r(300, 1500), 22); }
  hum(540, G + 330, 1.55, B2({ arms: ['down', 'down'], eyes: 'wide', mouth: 'flat', look: 0 }));
  fx(() => blueName('BONNIE BLUE', 540, 470, 1, k));
}
function blueName(str, x, y, s, k, rot = -0.03) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k); const w = Math.max(420, cbTextW(str, 84) + 100);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowOffsetY = 14; ctx.shadowBlur = 18; cbShape(cbP.rr(-w / 2, -100, w, 200, 30), '#ffffff', { flat: true, shade: 0, lw: 7 }); ctx.restore();
  cbShape(cbP.rr(-w / 2, -100, w, 200, 30), '#ffffff', { bb: [-100, 100], shade: 6, lw: 7 }); ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2, -100, w, 200, 30); ctx.clip(); ctx.fillStyle = '#2f63d8'; ctx.fillRect(-w / 2, -100, w, 54); ctx.restore();
  ctx.beginPath(); ctx.roundRect(-w / 2, -100, w, 200, 30); ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.stroke(); cbText(str, 0, 70, 84, { color: '#2f63d8' }); ctx.restore(); }
function bQueue(lt, n, y, s, o = {}) {   // the queue: fully dressed men in blue balaclavas, walking towards a closed door
  for (let i = n - 1; i >= 0; i--) { const x = (o.x0 ?? 1300) - i * (o.gap ?? 150) + (o.walk ? mod(lt * 60, o.gap ?? 150) : 0);
    hum(x, y - i * (o.rise ?? 0), s * (1 - i * (o.shrink ?? 0)), P2(MASKED(i + (o.seed || 0)), { arms: [['down', 'down'], ['cross', 'cross'], ['hold', 'down'], ['down', 'hold']][i % 4], look: -0.4, flip: true, walk: o.walk ? 1 : 0, focus: null, hold: i % 4 === 2 ? bPhoneHold(lt + i, false) : null })); }
}
function bDoor(x, y, s, str, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-150, -520, 300, 520, 10), o.frame || '#3a2a22', { bb: [-520, 0], shade: 6, lw: 7 }); cbShape(cbP.rr(-120, -490, 240, 490, 8), o.c || '#2a2e3a', { bb: [-490, 0], shade: 8, lw: 5 });
  cbShape(cbP.ell(80, -240, 14, 14), '#e8c14a', { flat: true, shade: 0, lw: 3 }); if (str) { cbShape(cbP.rr(-90, -420, 180, 80, 12), o.sign || '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText(str, 0, -366, o.ts || 42, { color: o.tc || '#e0303a', stroke: 0 }); } ctx.restore(); }
function bClockSpin(x, y, s, lt, speed = 6) { cbClock(x, y, s, mod(lt * speed, 12), mod(lt * speed * 60, 60)); }
function bNews(x, y, s, rot, title, sub) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.rr(-220, -280, 440, 560, 8), '#f4f1e8', { bb: [-280, 280], shade: 6, lw: 5 });
  cbText('THE NEWS', 0, -220, 40, { color: '#1b1b20', stroke: 0 }); cbLine([[-190, -196], [190, -196]], { w: 4, c: '#1b1b20' }); cbText(title, 0, -110, title.length > 9 ? 44 : 64, { color: '#e0303a', stroke: 0 });
  ctx.save(); ctx.beginPath(); ctx.rect(-190, -60, 200, 180); ctx.clip(); s5Grad(['#9fc4f0', '#6a8ac8'], -60, 120); hum(-90, 220, 0.42, B2({ focus: null, eyes: 'happy', mouth: 'grin' })); ctx.restore();
  for (let k = 0; k < 7; k++) cbLine([[30, -50 + k * 28], [190, -50 + k * 28]], { w: 4, c: '#a8a49a' }); if (sub) cbText(sub, 0, 200, 34, { color: '#1b1b20', stroke: 0 }); ctx.restore(); }
function bPassport(x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.rr(-200, -270, 400, 540, 24), '#7a1a2a', { bb: [-270, 270], shade: 8, lw: 7 }); cbText('PASSPORT', 0, -150, 46, { color: '#f2c440', stroke: 0 }); cbShape(cbP.ell(0, 10, 80, 80), 'rgba(242,196,64,0.25)', { flat: true, shade: 0, lw: 4 }); cbText('UK', 0, 30, 60, { color: '#f2c440', stroke: 0 }); ctx.restore(); }
function bPetition(x, y, s, n, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-230, -320, 460, 640, 10), '#ffffff', { bb: [-320, 320], shade: 6, lw: 6 }); cbText('PETIÇÃO', 0, -240, 58, { color: '#e0303a', stroke: 0 });
  for (let k = 0; k < Math.min(14, n); k++) { ctx.save(); ctx.globalAlpha = 0.9; cbLine([[-180, -170 + k * 34], [-180 + 60 + ((k * 37) % 150), -186 + k * 34 + Math.sin(k + lt) * 4], [-40 + ((k * 53) % 200), -170 + k * 34]], { w: 4, c: '#2a4a9a', curve: true }); ctx.restore(); } ctx.restore(); }
function bLaptopScreen(title, lines, c = '#2f63d8') { return () => { s5Grad(['#ffffff', '#eef4ff'], -95, 95); ctx.fillStyle = c; ctx.fillRect(-150, -95, 300, 44); cbText(title, 0, -62, 26, { color: '#ffffff', stroke: 0 }); (lines || []).forEach((l, i) => { cbShape(cbP.rr(-120, -36 + i * 42, 240, 32, 8), '#ffffff', { flat: true, shade: 0, lw: 3 }); cbText(l, -110 + cbTextW(l, 20) / 2, -13 + i * 42, 20, { color: '#3a4050', stroke: 0 }); }); }; }

// ---------------------------------------------------------------- HOOK
scene('hook', { fixed: true }, (p, lt) => {
  const P = p.panel, ls = PT(p), tB = cue(p, 'Bonnie');
  if (P === 0) {   // «A sua vida… se você fosse»: THE selfie (reference photo 1): white curtains, the crowd in blue balaclavas behind her
    bCurtains(lt);
    const back = [[150, G - 40, 0.92], [380, G - 90, 0.86], [700, G - 90, 0.86], [930, G - 40, 0.92], [40, G + 60, 1.0], [1040, G + 60, 1.0], [560, G - 150, 0.8]];
    back.forEach(([x, y, s], i) => hum(x, y, s, P2(MASKED(i), { arms: [['cross', 'cross'], ['hold', 'down'], ['down', 'down'], ['hip', 'hold'], ['down', 'down'], ['cross', 'cross'], ['hold', 'down']][i], look: (540 - x) / 900, focus: null, hold: [1, 6].includes(i) ? bPhoneHold(lt + i) : null })));
    const k = EZ.o3(clamp(ls / 0.5));
    hum(560, G + 1050, 2.7 * lerp(0.92, 1, k), B2({ arms: ['down', 'up'], eyes: 'happy', mouth: 'grin', look: 0.15, hold: bPhoneHold(lt), _tilt: -0.06 }));
    flashPop(ls, 0.05); focusAt(540, 960, 1, 'FIX');
  } else {   // «Bonnie Blue»: the blue portrait (reference photo 2) + her name
    bPortrait(lt, inK(lt, tB - 0.05, 0.3)); flashPop(lt, tB); speedLines(lt, 0.18); focusAt(540, 960, 1, 'FIX');
  }
});
scene('h1057', { fixed: true }, (p, lt) => {   // «Dormiu com 1.057 homens | num só dia»
  const P = p.panel, tM = cue(p, 'mil'), tH = cue(p, 'homens');
  if (P === 0) { lRoom('#f6f4f0', '#d8d2c6', { pattern: 'stripes' }); bDoor(980, G + 10, 1.1, '', {}); bQueue(lt, 7, G + 40, 0.95, { x0: 820, gap: 140, walk: true });
    bCounter(lt > tM ? countUp(1057, (lt - tM) / 1.2) : '0', 540, 480, 150, inK(lt, tM - 0.1, 0.3), '#e0303a', lt > tH ? 'HOMENS' : null); }
  else { s5Grad(['#1f2a4a', '#2f3f6a']); cbRays(540, 900, 1500, 1500, lt * 0.2, 0.08); bClockSpin(540, 820, 2.2, lt, 14); bRed('1 DIA', 540, 1250, 110, pk(p, 0.35)); epCard('1.057', 540, 520, 90, pk(p, 0.3), '#ffffff', '#e0303a'); }
  focusAt(540, 960, 1, 'FIX');
});
scene('hbali', { fixed: true }, (p, lt) => {   // «Foi presa em Bali»
  const tP = cue(p, 'presa'), tB = cue(p, 'Bali'), ls = PT(p);
  setPrisonBlock(lt, {}); hum(540, G + 120, 1.3, P2(BB_JAIL, { arms: ['hold', 'hold'], eyes: 'open', mouth: 'smirk', look: 0.2 }));
  for (let b = 0; b < 8; b++) { const x = 40 + b * 145, k = clamp((lt - tP) / 0.25); cbLine([[x, lerp(-1400, -300, EZ.back(k))], [x, lerp(-1400, -300, EZ.back(k)) + 2600]], { w: 18, c: 'rgba(80,88,96,0.9)' }); }
  stamp('PRESA', 540, 520, 120, lt, tP + 0.1); bLabel('BALI', 540, 1180, 100, lt, tB);
  focusAt(540, 960, 1, 'FIX');
});
scene('hmilhao', { fixed: true }, (p, lt) => {   // «Diz que ganha um milhão por mês»
  const tM = cue(p, 'milhão');
  s5Grad(['#ffe28a', '#ffc94a', '#f2a83a']); cbRays(540, 800, 1500, 1500, lt * 0.4, 0.2);
  cbMoneyStack(300, G + 60, 1.3, 6, 1); cbMoneyStack(800, G + 60, 1.3, 5, 1);
  hum(540, G + 300, 1.15, B2({ arms: ['cheer', 'cheer'], eyes: 'happy', mouth: 'grin', jump: hopM(lt, tM, 50) }));
  bBillRain(lt, 26, 'mi'); moneyTag(540, 470, 1.4, 1000000, inK(lt, tM - 0.1, 0.3), { pre: 'US$ ', count: (lt - tM + 0.1) / 0.8 }); epCard('POR MÊS', 540, 640, 60, after(p, 'mês'), '#2f63d8', '#ffffff');
  focusAt(540, 960, 1, 'FIX');
});
scene('hdesafio', { fixed: true }, (p, lt) => {   // «Mas um desses desafios… | mudou a vida dela pra sempre»
  const P = p.panel;
  s5Grad(['#0e1430', '#1f2a5a', '#2a3a7a']); cbSpot(540, -300, 0.8);
  bBox(660, G + 40, 1.15, lt, 0, P === 1 ? pk(p, 0.6) : 0.15);
  hum(250, G + 40, 1.05, B2({ arms: P === 1 ? ['point', 'down'] : ['hip', 'down'], eyes: 'open', mouth: P === 1 ? 'o' : 'flat', look: 0.8 }));
  if (P === 0) bLabel('UM DESAFIO…', 540, 520, 80, lt, 0.1); else bRed('MUDOU TUDO', 540, 520, 86, pk(p, 0.3));
  focusAt(540, 960, 1, 'FIX');
});

// ---------------------------------------------------------------- 1999: a village in England
scene('nasce', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Você nasce em 99, | numa vila da Inglaterra»
  const P = p.panel;
  if (P === 0) { const m = bMap(BOX.uk, lt); const xy = m(LL.notts); bPinAt(xy, lt, 0.2); epCard('1999', 300, 520, 110, pk(p, 0.4), '#ffffff', '#2f63d8'); focusAt(540, 960, 1, 'FIX'); }
  else { setVillage(lt, {}); hum(540, G, 1.05, P2(MOM_B, { arms: ['hold', 'hold'], eyes: 'happy', mouth: 'grin', look: 0.3, walk: 0.8, hold: (hx, hy) => cbBaby(hx - 30, hy - 20, 0.95, { blanket: '#9fd0ff', bow: '#2f63d8' }) })); cbHearts(470, 860, lt, 5);
    bLabel('INGLATERRA', 540, 520, 80, lt, cue(p, 'Inglaterra')); }
});
scene('tia', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Seu nome é Tia»
  const tT = cue(p, 'Tia');
  setHome({}); hum(540, G + 40, 1.0, P2(BB_KID, { arms: ['wave', 'down'], eyes: 'happy', mouth: 'grin', jump: hopM(lt, tT, 40) }));
  fx(() => blueName('TIA', 540, 520, 1, inK(lt, tT - 0.05, 0.3)));
});
scene('normal', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Vida normal. | Escola normal.»
  const P = p.panel, k = pk(p, 0.35);
  if (P === 0) { setHome({}); cbTable(1250, 200, 900, '#c98a5e'); hum(540, G, 0.75, P2(BB_KID, { arms: ['hold', 'down'], eyes: 'happy', mouth: 'smile', hold: (hx, hy) => cbShape(cbP.ell(hx, hy - 10, 50, 22), '#ffffff', { bb: [hy - 30, hy + 10], shade: 4, lw: 4 }) })); epCard('VIDA NORMAL ✓', 540, 520, 66, k, '#ffffff', '#2a8a4a'); }
  else { setSchool(['ABC', '1 + 1 = 2'], {}); hum(540, G + 40, 0.8, P2(BB_KID, { cloth: { type: 'dress', color: '#2a3a6a', trim: '#ffffff' }, arms: ['up', 'down'], eyes: 'happy', mouth: 'grin' })); epCard('ESCOLA NORMAL ✓', 540, 520, 62, k, '#ffffff', '#2a8a4a'); }
});
scene('namorado', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Namorado da escola»
  setSchoolFront(lt);
  hum(400, G, 0.95, P2(BB_TEEN, { arms: ['hold', 'down'], eyes: 'happy', mouth: 'grin', look: 0.6 })); hum(680, G, 1.0, P2(HUSB_TEEN, { arms: ['down', 'hold'], eyes: 'happy', mouth: 'smile', look: -0.6, flip: true }));
  cbHearts(540, 820, lt, 7); epCard('NAMORADO DA ESCOLA', 540, 520, 58, pk(p, 0.35), '#ff8ab0', '#ffffff');
});
// ---------------------------------------------------------------- 18: the NHS office
scene('nhs', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Aos dezoito, vai pra um escritório do NHS, | o SUS inglês. | Das nove às cinco.»
  const P = p.panel, k = pk(p, 0.35);
  setModernOffice(lt); cbTable(1180, 120, 960, '#e8e4dc');
  for (let i = 0; i < 4; i++) cbShape(cbP.rr(160 + i * 8, 1080 - i * 22, 200, 20, 3), '#ffffff', { flat: true, shade: 0, lw: 3 });
  cbLaptop(760, 1120, 0.9, { screen: bLaptopScreen('CURRÍCULOS', ['Nome: ______', 'Vaga: enfermeira', 'Vaga: médico'], '#005eb8') });
  if (P < 2) { hum(470, G + 60, 1.05, P2(BB_NHS, { arms: ['hold', 'point'], eyes: 'happy', mouth: 'smile', look: 0.4, hold: holdPaper('CV') }));
    if (P === 0) epCard('NHS', 540, 520, 110, k, '#005eb8', '#ffffff'); else { epCard('= SUS INGLÊS', 540, 520, 72, k, '#2a8a4a', '#ffffff'); cbShape(cbP.poly([[860, 600], [900, 600], [900, 640], [940, 640], [940, 680], [900, 680], [900, 720], [860, 720], [860, 680], [820, 680], [820, 640], [860, 640]]), '#e0303a', { flat: true, shade: 0, lw: 4 }); } }
  else { bClockSpin(780, 520, 1.3, lt, 3); hum(450, G + 60, 1.05, P2(BB_NHS, { arms: ['hold', 'hold'], eyes: 'closed', mouth: 'o', look: 0.2, _tilt: 0.15 })); epCard('9 → 5', 300, 520, 90, k); }
});
// ---------------------------------------------------------------- 22: married, off to Australia
scene('casa', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Casa com o namorado. | Vocês se mudam pra Austrália.»
  const P = p.panel;
  if (P === 0) { setOutside({}); cbArch(540, G + 20, 1.2); hum(420, G, 1.0, P2(BB_BRIDE, { arms: ['hold', 'down'], eyes: 'happy', mouth: 'grin', look: 0.5 })); hum(660, G, 1.05, P2(HUSB_B, { cloth: { type: 'tunic', color: '#2a2f3a' }, outfit: 'suit', tie: '#2f63d8', arms: ['down', 'hold'], eyes: 'happy', mouth: 'grin', look: -0.5, flip: true }));
    cbHearts(540, 760, lt, 8); cbConfetti('wed', 30); epCard('VOCÊ CASA', 540, 520, 80, pk(p, 0.35), '#ffffff', '#e0303a'); }
  else { const m = bMap(BOX.world, lt); const a = m(LL.london), b = m(LL.sydney); bRoute(a, b, pk(p, 1.4), { arc: 420 }); bPinAt(a, lt, cue(p, 'Vocês'), 0.9, '#2f63d8'); if (PT(p) > 1.2) bPinAt(b, PT(p), 1.2, 1.2);
    bLabel('AUSTRÁLIA', 760, 1180, 80, lt, cue(p, 'Austrália')); focusAt(540, 960, 1, 'FIX'); }
});
// ---------------------------------------------------------------- 23: the salary, the night, the account
scene('salario', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Mas o salário nunca vai te deixar rica»
  const tN = cue(p, 'nunca');
  setModernOffice(lt); hum(540, G, 1.05, P2(BB_HOME, { arms: ['hold', 'hold'], eyes: lt > tN ? 'teary' : 'open', mouth: 'frown', look: 0.1, hold: (hx, hy) => { ctx.save(); ctx.translate(hx - 30, hy - 60); ctx.rotate(-0.1); cbShape(cbP.rr(-80, -50, 160, 100, 6), '#e8f4e0', { bb: [-50, 50], shade: 4, lw: 4 }); cbText('$', 0, 20, 50, { color: '#2a8a4a', stroke: 0 }); ctx.restore(); } }));
  fx(() => { ctx.save(); ctx.translate(780, 560); ctx.rotate(0.3); ctx.lineWidth = 16; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(0, 0, 90, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgba(200,230,255,0.4)'; ctx.fill(); cbLine([[64, 64], [170, 170]], { w: 26, c: '#6a4a2a' }); ctx.restore(); });
  epCard('SALÁRIO', 340, 520, 70, pk(p, 0.3)); stamp('NUNCA RICA', 540, 1180, 70, lt, tN + 0.2);
});
scene('conta', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Até que uma noite… | você faz uma conta.»
  const P = p.panel;
  setNightBedroom(lt, false);
  hum(540, G + 20, 1.05, P2(BB_HOME, { arms: ['hold', 'point'], eyes: P ? 'wide' : 'open', mouth: P ? 'o' : 'flat', look: 0.3, hold: (hx, hy) => cbPhone(hx, hy - 60, 0.6, { screen: () => { s5Grad(['#ffffff', '#e8f0ff'], -110, 110); cbText(P ? '$$$' : '÷ × −', 0, 20, P ? 50 : 34, { color: P ? '#2a8a4a' : '#3a4050', stroke: 0 }); } }) }));
  if (P === 0) { cbShape(cbP.ell(880, 330, 70, 70), '#fff6c8', { flat: true, shade: 0, lw: 5 }); bLabel('UMA NOITE…', 540, 1180, 76, lt, 0.1); }
  else { for (let i = 0; i < 6; i++) { const u = mod(lt * 0.7 + i / 6, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText(['+', '$', '×', '%', '$', '='][i], 300 + i * 100, 700 - u * 300, 70, { color: '#ffd23f' }); ctx.restore(); }
    cbShape(cbP.ell(540, 300, 80, 90), '#fff2a0', { bb: [210, 390], shade: 5, lw: 6 }); cbGlow(540, 300, 200, '#fff2a0', 0.6); }
});
scene('onlyfans', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «E abre um OnlyFans. | Nome: | Bonnie Blue.»
  const P = p.panel;
  if (P < 2) { setNightBedroom(lt, false); cbTable(1200, 160, 920, '#c98a5e');
    cbLaptop(560, 1150, 1.3, { screen: P === 0 ? bLaptopScreen('ONLYFANS', ['Criar conta', 'E-mail: ____', 'Senha: ****'], '#00aff0') : bLaptopScreen('SEU NOME:', ['______'], '#00aff0') });
    hum(250, G + 60, 1.0, P2(BB_HOME, { arms: ['point', 'down'], eyes: 'happy', mouth: P ? 'o' : 'smirk', look: 0.8 }));
    if (P === 0) epCard('ONLYFANS', 540, 520, 90, pk(p, 0.3), '#00aff0', '#ffffff'); else epCard('NOME: ?', 540, 520, 90, pk(p, 0.3)); }
  else { bPortrait(lt, pk(p, 0.3)); flashPop(PT(p), 0.0); focusAt(540, 960, 1, 'FIX'); }
});
scene('segredo', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Logo você descobre o segredo. | Não é ser bonita. | É ser polêmica.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { s5Grad(['#1f2a4a', '#2f3f6a']); cbSpot(540, -300, 0.7); bBox(540, G - 200, 0.6, lt, 0, 0.3); hum(540, G + 60, 1.05, B2({ arms: ['hold', 'down'], eyes: 'wide', mouth: 'o', look: 0 })); epCard('O SEGREDO', 540, 520, 86, k); }
  else if (P === 1) { s5Grad(['#ffd9e8', '#ffc0d8']); hum(540, G + 40, 1.1, B2({ arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smile' })); epCard('BONITA', 540, 520, 100, k, '#ffffff', '#ff4f9a'); if (PT(p) > 0.35) fx(() => cbLine([[300, 520], [780, 360]], { w: 22, c: '#e0303a' })); }
  else { s5Grad(['#2a0f1a', '#5a1426']); cbRays(540, 900, 1500, 1500, lt * 0.5, 0.15); hum(540, G + 40, 1.1, B2({ arms: ['cheer', 'hip'], eyes: 'happy', mouth: 'grin', jump: hopM(PT(p), 0.05, 40) }));
    epCard('POLÊMICA ⚡', 540, 520, 100, k, '#e0303a', '#ffffff'); for (let i = 0; i < 5; i++) notif(220 + (i % 2) * 640, 700 + i * 140, 0.8, pk(p, 0.3, 0.2 + i * 0.12), 'Bonnie Blue', ['😱', '🔥', 'QUÊ?!', '???', '👀'][i], '#e0303a', '!'); }
});
scene('regra', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «A regra é simples: | anunciar algo tão absurdo… | que todo mundo comenta. | Até quem te odeia.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { setSchool(['REGRA Nº 1:', 'CHOCAR'], {}); hum(760, G + 40, 1.05, B2({ arms: ['point', 'hip'], eyes: 'happy', mouth: 'smirk', look: -0.7 })); epCard('A REGRA', 300, 520, 80, k); }
  else if (P === 1) { s5Grad(['#ffd23f', '#ffb020']); cbRays(540, 900, 1500, 1500, lt * 0.4, 0.2); hum(540, G + 40, 1.15, B2({ arms: ['hold', 'cheer'], eyes: 'happy', mouth: 'roar', hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 40); ctx.rotate(-0.5); cbShape(cbP.poly([[-30, -20], [30, -60], [30, 60], [-30, 20]]), '#e0303a', { bb: [-60, 60], shade: 6, lw: 5 }); ctx.restore(); } })); epCard('ALGO ABSURDO', 540, 520, 80, k, '#e0303a', '#ffffff'); speedLines(lt, 0.25); }
  else if (P === 2) { s5Grad(['#e8eef8', '#c8d4e8']); cbPhone(540, 980, 2.6, { screen: () => { s5Grad(['#ffffff', '#eef2fa'], -110, 110); } }); for (let i = 0; i < 7; i++) notif(540 + (i % 2 ? 160 : -160), 500 + i * 130, 0.85, pk(p, 0.25, i * 0.1), ['@ana', '@joao', '@mark', '@lu', '@tom', '@bia', '@sam'][i], ['😱😱', 'NÃO ACREDITO', '🔥🔥🔥', 'QUE ISSO', 'kkkkk', '???', 'compartilha'][i], '#2f63d8', '💬'); focusAt(540, 960, 1, 'FIX'); }
  else { setAngryStreet(lt); for (let i = 0; i < 4; i++) hum(160 + i * 250, G + (i % 2) * 30, 0.9, P2(FAN(i), { arms: ['hold', 'hold'], eyes: 'open', mouth: 'roar', brows: 0.9, focus: null, hold: bPhoneHold(lt + i, false) })); epCard('ATÉ QUEM TE ODEIA', 540, 520, 64, k, '#1b1b20', '#ff5050'); }
});
// ---------------------------------------------------------------- 25: Schoolies → the visa → Fiji
scene('schoolies', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «O primeiro? | Gravar na Schoolies, a festa de formatura da Austrália. | Com quem acabou de fazer dezoito.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { s5Grad(['#1f2a4a', '#2f3f6a']); cbSpot(540, -300, 0.7); hum(380, G + 40, 1.1, B2({ arms: ['point', 'hip'], eyes: 'happy', mouth: 'smirk', look: 0.6 })); placard(720, 640, 1.1, 'DESAFIO #1', lt, '#ffd23f'); }
  else if (P === 1) { const m = bMap(BOX.aus, lt, { hi: [LL.gold, 160] }); bPinAt(m(LL.gold), PT(p), 0.15); epCard('SCHOOLIES', 540, 520, 96, k, '#ff8a2a', '#ffffff'); epCard('FESTA DE FORMATURA', 540, 1180, 56, pk(p, 0.3, 0.5)); focusAt(540, 960, 1, 'FIX'); }
  else { s5Grad(['#ffe9c8', '#ffd2a0']); cbCalendar(540, 900, 1.7, 18, { month: 'ANIVERSÁRIO', circle: clamp(PT(p) / 0.8), head: '#ff8a2a' }); bRed('ACABOU DE FAZER 18', 540, 1180, 62, k); focusAt(540, 960, 1, 'FIX'); }
});
scene('explode', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «O país explode. | Sai uma petição. | Em uma semana… cancelam o seu visto.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { s5Grad(['#e0303a', '#a01a2a']); cbRays(540, 900, 1500, 1500, lt * 0.6, 0.2); for (let i = 0; i < 4; i++) { const u = pk(p, 0.4, i * 0.12); if (u > 0) bNews(260 + (i % 2) * 560, 700 + Math.floor(i / 2) * 640, 0.9 * u, [-0.2, 0.15, 0.12, -0.18][i], ['ESCÂNDALO', 'ABSURDO', 'POLÊMICA', 'PROIBAM!'][i]); } epBig('O PAÍS EXPLODE', 540, 520, 70, k, '#e0303a'); focusAt(540, 960, 1, 'FIX'); }
  else if (P === 1) { setAngryStreet(lt); bPetition(540, 820, 1.2, Math.floor(PT(p) * 10), lt); for (let i = 0; i < 3; i++) hum([150, 930, 820][i], G + 60, 0.9, P2(FAN(i + 1), { arms: ['point', 'hip'], eyes: 'open', mouth: 'roar', brows: 0.9, flip: i > 0, focus: null })); epCard('PETIÇÃO', 540, 520, 80, k, '#e0303a', '#ffffff'); }
  else { s5Grad(['#e8eef8', '#c8d4e8']); bPassport(540, 900, 1.5, -0.05); cbCalendar(880, 420, 0.7, 7, { month: 'DIAS', head: '#2f63d8' }); cbStamp('VISTO CANCELADO', 540, 1000, 70, inK(lt, cue(p, 'cancelam'), 0.2), '#e0303a', -0.2); focusAt(540, 960, 1, 'FIX'); }
});
scene('fiji', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Você vai pra Fiji. | Fiji te expulsa também.»
  const P = p.panel;
  if (P === 0) { const m = bMap(BOX.aus, lt); bRoute(m(LL.gold), m(LL.fiji), pk(p, 1.0), { arc: 200, ps: 0.55 }); bPinAt(m(LL.fiji), PT(p), 0.9, 1.1, '#2f63d8'); bLabel('FIJI', 820, 700, 90, lt, cue(p, 'Fiji')); focusAt(540, 960, 1, 'FIX'); }
  else { s5Grad(['#7fd4f0', '#bfe8f8']); s5Ground(1240, '#f4e2b4', '#e8d098', {}); lPalm(160, 1260, 1.2, lt); lPalm(960, 1280, 1.0, lt);
    const w = pk(p, 1.4); hum(lerp(600, 1000, w), G, 1.05, B2({ arms: ['hold', 'down'], eyes: 'open', mouth: 'frown', look: 0.6, walk: w < 1 ? 1 : 0, hold: (hx, hy) => s5Bag(hx + 20, hy + 120, 0.8, '#2f63d8') }));
    hum(260, G, 1.0, P2(COP_B(0), { arms: ['point', 'hip'], eyes: 'open', mouth: 'flat', look: 0.6 })); stamp('EXPULSA', 540, 480, 100, lt, cue(p, 'expulsa')); }
});
scene('nome', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Resultado? | Agora o mundo todo sabe o seu nome.»
  const P = p.panel;
  if (P === 0) { setSpace(lt); cbGlobe(540, 920, 420, mod(lt * 40, 360) - 180, 10); for (let i = 0; i < 6; i++) notif(540 + Math.cos(i) * 360, 920 + Math.sin(i * 1.3) * 520, 0.75, pk(p, 0.25, i * 0.08), 'BONNIE BLUE', ['🇬🇧', '🇺🇸', '🇧🇷', '🇦🇺', '🇫🇷', '🇯🇵'][i], '#2f63d8', '🔔'); epCard('RESULTADO?', 540, 520, 80, pk(p, 0.3)); focusAt(540, 960, 1, 'FIX'); }
  else { s5Grad(['#1a1024', '#2a1838']); cbRays(540, 300, 1200, 1800, 0, 0.15);
    for (let i = 0; i < 4; i++) hum([110, 300, 790, 980][i], G + 60, 0.78, P2(PEOPLE(i), { arms: ['hold', 'hold'], eyes: 'open', mouth: 'o', flip: i > 1, focus: null, hold: (hx, hy) => cbCamera(hx, hy - 30, 0.55, { flash: mod(lt * 2 + i * 0.3, 1) < 0.15 ? 1 : 0 }) }));
    hum(540, G + 20, 1.1, B2({ arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin' })); flashPop(PT(p), 0); fx(() => blueName('BONNIE BLUE', 540, 380, 0.9, pk(p, 0.3))); }
});

function bBillRain(lt, n, seed) { const R = RNG('br' + seed); for (let i = 0; i < n; i++) { const x = R.r(-100, 1180), sp = R.r(0.35, 0.7), ph = R.r(0, 1), y = -200 + mod(lt * sp + ph, 1) * 2300; cbBill(x + Math.sin(lt * 3 + i) * 40, y, R.r(0.6, 0.9), Math.sin(lt * 2 + i) * 0.8); } }
