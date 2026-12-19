// =====================================================================
//  «Três namorados» — PROPS and small VFX. Labels: nmL (yellow card, top), nmT(p, word) = a word's time in the panel.
// =====================================================================
const nmL = (str, k, o = {}) => epCard(str, o.x ?? 540, o.y ?? 470, o.size ?? 60, k, o.bg ?? '#ffd23f', o.fg ?? CB.line, o.rot ?? -0.03);
const nmT = (p, w) => cue(p, w) - (p.pst - p.base);
const nmPop = (ls, t0, d = 0.35) => (ls < t0 ? 0 : EZ.back(clamp((ls - t0) / d)));
const nmTalk = (ls, a, b) => (ls > a && ls < b ? (Math.sin(TT * 17) > 0 ? 'o' : 'smile') : null);   // mouth moving while she speaks
const nod = (lt, a = 0.05, sp = 5) => Math.sin(lt * sp) * a;
const nmKick = (ls, t0, a = 26, d = 0.3) => (ls > t0 && ls < t0 + d ? Math.sin((ls - t0) / d * Math.PI) * a * (1 - (ls - t0) / d) : 0);   // a decaying shake

// big rule card «REGRA N» that drops in and lands with a thud (impact lines)
function nmRule(n, ls, t0 = 0, o = {}) {
  const u = clamp((ls - t0) / 0.32); if (u <= 0) return; const y = (o.y ?? 470) - (1 - EZ.i2(u)) * 500, sq = u >= 1 ? 1 + Math.exp(-(ls - t0 - 0.32) * 12) * 0.25 * Math.sin((ls - t0 - 0.32) * 30) : 1;
  fx(() => { ctx.save(); ctx.translate(540, y); ctx.scale(sq * (o.s || 1), (2 - sq) * (o.s || 1)); ctx.rotate(-0.03);
    cbShape(cbP.rr(-250, -84, 500, 168, 30), '#1c1a22', { flat: true, shade: 0, lw: 8, line: '#ffd23f' });
    cbText('REGRA', -40, 34, 76, { color: '#ffffff', stroke: 0 }); cbShape(cbP.ell(160, 0, 66, 66), '#ffd23f', { flat: true, shade: 0, lw: 6 }); cbText(String(n), 160, 30, 86, { color: '#1c1a22', stroke: 0 });
    ctx.restore();
    if (u >= 1 && ls - t0 < 0.7) { const k = (ls - t0 - 0.32) / 0.38; ctx.save(); ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; ctx.beginPath(); ctx.moveTo(540 + Math.cos(a) * (280 + k * 80), (o.y ?? 470) + Math.sin(a) * (120 + k * 60)); ctx.lineTo(540 + Math.cos(a) * (330 + k * 140), (o.y ?? 470) + Math.sin(a) * (150 + k * 90)); ctx.stroke(); } ctx.restore(); } });
}
// the notebook of rules (open, seen from above); lines = [[text, k(0..1 written), color]]
function nmNotebook(x, y, s, lines, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.04); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.4; ctx.filter = 'blur(20px)'; ctx.fillStyle = '#000'; ctx.fillRect(-380, -250, 780, 540); ctx.restore();
  cbShape(cbP.rr(-390, -270, 780, 540, 20), '#7a1f2a', { bb: [-270, 270], shade: 6, lw: 6 });
  for (const sd of [-1, 1]) { cbShape(cbP.rr(sd > 0 ? 0 : -370, -250, 370, 500, 8), '#fffaf0', { bb: [-250, 250], shade: 4, lw: 4 }); ctx.save(); ctx.globalAlpha = 0.35; for (let k = 0; k < 9; k++) cbLine([[sd > 0 ? 20 : -350, -170 + k * 48], [sd > 0 ? 350 : -20, -170 + k * 48]], { w: 2, c: '#7ab0d8' }); ctx.restore(); }
  cbLine([[0, -250], [0, 250]], { w: 6, c: '#c8b8a0' });
  cbText(o.title || 'REGRAS DA BIA', -185, -195, 34, { color: '#d8344f', stroke: 0 });
  if (o.lock) { cbShape(cbP.rr(110, -90, 150, 120, 16), '#f2c94c', { bb: [-90, 30], shade: 6, lw: 6 }); ctx.save(); ctx.lineWidth = 16; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(185, -90, 46, Math.PI, 0); ctx.stroke(); ctx.restore(); cbShape(cbP.ell(185, -40, 14, 14), CB.line, { flat: true, shade: 0, line: false }); cbText('???', 185, 120, 50, { color: '#d8344f', stroke: 0 }); }
  (lines || []).forEach(([str, k, c, side], i) => { if (k <= 0) return; const sx = side === 1 ? 185 : -185, yy = (side === 1 ? -130 : -120) + (side === 1 ? i - (o.leftN || 0) : i) * 74;
    ctx.save(); ctx.beginPath(); const w = cbTextW(str, 34) + 20; ctx.rect(sx - w / 2, yy - 50, w * k, 70); ctx.clip(); cbText(str, sx, yy, 34, { color: c || '#2b2b30', stroke: 0, weight: 800 }); ctx.restore(); });
  if (o.pen) { const [px, py] = o.pen; ctx.save(); ctx.translate(px, py); ctx.rotate(0.7); cbShape(cbP.rr(-14, -230, 28, 230, 10), '#2a3a6a', { bb: [-230, 0], shade: 4, lw: 5 }); cbShape(cbP.poly([[-14, 0], [14, 0], [0, 40]]), '#f2d0a0', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
  ctx.restore();
}
// weekly planner on the wall: days with names written in (each [day, name, colour, k])
const NM_DAYS = ['SEGUNDA', 'TERÇA', 'QUARTA', 'QUINTA', 'SEXTA', 'SÁBADO', 'DOMINGO'];
function nmAgenda(x, y, s, fill, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.02); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.filter = 'blur(18px)'; ctx.fillStyle = '#000'; ctx.fillRect(-330, -400, 680, 840); ctx.restore();
  cbShape(cbP.rr(-340, -420, 680, 840, 18), '#fbf6ec', { bb: [-420, 420], shade: 6, lw: 6 });
  for (let i = 0; i < 9; i++) cbShape(cbP.ell(-300 + i * 75, -420, 12, 22), '#8a8a94', { flat: true, shade: 0, lw: 4 });
  cbText('ESTA SEMANA', -150, -340, 40, { color: '#2b2b30', stroke: 0 }); n1Heart(270, -355, 0.45, '#d8344f');
  NM_DAYS.forEach((d, i) => { const yy = -260 + i * 96; cbLine([[-320, yy + 40], [320, yy + 40]], { w: 2, c: '#e0d6c4' }); if (i === 6) { ctx.save(); ctx.globalAlpha = 0.22 + (o.hiDom || 0) * 0.3; ctx.fillStyle = '#ff8a6a'; ctx.fillRect(-330, yy - 50, 660, 92); ctx.restore(); }
    cbText(d, -205, yy + 10, 30, { color: i === 6 ? '#d8344f' : '#5a5a66', stroke: 0, weight: 800 }); });
  cbLine([[-80, -300], [-80, 400]], { w: 3, c: '#e0b0b0' });
  for (const [i, name, c, k] of fill) { if (k <= 0) continue; const yy = -260 + i * 96 + 16; ctx.save(); ctx.beginPath(); ctx.rect(-60, yy - 70, 380 * EZ.o2(clamp(k)), 100); ctx.clip(); ctx.save(); ctx.translate(110, yy); ctx.transform(1, 0, -0.18, 1, 0, 0); cbText(name, 0, 0, 58, { color: c, stroke: 0 }); ctx.restore(); ctx.restore(); }
  ctx.restore();
}
// perfume bottle (spray 0..1 -> mist)
function nmPerfume(x, y, s, spray = 0, lt = TT) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (spray > 0) { ctx.save(); for (let i = 0; i < 40; i++) { const R = RNG('pf' + i), u = mod(lt * 0.9 + R.r(0, 1), 1), a = R.r(-0.5, 0.5) - 0.2; ctx.globalAlpha = spray * (1 - u) * 0.6; ctx.fillStyle = '#fff2e0'; ctx.beginPath(); ctx.arc(Math.cos(a - 1.57) * u * 600 + u * 260, -330 + Math.sin(a - 1.57) * u * 360, 8 + u * 40, 0, TAU); ctx.fill(); } ctx.restore(); }
  cbShape(cbP.rr(-50, -360, 100, 90, 14), '#1c1a22', { bb: [-360, -270], shade: 5, lw: 6 });
  cbShape(cbP.rr(-26, -280, 52, 40, 6), '#c8a050', { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.rr(-170, -250, 340, 290, 50), '#ffbe6e', { bb: [-250, 40], shade: 10, lw: 7, alpha: 0.88 });
  cbShape(cbP.rr(-150, -170, 300, 200, 40), 'rgba(230,140,60,0.75)', { flat: true, shade: 0, line: false });
  cbShape(cbP.rr(-80, -150, 160, 80, 10), '#fffaf0', { flat: true, shade: 0, lw: 4 }); cbText('Nº1', 0, -96, 44, { color: '#2b2b30', stroke: 0 });
  ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-140, -230, 34, 230, 16); ctx.fill(); ctx.restore();
  nmGlow(0, -120, 300, 'rgba(255,200,120,1)', 0.35);
  ctx.restore();
}
// banana peel on the floor (pulse 0..1 red danger glow)
function nmBanana(x, y, s, pulse = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 10, 130, 22, 0.35);
  if (pulse > 0) nmGlow(0, -30, 260, 'rgba(255,40,40,1)', 0.55 * pulse);
  for (const [a, l] of [[-1.1, 150], [-0.2, 120], [0.9, 150]]) { ctx.save(); ctx.rotate(a); cbShape(cbP.smooth([[-34, 0], [-40, -l * 0.6], [0, -l], [40, -l * 0.6], [34, 0]]), '#f6d040', { bb: [-l, 0], shade: 8, lw: 6 }); cbShape(cbP.smooth([[-18, -8], [-20, -l * 0.55], [0, -l * 0.85], [20, -l * 0.55], [18, -8]]), '#fff4c0', { flat: true, shade: 0, line: false }); ctx.restore(); }
  cbShape(cbP.ell(0, -10, 50, 34), '#e8b830', { bb: [-44, 24], shade: 6, lw: 6 }); cbShape(cbP.rr(-10, -70, 20, 36, 6), '#6a5a2a', { flat: true, shade: 0, lw: 4 });
  ctx.restore();
}
function nmHairTie(x, y, s, c = '#d8344f') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 26; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.ellipse(0, 0, 70, 46, 0, 0, TAU); ctx.stroke(); ctx.lineWidth = 16; ctx.strokeStyle = c; ctx.stroke(); ctx.save(); ctx.globalAlpha = 0.35; ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 62, Math.sin(a) * 40); ctx.lineTo(Math.cos(a) * 78, Math.sin(a) * 52); ctx.stroke(); } ctx.restore(); ctx.restore(); }
// a gift: kind 'watch' | 'book' | 'phones'
function nmGift(x, y, s, kind, c, open = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 6, 130, 20, 0.3);
  if (open > 0) { ctx.save(); ctx.translate(0, -200 - 120 * EZ.o3(open)); ctx.scale(EZ.back(open), EZ.back(open));
    if (kind === 'watch') { cbShape(cbP.rr(-26, -110, 52, 220, 14), '#3a2a20', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(0, 0, 70, 70), '#c8a050', { bb: [-70, 70], shade: 6, lw: 6 }); cbShape(cbP.ell(0, 0, 54, 54), '#fffaf0', { flat: true, shade: 0, lw: 4 }); cbLine([[0, 0], [0, -36]], { w: 6 }); cbLine([[0, 0], [26, 8]], { w: 6 }); }
    else if (kind === 'book') { cbShape(cbP.rr(-80, -110, 160, 220, 10), '#8a2a3a', { bb: [-110, 110], shade: 6, lw: 6 }); cbShape(cbP.rr(-60, -70, 120, 30, 6), '#f2c94c', { flat: true, shade: 0, lw: 4 }); }
    else { ctx.lineWidth = 22; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(0, 10, 90, Math.PI, 0); ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = '#2a2e3a'; ctx.stroke(); for (const sd of [-1, 1]) cbShape(cbP.rr(sd * 90 - 34, -10, 68, 100, 24), '#7d55c7', { bb: [-10, 90], shade: 6, lw: 6 }); }
    ctx.restore(); }
  cbShape(cbP.rr(-120, -190, 240, 190, 14), c, { bb: [-190, 0], shade: 10, lw: 6 }); cbShape(cbP.rr(-18, -190, 36, 190, 4), '#f2c94c', { flat: true, shade: 0, lw: 4 });
  ctx.save(); ctx.translate(-140 * open, -210 - 120 * open); ctx.rotate(-1.0 * open); cbShape(cbP.rr(-134, -30, 268, 50, 12), cbTone(c, 0.12), { bb: [-30, 20], shade: 6, lw: 6 }); cbBow(0, -38, 0.8, '#f2c94c'); ctx.restore();
  ctx.restore();
}
// a framed circle (a separate "world") with a scene drawn inside (clip), border colour c
function nmWorld(x, y, r, c, draw, k = 1) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); draw(); ctx.restore();
  ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(x, y, r + 8, 0, TAU); ctx.stroke(); ctx.restore();
  ctx.restore();
}
function nmDash(a, b, k = 1, broken = 0) {   // dotted link between worlds; broken 0..1 splits it in the middle
  const [x0, y0] = a, [x1, y1] = b, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, gap = broken * 0.25;
  ctx.save(); ctx.setLineDash([16, 18]); ctx.lineWidth = 7; ctx.strokeStyle = '#f2c94c'; ctx.globalAlpha = k;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, mx, 1 - gap) , lerp(y0, my, 1 - gap)); ctx.moveTo(lerp(x1, mx, 1 - gap), lerp(y1, my, 1 - gap)); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore();
  if (broken > 0.2) { ctx.save(); ctx.globalAlpha = Math.min(1, broken * 2); nmX(mx, my, 34); ctx.restore(); }
}
// phone screens -----------------------------------------------------
function nmScrSettings(offLoc, offMap, lt) {
  ctx.fillStyle = '#f2f2f7'; ctx.fillRect(-160, -330, 320, 660);
  cbText('Privacidade', -130, -220, 36, { color: '#16171b', stroke: 0, align: 'left' });
  const row = (y, title, sub, off) => { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-140, y - 50, 280, 104, 22); ctx.fill();
    cbText(title, -120, y - 6, 24, { color: '#16171b', stroke: 0, align: 'left', weight: 800 }); cbText(sub, -120, y + 26, 20, { color: '#6a6a74', stroke: 0, align: 'left', weight: 600 });
    const k = EZ.io(clamp(off)), on = 1 - k; ctx.fillStyle = on > 0.5 ? '#34c759' : '#d0d0d6'; ctx.beginPath(); ctx.roundRect(58, y - 22, 70, 42, 21); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(lerp(80, 106, on), y - 1, 17, 0, TAU); ctx.fill();
    if (off > 0 && off < 1.6) { ctx.save(); ctx.globalAlpha = 1 - clamp(off - 0.6); ctx.strokeStyle = '#e0403a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(93, y - 1, 30 + off * 24, 0, TAU); ctx.stroke(); ctx.restore(); } };
  row(-100, 'Localização', 'em tempo real', offLoc); row(40, 'Mapa do Instagram', 'amigos podem ver', offMap);
}
function nmScrAlbum(k) {
  ctx.fillStyle = '#101114'; ctx.fillRect(-160, -330, 320, 660); cbText('Álbuns', -130, -220, 38, { color: '#ffffff', stroke: 0, align: 'left' });
  [['Com Rafa', NM_C.rafa], ['Com Diego', NM_C.diego], ['Com Léo', NM_C.leo]].forEach(([n, c], i) => { const kk = clamp(k * 3 - i); if (kk <= 0) return; const y = -130 + i * 150; ctx.save(); ctx.globalAlpha = kk;
    ctx.setLineDash([10, 8]); ctx.strokeStyle = '#5a5a66'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-130, y - 50, 110, 110, 14); ctx.stroke(); ctx.setLineDash([]);
    cbText('0', -75, y + 22, 54, { color: '#6a6a74', stroke: 0 }); cbText(n, 0, y, 26, { color: '#ffffff', stroke: 0, align: 'left', weight: 800 }); cbText('0 fotos', 0, y + 32, 22, { color: c, stroke: 0, align: 'left', weight: 700 }); ctx.restore(); });
}
function nmScrStory(lt, ring = 0) {
  const g = ctx.createRadialGradient(0, 0, 40, 0, 0, 500); g.addColorStop(0, '#5a3020'); g.addColorStop(1, '#1a0c08'); ctx.fillStyle = g; ctx.fillRect(-160, -330, 320, 660);
  nmCandle(80, -60, 0.6, lt); cbShape(cbP.ell(-60, 40, 80, 26), '#ffffff', { flat: true, shade: 0, lw: 4 });
  nmHand(-10, 120, 0.32, { ang: -0.25, ring: 2, ringGlow: ring, sleeve: '#b0122e' });
  for (let i = 0; i < 3; i++) { ctx.fillStyle = i === 0 ? '#fff' : 'rgba(255,255,255,0.4)'; ctx.fillRect(-140 + i * 96, -296, 88, 5); }
  cbShape(cbP.ell(-118, -258, 18, 18), NM_C.diego, { flat: true, shade: 0, lw: 3, line: '#fff' }); cbText('diego', -90, -250, 22, { color: '#fff', stroke: 0, align: 'left', weight: 800 }); cbText('2 min', -18, -250, 18, { color: 'rgba(255,255,255,0.7)', stroke: 0, align: 'left', weight: 600 });
  n1Heart(120, 280, 0.5, '#ff4f7a');
}
function nmScrVideo(lt) {   // this very video playing on a phone: Bia + three tags
  nmGrad(['#2a1a10', '#3a2416']); ctx.save(); ctx.scale(0.3, 0.3); ctx.translate(-540, -1000);
  hum(540, 1200, 0.9, NM(N_BIA, { arms: ['hip', 'wave'], mouth: 'smile', eyes: 'happy', focus: null })); ctx.restore();
  cbText('ELES NUNCA', 0, 170, 30, { color: '#ffd23f', stroke: 5 }); cbText('PODEM VER', 0, 206, 30, { color: '#ffd23f', stroke: 5 });
  ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(-140, 290, 280, 6); ctx.fillStyle = '#ff3a5a'; ctx.fillRect(-140, 290, 280 * mod(lt * 0.2, 1), 6);
}
function nmClockCard(x, y, s, str, k = 1, c = '#ffffff') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); cbShape(cbP.rr(-230, -110, 460, 220, 34), '#16171b', { flat: true, shade: 0, lw: 8, line: '#3a3d44' }); cbText(str, 0, 50, 150, { color: c, stroke: 0 }); ctx.restore(); }
function nmMega(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.3); cbShape(cbP.poly([[0, -40], [190, -110], [190, 110], [0, 40]]), '#e0403a', { bb: [-110, 110], shade: 8, lw: 6 }); cbShape(cbP.rr(-60, -44, 70, 88, 12), '#f4f4f2', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.ell(190, 0, 24, 110), '#b82a2a', { flat: true, shade: 0, lw: 6 });
  ctx.save(); ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 9; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const u = mod(lt * 2 + i / 3, 1); ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.arc(200, 0, 80 + u * 140, -0.6, 0.6); ctx.stroke(); } ctx.restore(); ctx.restore(); }
function nmShine(x, y, lt, n = 6, r = 140, c = '#ffffff') { for (let i = 0; i < n; i++) { const u = mod(lt * 0.8 + i / n, 1), a = i * 2.4; ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); cbStar4(x + Math.cos(a) * r * (0.6 + u * 0.5), y + Math.sin(a) * r * (0.6 + u * 0.5), 26 * Math.sin(u * Math.PI) + 6, lt); ctx.restore(); } }
function nmFlash(ls, t0, d = 0.25) { const k = 1 - clamp((ls - t0) / d); if (ls < t0 || k <= 0) return; fx(() => { ctx.fillStyle = `rgba(255,255,255,${0.85 * k})`; ctx.fillRect(0, 0, W, H); }); }
function nmHeartsUp(x, y, lt, n = 5) { s5Hearts(x, y, lt, n, '#ff4f7a'); }
function nmImpact(x, y, ls, t0, c = '#ffffff', r = 200) { const k = (ls - t0) / 0.35; if (k < 0 || k > 1) return; ctx.save(); ctx.globalAlpha = 1 - k; ctx.strokeStyle = c; ctx.lineWidth = 9; ctx.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + 0.2; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * (0.8 + k * 0.4), y + Math.sin(a) * r * 0.5 * (0.8 + k * 0.4)); ctx.lineTo(x + Math.cos(a) * r * (1.1 + k * 0.8), y + Math.sin(a) * r * 0.5 * (1.1 + k * 0.8)); ctx.stroke(); } ctx.restore(); }
function nmX(x, y, r, c = '#e0403a') { cbLine([[x - r, y - r], [x + r, y + r]], { w: r * 0.55, c: '#ffffff' }); cbLine([[x + r, y - r], [x - r, y + r]], { w: r * 0.55, c: '#ffffff' }); cbLine([[x - r, y - r], [x + r, y + r]], { w: r * 0.32, c }); cbLine([[x + r, y - r], [x - r, y + r]], { w: r * 0.32, c }); }
