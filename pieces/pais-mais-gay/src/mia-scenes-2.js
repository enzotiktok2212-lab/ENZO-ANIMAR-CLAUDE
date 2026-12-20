// =====================================================================
//  SCENES «Se você fosse… Mia Khalifa» — part 2: helpers + Beirut childhood → Maryland → 18 → 21 (the offer).
//  Nothing explicit anywhere: the adult-industry beats are told with contracts, censored screens and reactions.
// =====================================================================
// ---- flags: a pole and a waving cloth; draw(fw, fh) paints the flat cloth at (0, -330)
function wFlag(x, y, s, lt, draw) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbLine([[0, 10], [0, -340]], { w: 10, c: '#5a3a26' }); cbShape(cbP.ell(0, -344, 12, 12), '#e8c14a', { flat: true, shade: 0, lw: 4 });
  const fw = 260, fh = 170, N = 14, wv = (u) => Math.sin(lt * 6 - u * 5) * 11 * u;
  for (let i = 0; i < N; i++) { const u0 = i / N, u1 = (i + 1) / N, dy = wv((u0 + u1) / 2);
    ctx.save(); ctx.beginPath(); ctx.rect(u0 * fw - 0.5, -340, (u1 - u0) * fw + 1, fh + 30); ctx.clip(); ctx.translate(0, dy); draw(fw, fh); ctx.fillStyle = `rgba(0,0,0,${0.08 * (1 + Math.cos(lt * 6 - u0 * 5))})`; ctx.fillRect(0, -330, fw, fh); ctx.restore(); }
  ctx.beginPath(); for (let i = 0; i <= N; i++) { const u = i / N; ctx.lineTo(u * fw, -330 + wv(u)); } for (let i = N; i >= 0; i--) { const u = i / N; ctx.lineTo(u * fw, -330 + fh + wv(u)); } ctx.closePath();
  ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore();
}
const FLAG = {
  LB: (w, h) => { ctx.fillStyle = '#e0303a'; ctx.fillRect(0, -330, w, h); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, -330 + h * 0.25, w, h * 0.5);
    ctx.fillStyle = '#1f9a4a'; ctx.beginPath(); ctx.moveTo(w / 2, -330 + h * 0.28); ctx.lineTo(w / 2 + 48, -330 + h * 0.66); ctx.lineTo(w / 2 + 14, -330 + h * 0.6); ctx.lineTo(w / 2 + 30, -330 + h * 0.72); ctx.lineTo(w / 2 - 30, -330 + h * 0.72); ctx.lineTo(w / 2 - 14, -330 + h * 0.6); ctx.lineTo(w / 2 - 48, -330 + h * 0.66); ctx.closePath(); ctx.fill(); },
  SE: (w, h) => { ctx.fillStyle = '#2a6ab8'; ctx.fillRect(0, -330, w, h); ctx.fillStyle = '#ffd23f'; ctx.fillRect(w * 0.3, -330, w * 0.13, h); ctx.fillRect(0, -330 + h * 0.42, w, h * 0.16); },
  FR: (w, h) => { ctx.fillStyle = '#2a4fa8'; ctx.fillRect(0, -330, w / 3, h); ctx.fillStyle = '#ffffff'; ctx.fillRect(w / 3, -330, w / 3, h); ctx.fillStyle = '#e0303a'; ctx.fillRect(w * 2 / 3, -330, w / 3, h); },
  UK: (w, h) => { ctx.fillStyle = '#1f3a8a'; ctx.fillRect(0, -330, w, h); ctx.strokeStyle = '#fff'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(0, -330); ctx.lineTo(w, -330 + h); ctx.moveTo(w, -330); ctx.lineTo(0, -330 + h); ctx.stroke();
    ctx.strokeStyle = '#e0303a'; ctx.lineWidth = 10; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillRect(w / 2 - 26, -330, 52, h); ctx.fillRect(0, -330 + h / 2 - 26, w, 52); ctx.fillStyle = '#e0303a'; ctx.fillRect(w / 2 - 15, -330, 30, h); ctx.fillRect(0, -330 + h / 2 - 15, w, 30); },
};
// a green money tag: «$ 12.000» (counts up while k < 1)
function moneyTag(x, y, s, val, k, o = {}) { if (k <= 0) return; const v = Math.round(val * EZ.o3(clamp(o.count ?? 1))), str = (o.pre || '$ ') + v.toLocaleString('pt-BR');
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.04); ctx.scale(s * EZ.back(clamp(k)), s * EZ.back(clamp(k))); const w = cbTextW(str, 84) + 90;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 12; cbShape(cbP.rr(-w / 2, -70, w, 140, 30), o.bg || '#43b05c', { flat: true, shade: 0, lw: 7 }); ctx.restore();
  cbShape(cbP.rr(-w / 2, -70, w, 140, 30), o.bg || '#43b05c', { bb: [-70, 70], shade: 8, lw: 7 }); cbText(str, 0, 30, 84, { color: '#ffffff', stroke: 10 }); ctx.restore(); }
// a search bar typing a text (chars revealed by u 0..1)
function searchBar(x, y, w, text, u, o = {}) { ctx.save(); ctx.translate(x, y);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12; cbShape(cbP.rr(-w / 2, -60, w, 120, 60), '#ffffff', { flat: true, shade: 0, lw: 6 }); ctx.restore();
  ctx.lineWidth = 9; ctx.strokeStyle = '#8a93a6'; ctx.beginPath(); ctx.arc(-w / 2 + 62, -6, 22, 0, TAU); ctx.stroke(); cbLine([[-w / 2 + 78, 10], [-w / 2 + 96, 28]], { w: 9, c: '#8a93a6' });
  const n = Math.floor(text.length * clamp(u)), t = text.slice(0, n); ctx.textAlign = 'left'; cbText(t, -w / 2 + 120 + cbTextW(t, 52) / 2, 18, 52, { color: CB.line, stroke: 0 });
  if (mod(TT * 2, 1) < 0.6) cbLine([[-w / 2 + 128 + cbTextW(t, 52), -26], [-w / 2 + 128 + cbTextW(t, 52), 30]], { w: 5, c: '#2f78d6' });
  ctx.restore(); }
// a phone notification card
function notif(x, y, s, k, title, sub, c = '#e0403a', icon = '!') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const e = EZ.back(clamp(k)); ctx.scale(s * e, s * e);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 10; cbShape(cbP.rr(-300, -66, 600, 132, 30), '#ffffff', { flat: true, shade: 0, lw: 5 }); ctx.restore();
  cbShape(cbP.rr(-280, -44, 88, 88, 22), c, { flat: true, shade: 0, lw: 4 }); cbText(icon, -236, 18, 54, { color: '#fff', stroke: 0 });
  cbText(title, 40, -6, 40, { color: CB.line, stroke: 0 }); cbText(sub, 40, 40, 28, { color: '#7a7f8c', stroke: 0 }); ctx.restore(); }
// speed lines behind a reaction (screen space)
function speedLines(lt, a = 0.5, c = '#ffffff') { fx(() => { ctx.save(); ctx.globalAlpha = a; const R = RNG('sp' + Math.floor(lt * 12)); for (let i = 0; i < 26; i++) { const ang = R.r(0, TAU), r0 = R.r(520, 700); ctx.strokeStyle = c; ctx.lineWidth = R.r(4, 12); ctx.beginPath(); ctx.moveTo(540 + Math.cos(ang) * r0, 960 + Math.sin(ang) * r0); ctx.lineTo(540 + Math.cos(ang) * 1400, 960 + Math.sin(ang) * 1400); ctx.stroke(); } ctx.restore(); }); }
// floating symbols rising (? ! ♥ $)
function floaters(lt, str, x0, x1, y, n, c, size = 70, seed = 'fl') { const R = RNG(seed); for (let i = 0; i < n; i++) { const u = mod(lt * R.r(0.5, 0.9) + R.r(0, 1), 1), x = R.r(x0, x1) + Math.sin(lt * 3 + i) * 14; ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); cbText(str, x, y - u * 260, size * R.r(0.8, 1.2), { color: c, stroke: 8 }); ctx.restore(); } }
// a simple room: wall gradient, skirting, wooden floor
function roomM(wall, floor = '#b98a5e') { s5Grad([cbTone(wall, 0.08), wall, cbTone(wall, -0.06)]); s5Ground(1180, floor, cbTone(floor, -0.18), {}); cbLine([[-400, 1180], [1500, 1180]], { w: 8, c: cbTone(wall, -0.3) }); }
function windowM(x, y, w, h, night = false, lt = 0, flashes = 0) {
  cbWindow(x, y, w, h, (X, Y, WW, HH) => { const g = ctx.createLinearGradient(0, Y, 0, Y + HH); if (night) { g.addColorStop(0, '#141a3a'); g.addColorStop(1, '#3a2f5c'); } else { g.addColorStop(0, '#7fd0ff'); g.addColorStop(1, '#dff4ff'); } ctx.fillStyle = g; ctx.fillRect(X, Y, WW, HH);
    if (night) { ctx.fillStyle = '#fff'; for (let i = 0; i < 12; i++) ctx.fillRect(X + (i * 97) % WW, Y + (i * 53) % (HH * 0.5), 3, 3); }
    if (flashes) for (let i = 0; i < 3; i++) { const u = mod(lt * 0.9 + i * 0.37, 1); if (u < 0.25) { const fx0 = X + WW * (0.2 + i * 0.3); cbGlow(fx0, Y + HH * 0.85, 140, '#ff9a3a', (0.25 - u) * 3.5 * flashes); } }
    ctx.fillStyle = night ? '#1a1630' : '#9aaecb'; for (let i = 0; i < 5; i++) ctx.fillRect(X + i * WW / 5 + 6, Y + HH - 70 - (i % 2) * 40, WW / 5 - 12, 140); }, { cross: true });
}

// ---------------------------------------------------------------- the name: Sarah Joe Chamoun
scene('chama', { z1: 1.0, z2: 1.25, ty: 900 }, (p, lt) => {
  const tS = cue(p, 'Sarah'), tC = cue(p, 'Chamoun');
  roomM('#f4e2ea', '#c9a27a'); windowM(640, 250, 340, 300);
  hum(420, G, 0.98, P2(MAE_M, { arms: ['hold', 'hold'], eyes: 'happy', mouth: 'smile', look: 0.5, hold: (hx, hy) => cbBaby(hx - 30, hy - 20, 0.9, { blanket: '#ff9fb5', bow: '#ff5f8f' }) }));
  hum(760, G + hopM(lt, tS, 40), 0.98, P2(PAI_M, { arms: lt > tS ? ['cheer', 'point'] : ['hip', 'hip'], eyes: 'happy', mouth: 'grin', look: -0.6, flip: true }));
  cbHearts(400, 900, lt, 6);
  if (lt > tS - 0.05) fx(() => nameCard('SARAH JOE CHAMOUN', 540, 470, 0.82, inK(lt, tS - 0.05, 0.35)));
  if (lt > tC) fx(() => sparkRing(540, 470, 380, 10, 22));
});
// ---------------------------------------------------------------- catholic and very conservative
scene('familia', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tC = cue(p, 'católica'), tK = cue(p, 'conservadora'), sh = p.setup;
  s5Grad(['#3a2a40', '#5a3a4a', '#6a4a4a']); s5Ground(1180, '#7a5a4a', '#5a3a34', {});
  cbShape(cbP.rr(380, 220, 320, 520, [160, 160, 10, 10]), '#2a2040', { flat: true, shade: 0, lw: 6 }); s4StainedGlass(400, 240, 280, 480, lt);
  cbLine([[540, 760], [540, 1000]], { w: 22, c: '#c8962a' }); cbLine([[470, 830], [610, 830]], { w: 22, c: '#c8962a' });
  for (let i = 0; i < 6; i++) s3Candle(170 + i * 150 + (i > 2 ? 60 : 0), 1170, 0.7, lt, i);
  const strict = lt > tK - 0.05;
  hum(240, G, 0.95, P2(PAI_M, { arms: strict ? ['cross', 'cross'] : ['hold', 'hold'], eyes: strict ? 'open' : 'closed', mouth: strict ? 'flat' : 'smile', brows: strict ? -0.8 : 0, look: 0.5 }));
  hum(840, G, 0.92, P2(MAE_M, { arms: strict ? ['cross', 'cross'] : ['hold', 'hold'], eyes: strict ? 'open' : 'closed', mouth: 'flat', brows: strict ? -0.8 : 0, look: -0.5, flip: true }));
  hum(540, G + 40, 0.7, P2(MIA_KID, { arms: strict ? ['hold', 'hold'] : ['hold', 'hold'], eyes: strict ? 'wide' : 'closed', mouth: strict ? 'wavy' : 'smile', brows: strict ? 0.7 : 0, jump: hopM(lt, tK, 18) }));
  ylabel('CATÓLICA', 540, 430, 70, lt, tC - 0.05, -0.05, '#ffffff');
  stamp('CONSERVADORA', 540, 600, 64, lt, tK - 0.05, '#c4302a', 0.06);
});
// ---------------------------------------------------------------- a French school
scene('escola', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  const tF = cue(p, 'francês'), tE = cue(p, 'estuda');
  setSchool(['Bonjour!', 'Je m\'appelle', 'Sarah'], { chars: Math.floor(clamp((lt - tE) / 1.6) * 40) });
  wFlag(930, 1150, 0.7, lt, FLAG.FR);
  hum(250, G, 0.92, P2(TEACH, { arms: ['point', 'hold'], eyes: 'open', mouth: talkM(lt), look: 0.6, hold: (hx, hy) => cbLine([[hx, hy], [hx + 110, hy - 120]], { w: 8, c: '#8a5a2a' }) }));
  hum(600, G + 40, 0.72, P2(MIA_KID, { cloth: { type: 'dress', color: '#2f4f8a', trim: '#ffffff', belt: false }, arms: lt > tF ? ['down', 'up'] : ['hold', 'hold'], eyes: 'happy', mouth: lt > tF ? 'grin' : 'smile', jump: hopM(lt, tF, 30) }));
  if (lt > tF) fx(() => bigText('OUI!', 760, 640, 90, EZ.back(clamp((lt - tF) / 0.2)), { rot: 0.08, color: '#ffffff' }));
  ylabel('COLÉGIO FRANCÊS', 540, 440, 60, lt, tF - 0.1, -0.04);
});
// ---------------------------------------------------------------- fear: conflict in the south
scene('medo', { z1: 1.0, z2: 1.35, ty: 900 }, (p, lt) => {
  const tM = cue(p, 'medo'), tC = cue(p, 'conflito'), sh = p.setup;
  roomM('#3a3450', '#5a4a3a'); windowM(330, 240, 420, 360, true, lt, lt > tM ? 1 : 0.3);
  const sk = shake(mod(lt, 1.1), 0, 8, 7);
  hum(280 + sk, G, 0.92, P2(PAI_M, { arms: ['hold', 'hold'], eyes: 'wide', mouth: 'flat', brows: 0.6, look: 0.6 }));
  hum(800 + sk, G, 0.9, P2(MAE_M, { arms: ['hold', 'hold'], eyes: 'teary', mouth: 'wavy', brows: 0.8, look: -0.6, flip: true }));
  hum(540 + sk, G + 40, 0.7, P2(MIA_KID, { arms: lt > tM ? ['up', 'up'] : ['hold', 'hold'], eyes: lt > tM ? 'closed' : 'wide', mouth: 'wavy', brows: 0.9 }));
  if (lt > tM) floaters(lt, '!', 380, 700, 900, 4, '#ffd23f', 80, 'md');
  ylabel('MEDO', 540, 430, 80, lt, tM - 0.05, -0.05, '#e0403a', '#ffffff');
  ylabel('CONFLITO NO SUL', 540, 580, 52, lt, tC - 0.05, 0.04, '#ffffff');
});
// ---------------------------------------------------------------- the flight to the United States → Maryland
scene('viagem', { fixed: true, z1: 1, z2: 1, ty: 960, wide: true }, (p, lt) => {
  const tE = cue(p, 'Estados'), tM = cue(p, 'Maryland'), u = clamp((lt - 0.1) / 2.4);
  s5Grad(['#5bb4f2', '#8fd0f6', '#d6f0ff']); s5Clouds(lt, 400, 5, 0.9);
  // a world strip: the Atlantic with two coasts and a dotted route
  cbShape(cbP.smooth([[-300, 1250], [120, 1150], [260, 1200], [300, 1400], [-300, 1500]]), '#7ec46a', { bb: [1150, 1500], shade: 8 });
  cbShape(cbP.smooth([[780, 1220], [1000, 1120], [1400, 1150], [1400, 1500], [860, 1450]]), '#e8d39a', { bb: [1120, 1500], shade: 8 });
  const A = [940, 1180], B = [170, 1180], C = [540, 700], at = (t) => [lerp(lerp(A[0], C[0], t), lerp(C[0], B[0], t), t), lerp(lerp(A[1], C[1], t), lerp(C[1], B[1], t), t)];
  ctx.save(); ctx.setLineDash([18, 18]); ctx.lineWidth = 8; ctx.strokeStyle = '#ffffff'; ctx.beginPath(); for (let i = 0; i <= 40 * u; i++) { const q = at(i / 40); ctx.lineTo(q[0], q[1]); } ctx.stroke(); ctx.restore();
  cbPin(A[0], A[1], 1.0, '#e0303a'); cbText('BEIRUTE', A[0], A[1] + 70, 40, { color: '#fff', stroke: 8 });
  const q = at(u), q2 = at(Math.min(1, u + 0.02)); cbPlane(q[0], q[1], 0.55, Math.atan2(q2[1] - q[1], q2[0] - q[0]) + Math.PI / 2);
  focusAt(540, 960, 480, 'route');
  if (lt > tM) { const k = inK(lt, tM, 0.3); ctx.save(); ctx.translate(B[0], B[1]); ctx.scale(k, k); cbPin(0, 0, 1.3, '#2f78d6'); ctx.restore(); cbFlagUS(60, 1000, 0.5 * k); }
  ylabel('ESTADOS UNIDOS', 540, 470, 62, lt, tE - 0.05, -0.04);
  ylabel('MARYLAND', 330, 1150, 56, lt, tM - 0.05, 0.05, '#2f78d6', '#ffffff');
});
// ---------------------------------------------------------------- she doesn't understand the language
scene('idioma', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  const tI = cue(p, 'idioma'), tS = cue(p, 'sem');
  roomM('#d4ece4', '#c9b49a');
  for (let i = 0; i < 6; i++) { const x = -40 + i * 200; cbShape(cbP.rr(x, 420, 180, 760, 8), ['#5b8fd6', '#e0603a', '#5bbf8a'][i % 3], { bb: [420, 1180], shade: 8 }); cbShape(cbP.rr(x + 130, 760, 18, 70, 6), '#d0d6dc', { flat: true, shade: 0, lw: 3 }); }   // lockers
  hum(200, G, 0.78, P2(KIDS_M(0), { arms: ['wave', 'point'], eyes: 'happy', mouth: talkM(lt, 8), look: 0.6 }));
  hum(880, G, 0.78, P2(KIDS_M(2), { arms: ['hip', 'wave'], eyes: 'open', mouth: talkM(lt + 0.2, 9), look: -0.6, flip: true }));
  const h = hum(540, G + 30, 0.74, P2(MIA_KID, { arms: ['shrug', 'shrug'], eyes: 'wide', mouth: 'wavy', brows: 0.8, look: Math.sin(lt * 3) * 0.6 }));
  for (const [x, y, s, t] of [[230, 760, 1, 'blah blah?'], [860, 720, 1, 'what?!'], [300, 560, 0.85, 'hey new girl!']]) n3Bubble(x, y, t, inK(lt, 0.1 + x / 3000, 0.3), {});
  if (lt > tS) floaters(lt, '?', 420, 660, h.head[1] - 60, 4, '#ffd23f', 80, 'id');
  ylabel('O IDIOMA?', 540, 440, 66, lt, tI - 0.05, 0.04, '#ffffff');
});
// ---------------------------------------------------------------- the new girl, the foreigner
scene('nova', { z1: 1.0, z2: 1.35, ty: 900 }, (p, lt) => {
  const tN = cue(p, 'nova'), tE = cue(p, 'estrangeira');
  setDark('#2a2440', '#3a3254'); cbSpot(540, 1000, 1);
  for (let i = 0; i < 4; i++) { const x = [130, 300, 780, 950][i]; hum(x, G + 10, 0.74, P2(KIDS_M(i), { arms: [i < 2 ? 'down' : 'point', i < 2 ? 'point' : 'down'], eyes: 'open', mouth: lt > tE ? 'o' : 'smile', look: i < 2 ? 0.7 : -0.7, flip: i >= 2, focus: null })); }
  hum(540, G + 30, 0.76, P2(MIA_KID, { arms: ['hold', 'hold'], eyes: lt > tE ? 'teary' : 'wide', mouth: 'flat', brows: 0.7 }));
  focusAt(540, 1050, 380, 'nova');
  ylabel('A NOVA', 540, 440, 76, lt, tN - 0.05, -0.05);
  stamp('ESTRANGEIRA', 540, 600, 66, lt, tE - 0.05, '#e0403a', 0.07);
});
// ---------------------------------------------------------------- 18: she marries her high-school boyfriend
scene('casamento', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tC = cue(p, 'casa'), tN = cue(p, 'namorado');
  s5Grad(['#ffd6e4', '#ffe8ef', '#fff4f6']); s5Ground(1180, '#9fd88a', '#7ab86a', {});
  cbArch(540, 1180, 1.25);
  const bride = P2(MIA, { cloth: { type: 'dress', color: '#ffffff', trim: '#f0e2d0', belt: false }, shorts: null, eyes: 'happy', mouth: 'grin', key: 'bride' });
  const hB = hum(420, G, 0.97, P2(bride, { arms: lt > tC ? ['hold', 'cheer'] : ['hold', 'hold'], look: 0.5, jump: hopM(lt, tC, 30) }));
  cbVeil(hB.head, hB.r, lt);
  hum(680, G, 1.0, P2(HUSB, { arms: lt > tN ? ['cheer', 'hold'] : ['hold', 'down'], eyes: 'happy', mouth: 'grin', look: -0.5, flip: true, jump: hopM(lt, tN, 30) }));
  cbHearts(540, 800, lt, 8); if (lt > tC) cbConfetti('wed', 40, -100);
  ylabel('CASAMENTO', 540, 450, 66, lt, tC - 0.05, -0.04, '#ff5f8f', '#ffffff');
  ylabel('NAMORADO DO COLÉGIO', 540, 600, 44, lt, tN - 0.05, 0.03, '#ffffff');
});
// ---------------------------------------------------------------- Texas, History at college
scene('texas', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const tT = cue(p, 'Texas'), tH = cue(p, 'História'), sh = p.setup;
  s4Desert(lt);
  n3Tumble(mod(lt * 300, 1600) - 300, 1300, 0.8, lt);
  const walkIn = slideM(lt, 0, -200, 470, 0.8);
  hum(walkIn, G, 1.0, P2(MIA, { walk: lt < 0.8 ? 1.6 : 0, arms: lt > tH ? ['hold', 'cheer'] : ['hold', 'down'], eyes: 'happy', mouth: 'grin', hat: 'straw', hatC: '#c8945a', holdL: (hx, hy) => { for (let i = 0; i < 3; i++) n3Book(hx + 10, hy - 20 - i * 34, 0.55, 0.25, 0.1, ['#c4302a', '#2f78d6', '#3f8f5a'][i]); } }));
  if (lt > tH) { s3Paper(820, 960, 0.9, 0.12, 'HISTÓRIA', { c: '#fffaf0' }); focusAt(820, 960, 200, 'paper'); }
  ylabel('TEXAS', 540, 440, 90, lt, tT - 0.05, -0.06, '#e0603a', '#ffffff');
  ylabel('FACULDADE', 540, 600, 54, lt, tH - 0.05, 0.04, '#ffffff');
});
// ---------------------------------------------------------------- waitress… and a bar
scene('garconete', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  const tG = cue(p, 'garçonete'), tB = cue(p, 'bar'), tC = cue(p, 'contas'), bar = lt > tB - 0.05;
  if (!bar) {
    roomM('#ffe6b0', '#c84a3a'); for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? '#ffffff' : '#e0403a'; ctx.fillRect(-300 + i * 200, 1180, 200, 400); }
    cbShape(cbP.rr(60, 300, 960, 120, 30), '#e0403a', { flat: true, shade: 0, lw: 6 }); cbText('DINER', 540, 386, 80, { color: '#fff', stroke: 0 });
    const x = slideM(lt, tG - 0.3, 260, 760, 0.8);
    hum(x, G, 1.0, P2(MIA, { walk: lt > tG - 0.3 && lt < tG + 0.5 ? 2.4 : 0, run: true, arms: ['down', 'hold'], eyes: 'open', mouth: 'smile', hold: (hx, hy) => { cbShape(cbP.ell(hx, hy - 6, 110, 20), '#c9cdd3', { flat: true, shade: 0, lw: 4 }); cbPlate(hx - 40, hy - 26, 0.5, 'rice'); cbMug(hx + 50, hy - 20, 0.45, lt); } }));
    if (lt > tC) for (let i = 0; i < 3; i++) { const u = mod(lt * 0.7 + i / 3, 1); s3Paper(200 + i * 300, 500 + u * 500, 0.4, Math.sin(lt * 3 + i) * 0.5, 'CONTA', { size: 30 }); }
    ylabel('GARÇONETE', 540, 520, 64, lt, tG - 0.05, -0.04);
  } else {
    s5Grad(['#2a1830', '#3a2040', '#4a2a48']); s5Ground(1180, '#5a3a2a', '#3a2418', {});
    for (let i = 0; i < 5; i++) cbShape(cbP.rr(100 + i * 190, 420, 50, 170, 14), ['#ff5f8f', '#5bc0ff', '#ffd23f', '#9be37a', '#b89cff'][i], { bb: [420, 590], shade: 8 });   // bottles
    cbShape(cbP.rr(40, 1000, 1000, 70, 14), '#8a5a3a', { bb: [1000, 1070], shade: 8 });
    hum(540, G + 60, 1.0, P2(MIA, { arms: ['hold', 'wave'], eyes: 'happy', mouth: 'smile', hold: (hx, hy) => { cbShape(cbP.rr(hx - 26, hy - 80, 52, 80, 10), 'rgba(255,220,120,0.8)', { flat: true, shade: 0, lw: 4 }); } }));
    cbShape(cbP.rr(-60, 1080, 1200, 400, 0), '#6a4028', { bb: [1080, 1480], shade: 10 });
    cbFairyLights(200, lt);
    ylabel('E NUM BAR', 540, 520, 64, lt, tB - 0.05, 0.04, '#ff5f8f', '#ffffff');
  }
});
// ---------------------------------------------------------------- something is wrong
scene('errada', { z1: 1.2, z2: 1.6, ty: 760 }, (p, lt) => {
  const tE = cue(p, 'errada');
  s5Grad(['#3a0e18', '#5a1424', '#2a0a12']); cbRays(540, 700, 1000, 1500, 0, 0.14);
  hum(540, G, 1.0, P2(MIA, { arms: ['hold', 'hold'], eyes: lt > tE ? 'wide' : 'open', mouth: lt > tE ? 'o' : 'flat', brows: 0.8, look: Math.sin(lt * 2.4) * 0.7, tint: ['#ff3040', 0.12] }));
  if (lt > tE) { flashOver(lt, tE, 0.2, 0.6, '255,40,60'); fx(() => bigText('?', 540, 520, 220, EZ.back(clamp((lt - tE) / 0.25)), { color: '#ff3040', stroke: 22 })); }
  ylabel('ALGO ERRADO', 540, 760, 56, lt, tE - 0.05, -0.05, '#1a0a0e', '#ff4050');
});
// ---------------------------------------------------------------- 21: Miami
scene('miami', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const tM = cue(p, 'Miami');
  s5Grad(['#ff8a5c', '#ffb36b', '#ffd98a']); s5Sun(540, 760, 170, lt, '#ffe9a0');
  cbShape(cbP.rr(-300, 900, 1700, 300, 0), '#2fb0c8', { bb: [900, 1200], shade: 0 }); s5Ground(1180, '#f2d99a', '#e0c07a', {});
  s5Palm(130, 1220, 1.1, lt); s5Palm(980, 1240, 1.0, lt);
  const x = slideM(lt, 0, 1250, 560, 1.0);
  hum(x, G, 1.0, P2(MIA, { walk: lt < 1.0 ? 1.4 : 0, arms: lt > tM ? ['cheer', 'hold'] : ['wave', 'hold'], eyes: 'happy', mouth: 'grin', flip: true, holdL: null, hold: (hx, hy) => s5Bag(hx, hy + 120, 0.8, '#ff5f8f') }));
  ylabel('MIAMI', 540, 440, 100, lt, tM - 0.05, -0.06, '#ff5f8f', '#ffffff');
  if (lt > tM) cbConfetti('mia', 24, -100);
});
// ---------------------------------------------------------------- the offer (adult industry): a shady contract, nothing shown
scene('oferta', { z1: 1.0, z2: 1.35, ty: 900 }, (p, lt) => {
  const tO = cue(p, 'oferece'), tI = cue(p, 'indústria'), sh = p.setup;
  s5Grad(['#1a1a2a', '#2a2438', '#3a2e48']); s5Ground(1180, '#3a2e3a', '#2a2028', {}); cbSpot(540, 1000, 0.8);
  s5Desk(1260, 900);
  hum(760, G - 40, 1.0, P2(EXEC(0), { specs: true, arms: lt > tO ? ['point', 'hold'] : ['hold', 'hold'], eyes: 'happy', mouth: 'grin', look: -0.6, flip: true, hold: (hx, hy) => s3Paper(hx - 50, hy - 40, 0.55, -0.2, 'CONTRATO', { size: 30 }) }));
  hum(300, G - 40, 0.98, P2(MIA, { arms: ['hold', 'hold'], eyes: 'open', mouth: 'flat', brows: 0.5, look: 0.6 }));
  if (lt > tO) { moneyTag(540, 980, 0.75, 1, inK(lt, tO, 0.3), { pre: '$$$', count: 1, rot: 0.05 }); }
  ylabel('UMA PROPOSTA', 540, 440, 62, lt, tO - 0.05, -0.04);
  if (lt > tI) fx(() => { const k = inK(lt, tI, 0.3); ctx.save(); ctx.translate(540, 610); ctx.scale(k, k); cbShape(cbP.ell(0, 0, 90, 90), '#e0303a', { flat: true, shade: 0, lw: 8 }); cbText('+18', 0, 28, 76, { color: '#fff', stroke: 0 }); ctx.restore(); });
});
// ---------------------------------------------------------------- you accept: a signature
scene('aceita', { fixed: true, z1: 1, z2: 1, ty: 960 }, (p, lt) => {
  const tA = cue(p, 'aceita');
  setCard('#2a2438');
  ctx.save(); ctx.translate(540, 980); ctx.rotate(-0.05); cbShape(cbP.rr(-300, -400, 600, 800, 16), '#fffaf0', { bb: [-400, 400], shade: 8, lw: 7 }); cbText('CONTRATO', 0, -300, 64, { color: CB.line, stroke: 0 });
  for (let k = 0; k < 7; k++) cbLine([[-220, -200 + k * 60], [220 - (k % 3) * 60, -200 + k * 60]], { w: 6, c: '#c9c2b4' });
  const u = clamp(lt / 0.6), pts = []; for (let i = 0; i <= 30 * u; i++) { const t = i / 30; pts.push([-200 + t * 360, 280 + Math.sin(t * 18) * 26 * (1 - t * 0.4)]); } if (pts.length > 1) cbLine(pts, { w: 7, c: '#1f3a8a' });
  ctx.restore(); focusAt(540, 980, 420, 'doc');
  stamp('ACEITO', 540, 560, 96, lt, Math.max(0.35, tA + 0.2), '#e0403a', -0.12);
});
