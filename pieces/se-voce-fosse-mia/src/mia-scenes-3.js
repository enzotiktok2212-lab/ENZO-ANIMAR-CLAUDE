// =====================================================================
//  SCENES «Se você fosse… Mia Khalifa» — part 3: the name → the fallout → reinvention → Beirut → Paris → the girl.
//  The bodyguard (GUARD: bald, black suit, earpiece, dark glasses) walks with her in the threat / security / exit /
//  Paris scenes. Nothing explicit: the video is a censored player, the threats are notifications.
// =====================================================================
const GUARD = { skin: '#c98d62', male: true, hair: { style: 'none', color: '#1b1512' }, cloth: { type: 'tunic', color: '#1b1b22', belt: false, trim: '#f4f4f4' }, pants: '#1b1b22', boots: '#111114', key: 'guard', focus: 'guard',
  over: (x, y, r) => { for (const sx of [-1, 1]) cbShape(cbP.rr(x + sx * r * 0.36 - r * 0.25, y + r * 0.02, r * 0.5, r * 0.26, r * 0.08), '#15151a', { flat: true, shade: 0, lw: 3 }); cbLine([[x - r * 0.12, y + r * 0.1], [x + r * 0.12, y + r * 0.1]], { w: 5, c: '#15151a' });
    ctx.save(); ctx.globalAlpha = 0.6; cbLine([[x - r * 0.5, y + r * 0.06], [x - r * 0.3, y + r * 0.06]], { w: 3, c: '#ffffff' }); ctx.restore();
    cbLine([[x + r * 0.95, y + r * 0.15], [x + r * 1.0, y + r * 0.7], [x + r * 0.85, y + r * 1.2]], { w: 3, c: '#d8dde4', curve: true }); cbShape(cbP.ell(x + r * 0.95, y + r * 0.12, r * 0.08, r * 0.1), '#2a2a30', { flat: true, shade: 0, lw: 2 }); } };
const guardAt = (x, s, o = {}) => hum(x, G, s, P2(GUARD, { arms: ['cross', 'cross'], eyes: 'open', mouth: 'flat', brows: -0.5, ...o }));
// a laptop / monitor screen with a censored video (pixels + play button)
function censorScreen(x, y, s, lt, k = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  cbShape(cbP.rr(-330, -200, 660, 400, 24), '#20242e', { bb: [-200, 200], shade: 6, lw: 7 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(-300, -170, 600, 300, 12); ctx.clip(); const R = RNG('px' + Math.floor(lt * 6)); for (let i = 0; i < 20; i++) for (let j = 0; j < 10; j++) { ctx.fillStyle = `hsl(${R.r(330, 380) % 360},${R.r(20, 50)}%,${R.r(25, 55)}%)`; ctx.fillRect(-300 + i * 30, -170 + j * 30, 30, 30); } ctx.restore();
  cbShape(cbP.rr(-200, -50, 400, 70, 12), '#111', { flat: true, shade: 0, lw: 4 }); cbText('CENSURADO', 0, 0, 44, { color: '#ff4050', stroke: 0 });
  cbShape(cbP.rr(-300, 150, 600, 16, 8), '#444a56', { flat: true, shade: 0, lw: 0.01 }); cbShape(cbP.rr(-300, 150, 600 * mod(lt * 0.2, 1), 16, 8), '#e0303a', { flat: true, shade: 0, lw: 0.01 }); ctx.restore(); }
// Beirut port skyline: grain silos, cranes and the sea
function portSkyline(y, lt, smoke = 0) {
  cbShape(cbP.rr(-300, y, 1700, 400, 0), '#2a7fa8', { bb: [y, y + 400], shade: 0 });
  for (let i = 0; i < 6; i++) cbShape(cbP.rr(330 + i * 60, y - 260, 56, 260, [24, 24, 0, 0]), '#d8d2c4', { bb: [y - 260, y], shade: 6, lw: 5 });
  for (const [x, h] of [[120, 330], [860, 380], [980, 300]]) { cbLine([[x, y], [x, y - h]], { w: 10, c: '#c4553a' }); cbLine([[x - 40, y - h], [x + 160, y - h]], { w: 10, c: '#c4553a' }); cbLine([[x + 140, y - h], [x + 140, y - h + 110]], { w: 3, c: '#3a3f48' }); }
  for (let i = 0; i < 9; i++) cbShape(cbP.rr(-60 + i * 140, y - 120 - (i % 3) * 50, 120, 140 + (i % 3) * 50, 4), ['#e8c88a', '#d89a6a', '#c9b49a'][i % 3], { bb: [y - 220, y], shade: 6, lw: 4 });
}
function boomCloud(x, y, u) { if (u <= 0) return; const R = RNG('boom'), k = EZ.o3(clamp(u));
  cbGlow(x, y - 100 * k, 600 * k, '#ffb040', 0.7 * (1 - clamp(u - 0.4)));
  const pts = []; for (let i = 0; i < 18; i++) { const a = Math.PI + i / 17 * Math.PI; pts.push(cbP.ell(x + Math.cos(a) * 330 * k * R.r(0.85, 1.1), y - 40 + Math.sin(a) * 380 * k * R.r(0.85, 1.1), 120 * k, 110 * k)); }
  cbShape(cbP.multi(cbP.ell(x, y - 160 * k, 330 * k, 260 * k), ...pts), u < 0.25 ? '#fff1d0' : '#e8dcd0', { bb: [y - 520 * k, y], shade: 14, outer: true });
  ctx.save(); ctx.globalAlpha = 0.45 * (1 - clamp(u - 0.3)); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 14; ctx.beginPath(); ctx.ellipse(x, y, 900 * k, 220 * k, 0, Math.PI, TAU); ctx.stroke(); ctx.restore(); }
// a TV-studio backdrop
function tvStudio(lt, c = '#1f3a7a') { s5Grad([cbTone(c, -0.2), c, cbTone(c, 0.1)]); ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 8; i++) cbShape(cbP.ell(140 + i * 120, 500 + (i % 2) * 120, 40, 40), '#ffffff', { flat: true, shade: 0, line: false }); ctx.restore(); s5Ground(1180, '#2a2a38', '#1a1a24', {}); }
function armchair(x, s, c = '#c4553a') { ctx.save(); ctx.translate(x, 1330); ctx.scale(s, s); cbShape(cbP.rr(-150, -340, 300, 260, 60), c, { bb: [-340, -80], shade: 10, lw: 6 }); cbShape(cbP.rr(-180, -170, 360, 150, 40), cbTone(c, -0.1), { bb: [-170, -20], shade: 8, lw: 6 }); ctx.restore(); }

// ---------------------------------------------------------------- the name: Mia (the dog) + Khalifa (a rapper)
scene('nomeia', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const tM = cue(p, 'Mia'), tC = cue(p, 'cachorra'), tK = cue(p, 'Khalifa'), tR = cue(p, 'rapper'), rap = lt > tK - 0.05;
  if (!rap) {
    s5Grad(['#ffe0a8', '#ffd08a', '#ffc070']); s5Ground(1180, '#9fd88a', '#7ab86a', {}); s5Clouds(lt, 300, 3, 0.8);
    hum(380, G, 1.0, P2(MIA, { arms: lt > tC ? ['point', 'cheer'] : ['hip', 'hold'], eyes: 'happy', mouth: 'grin', look: 0.6 }));
    cbPuppy(760, 1360, 1.2, lt, { flip: true }); focusAt(760, 1250, 160, 'dog');
    if (lt > tC) cbHearts(760, 1120, lt, 5);
    if (lt > tM - 0.05) fx(() => bigText('MIA', 540, 470, 150, inK(lt, tM - 0.05, 0.3), { color: '#ffffff', rot: -0.05 }));
    ylabel('A CACHORRA', 760, 640, 52, lt, tC - 0.05, 0.05, '#ff9fb5');
  } else {
    s5Grad(['#1a1230', '#2a1848', '#3a2060']); cbDiscoLights(lt, 120); s5Ground(1180, '#2a2040', '#1a1428', {});
    // a generic rapper: cap, big chain, mic
    hum(560, G + bobM(lt, 14, 7), 1.05, { skin: '#b07a52', male: true, hair: { style: 'short', color: '#1b1512' }, cloth: { type: 'tunic', color: '#ffd23f', belt: false, trim: '#e0a42a' }, pants: '#2b2f3d', boots: '#ffffff', hat: 'cap', hatC: '#1b1b22', key: 'rap', focus: 'rap',
      arms: ['hold', 'cheer'], eyes: 'happy', mouth: mod(lt * 6, 1) < 0.5 ? 'shout' : 'grin', look: -0.2,
      holdL: (hx, hy) => { cbLine([[hx, hy], [hx + 10, hy - 70]], { w: 14, c: '#2b2b30' }); cbShape(cbP.ell(hx + 12, hy - 90, 26, 30), '#8a93a6', { bb: [-120, -60], shade: 4, lw: 4 }); },
      over: (x, y, r) => { cbLine([[x - r * 0.7, y + r * 1.5], [x, y + r * 2.5], [x + r * 0.7, y + r * 1.5]], { w: 12, c: '#ffd23f', curve: true }); cbShape(cbP.ell(x, y + r * 2.55, r * 0.22, r * 0.22), '#ffd23f', { flat: true, shade: 0, lw: 4 }); } });
    cbNotes(560, 800, lt, 6, '#ffd23f');
    fx(() => bigText('MIA', 300, 470, 110, 1, { color: '#ffffff', rot: -0.05 }));
    fx(() => bigText('KHALIFA', 680, 600, 110, inK(lt, tK - 0.05, 0.3), { color: CB.yellow, rot: 0.04 }));
    ylabel('UM RAPPER', 540, 760, 48, lt, tR - 0.05, -0.04, '#ffffff');
  }
});
// ---------------------------------------------------------------- the most searched name on the internet
scene('buscado', { fixed: true, z1: 1, z2: 1, ty: 960 }, (p, lt) => {
  const t2 = cue(p, '2'), tB = cue(p, 'buscado'), tI = cue(p, 'internet'), sh = p.setup;
  setCard('#2f78d6');
  cbCal(260, 620, 0.8, 'MESES', '2', {});
  searchBar(540, 940, 860, 'mia khalifa', clamp((lt - 0.3) / 0.9));
  for (let i = 0; i < 4; i++) { const k = inK(lt, 1.3 + i * 0.12, 0.25); if (k > 0) { ctx.save(); ctx.translate(540, 1080 + i * 80); ctx.scale(k, k); cbShape(cbP.rr(-430, -30, 860, 60, 14), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-410, -14, 480 - i * 60, 28, 8), '#cfd8ea', { flat: true, shade: 0, lw: 0.01 }); ctx.restore(); } }
  focusAt(540, 960, 480, 'search');
  if (lt > tB) { fx(() => { const k = inK(lt, tB, 0.35); ctx.save(); ctx.translate(800, 560); ctx.rotate(0.12); ctx.scale(k, k); cbShape(cbP.ell(0, 0, 130, 130), '#ffd23f', { bb: [-130, 130], shade: 8, lw: 8 }); cbText('#1', 0, 40, 110, { color: CB.line, stroke: 0 }); ctx.restore(); }); speedLines(lt, 0.35); }
  ylabel('O MAIS BUSCADO', 540, 1500, 62, lt, tB - 0.05, -0.04);
});
// ---------------------------------------------------------------- the video that changes everything (censored)
scene('video', { z1: 1.0, z2: 1.35, ty: 860 }, (p, lt) => {
  const tV = cue(p, 'vídeo'), tM = cue(p, 'muda');
  s5Grad(['#12101c', '#1e1830', '#2a2040']);
  censorScreen(540, 760, 1.25, lt, inK(lt, tV - 0.1, 0.35)); focusAt(540, 760, 420, 'screen');
  hum(540, G + 120, 0.95, P2(MIA, { arms: ['hold', 'hold'], eyes: 'wide', mouth: 'o', brows: 0.7 }));
  if (lt > tM) { flashOver(lt, tM, 0.2, 0.7, '255,60,60'); fx(() => s3RingWaves(540, 760, lt, tM, 3, '#ff4050')); }
  ylabel('O VÍDEO', 540, 430, 72, lt, tV - 0.05, -0.05, '#e0303a', '#ffffff');
});
// ---------------------------------------------------------------- the Islamic veil (a headscarf on the screen)
scene('veu', { z1: 1.0, z2: 1.35, ty: 880 }, (p, lt) => {
  const tV = cue(p, 'véu'), tI = cue(p, 'islâmico');
  setDark('#2a2040', '#3a2a50');
  cbPhone(540, 860, 2.2, { screen: () => { ctx.fillStyle = '#3a2a50'; ctx.fillRect(-60, -120, 120, 240);
    if (lt > tV - 0.1) { const k = inK(lt, tV - 0.1, 0.3); ctx.save(); ctx.scale(k, k); cbShape(cbP.smooth([[-40, -60], [0, -80], [40, -60], [52, 10], [40, 70], [-40, 70], [-52, 10]]), '#2a2a34', { bb: [-80, 70], shade: 8, lw: 3 }); cbShape(cbP.ell(0, -10, 24, 30), '#e8b38b', { flat: true, shade: 0, lw: 2 }); ctx.restore(); } } });
  focusAt(540, 860, 320, 'phone');
  if (lt > tI) for (let i = 0; i < 5; i++) notif(540 + (i % 2 ? 170 : -170), 520 + i * 130 + Math.sin(lt * 3 + i) * 6, 0.55, inK(lt, tI + i * 0.1, 0.25), 'COMPARTILHADO', 'agora mesmo', '#2f78d6', '↗');
  ylabel('VÉU ISLÂMICO', 540, 430, 62, lt, tV - 0.05, -0.04, '#ffffff');
});
// ---------------------------------------------------------------- Lebanon is outraged
scene('revolta', { z1: 0.92, z2: 1.25, ty: 880, wide: true }, (p, lt) => {
  const tL = cue(p, 'Líbano'), tR = cue(p, 'revoltada'), sh = p.setup;
  s5Grad(['#e0603a', '#c4453a', '#8a2a30']); s5Ground(1180, '#7a4a3a', '#5a3028', {});
  wFlag(860, 1150, 0.9, lt, FLAG.LB);
  const ang = lt > tR - 0.2;
  for (let i = 0; i < 6; i++) { const x = 90 + i * 180, back = i % 2;
    hum(x, G - (back ? 70 : 0), back ? 0.72 : 0.8, P2(PEOPLE(i), { arms: ang ? ['cheer', i % 3 ? 'point' : 'hold'] : ['down', 'down'], eyes: 'open', mouth: ang ? 'shout' : 'flat', brows: ang ? -0.9 : 0, look: Math.sin(i) * 0.5, focus: null, jump: ang ? -Math.abs(Math.sin(lt * 7 + i)) * 20 : 0 })); }
  if (ang) { cbPicket(300, 1100, 0.8, 'VERGONHA!', '#ffffff', '#c4302a', -0.1); cbPicket(760, 1080, 0.75, '!!!', '#ffd23f', CB.line, 0.12); }
  focusAt(540, 1000, 480, 'crowd');
  ylabel('LÍBANO', 540, 430, 72, lt, tL - 0.05, -0.05, '#ffffff', '#c4302a');
  stamp('REVOLTA', 540, 590, 76, lt, tR - 0.05, '#c4302a', 0.06);
});
// ---------------------------------------------------------------- threats against her life (the bodyguard arrives)
scene('ameacas', { z1: 1.0, z2: 1.3, ty: 880 }, (p, lt) => {
  const tA = cue(p, 'ameaças'), tV = cue(p, 'vida');
  setDark('#1a1222', '#2a1a30');
  const h = hum(430, G, 1.0, P2(MIA, { arms: ['hold', 'hold'], eyes: lt > tA ? 'teary' : 'wide', mouth: 'wavy', brows: 0.9, look: 0.3, hold: (hx, hy) => cbPhone(hx + 10, hy - 30, 0.55, { rot: -0.1 }) }));
  cbSweat(h.head, h.r, lt);
  if (lt > tV) { const x = slideM(lt, tV, 1200, 790, 0.45); guardAt(x, 1.08, { arms: ['hold', 'hip'], flip: true, look: -0.4 }); }
  for (let i = 0; i < 5; i++) notif(lt > tV ? 360 : 680, 420 + i * 110, 0.5, inK(lt, tA - 0.1 + i * 0.12, 0.2), 'AMEAÇA', 'mensagem nova', '#c4302a', '!');
});
// ---------------------------------------------------------------- the family distances itself in public
scene('afasta', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const tA = cue(p, 'afasta'), tP = cue(p, 'público'), u = clamp((lt - tA) / 0.8);
  s5Grad(['#d6dde8', '#c4ccd8', '#b4bccb']); s5Ground(1180, '#9aa2b0', '#7a8290', {});
  // a crack opens in the floor between them
  if (lt > tA) { ctx.save(); ctx.translate(540, 1400); const w = 60 * u; cbShape(cbP.poly([[-w, -300], [w * 0.4, -200], [-w * 0.6, -100], [w, 0], [-w * 0.2, 120], [w * 0.2, 120], [w * 1.6, 0], [w * 0.4 + 30, -100], [w * 1.4, -200], [w * 0.2, -300]]), '#1a1a22', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
  hum(300, G, 1.0, P2(MIA, { arms: lt > tA ? ['point', 'down'] : ['wave', 'down'], eyes: lt > tA ? 'teary' : 'happy', mouth: lt > tA ? 'frown' : 'smile', look: 0.6 }));
  const fx0 = lerp(740, 960, u);
  hum(fx0, G, 0.95, P2(PAI_M, { arms: ['cross', 'cross'], eyes: 'closed', mouth: 'flat', flip: lt < tA, look: 0.3, focus: null }));
  hum(fx0 + 120, G, 0.92, P2(MAE_M, { arms: ['cross', 'cross'], eyes: 'closed', mouth: 'frown', flip: lt < tA, look: 0.3, focus: null }));
  focusAt(560, 1000, 420, 'gap');
  ylabel('EM PÚBLICO', 540, 440, 66, lt, tP - 0.05, -0.04, '#ffffff');
  if (lt > tP) { cbCamera ? s3Camera(820, 700, 0.7, mod(lt * 3, 1) < 0.15 ? 1 : 0) : 0; }
});
// ---------------------------------------------------------------- fear for her safety: the bodyguard at her side
scene('seguranca', { z1: 0.95, z2: 1.25, ty: 880 }, (p, lt) => {
  const tS = cue(p, 'segurança');
  roomM('#2a2c3a', '#3a3428'); windowM(420, 260, 360, 320, true, lt, 0);
  cbShape(cbP.rr(390, 230, 40, 380, 10), '#7a2a3a', { bb: [230, 610], shade: 6 }); cbShape(cbP.rr(770, 230, 40, 380, 10), '#7a2a3a', { bb: [230, 610], shade: 6 });
  hum(400, G, 1.0, P2(MIA, { arms: ['hold', 'hold'], eyes: 'open', mouth: 'flat', brows: 0.7, look: 0.5 }));
  const k = inK(lt, tS - 0.2, 0.4); guardAt(lerp(1200, 720, clamp(k)), 1.1, { arms: lt > tS ? ['cross', 'cross'] : ['down', 'down'], flip: true, look: -0.3 });
  for (let i = 0; i < 3; i++) { const kk = inK(lt, tS + i * 0.12, 0.25); if (kk > 0) { ctx.save(); ctx.translate(150 + i * 0, 700 + i * 150); ctx.scale(kk, kk); cbShape(cbP.rr(-50, -30, 100, 80, 14), '#e8c14a', { bb: [-30, 50], shade: 6, lw: 5 }); ctx.lineWidth = 12; ctx.strokeStyle = '#8a93a6'; ctx.beginPath(); ctx.arc(0, -30, 34, Math.PI, TAU); ctx.stroke(); ctx.restore(); } }
  ylabel('SEGURANÇA', 540, 440, 72, lt, tS - 0.05, -0.04, '#ffffff');
});
// ---------------------------------------------------------------- after 3 months she leaves (escorted out)
scene('sai', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const t3 = cue(p, '3'), tS = cue(p, 'sai'), out = lt > tS - 0.1;
  setDark('#2a2440', '#3a3254');
  cbShape(cbP.rr(680, 420, 300, 760, 10), '#5a3a2a', { bb: [420, 1180], shade: 8, lw: 6 }); cbShape(cbP.rr(700, 440, 260, 720, 6), out ? '#fff4c2' : '#3a2418', { flat: true, shade: 0, lw: 4 }); if (out) cbGlow(830, 800, 400, '#fff4c2', 0.6);
  cbShape(cbP.rr(730, 340, 200, 70, 10), '#3fae5a', { flat: true, shade: 0, lw: 5 }); cbText('SAÍDA', 830, 390, 46, { color: '#fff', stroke: 0 });
  cbCal(250, 640, 0.75, 'MESES', '3', {});
  const x = out ? slideM(lt, tS - 0.1, 380, 900, 1.2) : 380;
  hum(x, G, 1.0, P2(MIA, { walk: out ? 1.6 : 0, arms: out ? ['wave', 'swing'] : ['hip', 'hold'], eyes: 'open', mouth: out ? 'smile' : 'flat', look: 0.5 }));
  guardAt(x - 200, 1.08, { walk: out ? 1.6 : 0, arms: ['down', 'swing'], look: 0.5 });
  stamp('SAIU!', 540, 470, 90, lt, tS + 0.05, '#3fae5a', -0.1);
});
// ---------------------------------------------------------------- 12 thousand dollars in total
scene('total', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  const t12 = cue(p, '12'), tD = cue(p, 'dólares');
  setCard('#3f8f5a');
  cbMoneyStack(540, 1250, 1.2, 3, inK(lt, t12 - 0.2, 0.4));
  hum(260, G, 0.95, P2(MIA, { arms: lt > tD ? ['shrug', 'shrug'] : ['hip', 'point'], eyes: 'open', mouth: 'flat', brows: 0.4, look: 0.6 }));
  focusAt(540, 1050, 360, 'money');
  moneyTag(560, 620, 1.0, 12000, inK(lt, t12 - 0.1, 0.3), { count: clamp((lt - t12) / 0.8) });
  ylabel('SÓ ISSO?', 760, 820, 54, lt, tD + 0.2, 0.06, '#ffffff');
});
// ---------------------------------------------------------------- the videos keep following her
scene('seguem', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const tS = cue(p, 'seguindo');
  setStreet();
  const x = 300 + lt * 60;
  hum(x, G, 1.0, P2(MIA, { walk: 1.3, arms: ['swing', 'swing'], eyes: 'open', mouth: 'flat', brows: 0.6, look: -0.8 }));
  for (let i = 0; i < 4; i++) { const k = inK(lt, 0.2 + i * 0.25, 0.3); if (k <= 0) continue; const px = x - 220 - i * 150 + Math.sin(lt * 3 + i) * 20, py = 820 - (i % 2) * 140 + Math.sin(lt * 4 + i) * 16;
    ctx.save(); ctx.translate(px, py); ctx.scale(k * 0.8, k * 0.8); ctx.rotate(Math.sin(lt * 2 + i) * 0.15); cbShape(cbP.rr(-90, -60, 180, 120, 18), '#20242e', { bb: [-60, 60], shade: 6, lw: 5 }); cbShape(cbP.poly([[-20, -32], [-20, 32], [34, 0]]), '#e0303a', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
  ylabel('TE SEGUINDO', 540, 440, 66, lt, tS - 0.05, -0.04, '#e0303a', '#ffffff');
});
// ---------------------------------------------------------------- sites make millions, she gets nothing
scene('sites', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const tM = cue(p, 'milhões'), tN = cue(p, 'nada'), sh = p.setup, broke = lt > tN - 0.3;
  if (!broke) {
    s5Grad(['#1a2a1a', '#1f3a24', '#2a4a2e']); s5Ground(1180, '#2a3a2a', '#1a241a', {});
    cbLaptop(540, 1180, 1.6, { screen: () => { for (let i = 0; i < 3; i++) { ctx.fillStyle = '#2f3a4a'; ctx.fillRect(-130 + i * 90, -60, 80, 60); ctx.fillStyle = '#e0303a'; ctx.beginPath(); ctx.moveTo(-100 + i * 90, -42); ctx.lineTo(-100 + i * 90, -18); ctx.lineTo(-80 + i * 90, -30); ctx.fill(); } } });
    hum(200, G, 0.95, P2(EXEC(0), { specs: true, arms: ['cheer', 'hold'], eyes: 'happy', mouth: 'grin', look: 0.5, focus: null }));
    hum(880, G, 0.95, P2(EXEC(1), { arms: ['hold', 'cheer'], eyes: 'happy', mouth: 'grin', look: -0.5, flip: true, focus: null }));
    if (lt > tM) cbCoinRain(lt - tM, 24, 'site'); focusAt(540, 950, 420, 'sites');
    ylabel('MILHÕES', 540, 440, 90, lt, tM - 0.05, -0.05, '#43b05c', '#ffffff');
  } else {
    setCard('#8a93a6');
    const h = hum(540, G, 1.05, P2(MIA, { arms: ['shrug', 'shrug'], eyes: 'teary', mouth: 'frown', brows: 0.8 }));
    for (const sx of [-1, 1]) cbShape(cbP.smooth([[540 + sx * 60, 1110], [540 + sx * 120, 1120], [540 + sx * 110, 1180], [540 + sx * 70, 1170]]), '#f4f4f4', { bb: [1110, 1180], shade: 4, lw: 4 });   // empty pockets
    if (lt > tN) floaters(lt, '·', 440, 640, 1000, 6, '#5a5a66', 60, 'moth');
    moneyTag(540, 560, 1.0, 0, inK(lt, tN, 0.3), { bg: '#c4302a' });
    ylabel('NADA', 540, 760, 66, lt, tN, 0.04, '#ffffff');
  }
});
// ---------------------------------------------------------------- 22: a normal job — a law firm, then accountant
scene('escritorio', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const tA = cue(p, 'advocacia'), tC = cue(p, 'contadora'), acc = lt > tC - 0.2;
  roomM('#e8eef6', '#b9a892'); windowM(620, 240, 360, 300);
  s5Desk(1330, 700);
  if (!acc) { cbBalance(240, 1000, 0.8, Math.sin(lt * 2) * 0.1, lt); n4Gavel(820, 990, 0.8, -0.4); }
  else { for (let i = 0; i < 4; i++) s3Paper(220 + i * 40, 990 - i * 10, 0.5, -0.2 + i * 0.1, '$', { size: 40 }); cbShape(cbP.rr(760, 880, 160, 200, 16), '#3a3f48', { bb: [880, 1080], shade: 6, lw: 5 }); cbShape(cbP.rr(780, 900, 120, 50, 8), '#c8f0c0', { flat: true, shade: 0, lw: 3 }); cbText(String(Math.floor(lt * 997) % 10000), 840, 940, 32, { color: CB.line, stroke: 0 }); }
  hum(540, G - 60, 0.98, P2(MIA_WORK, { cloth: { type: 'tunic', color: '#3a4a6a', belt: false, trim: '#ffffff' }, shorts: null, pants: '#2a3348', boots: '#1b1b22', arms: acc ? ['hold', 'point'] : ['hold', 'hold'], eyes: 'happy', mouth: 'smile', hold: (hx, hy) => s3Paper(hx, hy - 40, 0.4, 0.1, 'CV', { size: 40 }) }));
  ylabel('ADVOCACIA', 540, 440, 62, lt, tA - 0.05, -0.04, '#ffffff');
  if (acc) ylabel('CONTADORA', 540, 580, 62, lt, tC - 0.05, 0.04);
});
// ---------------------------------------------------------------- colleagues recognise her: awkward
scene('colegas', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  const tR = cue(p, 'reconhecem'), tC = cue(p, 'constrangedor');
  roomM('#e8eef6', '#b9a892');
  for (let i = 0; i < 3; i++) { const x = [160, 860, 960][i]; hum(x, G - (i === 2 ? 60 : 0), 0.85, P2(PEOPLE(i + 1), { arms: lt > tR ? ['hold', i ? 'point' : 'hold'] : ['down', 'down'], eyes: lt > tR ? 'wide' : 'open', mouth: lt > tR ? 'o' : 'smile', look: i ? -0.7 : 0.7, flip: i > 0, focus: null, hold: lt > tR ? (hx, hy) => cbPhone(hx, hy - 30, 0.4) : null })); }
  const h = hum(520, G, 1.0, P2(MIA_WORK, { cloth: { type: 'tunic', color: '#3a4a6a', belt: false, trim: '#ffffff' }, shorts: null, pants: '#2a3348', boots: '#1b1b22', arms: ['hold', 'hold'], eyes: lt > tC ? 'closed' : 'open', mouth: 'wavy', red: lt > tC ? 0.8 : 0, brows: 0.7 }));
  if (lt > tR) { cbSweat(h.head, h.r, lt); floaters(lt, 'psst', 200, 900, 800, 3, '#ffffff', 44, 'ps'); }
  ylabel('CONSTRANGEDOR', 540, 440, 58, lt, tC - 0.05, -0.04, '#ff9fb5');
});
// ---------------------------------------------------------------- 23: divorce
scene('divorcio', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  const tD = cue(p, 'divorcia'), u = clamp((lt - tD) / 0.5);
  setCard('#5a5a7a');
  for (const sd of [-1, 1]) cbPolaroid(540 + sd * 20 * u * 6, 880 + u * 40, 1.3, sd * 0.1 * u, (x, y) => { ctx.save(); ctx.beginPath(); sd < 0 ? ctx.rect(-400, -400, 400, 800) : ctx.rect(0, -400, 400, 800); ctx.clip(); ctx.fillStyle = '#ffe0ea'; ctx.fillRect(-150, -160, 300, 260); cbBrokenHeart(0, -30, 0.8, u); ctx.restore(); }, {});
  focusAt(540, 880, 360, 'photo');
  hum(200, G, 0.9, P2(MIA, { arms: ['cross', 'cross'], eyes: 'open', mouth: 'flat', look: 0.4 }));
  hum(900 + u * 200, G, 0.9, P2(HUSB, { walk: u > 0 && u < 1 ? 1.4 : 0, arms: ['down', 'down'], eyes: 'closed', mouth: 'frown', focus: null }));
  ylabel('DIVÓRCIO', 540, 440, 78, lt, tD - 0.05, -0.05, '#e0403a', '#ffffff');
});
// ---------------------------------------------------------------- reinvents herself as an online sports commentator
scene('esportes', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const tN = cue(p, 'ninguém'), tR = cue(p, 'reinventa'), tC = cue(p, 'comentarista'), sh = p.setup, goal = mod(lt, 2.2) < 0.5 && lt > tC;
  s5Grad(['#1a1630', '#261e44', '#30285a']); s5Ground(1180, '#2a2440', '#1a1428', {});
  for (let i = 0; i < 8; i++) cbGlow(60 + i * 140, 200, 90, ['#ff5f8f', '#5bc0ff', '#b89cff'][i % 3], 0.5);
  cbTV(540, 640, 0.9, lt, { goal: goal ? 1 : 0 });
  s5Desk(1330, 760);
  hum(540, G - 70, 1.0, P2(MIA, { arms: goal ? ['cheer', 'cheer'] : ['hold', 'point'], eyes: goal ? 'happy' : 'open', mouth: goal ? 'shout' : talkM(lt), jump: goal ? -20 : 0,
    over: (x, y, r) => { ctx.lineWidth = 10; ctx.strokeStyle = '#2b2b33'; ctx.beginPath(); ctx.arc(x, y - r * 0.1, r * 1.12, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); cbShape(cbP.ell(x - r * 1.05, y + r * 0.1, r * 0.2, r * 0.3), '#2b2b33', { flat: true, shade: 0, lw: 3 }); cbLine([[x - r * 1.0, y + r * 0.35], [x - r * 0.4, y + r * 0.8]], { w: 5, c: '#2b2b33', curve: true }); } }));
  if (lt > tC) cbHearts(860, 1000, lt, 5);
  if (goal) fx(() => bigText('GOOOL!', 540, 1000, 110, 1, { rot: -0.06 }));
  ylabel('O QUE NINGUÉM ESPERA', 540, 440, 46, lt, tN - 0.05, -0.04, '#ffffff');
  ylabel('COMENTARISTA ESPORTIVA', 540, 1500, 46, lt, tC - 0.05, 0.03);
});
// ---------------------------------------------------------------- 26: engaged to a Swedish chef
scene('chef', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const tN = cue(p, 'noiva'), tS = cue(p, 'sueco'), tC = cue(p, 'chef');
  setKitchen({});
  wFlag(980, 1160, 0.6, lt, FLAG.SE);
  hum(360, G + hopM(lt, tN, 40), 1.0, P2(MIA, { arms: lt > tN ? ['cheer', 'hold'] : ['hold', 'hold'], eyes: lt > tN ? 'happy' : 'wide', mouth: lt > tN ? 'grin' : 'o', look: 0.6 }));
  hum(700, G + 60, 0.98, P2(CHEF, { arms: ['hold', 'hold'], eyes: 'happy', mouth: 'smile', look: -0.6, flip: true, lean: 0.1, hold: (hx, hy) => { cbShape(cbP.rr(hx - 34, hy - 40, 68, 50, 10), '#c4302a', { bb: [-40, 10], shade: 4, lw: 4 }); cbShape(cbP.ell(hx, hy - 54, 18, 18), '#ffd23f', { flat: true, shade: 0, lw: 4 }); cbSparkle(hx + 10, hy - 74, 18 + 8 * Math.sin(lt * 9)); } }));
  cbHearts(520, 900, lt, 7);
  ylabel('NOIVA!', 540, 440, 90, lt, tN - 0.05, -0.05, '#ff5f8f', '#ffffff');
  ylabel('CHEF SUECO', 540, 600, 52, lt, tS - 0.05, 0.04, '#2a6ab8', '#ffd23f');
});
// ---------------------------------------------------------------- the British TV interview
scene('entrevista', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const tT = cue(p, 'TV'), tV = cue(p, 'verdade');
  tvStudio(lt, '#1f3a7a');
  wFlag(540, 1080, 0.55, lt, FLAG.UK);
  armchair(260, 1.0, '#c4553a'); armchair(820, 1.0, '#2f78d6');
  hum(260, G - 40, 0.96, P2(MIA, { arms: ['hold', lt > tV ? 'point' : 'hold'], eyes: 'open', mouth: talkM(lt, 6), look: 0.6 }));
  hum(820, G - 40, 0.96, P2(HOST, { arms: ['hold', 'hold'], eyes: 'open', mouth: 'flat', look: -0.6, flip: true }));
  fx(() => { ctx.save(); ctx.translate(900, 320); cbShape(cbP.rr(-120, -40, 240, 80, 16), mod(lt, 1) < 0.6 ? '#e0303a' : '#7a1a20', { flat: true, shade: 0, lw: 5 }); cbText('ON AIR', 0, 16, 40, { color: '#fff', stroke: 0 }); ctx.restore(); });
  ylabel('TV BRITÂNICA', 540, 440, 60, lt, tT - 0.05, -0.04, '#ffffff');
  ylabel('A SUA VERDADE', 540, 600, 58, lt, tV - 0.05, 0.04);
});
// ---------------------------------------------------------------- the truth: young… trapped… the name no longer hers
scene('verdade', { z1: 1.0, z2: 1.3, ty: 880 }, (p, lt) => {
  const tN = cue(p, 'nova'), tP = cue(p, 'presa'), tT = cue(p, 'pertence'), sh = lt > tT - 1.2 ? 3 : lt > tP - 0.2 ? 2 : 1;
  setDark(sh === 2 ? '#2a1a2a' : '#1f2a4a', sh === 2 ? '#3a2438' : '#2f3a5a');
  const h = hum(540, G, 1.0, P2(MIA, { arms: sh === 2 ? ['hold', 'hold'] : sh === 3 ? ['up', 'down'] : ['hold', 'hold'], eyes: sh === 1 ? 'open' : 'teary', mouth: sh === 3 ? 'o' : 'flat', brows: 0.7, look: sh === 3 ? 0.6 : 0 }));
  if (sh === 1) { cbPolaroid(830, 780, 0.9, 0.12, () => { cbHead(0, -20, 70, { ...MIA_TEEN, eyes: 'happy', mouth: 'smile' }); }, {}); ylabel('ERA NOVA', 540, 440, 72, lt, tN - 0.05, -0.04, '#ffffff'); }
  if (sh === 2) { for (let i = 0; i < 7; i++) cbLine([[300 + i * 80, 500], [300 + i * 80, 1420]], { w: 14, c: '#8a93a6' }); cbLine([[280, 500], [800, 500]], { w: 16, c: '#8a93a6' }); stamp('PRESA', 540, 440, 84, lt, tP - 0.05, '#e0403a', -0.08); }
  if (sh === 3) { const u = clamp((lt - tT + 0.6) / 1.2); fx(() => nameCard('MIA KHALIFA', lerp(600, 900, u), lerp(760, 380, u), 0.6, 1, { rot: lerp(-0.03, 0.4, u) })); ylabel('NÃO TE PERTENCE', 540, 1500, 54, lt, tT - 0.05, -0.04); }
});
// ---------------------------------------------------------------- 27: a petition with over 1 million signatures
scene('peticao', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const tM = cue(p, 'milhão'), tP = cue(p, 'petição'), tA = cue(p, 'apagar'), sh = p.setup;
  setCard('#3a7ac8');
  ctx.save(); ctx.translate(540, 980); ctx.rotate(-0.03); cbShape(cbP.rr(-320, -420, 640, 840, 18), '#fffaf0', { bb: [-420, 420], shade: 8, lw: 7 }); cbText('PETIÇÃO', 0, -330, 64, { color: CB.line, stroke: 0 });
  for (let k = 0; k < 9; k++) { const kk = clamp((lt - k * 0.25) / 0.2); if (kk > 0) cbLine([[-240, -230 + k * 70], [-240 + 380 * kk * (0.6 + (k % 3) * 0.15), -230 + k * 70 + Math.sin(k) * 6]], { w: 6, c: '#2f4f8a' }); }
  ctx.restore(); focusAt(540, 980, 440, 'pet');
  for (let i = 0; i < 10; i++) { const kk = inK(lt, 0.3 + i * 0.1, 0.2); if (kk > 0) { ctx.save(); ctx.translate(120 + (i % 5) * 210, 1490 + Math.floor(i / 5) * 90); ctx.scale(kk * 0.5, kk * 0.5); cbPersonIcon(0, 0, 1, ['#ff5f8f', '#5bc0ff', '#ffd23f', '#9be37a', '#b89cff'][i % 5]); ctx.restore(); } }
  fx(() => moneyTag(540, 450, 0.95, 1000000, inK(lt, tM - 0.4, 0.3), { pre: '', count: clamp((lt - tM + 0.4) / 1.0), bg: '#2f78d6' }));
  if (lt > tA) fx(() => { const k = inK(lt, tA, 0.3); ctx.save(); ctx.translate(820, 760); ctx.scale(k, k); cbShape(cbP.rr(-140, -50, 280, 100, 50), '#e0303a', { flat: true, shade: 0, lw: 7 }); cbText('APAGAR', 0, 18, 50, { color: '#fff', stroke: 0 }); ctx.restore(); });
});
// ---------------------------------------------------------------- the worst comes from home
scene('terra', { z1: 1.0, z2: 1.35, ty: 880 }, (p, lt) => {
  const tP = cue(p, 'pior'), tT = cue(p, 'terra');
  s5Grad(['#2a2a3a', '#3a3a4a', '#4a4250']); s5Clouds(lt, 260, 4, 0.5); s5Ground(1180, '#4a4250', '#2a2430', {});
  wFlag(820, 1150, 0.8, lt, FLAG.LB);
  const h = hum(380, G, 1.0, P2(MIA, { arms: ['hold', 'hold'], eyes: lt > tP ? 'wide' : 'open', mouth: 'flat', brows: 0.8, look: 0.6, hold: (hx, hy) => cbPhone(hx + 10, hy - 30, 0.5, {}) }));
  if (lt > tP) { cbRainCloud(560, 420, 1.0, 1, lt); }
  ylabel('O PIOR', 540, 600, 72, lt, tP - 0.05, -0.04, '#1a1a22', '#ffffff');
});
// ---------------------------------------------------------------- the Beirut port explosion (on the news)
scene('explosao', { z1: 0.95, z2: 1.25, ty: 880, wide: true }, (p, lt) => {
  const tE = cue(p, 'explosão'), tB = cue(p, 'Beirute'), tC = cue(p, 'cidade'), sh = p.setup, news = lt > tC - 0.2;
  if (!news) {
    s5Grad(['#ffb36b', '#ffcf8a', '#ffe2b0']); portSkyline(1180, lt);
    boomCloud(560, 1060, (lt - tE) / 1.6);
    if (lt > tE) { flashOver(lt, tE, 0.35, 0.95); speedLines(lt, 0.3); }
    focusAt(540, 900, 460, 'port');
    ylabel('PORTO DE BEIRUTE', 540, 440, 56, lt, tB - 0.05, -0.04, '#ffffff', '#c4302a');
  } else {
    roomM('#2a2c3a', '#3a3428');
    cbTV(540, 640, 0.85, lt, {});
    fx(() => { ctx.save(); ctx.translate(540, 480); cbShape(cbP.rr(-300, -40, 600, 80, 12), '#c4302a', { flat: true, shade: 0, lw: 5 }); cbText('URGENTE: BEIRUTE', 0, 16, 40, { color: '#fff', stroke: 0 }); ctx.restore(); });
    hum(540, G + 40, 1.0, P2(MIA, { arms: ['hold', 'hold'], eyes: 'teary', mouth: 'frown', brows: 0.9 }));
    ylabel('ONDE VOCÊ NASCEU', 540, 1500, 50, lt, tC - 0.05, -0.04, '#ffffff');
  }
});
// ---------------------------------------------------------------- she auctions her famous glasses for the Lebanese Red Cross
scene('oculos', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const tL = cue(p, 'leiloa'), tF = cue(p, 'famosos'), tC = cue(p, 'Cruz'), sh = p.setup;
  s5Grad(['#3a1a2a', '#4a2238', '#5a2a48']); s5Ground(1180, '#5a2a38', '#3a1a24', {}); cbSpot(540, 1000, 1);
  ctx.save(); ctx.translate(540, 1180); cbShape(cbP.rr(-110, -300, 220, 300, 10), '#f2ead8', { bb: [-300, 0], shade: 10, lw: 6 }); cbShape(cbP.rr(-150, -340, 300, 50, 10), '#c8962a', { flat: true, shade: 0, lw: 5 }); ctx.restore();
  ctx.save(); ctx.translate(540, 760 + Math.sin(lt * 2) * 8); ctx.scale(2.2, 2.2); miaSpecs(0, 0, 70, { specs: true }); ctx.restore(); sparkRing(540, 760, 230, 8, 18); focusAt(540, 900, 380, 'specs');
  hum(170, G, 0.9, P2(MIA, { arms: ['point', 'hold'], eyes: 'happy', mouth: 'smile', look: 0.6, specs: false }));
  hum(900, G, 0.9, P2(BOSS, { arms: ['hold', lt > tL ? 'up' : 'hold'], eyes: 'open', mouth: talkM(lt, 8), look: -0.6, flip: true, hold: (hx, hy) => n4Gavel(hx, hy, 0.5, Math.sin(lt * 10) * 0.3) }));
  ylabel('LEILÃO', 540, 440, 78, lt, tL - 0.05, -0.05);
  if (lt > tC - 0.05) fx(() => { const k = inK(lt, tC - 0.05, 0.3); ctx.save(); ctx.translate(540, 600); ctx.scale(k, k); cbShape(cbP.rr(-300, -50, 600, 100, 20), '#ffffff', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(-270, -28, 56, 56, 6), '#ffffff', { flat: true, shade: 0, lw: 3 }); ctx.fillStyle = '#e0303a'; ctx.fillRect(-256, -20, 28, 40); ctx.fillRect(-262, -14, 40, 28); cbText('CRUZ VERMELHA', 30, 18, 44, { color: '#e0303a', stroke: 0 }); ctx.restore(); });
});
// ---------------------------------------------------------------- the bids reach 100 thousand dollars
scene('ofertas', { z1: 0.95, z2: 1.25, ty: 900, wide: true }, (p, lt) => {
  const t1 = cue(p, '100');
  s5Grad(['#3a1a2a', '#4a2238', '#5a2a48']); s5Ground(1180, '#5a2a38', '#3a1a24', {});
  for (let i = 0; i < 6; i++) { const up = mod(lt * 2 + i * 0.37, 1) < 0.5; hum(90 + i * 180, G - (i % 2) * 60, 0.75, P2(PEOPLE(i), { arms: ['down', up ? 'up' : 'hold'], eyes: 'open', mouth: up ? 'o' : 'smile', focus: null, hold: (hx, hy) => { cbShape(cbP.ell(hx, hy - 70, 44, 44), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbText(String(10 + i * 7), hx, hy - 56, 36, { color: CB.line, stroke: 0 }); cbLine([[hx, hy - 26], [hx, hy]], { w: 6, c: '#8a5a2a' }); } })); }
  focusAt(540, 1000, 480, 'bids');
  fx(() => moneyTag(540, 560, 1.15, 100000, inK(lt, 0.1, 0.3), { count: clamp(lt / Math.max(0.5, t1 + 0.4)) }));
  if (lt > t1) cbConfetti('bid', 30, -100);
});
// ---------------------------------------------------------------- the auction falls through… she donates 100k herself
scene('doa', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const tC = cue(p, 'cai'), tD = cue(p, 'doa'), tB = cue(p, 'bolso'), give = lt > tD - 0.2;
  if (!give) {
    s5Grad(['#3a1a2a', '#4a2238', '#5a2a48']); s5Ground(1180, '#5a2a38', '#3a1a24', {});
    hum(540, G, 1.0, P2(BOSS, { arms: ['shrug', 'shrug'], eyes: 'closed', mouth: 'frown' }));
    stamp('CANCELADO', 540, 520, 80, lt, tC - 0.05, '#e0403a', -0.1);
  } else {
    setCard('#ff9fb5');
    hum(330, G, 1.0, P2(MIA, { arms: ['hold', 'hold'], eyes: 'happy', mouth: 'grin', look: 0.6, hold: (hx, hy) => cbMoneyStack(hx + 30, hy + 10, 0.45, 3, 1) }));
    ctx.save(); ctx.translate(780, 1330); cbShape(cbP.rr(-150, -260, 300, 260, 20), '#ffffff', { bb: [-260, 0], shade: 8, lw: 6 }); cbShape(cbP.rr(-60, -270, 120, 20, 8), '#2a2a30', { flat: true, shade: 0, lw: 3 }); ctx.restore();
    cbHearts(780, 1000, lt, 6); focusAt(560, 1000, 420, 'give');
    fx(() => moneyTag(540, 450, 1.05, 100000, inK(lt, tD - 0.1, 0.3), { count: clamp((lt - tD) / 0.9) }));
    ylabel('DO PRÓPRIO BOLSO', 540, 610, 52, lt, tB - 0.05, 0.04, '#ffffff');
  }
});
// ---------------------------------------------------------------- 28: separates from the chef
scene('separa', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  const tS = cue(p, 'separa'), u = clamp((lt - tS) / 0.6);
  setSplit('#ffd6e4', '#d6e4ff');
  hum(330 - u * 60, G, 1.0, P2(MIA, { arms: ['cross', 'cross'], eyes: 'closed', mouth: 'flat', look: -0.4, flip: true }));
  hum(750 + u * 60, G, 1.0, P2(CHEF, { arms: ['cross', 'cross'], eyes: 'closed', mouth: 'frown', look: 0.4 }));
  n3BrokenHeart(540, 700, 1.2, u); focusAt(540, 1000, 420, 'split');
  ylabel('SEPARAÇÃO', 540, 440, 72, lt, tS - 0.05, -0.04, '#ffffff');
});
// ---------------------------------------------------------------- 30: her opinion online
scene('opiniao', { z1: 1.0, z2: 1.3, ty: 880 }, (p, lt) => {
  const tO = cue(p, 'opinião'), tR = cue(p, 'redes'), tM = cue(p, 'Médio');
  setDark('#1f2a4a', '#2f3a5a');
  hum(300, G, 1.0, P2(MIA, { arms: ['hold', 'hold'], eyes: 'open', mouth: 'flat', brows: 0.3, look: 0.6, hold: (hx, hy) => cbPhone(hx + 10, hy - 30, 0.5, {}) }));
  fx(() => { const k = inK(lt, tO - 0.1, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(640, 760); ctx.scale(k, k); cbShape(cbP.rr(-320, -150, 640, 300, 30), '#ffffff', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.ell(-240, -80, 44, 44), '#e8b38b', { flat: true, shade: 0, lw: 4 }); cbText('@miakhalifa', -60, -64, 36, { color: CB.line, stroke: 0 });
    for (let i = 0; i < 3; i++) cbLine([[-270, -10 + i * 44], [230 - i * 70, -10 + i * 44]], { w: 10, c: '#c9cfd8' }); ctx.restore(); });
  if (lt > tR) for (let i = 0; i < 4; i++) floaters(lt, ['♥', '...', '!', '#'][i], 500 + i * 100, 560 + i * 100, 700, 1, ['#ff5f8f', '#5bc0ff', '#ffd23f', '#9be37a'][i], 64, 'op' + i);
  ylabel('OPINIÃO', 540, 440, 76, lt, tO - 0.05, -0.04);
  ylabel('ORIENTE MÉDIO', 540, 1500, 52, lt, tM - 0.05, 0.03, '#ffffff');
});
// ---------------------------------------------------------------- two companies cancel their contracts
scene('contratos', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const tD = cue(p, 'duas'), tR = cue(p, 'rompem'), u = clamp((lt - tR) / 0.4);
  roomM('#e8eef6', '#9aa2b0');
  for (const [i, x] of [[0, 300], [1, 780]]) hum(x, G, 1.0, P2(EXEC(i), { arms: ['hold', 'hold'], eyes: 'open', mouth: 'frown', brows: -0.6, flip: i === 1, look: i ? -0.3 : 0.3,
    hold: (hx, hy) => { for (const sd of [-1, 1]) s3Paper(hx + sd * (20 + u * 60), hy - 40 + u * 30, 0.45, sd * u * 0.6, 'CONTRATO', { size: 28 }); } }));
  if (lt > tR) for (let i = 0; i < 6; i++) { const q = mod(lt * 0.8 + i / 6, 1); s3Paper(120 + i * 170, 400 + q * 900, 0.25, lt * 2 + i, '', {}); }
  focusAt(540, 950, 420, 'contracts');
  stamp('ROMPIDO', 540, 470, 80, lt, tR - 0.05, '#e0403a', -0.08);
});
// ---------------------------------------------------------------- again everyone talks about her
scene('falam', { z1: 1.0, z2: 1.3, ty: 880 }, (p, lt) => {
  const tT = cue(p, 'todo');
  setRadial('#ffd23f', '#ffe27a', { cy: 1000 });
  hum(540, G, 1.0, P2(MIA, { arms: ['hip', 'hip'], eyes: 'open', mouth: 'flat', brows: 0.3 }));
  const msgs = ['OMG', 'VIU ISSO?', '!!!', 'MIA?!', '???', 'POLÊMICA'];
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + lt * 0.4, x = 540 + Math.cos(a) * 380, y = 860 + Math.sin(a) * 360; n3Bubble(x, y, msgs[i], inK(lt, i * 0.12, 0.25), {}); }
  focusAt(540, 960, 480, 'talk');
  ylabel('DE NOVO', 540, 440, 76, lt, 0, -0.05, '#ffffff');
});
// ---------------------------------------------------------------- her own jewellery brand
scene('joias', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const tS = cue(p, 'segue'), tJ = cue(p, 'joias'), tL = cue(p, 'Lança');
  s5Grad(['#1a1424', '#2a1e38', '#3a284a']); s5Ground(1180, '#2a1e38', '#1a1424', {});
  for (let i = 0; i < 3; i++) { const x = 240 + i * 300; ctx.save(); ctx.translate(x, 1180); cbShape(cbP.rr(-110, -280, 220, 280, 10), '#f2ead8', { bb: [-280, 0], shade: 8, lw: 5 }); ctx.restore();
    const k = inK(lt, tJ - 0.1 + i * 0.1, 0.3); if (k > 0) { ctx.save(); ctx.translate(x, 840); ctx.scale(k, k); if (i === 1) { ctx.lineWidth = 10; ctx.strokeStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(0, -20, 70, 0.1, Math.PI - 0.1); ctx.stroke(); cbShape(cbP.ell(0, 52, 22, 26), '#ff5f8f', { flat: true, shade: 0, lw: 4 }); } else { ctx.lineWidth = 12; ctx.strokeStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.stroke(); cbShape(cbP.poly([[0, -70], [20, -46], [0, -36], [-20, -46]]), '#9fe3ff', { flat: true, shade: 0, lw: 4 }); } ctx.restore(); sparkRing(x, 830, 110, 5, 14); } }
  hum(540, G + 90, 0.9, P2(MIA, { arms: lt > tL ? ['cheer', 'point'] : ['wave', 'hold'], eyes: 'happy', mouth: 'grin', jump: hopM(lt, tL, 26) }));
  ylabel('VOCÊ SEGUE', 540, 440, 60, lt, tS - 0.05, -0.04, '#ffffff');
  ylabel('SUA MARCA DE JOIAS', 540, 600, 52, lt, tJ - 0.05, 0.04);
});
// ---------------------------------------------------------------- 33: Paris Fashion Week (the bodyguard by the runway)
scene('paris', { z1: 0.92, z2: 1.25, ty: 900, wide: true }, (p, lt) => {
  const tP = cue(p, 'Paris'), tD = cue(p, 'desfila');
  s5Grad(['#1a1424', '#2a1e3a', '#3a2850']);
  n4Eiffel(540, 1100, 0.9);
  cbShape(cbP.poly([[400, 1100], [680, 1100], [900, 1700], [180, 1700]]), '#f4f0ea', { bb: [1100, 1700], shade: 6, lw: 6 });
  for (let i = 0; i < 8; i++) { const sd = i % 2 ? 1 : -1, y = 1200 + Math.floor(i / 2) * 120, x = 540 + sd * (260 + (y - 1100) * 0.4); cbPersonIcon(x, y, 0.6, '#3a3048'); if (mod(lt * 3 + i * 0.29, 1) < 0.12) cbGlow(x, y - 60, 120, '#ffffff', 0.9); }
  const y = lerp(1300, 1420, clamp(lt / 3));
  hum(540, y, lerp(0.85, 1.0, clamp(lt / 3)), P2(MIA, { cloth: { type: 'dress', color: '#2f78d6', trim: '#ffd23f', belt: false }, shorts: null, walk: 1.2, arms: ['swing', 'hip'], eyes: 'open', mouth: 'smile' }));
  guardAt(860, 0.9, { look: -0.5, flip: true, focus: null });
  if (lt > tP) cbConfetti('paris', 20, -100);
  ylabel('SEMANA DE MODA', 540, 440, 56, lt, tD - 0.05, -0.04, '#ffffff');
  ylabel('PARIS', 540, 600, 90, lt, tP - 0.05, 0.05, '#ff5f8f', '#ffffff');
});
// ---------------------------------------------------------------- the girl who fled Beirut… 3 months… a whole life
scene('menina', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const tF = cue(p, 'fugiu'), t3 = cue(p, '3'), tV = cue(p, 'vida', t3 + 0.5), sh = lt > tV - 1.6 ? 3 : lt > t3 - 0.4 ? 2 : 1;
  if (sh === 1) {
    s5Grad(['#ffb36b', '#ffcf8a', '#ffe2b0']); portSkyline(1180, lt);
    hum(540, G, 0.78, P2(MIA_KID, { arms: ['hold', 'down'], eyes: 'teary', mouth: 'frown', look: -0.6, flip: true, hold: (hx, hy) => s5Bag(hx, hy + 110, 0.6, '#4f7fb5') }));
    ylabel('A MENINA QUE FUGIU', 540, 440, 54, lt, tF - 0.05, -0.04, '#ffffff');
  } else if (sh === 2) {
    setCard('#5a5a7a'); cbCal(540, 760, 1.2, 'MESES', '3', {}); focusAt(540, 760, 300, 'cal');
    hum(540, G + 80, 0.9, P2(MIA, { arms: ['hold', 'hold'], eyes: 'open', mouth: 'flat', brows: 0.6 }));
    ylabel('SÓ 3 MESES', 540, 440, 66, lt, t3 - 0.1, -0.04);
  } else {
    setStreet(); const x = 300 + lt * 20;
    hum(x, G, 1.0, P2(MIA, { walk: 1.2, arms: ['swing', 'swing'], eyes: 'open', mouth: 'flat', look: -0.6 }));
    for (let i = 0; i < 5; i++) { ctx.save(); ctx.globalAlpha = 0.6; ctx.translate(x - 220 - i * 130, 820 - (i % 2) * 120 + Math.sin(lt * 3 + i) * 14); ctx.scale(0.6, 0.6); cbShape(cbP.rr(-90, -60, 180, 120, 18), '#20242e', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.poly([[-20, -32], [-20, 32], [34, 0]]), '#e0303a', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
    ylabel('A VIDA INTEIRA', 540, 440, 64, lt, tV - 0.05, -0.04, '#e0303a', '#ffffff');
  }
});
