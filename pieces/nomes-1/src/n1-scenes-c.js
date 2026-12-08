// =====================================================================
//  SCENES «Nomes 1» — part C: Paulo (humility, the 2-metre Paulo) → Bruno (the bear) → Eduardo (the gold, the
//  eight kings, the bank balance) → Mateus (the gift, the taxes, the government).
// =====================================================================
Object.assign(BADGE, { paulo3: 6, paulo4: 6, bruno1: 7, bruno2: 7, edu1: 8, edu2: 8, edu3: 8, mat1: 9, mat2: 9, mat3: 9 });
function n1Bear(x, y, s, lt, o = {}) {   // a big brown bear standing up, arms raised when it roars
  ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s); cbFloorShadow(0, 0, 200, 30, 0.35);
  const c = '#7a4a26', d = cbTone(c, -0.2), roar = o.roar || 0;
  for (const sd of [-1, 1]) cbShape(cbP.rr(sd * 70 - 50, -240, 100, 250, 40), d, { bb: [-240, 10], shade: 6, lw: 5 });
  cbShape(cbP.ell(0, -420, 190, 260), c, { bb: [-680, -160], shade: 14, lw: 6 }); cbShape(cbP.ell(0, -380, 110, 170), '#b07a4a', { flat: true, shade: 0, lw: 4 });
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 150, -560); ctx.rotate(sd * (0.4 + roar * 1.4) + Math.sin(lt * 8) * 0.08 * roar); cbShape(cbP.rr(-40, -10, 80, 260, 40), c, { bb: [-10, 250], shade: 8, lw: 5 }); for (let k = 0; k < 3; k++) cbShape(cbP.poly([[-24 + k * 22, 250], [-14 + k * 22, 290], [-4 + k * 22, 250]]), '#f2ead8', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); }
  ctx.save(); ctx.translate(0, -720); for (const sd of [-1, 1]) cbShape(cbP.ell(sd * 90, -90, 42, 42), c, { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(0, 0, 140, 125), c, { bb: [-125, 125], shade: 10, lw: 6 });
  cbShape(cbP.ell(0, 40, 70, 54 + roar * 20), '#c8946a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(0, 12, 26, 18), '#2b2b30', { flat: true, shade: 0, lw: 2 });
  if (roar > 0) { cbShape(cbP.ell(0, 60, 40, 26 * roar + 4), '#7a1f2a', { flat: true, shade: 0, lw: 4 }); for (const sd of [-1, 1]) cbShape(cbP.poly([[sd * 26, 40], [sd * 16, 58], [sd * 8, 40]]), '#ffffff', { flat: true, shade: 0, lw: 2 }); }
  for (const sd of [-1, 1]) { cbShape(cbP.ell(sd * 50, -30, 14, 16), '#2b2b30', { flat: true, shade: 0, line: false }); cbShape(cbP.ell(sd * 50 - 4, -36, 5, 5), '#ffffff', { flat: true, shade: 0, line: false }); cbLine([[sd * 30, -60 - roar * 10], [sd * 72, -54 + roar * 10]], { w: 7 }); }
  ctx.restore(); ctx.restore(); focusAt(x, y - 720 * s, 130 * s, 'bear');
}
function n1Pine(x, y, s, c = '#2f5a3a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-24, -120, 48, 130, 6), '#5a3a26', { flat: true, shade: 0, lw: 4 }); for (let k = 0; k < 4; k++) cbShape(cbP.poly([[-200 + k * 36, -100 - k * 150], [0, -330 - k * 150], [200 - k * 36, -100 - k * 150]]), cbTone(c, k * 0.04), { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
// ================================================================ 21 «…dizem que trocou pra "pequeno" de propósito, por humildade.»
// a bare room at night, one candle: the apostle crosses out SAULO on his letter and writes PAULO, then bows his head
scene('paulo3', { mv: 'orbitL', z1: 0.92, ty: 900, amt: 1.0 }, (p, lt) => {
  const tT = cue(p, 'trocou'), tH = cue(p, 'humildade');
  pl(0.45, () => { s5Grad(['#2a2234', '#3a3046', '#4a3e56']); cbShape(cbP.rr(-200, 300, 1500, 900, 0), '#5a4a5a', { flat: true, shade: 0, lw: 0, line: false }); for (let r = 0; r < 8; r++) for (let k = 0; k < 9; k++) cbShape(cbP.rr(-220 + k * 180 + (r % 2) * 90, 320 + r * 110, 170, 100, 8), cbTone('#5a4a5a', ((r + k) % 3) * 0.03), { flat: true, shade: 0, lw: 2.5, line: '#3a2e3a' });
    cbShape(cbP.rr(760, 460, 220, 260, [110, 110, 0, 0]), '#1a1a34', { flat: true, shade: 0, lw: 6 }); s5Moon(870, 560, 40); });
  pl(1, () => {
    s5Ground(1240, '#6a5040', '#4a3428', { planks: true }); cbGlow(700, 1000, 700, '#ffb84a', 0.35);
    cbShape(cbP.rr(380, 1080, 560, 40, 8), '#7a4a2a', { flat: true, shade: 0, lw: 5 }); for (const x of [420, 900]) cbShape(cbP.rr(x - 14, 1120, 28, 130, 4), '#6a3a1e', { flat: true, shade: 0, lw: 4 });
    s3Candle(860, 1080, 0.9, lt, 3);
    // the letter: SAULO crossed out, PAULO written
    ctx.save(); ctx.translate(640, 1060); ctx.rotate(-0.06); cbShape(cbP.rr(-150, -30, 300, 60, 6), '#f6ecd0', { flat: true, shade: 0, lw: 4 }); cbText('SAULO', -70, 12, 34, { color: '#3a2a1e', stroke: 0 });
    const x1 = clamp((lt - tT) / 0.3); if (x1 > 0) cbLine([[-130, 0], [-130 + 120 * x1, -4]], { w: 6, c: '#c4302a' });
    const w1 = clamp((lt - tT - 0.3) / 0.5); if (w1 > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, -30, 140 * w1, 60); ctx.clip(); cbText('PAULO', 70, 12, 34, { color: '#2f4f8f', stroke: 0 }); ctx.restore(); } ctx.restore();
    const bow = lt > tH - 0.1;
    hum(400, G, 0.9, P_(C1.apostle, { focus: 'apo', eyes: bow ? 'closed' : 'open', mouth: 'smile', look: bow ? 0 : 1, lean: bow ? 0.12 : 0.04, arms: ['hold', bow ? [0.6, -2.3] : [1.15 + Math.sin(lt * 9) * 0.08, -1.0]] }));
  });
  pl(1.6, () => { cbShape(cbP.rr(-260, 1640, 520, 300, 20), '#4a3020', { bb: [1640, 1940], shade: 8, lw: 6 }); cbShape(cbP.ell(1000, 1700, 140, 60), '#7a5a3a', { flat: true, shade: 0, lw: 5 }); });
  s5Dust(lt, 300, 980, 500, 1200, 16, '#ffe0a0');
  if (lt > tH - 0.1) fx(() => s4Tag('POR HUMILDADE', 540, 730, inK(lt, tH - 0.1, 0.3), '#ffd23f'));
  sign(lt > tT + 0.4 ? 'PAULO' : 'SAULO', lt > tT + 0.4 ? '= PEQUENO' : null, lt, -1);
});
// ================================================================ 22 «Então o Paulo de dois metros… tá com o nome errado.»
// an outdoor basketball court: the camera cranes up the very tall Paulo to the hoop; he dunks; a buzzer: ERRADO
scene('paulo4', { mv: 'craneUp', z1: 0.82, ty: 900, amt: 1.0 }, (p, lt) => {
  const tD = cue(p, 'dois'), tE = cue(p, 'errado');
  pl(0.12, () => { n1Sky('#5ab8f8', '#a8e0ff', '#e8f8ff'); s5Clouds(lt, 300, 3); });
  pl(0.4, () => { for (let i = 0; i < 7; i++) cbShape(cbP.rr(-300 + i * 260, 640 + (i % 3) * 70, 230, 600, 6), ['#f2a65a', '#e8e0d0', '#8ab8d8'][i % 3], { flat: true, shade: 0, lw: 4 }); for (let i = 0; i < 20; i++) cbShape(cbP.rr(-280 + (i % 7) * 260 + 30, 700 + Math.floor(i / 7) * 120 + ((i % 7) % 3) * 70, 50, 60, 4), '#5a6a8a', { flat: true, shade: 0, lw: 2 }); });
  pl(0.75, () => { for (let k = 0; k < 14; k++) cbLine([[-300 + k * 110, 900], [-300 + k * 110, 1220]], { w: 3, c: '#7a8a9a' }); cbLine([[-300, 900], [1400, 900]], { w: 4, c: '#7a8a9a' }); });
  pl(1, () => {
    s5Ground(1220, '#3a7ac8', '#2a5aa0', {}); cbShape(cbP.ell(540, 1400, 420, 90), 'rgba(0,0,0,0)', { flat: true, shade: 0, lw: 6, line: '#ffffff' });
    // the hoop
    cbShape(cbP.rr(820, 360, 24, 880, 6), '#5a5a6a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(700, 330, 220, 150, 8), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(760, 400, 100, 70, 4), 'rgba(0,0,0,0)', { flat: true, shade: 0, lw: 4, line: '#e0403a' });
    cbShape(cbP.ell(700, 480, 70, 14), 'rgba(0,0,0,0)', { flat: true, shade: 0, lw: 6, line: '#ff6a2a' }); for (let i = 0; i < 5; i++) cbLine([[640 + i * 30, 486], [656 + i * 22, 560]], { w: 2.5, c: '#ffffff' });
    const dunk = clamp((lt - tE + 0.6) / 0.4);
    hum(560, G, 1.18, P_(C1.tall, { focus: 'tal', eyes: 'happy', mouth: dunk > 0 ? 'grin' : 'smile', arms: dunk > 0 ? ['down', 'up'] : ['hip', 'hold'], jump: -120 * Math.sin(dunk * Math.PI),
      hold: dunk > 0 ? null : (hx, hy) => cbShape(cbP.ell(hx, hy - 20, 44, 44), '#ff7a2a', { bb: [hy - 64, hy + 24], shade: 6, lw: 4 }) }));
    if (dunk > 0) cbShape(cbP.ell(700, lerp(400, 560, dunk), 44, 44), '#ff7a2a', { bb: [380, 600], shade: 6, lw: 4 });
    // the height marker
    if (lt > tD - 0.1) { const k = inK(lt, tD - 0.1, 0.3); ctx.save(); ctx.translate(260, 780); ctx.scale(k, k); cbLine([[0, -80], [0, 620]], { w: 6 }); cbLine([[-30, -80], [30, -80]], { w: 6 }); cbLine([[-30, 620], [30, 620]], { w: 6 }); cbShape(cbP.rr(-80, 230, 160, 70, 14), '#ffd23f', { flat: true, shade: 0, lw: 5 }); cbText('2,00 m', 0, 280, 36, { color: '#2b2b30', stroke: 0 }); ctx.restore(); }
  });
  pl(1.7, () => { cbShape(cbP.rr(-200, 1620, 1500, 60, 10), '#e8e8e8', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i < 4; i++) cbShape(cbP.rr(-120 + i * 400, 1680, 30, 400, 6), '#c8c8c8', { flat: true, shade: 0, lw: 4 }); });
  if (lt > tE - 0.05) fx(() => cbStamp('NOME ERRADO', 540, 760, 76, clamp((lt - tE + 0.05) / 0.25), '#e0403a', -0.1));
  sign('PAULO', '= PEQUENO?', lt, -1);
});
// ================================================================ 23 «Bruno era "o marrom"…»
// a misty forest at dusk: two hunters with a lantern whisper and point; behind a trunk, something big and brown
scene('bruno1', { mv: 'dollyIn', z1: 0.88, ty: 900, amt: 1.3, tin: 'dissolve' }, (p, lt) => {
  const tM = cue(p, 'marrom');
  pl(0.15, () => { n1Sky('#3a4a5a', '#5a6a6a', '#8a8a7a'); });
  pl(0.4, () => { for (let i = 0; i < 9; i++) n1Pine(-300 + i * 200, 1120, 0.9 + (i % 2) * 0.2, '#2f4a3a'); s5Haze(1120, 500, '#c8d0c0', 0.55); });
  pl(0.75, () => { for (let i = 0; i < 4; i++) n1Pine(-100 + i * 400, 1200, 1.4, '#2a4434'); s5Haze(1200, 300, '#d8e0d0', 0.4); });
  pl(1, () => {
    s5Ground(1230, '#4a5a3a', '#34422a', { grass: '#6a7a4a' });
    // the big trunk, the brown fur and ear peeking out
    const peek = Math.sin(lt * 2) * 10;
    cbShape(cbP.ell(860 + peek, 760, 90, 140), '#7a4a26', { bb: [620, 900], shade: 8, lw: 5 }); cbShape(cbP.ell(860 + peek, 640, 34, 34), '#7a4a26', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.rr(700, 200, 150, 1040, 20), '#4a3020', { bb: [200, 1240], shade: 12, lw: 6 });
    const wh = lt > tM - 0.2;
    hum(260, G, 0.86, P_(C1.hunter(0), { focus: 'h0', eyes: 'wide', mouth: wh ? 'o' : 'flat', brows: 0.5, arms: ['hold', wh ? 'point' : 'down'], hold: (hx, hy) => s3Lantern ? s3Lantern(hx, hy + 60, 0.6, lt) : null }));
    hum(470, G, 0.84, P_(C1.hunter(1), { focus: 'h1', eyes: 'wide', mouth: 'flat', look: 1, arms: ['down', [2.3, -2.5]], flip: true }));
    cbGlow(300, 1000, 260, '#ffd27a', 0.35);
  });
  pl(1.8, () => { for (const x of [-60, 1140]) { n1Pine(x, 2200, 2.2, '#1f3428'); } });
  if (lt > tM - 0.1) fx(() => { ctx.save(); ctx.globalAlpha = 0.9; bigText('«O MARROM…»', 540, 730, 70, inK(lt, tM - 0.1, 0.25), { color: '#e8c08a', rot: -0.03 }); ctx.restore(); });
  sign('BRUNO', lt > tM ? '= O MARROM' : null, lt, 0.05);
});
// ================================================================ 24 «…porque o povo tinha tanto medo do urso que nem falava o nome dele.»
// the bear steps out on the path and roars on «urso»; the villagers clap their hands over their mouths and run
scene('bruno2', { mv: 'trackR', z1: 0.8, ty: 900, amt: 1.1 }, (p, lt) => {
  const tM = cue(p, 'medo'), tU = cue(p, 'urso'), tN = cue(p, 'nem');
  pl(0.15, () => { n1Sky('#6a7a6a', '#8a9a7a', '#b8b898'); });
  pl(0.45, () => { for (let i = 0; i < 10; i++) n1Pine(-300 + i * 190, 1120, 1.0, '#3a5a3a'); s5Haze(1120, 400, '#d8e0c8', 0.45); });
  pl(1, () => {
    s5Ground(1220, '#8a7a4a', '#6a5a34', { pebbles: '#5a4a2a', grass: '#7a8a4a' });
    const roar = lt > tU - 0.1 ? Math.min(1, (lt - tU + 0.1) / 0.2) : 0;
    n1Bear(800, G - 20, 0.72, lt, { roar, flip: true });
    const run = lt > tU + 0.1, cover = lt > tN - 0.1;
    [[200, 2], [420, 3]].forEach(([x, i], k) => hum(x - (run ? (lt - tU) * 200 : 0), G + k * 20, 0.82, P_(C1.villager(i), { focus: 'vb' + k, eyes: 'wide', mouth: cover ? 'flat' : (lt > tM ? 'o' : 'flat'), brows: 0.6,
      arms: cover ? [[2.2, -2.5], [2.2, -2.5]] : (lt > tM ? ['up', 'up'] : ['down', 'down']), walk: run ? 1.8 : 0, run: run, flip: run, jump: lt > tM && !run ? Math.sin(lt * 50) * 3 : 0 })));
    if (roar > 0) { for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = 0.6 * (1 - mod(lt * 3 + i / 3, 1)); ctx.lineWidth = 8; ctx.strokeStyle = '#ffffff'; ctx.beginPath(); ctx.arc(800, 760, 120 + mod(lt * 3 + i / 3, 1) * 260, Math.PI * 0.8, Math.PI * 1.25); ctx.stroke(); ctx.restore(); } }
  });
  pl(1.8, () => { for (const x of [-120, 1180]) s5FrontLeaves(x < 540 ? -1 : 1, 1450, 1.2, '#2f5a2c'); });
  if (lt > tU - 0.1) fx(() => bigText('ROAAAR!', 540, 740, 92, inK(lt, tU - 0.1, 0.2), { color: '#ffffff', rot: -0.05 }));
  if (lt > tN - 0.1) fx(() => s4Tag('NEM FALAVAM O NOME', 540, 880, inK(lt, tN - 0.1, 0.3), '#ff9f43'));
  sign('BRUNO', '= O MARROM', lt, -1);
});
// ================================================================ 25 «Eduardo é o guardião da riqueza…»
// the royal treasury: we push through the iron gate; Eduardo, in armour, stands proud before mountains of gold
scene('edu1', { mv: 'pushThru', z1: 0.86, ty: 900, amt: 0.9, tin: 'zoomThru' }, (p, lt) => {
  const tG = cue(p, 'guardião'), tR = cue(p, 'riqueza');
  pl(0.4, () => { s5Grad(['#3a2a1e', '#5a3e26', '#6a4a2e']); s5Blocks(-400, 200, 1900, 1050, '#6a5a4a', { bh: 80, bw: 160 }); for (const x of [120, 960]) s5Torch(x, 700, lt, 1, x); });
  pl(0.75, () => { for (let k = 0; k < 3; k++) { const R = RNG('gp' + k); for (let i = 0; i < 40; i++) n1Coin(-100 + k * 560 + R.r(-200, 200), 1220 - Math.abs(R.r(-1, 1)) * R.r(0, 300) * (1 - Math.abs(R.r(-1, 1)) * 0.3), 0.9, i); }
    for (const x of [100, 980]) { cbShape(cbP.rr(x - 110, 1060, 220, 160, 14), '#7a4a1e', { bb: [1060, 1220], shade: 8, lw: 5 }); for (let i = 0; i < 5; i++) n1Coin(x - 70 + i * 35, 1050, 0.8, i); } });
  pl(1, () => {
    s5Ground(1230, '#7a6a5a', '#5a4a3a', { stones: '#8a7a6a' }); cbGlow(540, 1000, 600, '#ffd84a', 0.35);
    const proud = lt > tG - 0.1;
    hum(540, G, 0.95, P_(C1.guardEd, { focus: 'edg', eyes: proud ? 'happy' : 'open', mouth: proud ? 'grin' : 'flat', arms: ['hip', 'hold'], hold: (hx, hy) => svSpear(hx, hy, 0.05, 1.0), jump: proud ? hop1(lt, 4, 3) : 0 }));
    if (lt > tR) n1Spark(540, 900, lt, 8, 300);
  });
  // the iron gate in front: we push through between its bars
  pl(2.0, () => { for (let i = -4; i <= 4; i++) { if (Math.abs(i) < 2) continue; cbShape(cbP.rr(540 + i * 200 - 18, -200, 36, 2400, 8), '#3a3a44', { flat: true, shade: 0, lw: 5 }); } cbShape(cbP.rr(-200, 160, 1480, 40, 8), '#3a3a44', { flat: true, shade: 0, lw: 5 }); });
  if (lt > tR - 0.1) fx(() => s4Tag('GUARDIÃO DA RIQUEZA', 540, 730, inK(lt, tR - 0.1, 0.3), '#ffd23f'));
  sign('EDUARDO', lt > tG ? '= GUARDIÃO' : null, lt, 0.05);
});
// ================================================================ 26 «…nome de oito reis da Inglaterra.»
// a long palace gallery: the camera tracks past eight royal portraits, EDWARD I … VIII; a counter ticks to 8
scene('edu2', { mv: 'trackR', z1: 0.86, ty: 900, amt: 1.5 }, (p, lt) => {
  const tO = cue(p, 'oito'), tI = cue(p, 'Inglaterra');
  pl(0.6, () => { s5Grad(['#2a3a5a', '#3a4a6a', '#4a5a7a']); cbShape(cbP.rr(-600, 260, 2300, 980, 0), '#7a2a3a', { flat: true, shade: 0, lw: 0, line: false }); for (let i = 0; i < 24; i++) cbShape(cbP.ell(-560 + i * 100, 300, 20, 20), '#c8a24a', { flat: true, shade: 0, lw: 2 }); });
  pl(1, () => {
    s5Ground(1240, '#c8b080', '#a89060', { tiles: '#8a7048' });
    const R = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
    for (let i = 0; i < 8; i++) { const x = -260 + i * 230, on = lt > tO - 0.4 + i * 0.12;
      ctx.save(); ctx.translate(x, 640); cbShape(cbP.rr(-95, -150, 190, 290, 10), '#d8a830', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(-78, -133, 156, 256, 6), ['#3a5a8a', '#5a3a6a', '#2f6a5a', '#7a3a2a'][i % 4], { flat: true, shade: 0, lw: 3 });
      cbHead(0, -20, 56, { skin: SK.light, hair: { style: 'short', color: [HR.blond, HR.brown, HR.auburn, HR.grey][i % 4] }, beard: i % 3 ? [HR.blond, HR.brown, HR.auburn, HR.grey][i % 4] : null, eyes: on ? 'happy' : 'open', mouth: 'smile', key: 'ed' + i }); s4Crown(0, -82, 0.4);
      cbShape(cbP.rr(-60, 150, 120, 44, 8), '#2b2b30', { flat: true, shade: 0, lw: 3 }); cbText(R[i], 0, 184, 30, { color: '#ffd23f', stroke: 0 }); ctx.restore(); }
    focusAt(540, 620, 80, 'gal');
    // a little visitor with an audio guide walks along
    hum(540 + Math.sin(lt * 1.5) * 30, G, 0.78, P_(C1.villager(5), { focus: null, eyes: 'wide', mouth: 'o', look: -1, walk: 0.6, arms: ['hold', 'down'] }));
  });
  pl(1.8, () => { cbShape(cbP.rr(-200, 1700, 1500, 50, 10), '#c8a24a', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i < 6; i++) cbShape(cbP.rr(-150 + i * 260, 1750, 40, 300, 10), '#c8a24a', { flat: true, shade: 0, lw: 4 }); });
  if (lt > tO - 0.1) fx(() => { const n = Math.min(8, Math.max(1, Math.round(8 * clamp((lt - tO + 0.1) / 0.8)))); const k = inK(lt, tO - 0.1, 0.25); ctx.save(); ctx.translate(540, 1080); ctx.scale(k, k); cbShape(cbP.rr(-230, -60, 460, 120, 30), '#2b2b30', { flat: true, shade: 0, lw: 6 }); cbText(n + (n > 1 ? ' REIS' : ' REI'), 0, 24, 64, { color: '#ffd23f', stroke: 0 }); ctx.restore(); });
  if (lt > tI - 0.1) fx(() => s4Tag('INGLATERRA', 540, 730, inK(lt, tI - 0.1, 0.3), '#ffffff'));
  sign('EDUARDO', null, lt, -1);
});
// ================================================================ 27 «O Eduardo de hoje guarda o saldo… negativo.»
// today, a messy bedroom at night: Eduardo checks the bank app — the balance goes red; the piggy bank is empty
scene('edu3', { mv: 'dollyIn', z1: 0.9, ty: 900, amt: 1.2 }, (p, lt) => {
  const tS = cue(p, 'saldo'), tN = cue(p, 'negativo');
  pl(0.45, () => { s5Grad(['#2a2a4a', '#3a3a5a', '#4a4a6a']); cbShape(cbP.rr(-300, 300, 1700, 900, 0), '#4a4a7a', { flat: true, shade: 0, lw: 0, line: false }); cbShape(cbP.rr(760, 420, 300, 260, 10), '#1a1a3a', { flat: true, shade: 0, lw: 6 }); s5Stars(30, 0.7);
    cbShape(cbP.rr(-120, 500, 360, 220, 6), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbText('GAMER', 60, 630, 50, { color: '#ff5f7f', stroke: 6 }); });
  pl(1, () => {
    s5Ground(1240, '#6a5a7a', '#4a3a5a', { planks: true });
    cbShape(cbP.rr(-120, 1060, 520, 200, 30), '#5a6ab8', { bb: [1060, 1260], shade: 8, lw: 6 }); cbShape(cbP.rr(-120, 1020, 520, 60, 20), '#ffffff', { flat: true, shade: 0, lw: 5 });
    // the empty piggy bank, a fly circling
    ctx.save(); ctx.translate(820, 1170); cbShape(cbP.ell(0, 0, 100, 74), '#ff9fb5', { bb: [-74, 74], shade: 8, lw: 5 }); cbShape(cbP.ell(90, -6, 26, 22), '#ff8aa8', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-24, -78, 48, 10, 4), '#2b2b30', { flat: true, shade: 0, lw: 2 }); ctx.restore();
    const fa = lt * 6; cbShape(cbP.ell(820 + Math.cos(fa) * 80, 1040 + Math.sin(fa * 1.3) * 30, 8, 6), '#2b2b30', { flat: true, shade: 0, lw: 2 });
    const neg = lt > tN - 0.1;
    hum(500, G, 0.92, P_(C1.eduNow, { focus: 'edn', eyes: neg ? 'teary' : 'open', mouth: neg ? 'wavy' : 'flat', brows: neg ? 0.6 : 0, arms: ['hold', neg ? [2.2, -2.4] : 'hold'],
      hold: (hx, hy) => n1Phone(hx + 10, hy - 60, 0.5, { rot: 0.08, screen: neg ? '#ffe4e4' : '#ffffff', draw: () => { cbText('SALDO', 0, -60, 26, { color: '#5a5a6a', stroke: 0 }); cbText(neg ? '-R$37' : 'R$0', 0, 0, 40, { color: neg ? '#e0403a' : '#2b2b30', stroke: 0 }); } }) }));
    cbGlow(520, 900, 220, '#bfe0ff', 0.25);
  });
  pl(1.7, () => { cbShape(cbP.rr(-260, 1620, 600, 400, 20), '#3a3a5a', { flat: true, shade: 0, lw: 6 }); for (let i = 0; i < 3; i++) cbShape(cbP.ell(860 + i * 80, 1680, 60, 30), ['#ff5f3f', '#ffffff', '#5bc0ff'][i], { flat: true, shade: 0, lw: 4 }); });
  if (lt > tN - 0.1) fx(() => { const k = inK(lt, tN - 0.1, 0.25); ctx.save(); ctx.translate(540, 760); ctx.scale(k, k); ctx.rotate(-0.04); cbShape(cbP.rr(-300, -70, 600, 140, 26), '#e0403a', { flat: true, shade: 0, lw: 7 }); cbText('SALDO NEGATIVO', 0, 22, 58, { color: '#ffffff', stroke: 0 }); ctx.restore(); });
  else if (lt > tS - 0.1) fx(() => s4Tag('EDUARDO DE HOJE', 540, 730, inK(lt, tS - 0.1, 0.3), '#5bc0ff'));
  sign('EDUARDO', null, lt, -1);
});
// ================================================================ 28 «E Mateus, "presente de Deus"?»
// above the clouds: a golden present floats down in a beam of light, ribbons waving; the camera comes down with it
scene('mat1', { mv: 'craneDown', z1: 0.95, ty: 900, amt: 1.2, tin: 'glow' }, (p, lt) => {
  const tP = cue(p, 'presente');
  pl(0.12, () => { n1Sky('#ffd8a0', '#ffe8c8', '#fff6e8'); cbRays(540, 200, 1500, 1800, 0.3, 0.14); });
  pl(0.45, () => { for (let i = 0; i < 6; i++) n1Cloud(-200 + i * 280, 1080 + (i % 2) * 60, 1.8, '#ffffff'); });
  pl(1, () => {
    const y = lerp(700, 1080, EZ.o3(clamp(lt / 1.6))); cbGlow(540, y - 100, 400, '#fff2b0', 0.7);
    ctx.save(); ctx.translate(540, y); ctx.rotate(Math.sin(lt * 2) * 0.05); n1Gift(0, 0, 1.15, 0, '#ffcf3a', '#e0403a'); ctx.restore(); focusAt(540, y - 120, 110, 'gift');
    n1Spark(540, y - 120, lt, 7, 230);
    for (let i = 0; i < 4; i++) n1Cloud(-100 + i * 400, 1250 + (i % 2) * 40, 1.6, '#fffaf2');
  });
  pl(1.8, () => { n1Cloud(-60, 1800, 3.2, '#ffffff'); n1Cloud(1140, 1700, 3.0, '#ffffff'); });
  sign('MATEUS', lt > tP ? '= PRESENTE DE DEUS' : null, lt, 0.05);
});
// ================================================================ 29 «O Mateus da Bíblia cobrava impostos.»
// the tax booth at the city gate: Mateus weighs the coins and writes in his ledger; a line of grumpy people pays
scene('mat2', { mv: 'trackL', z1: 0.84, ty: 900, amt: 1.2 }, (p, lt) => {
  const tB = cue(p, 'Bíblia'), tC = cue(p, 'cobrava');
  pl(0.12, () => { n1Sky('#f0c080', '#ffe0b0', '#fff2d8'); });
  pl(0.4, () => { cbShape(cbP.rr(-400, 520, 1900, 700, 0), '#e2c89a', { bb: [520, 1220], shade: 0, lw: 5 }); s5Merlons(-400, 1500, 520, '#e2c89a', 90, 80); cbShape(cbP.rr(380, 700, 320, 520, [160, 160, 0, 0]), '#5a3a26', { flat: true, shade: 0, lw: 6 }); });
  pl(1, () => {
    s5Ground(1220, '#d8b880', '#b89860', { stones: '#e8cc98' });
    cbShape(cbP.rr(560, 1060, 460, 40, 8), '#8a5a2a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(580, 1100, 420, 150, 6), '#6a3a1e', { bb: [1100, 1250], shade: 8, lw: 5 });
    for (let i = 0; i < 6; i++) n1Coin(720 + (i % 3) * 40, 1044 - Math.floor(i / 3) * 18, 0.7, i);
    cbShape(cbP.rr(840, 1010, 140, 50, 6), '#f6ecd0', { flat: true, shade: 0, lw: 4 });
    const pay = mod(lt, 1.2) < 0.5 && lt > tC - 0.2;
    hum(800, G - 120, 0.85, P_(C1.mateus, { focus: 'mat', eyes: 'happy', mouth: lt > tC ? 'grin' : 'smile', arms: ['hold', [1.25 + Math.sin(lt * 12) * 0.1, -1.0]], flip: true, noShadow: true }));
    // the line of people paying, grumbling
    [[420, 0], [230, 2], [40, 4]].forEach(([x, i], k) => hum(x, G + k * 10, 0.78, P_(C1.villager(i), { focus: k === 0 ? 'pay' : null, eyes: 'open', brows: -0.6, mouth: 'frown', arms: k === 0 && pay ? ['down', [1.5, -0.4]] : ['down', 'cross'], hold: k === 0 && pay ? (hx, hy) => n1Coin(hx + 10, hy, 0.6, lt * 4) : null })));
    if (lt > tC) n1CoinRain(lt, tC, 6, 650, 900, 'mc');
  });
  pl(1.8, () => { cbShape(cbP.rr(1100, 400, 200, 1800, 10), '#d8b888', { bb: [400, 2200], shade: 10, lw: 6 }); });
  if (lt > tC - 0.1) fx(() => { const k = inK(lt, tC - 0.1, 0.25); ctx.save(); ctx.translate(540, 760); ctx.scale(k, k); cbShape(cbP.rr(-250, -60, 500, 120, 20), '#2b2b30', { flat: true, shade: 0, lw: 6 }); cbText('IMPOSTOS', 0, 24, 66, { color: '#ffd23f', stroke: 0 }); ctx.restore(); });
  else if (lt > tB - 0.1) fx(() => s4Tag('NA BÍBLIA', 540, 730, inK(lt, tB - 0.1, 0.3), '#ffffff'));
  sign('MATEUS', '= COBRADOR', lt, -1);
});
// ================================================================ 30 «O presente era pro governo.»
// a big government palace with columns: the golden present is carried up the steps by an official who rubs his hands
scene('mat3', { mv: 'dollyOut', z1: 0.9, ty: 900, amt: 1.0 }, (p, lt) => {
  const tG = cue(p, 'governo');
  pl(0.12, () => { n1Sky('#6ab8f0', '#b8e0ff', '#f0f8ff'); s5Clouds(lt, 300, 3); });
  pl(0.5, () => { cbShape(cbP.rr(-100, 560, 1280, 640, 6), '#f2f0ea', { bb: [560, 1200], shade: 8, lw: 6 }); cbShape(cbP.poly([[-140, 570], [540, 340], [1220, 570]]), '#e8e4da', { flat: true, shade: 0, lw: 6 });
    for (let i = 0; i < 8; i++) cbShape(cbP.rr(-40 + i * 160, 720, 60, 460, 6), '#ffffff', { bb: [720, 1180], shade: 6, lw: 4 }); cbShape(cbP.rr(300, 610, 480, 90, 8), '#2f6f4a', { flat: true, shade: 0, lw: 4 }); cbText('GOVERNO', 540, 675, 58, { color: '#ffd23f', stroke: 0 }); });
  pl(1, () => {
    s5Ground(1200, '#e8e4da', '#c8c4ba', { tiles: '#a8a49a' }); for (let i = 0; i < 4; i++) cbShape(cbP.rr(-200, 1200 + i * 40, 1480, 40, 2), cbTone('#e8e4da', -i * 0.04), { flat: true, shade: 0, lw: 3 });
    const rub = lt > tG - 0.2;
    hum(540, G, 0.9, P_(C1.official, { focus: 'gov', eyes: 'happy', mouth: 'grin', brows: -0.3, arms: ['hold', 'hold'], hold: (hx, hy) => n1Gift(hx, hy + 40, 0.6, rub ? 0.8 : 0, '#ffcf3a', '#e0403a'), jump: rub ? hop1(lt, 6, 8) : 0 }));
    if (rub) n1CoinRain(lt, tG - 0.2, 14, 300, 780, 'gv');
  });
  pl(1.8, () => { cbShape(cbP.rr(-220, 500, 170, 1700, 8), '#ffffff', { bb: [500, 2200], shade: 10, lw: 6 }); cbShape(cbP.rr(1130, 500, 170, 1700, 8), '#ffffff', { bb: [500, 2200], shade: 10, lw: 6 }); });
  if (lt > tG - 0.1) fx(() => cbStamp('PRO GOVERNO', 540, 760, 76, clamp((lt - tG + 0.1) / 0.25), '#2f6f4a', -0.08));
  sign('MATEUS', '= PRESENTE…', lt, -1);
});
