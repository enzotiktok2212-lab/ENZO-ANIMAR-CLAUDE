// =====================================================================
//  SCENES «Nomes 4» — part A: José (hook) → João → Antônio → Francisco → Carlos/Paulo.
//  The Silva pace: every scene is cut into 1.2–2 s shots (src/timeline.js); everyone MOVES on the word the voice says.
// =====================================================================
Object.assign(BADGE, { jose1: 1, jose2: 1, jose3: 1, joao1: 2, joao2: 2, antonio1: 3, antonio2: 3, antonio3: 3, francisco1: 4, francisco2: 4, carlosPaulo: 5, homenzinho: 5 });
const tk4 = (lt, a = 0.5, f = 7) => (mod(lt * f, 1) < a ? 'o' : 'grin');
const hop4 = (lt, a = 10, f = 6) => -Math.abs(Math.sin(lt * f)) * a;
const hopAt4 = (lt, t0, a = 60, d = 0.45) => (lt > t0 && lt < t0 + d ? -Math.sin((lt - t0) / d * Math.PI) * a : 0);
const slide4 = (lt, t0, x0, x1, d = 0.5) => lerp(x0, x1, EZ.o3(clamp((lt - t0) / d)));
const desert4 = (lt, c = ['#ffb46a', '#ffd89a', '#fff2d0']) => { s5Grad(c); s5Sun(860, 300, 90, lt); n3Dunes(1080, lt); };

// the hook's energy: a rotating two-tone sunburst behind the hero, a ring of impact lines + sparkles on a word
const sunburst4 = (x, y, lt, c = ['#ffd27a', '#ffb45a'], n = 14) => { cbShape(cbP.rr(-600, -600, 2400, 3000, 0), c[0], { flat: true, shade: 0, line: false }); ctx.save(); ctx.fillStyle = c[1]; for (let i = 0; i < n; i++) { const a = i / n * TAU + lt * 0.9; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 2600, y + Math.sin(a) * 2600); ctx.lineTo(x + Math.cos(a + TAU / n / 2) * 2600, y + Math.sin(a + TAU / n / 2) * 2600); ctx.closePath(); ctx.fill(); } ctx.restore(); };
const pow4 = (x, y, lt, t0, r = 1, c = '#ffffff') => { const u = (lt - t0) / 0.4; if (u < 0 || u >= 1) return; ctx.save(); ctx.globalAlpha = 1 - u; cbBurst(x, y, (120 + 260 * EZ.o3(u)) * r, (200 + 420 * EZ.o3(u)) * r, 16, c, 12); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + 0.4; cbSparkle(x + Math.cos(a) * (180 + 300 * u) * r, y + Math.sin(a) * (180 + 300 * u) * r, 34 * (1 - u) + 8, '#fff6a0'); } ctx.restore(); };
// a coin flying in an arc from (x0,y0) to (x1,y1) between t0 and t0+d
const coinArc4 = (lt, t0, d, x0, y0, x1, y1, s = 0.7) => { const u = clamp((lt - t0) / d); if (lt < t0) return false; n1Coin(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * Math.PI) * 260, s, u < 1 ? u * 9 : 0); return u >= 1; };

// ================================================================ 1 «Se o seu nome é José, você tem nome de vendido.»
// 4 fast shots, cut ON the words: (1) frame 0 José ROCKETS out of the well over a spinning sunburst; (2) «José»: big
// name slam, confetti, he waves; (3) «você tem nome de…»: he points at YOU while the brothers tiptoe in with a tag;
// (4) «vendido»: SLAP — the VENDIDO tag, flash, coin rain, the camel bursts in
scene('jose1', { z1: 0.95, ty: 930 }, (p, lt) => {
  const tJ = cue(p, 'José'), tC = cue(p, 'você'), tV = cue(p, 'vendido'), sold = lt > tV - 0.05, sh = p.setup, first = sh <= 2, st = p.st - p.base;
  pl(0.2, () => { if (first) sunburst4(540, 760, lt, sh === 1 ? ['#ffd27a', '#ffb45a'] : ['#7fd6ff', '#5bb8f0']); else if (sold) sunburst4(540, 700, lt, ['#ff8a7a', '#ff6a5a']); else desert4(lt); });
  pl(1, () => {
    s5Ground(1300, '#e8b06a', '#d89448', {});
    if (first) {
      n4Well(540, 1290, 1.25);
      const u = EZ.back(clamp(lt / 0.3)), spin = sh === 1 ? (1 - clamp(lt / 0.45)) * 0.6 * Math.sin(lt * 30) : 0;
      hum(540, lerp(G + 120, G - 230, u) + (sh === 2 ? hop4(lt, 18, 9) : 0), 0.95 + (sh === 2 ? 0.08 : 0), P_(N4.jose, { focus: 'jos', eyes: lt > tJ ? 'happy' : 'wide', mouth: lt > tJ ? 'grin' : 'shout', arms: lt > tJ ? ['wave', 'cheer'] : ['up', 'up'], lean: spin }));
      for (let i = 0; i < 2; i++) hum(slide4(lt, st + 0.05 + i * 0.08, [-300, 1380][i], [150, 930][i], 0.3), G, 0.72, P_(N4.bro(i), { focus: null, eyes: 'happy', mouth: tk4(lt, 0.4, 5 + i), arms: i ? ['hip', 'point'] : ['point', 'hip'], flip: i === 1, jump: hop4(lt, 8, 9 + i) }));
      if (lt < 0.5) n3Puff(540, G - 260, 1.2, clamp(lt / 0.5));
      if (sh === 1) for (let k = 0; k < 6; k++) { const q = clamp((lt - k * 0.05) / 0.5); if (q > 0 && q < 1) { ctx.save(); ctx.globalAlpha = 1 - q; cbSparkle(540 + Math.cos(k * 1.1) * 300 * q, G - 300 - 500 * q + Math.sin(k) * 60, 30, '#fff6a0'); ctx.restore(); } }
      pow4(540, G - 420, lt, tJ, 1.1);
    } else {
      s4Camel(sold ? lerp(1500, 980, EZ.back(clamp((lt - tV) / 0.35))) : 1500, 1310, 0.6, lt);
      const tip = sold ? 1 : EZ.o3(clamp((lt - st) / 0.7));
      for (let i = 0; i < 3; i++) hum(sold ? [140, 300, 860][i] : lerp([-200, -60, 1300][i], [180, 330, 830][i], tip), G - 10, 0.76, P_(N4.bro(i), { focus: null, eyes: sold ? 'happy' : 'squint', mouth: sold ? 'grin' : 'smirk', arms: sold ? (i === 2 ? ['hip', 'cheer'] : ['cheer', 'hip']) : ['hold', 'hip'], flip: i === 2, walk: !sold && tip < 1 ? 1.4 : 0, jump: sold ? hop4(lt, 14, 8 + i) : 0, hold: !sold && i === 1 ? (hx, hy) => n4SoldTag(hx, hy, 0.6, 1) : undefined }));
      const g = hum(540, G + 30, 1.0, P_(N4.jose, { focus: 'jos', eyes: sold ? 'wide' : 'happy', mouth: sold ? 'o' : tk4(lt, 0.5, 8), brows: sold ? 0.5 : 0, arms: sold ? ['up', 'up'] : [lt > tC - 0.05 ? 'point' : 'wave', 'hip'], jump: hopAt4(lt, tV, 60, 0.3) + (sold ? 0 : hopAt4(lt, tC, 30, 0.25)) }));
      n4SoldTag(g.head[0] + 120, g.head[1] + 180, 1.3, EZ.back(clamp((lt - tV + 0.05) / 0.25)));
      if (sold) { n1CoinRain(lt, tV, 22, 80, 1000, 'j1'); pow4(540, G - 420, lt, tV, 1.3, '#fff2a0'); }
    }
  });
  if (sh === 2) fx(() => bigText('JOSÉ', 540, 1180, 190, EZ.back(clamp((lt - tJ + 0.05) / 0.25)) * (1 + 0.04 * Math.sin(lt * 12)), { rot: -0.06 }));
  if (sh === 2 && lt > tJ) fx(() => cbConfetti('j1', 40, -400));
  if (sh === 3 && lt > tC - 0.05) fx(() => bigText('VOCÊ!', 540, 1150, 150, EZ.back(clamp((lt - tC + 0.05) / 0.22)), { rot: 0.06, color: '#7fd6ff' }));
  if (sold) fx(() => cbStamp('VENDIDO', 540, 640, 120, clamp((lt - tV + 0.05) / 0.2), '#e0403a', -0.12));
  if (sh === 4) flashOver(lt, tV, 0.18, 0.6);
  sign('JOSÉ', '= VENDIDO?', lt, -1);
});
// ================================================================ 2 «O primeiro José foi vendido pelos próprios irmãos…»
// 3 shots: (1) «primeiro»: a gold Nº1 medal drops on José, the crowd of brothers cheers; (2) «vendido»: they SHOVE him
// toward the merchant (speed lines, the bag of coins tossed); (3) «irmãos»: close on the handshake, coins spray
scene('jose2', { z1: 0.85, ty: 930, closeKey: 'jos' }, (p, lt) => {
  const tP = cue(p, 'primeiro'), tV = cue(p, 'vendido'), tI = cue(p, 'irmãos'), deal = lt > tI - 0.1, sh = p.setup;
  pl(0.2, () => { if (sh === 1) sunburst4(540, 760, lt, ['#ffe07a', '#ffc94a'], 16); else desert4(lt, ['#ff9a5a', '#ffc27a', '#ffe2b0']); });
  pl(1, () => {
    s5Ground(1300, '#e8b06a', '#d89448', {});
    if (sh === 1) {
      const g = hum(540, G + 20, 1.0, P_(N4.jose, { focus: 'jos', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'], jump: hop4(lt, 16, 8) }));
      const m = EZ.back(clamp((lt - tP) / 0.3)); if (lt > tP) { const my = lerp(-200, g.head[1] + 150, m); cbLine([[g.head[0] - 60, my - 120], [g.head[0], my - 30], [g.head[0] + 60, my - 120]], { w: 10, c: '#e0403a' }); cbShape(cbP.ell(g.head[0], my, 62, 62), '#ffcf3a', { bb: [my - 62, my + 62], shade: 6, lw: 6 }); cbText('1º', g.head[0], my + 22, 64, { color: '#a8743f', stroke: 0 }); }
      for (let i = 0; i < 2; i++) hum([170, 910][i], G + 40, 0.78, P_(N4.bro(i), { focus: null, eyes: 'happy', mouth: tk4(lt, 0.5, 6 + i), arms: ['cheer', 'hip'], flip: i === 1, jump: hop4(lt, 12, 7 + i * 2) }));
      pow4(540, G - 520, lt, tP, 0.8);
    } else {
      s4Camel(930, 1300, 0.7, lt);
      const toss = sh === 2 ? -Math.abs(Math.sin(lt * 7)) * 90 : 0;
      hum(820, G - 20, 0.86, P_(C2.trader, { focus: 'mer', key: 'mer', eyes: 'happy', mouth: tk4(lt, 0.4, 4), arms: deal ? ['point', 'hold'] : ['hip', 'hold'], flip: true, hold: (hx, hy) => s5Bag(hx, hy + 80 + toss, 0.7, '#e8c14a', '$') }));
      const push = EZ.o3(clamp((lt - tV + 0.1) / 0.35));
      const jx = lerp(360, 600, push);
      if (push > 0 && push < 1) { ctx.save(); ctx.globalAlpha = 0.8; for (let k = 0; k < 4; k++) cbLine([[jx - 180 - k * 30, G - 200 - k * 150], [jx - 480 - k * 50, G - 200 - k * 150]], { w: 10, c: '#ffffff' }); ctx.restore(); }
      hum(jx, G + 20, 0.92, P_(N4.jose, { focus: 'jos', eyes: 'wide', mouth: lt > tV ? 'shout' : 'o', arms: ['up', 'up'], lean: 0.22 * push * (1 - push) * 4 + 0.1, walk: push > 0 && push < 1 ? 2.4 : 0 }));
      for (let i = 0; i < 2; i++) hum([120, 270][i] + push * 120, G, 0.8, P_(N4.bro(i), { focus: null, eyes: 'happy', mouth: 'grin', arms: deal && i === 1 ? ['point', 'point'] : ['point', 'hold'], lean: 0.25, jump: deal ? hop4(lt, 14, 8 + i) : 0 }));
      if (deal) { const R = RNG('j2c'); for (let k = 0; k < 12; k++) { const d = R.r(0, 0.4), u = lt - tI - d; if (u < 0 || u > 1.2) continue; n1Coin(700 + R.r(-1, 1) * 420 * u, G - 420 - 900 * u + 1300 * u * u, 0.6, u * 8 + k); } pow4(720, G - 420, lt, tI, 0.8, '#fff2a0'); }
    }
  });
  if (sh === 1 && lt > tP) fx(() => cbConfetti('j2', 30, -300));
  if (deal) fx(() => bigText('IRMÃOS!', 540, 1150, 140, EZ.back(clamp((lt - tI + 0.1) / 0.25)), { rot: -0.05, color: '#ff8a7a' }));
  sign('JOSÉ', '= VENDIDO', lt, -1);
});
// ================================================================ 3 «…por vinte moedas de prata.»
// 2 shots: the merchant FLIPS the coins one by one in arcs onto the table, the counter bounces at each one up to 20;
// «prata»: silver flash, coin rain, José rides off on the camel waving
scene('jose3', { z1: 0.85, ty: 950 }, (p, lt) => {
  const tV = cue(p, 'vinte'), tP = cue(p, 'prata'), N = 20, dt = 0.055;
  let n = 0; for (let k = 0; k < N; k++) if (lt > tV - 0.15 + k * dt + 0.2) n++;
  pl(0.2, () => { if (lt > tP - 0.05) sunburst4(540, 760, lt, ['#dfe8f2', '#b8c8da'], 16); else desert4(lt, ['#ff9a5a', '#ffc27a', '#ffe2b0']); });
  pl(1, () => {
    s5Ground(1300, '#e8b06a', '#d89448', {});
    const cx = lerp(900, 1250, EZ.i2(clamp((lt - tP) / 1.0)));
    s4Camel(cx, 1180, 0.5, lt); hum(cx - 10, 980, 0.5, P_(N4.jose, { focus: null, eyes: 'teary', mouth: 'wavy', arms: ['wave', 'down'], noShadow: true, jump: hop4(lt, 8, 10) }));
    cbShape(cbP.rr(160, 1120, 560, 40, 8), '#a8743f', { bb: [1120, 1160], shade: 6, lw: 5 }); for (const lx of [200, 680]) cbLine([[lx, 1160], [lx, 1300]], { w: 18, c: '#6a4a2a' });
    for (let k = 0; k < N; k++) { const col = k % 4, row = Math.floor(k / 4); coinArc4(lt, tV - 0.15 + k * dt, 0.2, 470, 880, 260 + col * 110, 1110 - row * 24, 0.7); }
    hum(440, G - 160, 0.7, P_(C2.trader, { focus: 'mer', key: 'mer', eyes: 'happy', mouth: tk4(lt, 0.5, 6), arms: [[1.0 + Math.sin(lt * 24) * 0.35, -0.4], 'hip'] }));
    for (let i = 0; i < 2; i++) hum([110, 800][i], G + 60, 0.84, P_(N4.bro(i), { focus: null, eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'], flip: i === 1, jump: hop4(lt, 12, 8 + i) }));
    if (lt > tP) { n1CoinRain(lt, tP, 20, 80, 1000, 'j3'); pow4(440, 1000, lt, tP, 1.0, '#ffffff'); }
  });
  const bump = n > 0 && n < N ? 1 + 0.12 * (1 - mod((lt - tV + 0.05) / dt, 1)) : 1;
  if (n > 0) fx(() => bigText(n + ' MOEDAS', 540, 690, 110 * bump, 1, { color: '#ffe27a' }));
  if (lt > tP - 0.05) fx(() => cbStamp('DE PRATA', 540, 840, 90, clamp((lt - tP + 0.05) / 0.25), '#7a8a9a', -0.1));
  if (lt > tP - 0.05) flashOver(lt, tP - 0.05, 0.2, 0.5);
  sign('JOSÉ', '= VENDIDO', lt, -1);
});
// ================================================================ 4 «João: Deus é generoso.»
// a street: João hands out presents to everyone, boxes fly from his arms; on «generoso» a golden glow and hearts
scene('joao1', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tG = cue(p, 'generoso'), on = lt > tG - 0.05;
  pl(0.2, () => { s5Grad(['#7fc8f8', '#b8e2ff', '#fff2d0']); for (let k = 0; k < 5; k++) s5Blocks(-160 + k * 280, 520 + (k % 2) * 80, 240, 900, ['#ffd23f', '#ff9f8a', '#9be37a', '#5bc0ff', '#b89cff'][k], { bh: 80, bw: 70 }); });
  pl(1, () => {
    s5Ground(1300, '#c8c8d0', '#a8a8b0', { stones: '#d8d8e0' });
    for (let i = 0; i < 2; i++) { const x = [150, 930][i]; const g = hum(x, G, 0.78, P_(C2.viewer(i + 3), { focus: null, eyes: on ? 'happy' : 'open', mouth: on ? 'grin' : 'smile', arms: ['hold', 'hold'], flip: i === 1, jump: on ? hop4(lt, 14, 7 + i) : 0 }));
      const u = clamp((lt - 0.3 - i * 0.4) / 0.5); if (u > 0) n1Gift(lerp(540, x, u), lerp(G - 400, g.head[1] + 220, u) - Math.sin(u * Math.PI) * 200, 0.8, 0, ['#e0403a', '#5bc0ff'][i]); }
    hum(540, G + 30, 1.0, P_(N4.joao, { focus: 'joa', eyes: 'happy', mouth: on ? 'grin' : tk4(lt), arms: ['cheer', 'cheer'], jump: hopAt4(lt, tG, 50, 0.35) + hop4(lt, 6, 5) }));
    n1Gift(540, G - 640, 1.0, on ? clamp((lt - tG) / 0.3) : 0, '#ffd23f', '#e0403a');
    if (on) { s5Hearts(540, 520, lt - tG, 6); n1Spark(540, 600, lt, 8, 260); }
  });
  if (on) fx(() => cbStamp('GENEROSO', 540, 700, 100, clamp((lt - tG + 0.05) / 0.25), '#e0a000', -0.1));
  sign('JOÃO', '= DEUS É GENEROSO', lt, 0);
});
// ================================================================ 5 «E o João Batista… comia gafanhoto com mel.»
// the desert river: João Batista in camel hair dips a locust skewer in honey and bites — crunch; the onlookers gag
scene('joao2', { z1: 0.92, ty: 930, closeKey: 'bat' }, (p, lt) => {
  const tC = cue(p, 'comia'), tG = cue(p, 'gafanhoto'), tM = cue(p, 'mel'), bite = lt > tG ? (lt > tM ? 2 : 1) : 0;
  pl(0.2, () => { s5Grad(['#ffd27a', '#ffe8b0', '#fff6dc']); n3Dunes(1100, lt); n2Water(1180, lt, '#5aa8c8', '#3a88a8'); });
  pl(1, () => {
    s5Ground(1300, '#e8c48a', '#c8a46a', {});
    n4Honey(820, 1300, 1.3);
    for (let i = 0; i < 2; i++) hum([140, 980][i], G - 20, 0.74, P_(C2.peasant(i), { focus: null, eyes: lt > tG ? 'wide' : 'open', mouth: lt > tG ? 'wavy' : 'smile', arms: lt > tG ? ['hold', 'hold'] : ['down', 'down'], flip: i === 1, lean: lt > tG ? (i ? 0.15 : -0.15) : 0 }));
    const chew = lt > tG ? Math.sin(lt * 26) * 0.4 : 0;
    hum(480, G + 30, 1.0, P_(N4.batista, { focus: 'bat', eyes: lt > tC ? 'happy' : 'open', mouth: lt > tG ? (chew > 0 ? 'o' : 'smile') : 'smile', arms: ['hold', lt > tM ? [2.2, -0.4] : 'down'], jump: hopAt4(lt, tM, 30, 0.3),
      hold: (hx, hy) => n4LocustStick(hx, hy, 0.9, lt > tC ? -1.9 : -0.4, bite, lt) }));
    if (lt > tM) { ctx.save(); ctx.globalAlpha = clamp((lt - tM) / 0.2); for (let k = 0; k < 4; k++) cbShape(cbP.ell(700 + k * 30, 1150 - mod(lt * 2 + k * 0.25, 1) * 140, 12, 16), '#ffb02e', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  });
  if (lt > tG - 0.05) fx(() => cbStamp('CROC!', 300, 660, 90, clamp((lt - tG + 0.05) / 0.2), '#3f8f3a', -0.15));
  if (lt > tM - 0.05) fx(() => cbStamp('COM MEL', 720, 800, 80, clamp((lt - tM + 0.05) / 0.2), '#e0a000', 0.08));
  sign('JOÃO BATISTA', null, lt, 0);
});
// ================================================================ 6 «Antônio: ninguém sabe o que significa.»
// a library of name books: Antônio flips a giant book; the page under A-N-T is blank, question marks rain, he shrugs
scene('antonio1', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tN = cue(p, 'ninguém'), tS = cue(p, 'significa'), q = lt > tN - 0.05;
  pl(0.2, () => { s4Wall('#5a3a2a', '#3a2418'); for (const x of [180, 900]) s4Shelf(x, 1000, 280, 4, (xx, y) => { for (let i = 0; i < 5; i++) s4Book(-110 + i * 52, y, 110 + (i % 3) * 18, ['#7a1f2a', '#2f4f8f', '#3f7f5a', '#e8c14a', '#5a2a8a'][i]); }); });
  pl(1, () => {
    s3Floor(1300, '#7a4a2a', '#5a3418', {});
    ctx.save(); ctx.translate(540, 1080); cbShape(cbP.rr(-330, -230, 660, 430, 18), '#2f4f8f', { bb: [-230, 200], shade: 8, lw: 7 });
    for (const sd of [-1, 1]) cbShape(cbP.rr(sd > 0 ? 8 : -312, -212, 304, 400, 8), '#f6ecd0', { flat: true, shade: 0, lw: 5 });
    cbText('ANTÔNIO', -160, -140, 44, { color: '#2f4f8f', stroke: 0 }); for (let k = 0; k < 4; k++) cbLine([[-280, -70 + k * 60], [-40, -70 + k * 60]], { w: 5, c: q ? '#e8dcc0' : '#b8a888' });
    if (q) cbText('???', 160, 20, 110, { color: '#e0403a', stroke: 0 }); ctx.restore(); focusAt(540, 1060, 300, 'book');
    hum(lerp(150, 200, clamp(lt / 0.4)), G + 40, 0.92, P_(N4.antonio, { focus: 'ant', eyes: q ? 'wide' : 'open', mouth: q ? 'o' : tk4(lt), brows: q ? 0.5 : 0, arms: lt > tS ? ['shrug', 'shrug'] : ['point', 'hip'], jump: hopAt4(lt, tS, 40, 0.3) }));
    hum(930, G + 40, 0.8, P_(C2.judge, { focus: null, key: 'lib', eyes: q ? 'wide' : 'open', mouth: q ? 'o' : 'flat', arms: lt > tS ? ['shrug', 'shrug'] : ['hold', 'hold'], flip: true }));
    if (q) for (let k = 0; k < 7; k++) { const u = mod(lt * 0.9 + k / 7, 1); cbText('?', 120 + k * 140, 300 + u * 700, 70 + (k % 3) * 20, { color: '#ffd23f' }); }
  });
  if (q) fx(() => cbStamp('NINGUÉM SABE', 540, 680, 84, clamp((lt - tN + 0.05) / 0.25), '#e0403a', -0.1));
  sign('ANTÔNIO', '= ???', lt, 0);
});
// ================================================================ 7 «Mas o Santo Antônio passa o ano de cabeça pra baixo…»
// a kitchen shelf: the little Saint Anthony figurine flips upside down into a glass of water (splash); the girl taps
// her foot, checking her phone
scene('antonio2', { z1: 0.95, ty: 930, closeKey: 'saint' }, (p, lt) => {
  const tS = cue(p, 'Santo'), tC = cue(p, 'cabeça'), flip = EZ.back(clamp((lt - tC + 0.25) / 0.4));
  pl(0.2, () => { s4Wall('#ffe8c8', '#f6d4a8'); cbShape(cbP.rr(640, 380, 300, 280, 10), '#9fd8ff', { flat: true, shade: 0, lw: 8 }); cbLine([[790, 380], [790, 660]], { w: 8 }); cbLine([[640, 520], [940, 520]], { w: 8 }); });
  pl(1, () => {
    s3Floor(1300, '#e8d8c0', '#c8b8a0', { tiles: true });
    cbShape(cbP.rr(160, 1000, 760, 40, 8), '#a8743f', { bb: [1000, 1040], shade: 6, lw: 5 }); cbShape(cbP.rr(180, 1040, 720, 260, 8), '#c8946a', { bb: [1040, 1300], shade: 8, lw: 5 });
    const sy = lerp(990, 860, flip);
    ctx.save(); ctx.beginPath(); ctx.rect(400, 0, 280, 1000); ctx.clip(); n4Saint(540, flip > 0.5 ? sy - 40 : 990 - 10 * flip, 0.75, Math.PI * flip); ctx.restore();
    n4Glass(540, 1000, 220, 380, lt); focusAt(540, 840, 200, 'saint');
    if (flip > 0.6 && flip < 1.2 && lt - tC < 0.6) { for (let k = 0; k < 6; k++) { const a = -Math.PI * (k + 0.5) / 6, u = clamp((lt - tC) / 0.5); cbShape(cbP.ell(540 + Math.cos(a) * 160 * u, 640 + Math.sin(a) * 120 * u + u * u * 200, 12, 16), '#7fc8f8', { flat: true, shade: 0, lw: 3 }); } }
    const g = hum(170, G + 40, 0.9, P_(N4.moca, { focus: 'moc', eyes: lt > tS ? 'closed' : 'open', mouth: lt > tC ? 'smirk' : 'smile', arms: ['hold', 'hip'], hold: (hx, hy) => n1Phone(hx, hy - 40, 0.55, {}), jump: hop4(lt, 4, 9) }));
  });
  if (lt > tC - 0.05) fx(() => cbStamp('DE CABEÇA PRA BAIXO', 540, 640, 64, clamp((lt - tC + 0.05) / 0.25), '#e0403a', -0.08));
  sign('SANTO ANTÔNIO', null, lt, 0);
});
// ================================================================ 8 «…até arrumar marido pros outros.»
// the doorbell: a groom bursts in with flowers, the girl jumps with joy, hearts; the saint, still in the glass, gives
// a tired thumbs up
scene('antonio3', { z1: 0.92, ty: 930 }, (p, lt) => {
  const tM = cue(p, 'marido'), tO = cue(p, 'outros'), on = lt > tM - 0.1;
  pl(0.2, () => { s4Wall('#ffe8c8', '#f6d4a8'); cbShape(cbP.rr(820, 560, 220, 740, 8), '#8a5a3a', { flat: true, shade: 0, lw: 6 }); });
  pl(1, () => {
    s3Floor(1300, '#e8d8c0', '#c8b8a0', { tiles: true });
    cbShape(cbP.rr(60, 1080, 280, 30, 8), '#a8743f', { flat: true, shade: 0, lw: 5 });
    ctx.save(); ctx.beginPath(); ctx.rect(110, 0, 180, 1080); ctx.clip(); n4Saint(200, 920, 0.45, Math.PI); ctx.restore(); n4Glass(200, 1080, 140, 240, lt);
    const nx = slide4(lt, tM - 0.4, 1250, 760, 0.45);
    hum(nx, G + 20, 0.94, P_(N4.noivo, { focus: on ? 'noi' : null, eyes: 'happy', mouth: 'grin', arms: ['hold', 'wave'], flip: true, walk: lt > tM - 0.4 && lt < tM + 0.05 ? 1.6 : 0,
      hold: (hx, hy) => { for (let k = 0; k < 5; k++) cbFlower(hx - 30 + k * 15, hy - 70 - (k % 2) * 20, 0.5, ['#ff5f7f', '#ffd23f', '#ffffff'][k % 3], 1, k); } }));
    hum(460, G + 30, 0.96, P_(N4.moca, { focus: 'moc', eyes: on ? 'happy' : 'open', mouth: on ? 'grin' : 'smile', arms: on ? ['cheer', 'cheer'] : ['hold', 'hip'], jump: on ? hop4(lt, 30, 7) : 0, blush: on ? 0.8 : 0 }));
    if (on) s5Hearts(560, 560, lt - tM, 7);
    if (lt > tO) { const k = EZ.back(clamp((lt - tO) / 0.3)); ctx.save(); ctx.translate(200, 700); ctx.scale(k, k); cbShape(cbP.rr(-60, -50, 120, 100, 20), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('OK!', 0, 18, 50, { color: '#3f8f3a', stroke: 0 }); ctx.restore(); }
  });
  if (lt > tO - 0.05) fx(() => cbStamp('PROS OUTROS', 540, 700, 90, clamp((lt - tO + 0.05) / 0.25), '#e0403a', -0.1));
  sign('SANTO ANTÔNIO', '= CASAMENTEIRO', lt, -1);
});
// ================================================================ 9 «Francisco: o francês.»
// Paris: Francisco poses by the Eiffel tower; on «francês» a beret drops on his head and a baguette into his hand
scene('francisco1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const tF = cue(p, 'francês'), on = lt > tF - 0.1, u = EZ.o3(clamp((lt - tF + 0.1) / 0.3));
  pl(0.2, () => { s5Grad(['#9fd0f0', '#cfe8ff', '#fff2e0']); n4Eiffel(820, 1150, 0.75); s5Clouds(lt, 380, 3, 0.8); });
  pl(1, () => {
    s5Ground(1300, '#d8d0c0', '#b8b0a0', { stones: '#e8e0d0' });
    n4Flag(130, 1300, 1.0, lt, 'FR');
    const g = hum(480, G + 30, 1.0, P_(N4.francisco, { focus: 'fra', eyes: on ? 'happy' : 'open', mouth: on ? 'smirk' : tk4(lt), arms: on ? ['hip', 'hold'] : ['wave', 'hip'], jump: hopAt4(lt, tF, 40, 0.3),
      hold: on ? (hx, hy) => n4Baguette(hx, hy - 40, 0.8, -0.3) : null }));
    if (on) { ctx.save(); ctx.translate(0, -(1 - u) * 400); s5Beret(g, '#1f3a8a'); ctx.restore(); }
  });
  if (on) fx(() => cbStamp('O FRANCÊS', 540, 520, 96, clamp((lt - tF + 0.1) / 0.25), '#1f3a8a', -0.1));
  sign('FRANCISCO', '= O FRANCÊS', lt, 0);
});
// ================================================================ 10 «E o Papa Francisco… era argentino.»
// the Vatican balcony: the Pope waves to the crowd; on «argentino» he whips out an Argentina flag and a mate gourd,
// the crowd gasps
scene('francisco2', { z1: 0.92, ty: 930, closeKey: 'pap' }, (p, lt) => {
  const tP = cue(p, 'Papa'), tA = cue(p, 'argentino'), on = lt > tA - 0.08;
  pl(0.2, () => { s5Grad(['#ffd27a', '#ffe8b0', '#fff6dc']); cbShape(cbP.rr(80, 300, 920, 1000, 8), '#f2ead8', { bb: [300, 1300], shade: 8, lw: 6 }); for (const x of [180, 900]) n3Column(x, 1060, 700, 0.9, '#f6f0e0');
    cbShape(cbP.rr(300, 460, 480, 520, [240, 240, 4, 4]), '#7a1f2a', { flat: true, shade: 0, lw: 6 }); });
  pl(1, () => {
    const g = hum(540, 1040, 0.95, P_(N4.papa, { focus: 'pap', eyes: on ? 'happy' : 'closed', mouth: on ? 'grin' : 'smile', arms: on ? ['cheer', 'hold'] : ['wave', 'wave'], jump: hopAt4(lt, tA, 40, 0.3),
      hold: on ? (hx, hy) => n4Flag(hx, hy + 40, 0.9, lt, 'AR') : null }));
    s5Mitre(g);
    cbShape(cbP.rr(200, 980, 680, 150, 10), '#e8dcc0', { bb: [980, 1130], shade: 8, lw: 6 }); for (let k = 0; k < 8; k++) cbShape(cbP.rr(230 + k * 80, 1000, 30, 110, 8), '#d8ccb0', { flat: true, shade: 0, lw: 4 });
    cbShape(cbP.rr(390, 1000, 300, 110, 8), '#c4302a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(470, 1030, 140, 50, 6), '#e8c14a', { flat: true, shade: 0, lw: 4 });
    for (let i = 0; i < 7; i++) { const x = 70 + i * 160; hum(x, 1500, 0.7, P_(C2.viewer(i), { focus: null, eyes: on ? 'wide' : 'happy', mouth: on ? 'o' : 'grin', arms: on ? ['up', 'up'] : ['wave', 'down'], jump: on ? 0 : hop4(lt, 10, 6 + i), flip: i % 2 === 0 })); }
  });
  if (on) fx(() => cbStamp('ARGENTINO!', 540, 600, 104, clamp((lt - tA + 0.08) / 0.25), '#74acdf', -0.1));
  sign('PAPA FRANCISCO', null, lt, 0);
});
// ================================================================ 11 «Carlos: homem. Paulo: pequeno.»
// a gym height chart: Carlos (big, flexing) pops in on «homem»; tiny Paulo hops in next to him on «pequeno», the chart
// shows his mark at knee height
scene('carlosPaulo', { z1: 0.86, ty: 940, wide: 1 }, (p, lt) => {
  const tC = cue(p, 'Carlos'), tH = cue(p, 'homem'), tP = cue(p, 'Paulo'), tQ = cue(p, 'pequeno');
  pl(0.2, () => { s4Wall('#bfe6f0', '#9fd0e0'); ctx.save(); ctx.translate(540, 1300); cbShape(cbP.rr(-60, -1100, 120, 1100, 6), '#ffffff', { flat: true, shade: 0, lw: 5 });
    for (let k = 0; k <= 10; k++) { cbLine([[-60, -k * 100], [-20, -k * 100]], { w: 5 }); cbText(String(k * 20), 20, -k * 100 + 12, 28, { color: '#2b2b30', stroke: 0 }); } ctx.restore(); });
  pl(1, () => {
    s3Floor(1300, '#7fd0c8', '#5ab0a8', { tiles: true });
    if (lt > tC - 0.2) hum(slide4(lt, tC - 0.2, -200, 300, 0.4), G + 20, 1.08, P_(N4.carlos, { focus: 'car', eyes: lt > tH ? 'happy' : 'open', mouth: lt > tH ? 'smirk' : 'o', arms: lt > tH ? [[2.6, 2.4], [2.6, 2.4]] : ['hip', 'hip'], jump: hopAt4(lt, tH, 40, 0.3) }));
    if (lt > tP - 0.2) hum(slide4(lt, tP - 0.2, 1300, 790, 0.4), G + 20, 0.5, P_(N4.paulo, { focus: 'pau', eyes: lt > tQ ? 'wide' : 'happy', mouth: lt > tQ ? 'o' : 'grin', arms: lt > tQ ? ['up', 'up'] : ['wave', 'hip'], jump: hopAt4(lt, tQ, 80, 0.35) + hop4(lt, 6, 9), flip: true }));
  });
  if (lt > tH - 0.05 && lt < tP) fx(() => cbStamp('HOMEM', 540, 640, 110, clamp((lt - tH + 0.05) / 0.2), '#e0403a', -0.1));
  if (lt > tQ - 0.05) fx(() => cbStamp('PEQUENO', 540, 640, 110, clamp((lt - tQ + 0.05) / 0.2), '#3f8f3a', -0.1));
  sign(lt < tP - 0.1 ? 'CARLOS' : 'PAULO', lt < tP - 0.1 ? '= HOMEM' : '= PEQUENO', lt, 0);
});
// ================================================================ 12 «Juntando os dois… homenzinho.»
// the two run at each other, POOF — a puff of smoke, and out steps a tiny man with Carlos' beard and Paulo's curls
scene('homenzinho', { z1: 0.86, ty: 940 }, (p, lt) => {
  const tJ = cue(p, 'Juntando'), tH = cue(p, 'homenzinho'), m = EZ.i2(clamp((lt - tJ) / 0.9)), merged = lt > tH - 0.15;
  pl(0.2, () => { s5Grad(['#b89cff', '#d8c8ff', '#f2ecff']); cbRays(540, 900, 1600, 1600, lt * 0.15, 0.1); });
  pl(1, () => {
    s5Ground(1300, '#a890e0', '#8a70c8', {});
    if (!merged) {
      hum(lerp(220, 470, m), G + 20, 1.0, P_(N4.carlos, { focus: 'car', eyes: 'happy', mouth: 'grin', arms: ['swing', 'swing'], walk: 2, lean: 0.1 }));
      hum(lerp(860, 610, m), G + 20, 0.5, P_(N4.paulo, { focus: 'pau', eyes: 'happy', mouth: 'grin', arms: ['swing', 'swing'], walk: 3, flip: true, lean: 0.1 }));
    } else {
      const k = EZ.back(clamp((lt - tH + 0.15) / 0.35));
      hum(540, G + 20, 0.42 * k + 0.01, P_({ ...N4.paulo, beard: HR.black, skin: SK.tan, cloth: { type: 'tunic', color: '#e0403a', trim: '#9be37a', belt: false } }, { focus: 'hz', key: 'hz', eyes: 'happy', mouth: 'smirk', arms: [[2.6, 2.4], [2.6, 2.4]], jump: hop4(lt, 14, 7) }));
      n3Puff(540, G, 1.3, clamp((lt - tH + 0.15) / 0.6));
    }
  });
  if (merged) fx(() => cbStamp('HOMENZINHO', 540, 660, 100, clamp((lt - tH + 0.15) / 0.25), '#e0403a', -0.1));
  sign('CARLOS + PAULO', merged ? '= HOMENZINHO' : null, lt, 0);
});
