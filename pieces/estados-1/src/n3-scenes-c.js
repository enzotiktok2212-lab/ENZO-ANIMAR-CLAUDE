// =====================================================================
//  SCENES «Nomes 3» — part C: Vanessa → Beatriz → «E os grandes?» (-el) → Miguel → milhões / rebeldes → E o seu?
// =====================================================================
Object.assign(BADGE, { vanessa1: 10, vanessa2: 10, vanessa3: 10, beatriz1: 11, beatriz2: 11, beatriz3: 11 });
const study = (lt) => { s4Wall('#5a3a2a', '#3a2418'); s4Shelf(150, 1000, 300, 3, (x, y) => { for (let i = 0; i < 5; i++) s4Book(-120 + i * 55, y, 120 + (i % 3) * 20, ['#7a1f2a', '#2f4f8f', '#3f7f5a', '#e8c14a', '#5a2a8a'][i]); });
  cbShape(cbP.rr(700, 300, 300, 420, [150, 150, 6, 6]), '#1a2a4a', { flat: true, shade: 0, lw: 6 }); s5Moon(850, 440, 50); };

// ================================================================ 22 «Vanessa nem existia.»
// the big book of names: the pages flip, the V page has no Vanessa — a dotted outline of a girl flickers, ???
scene('vanessa1', { z1: 0.9, ty: 920 }, (p, lt) => {
  const tE = cue(p, 'existia'), on = lt > tE - 0.05;
  pl(0.2, () => { s4Wall('#b89cff', '#8a6ad8'); cbRays(540, 900, 1600, 1600, lt * 0.1, 0.1); });
  pl(1, () => {
    s3Floor(1300, '#6a4a8a', '#4a2a6a', {});
    ctx.save(); ctx.translate(540, 1050); cbShape(cbP.rr(-420, -300, 840, 560, 20), '#7a1f2a', { bb: [-300, 260], shade: 8, lw: 7 });
    for (const sd of [-1, 1]) cbShape(cbP.rr(sd > 0 ? 10 : -400, -280, 390, 520, 10), '#f6ecd0', { flat: true, shade: 0, lw: 5 });
    const fl = mod(lt * 3, 1); if (lt < 0.9) { ctx.save(); ctx.scale(1 - 2 * fl, 1); cbShape(cbP.rr(10, -280, 390, 520, 10), '#fffaf0', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
    cbText('V', -205, -190, 80, { color: '#7a1f2a', stroke: 0 }); for (const [k, n] of ['VALÉRIA', 'VALTER', 'VERA', 'VÍTOR'].entries()) cbText(n, -205, -90 + k * 70, 40, { color: '#5a3a26', stroke: 0 });
    cbText('VANESSA?', 205, -60, 52, { color: on ? '#e0403a' : '#c8b890', stroke: 0 }); if (on) cbLine([[60, -78], [350, -78]], { w: 8, c: '#e0403a' });
    ctx.restore(); focusAt(540, 1000, 300, 'book');
    ctx.save(); ctx.globalAlpha = 0.35 + 0.25 * Math.sin(lt * 14); ctx.setLineDash([14, 12]); hum(880, G - 60, 0.7, P_(N3.vanessa, { focus: null, eyes: 'closed', mouth: 'flat', arms: ['down', 'down'], noShadow: true })); ctx.restore();
    if (on) for (let k = 0; k < 3; k++) cbText('?', 820 + k * 60, 620 - k * 30 + Math.sin(lt * 6 + k) * 10, 80, { color: '#ffd23f' });
  });
  if (on) fx(() => cbStamp('NÃO EXISTIA', 540, 680, 84, clamp((lt - tE + 0.05) / 0.25), '#e0403a', -0.1));
  sign('VANESSA', '= INVENTADA', lt, 0);
});
// ================================================================ 23 «Um escritor inventou o nome pra uma moça apaixonada por ele…»
// Swift's study at night: the writer in a white wig scribbles V-A-N-E-S-S-A with his quill; the girl leans on the
// desk, chin in her hands, hearts floating up
scene('vanessa2', { z1: 0.9, ty: 920 }, (p, lt) => {
  const tI = cue(p, 'inventou'), tA = cue(p, 'apaixonada');
  pl(0.2, () => study(lt));
  pl(1, () => {
    s3Floor(1300, '#7a4a2a', '#5a3418', { tiles: false });
    s3Desk(560, 1280, 640, 1); s3Candle(330, 1120, 0.8, lt, 2);
    const n = Math.floor(clamp((lt - tI + 0.1) / 0.9) * 7); ctx.save(); ctx.translate(600, 1100); ctx.rotate(-0.05); cbShape(cbP.rr(-170, -110, 340, 160, 8), '#f6ecd0', { flat: true, shade: 0, lw: 5 }); cbText('VANESSA'.slice(0, n), 0, -10, 52, { color: '#2b2b30', stroke: 0 }); ctx.restore();
    hum(400, G - 60, 0.88, P_(N3.swift, { focus: 'swi', eyes: lt > tI ? 'happy' : 'open', mouth: tk(lt, 0.3, 3), arms: [[1.0 + Math.sin(lt * 14) * 0.08, -0.6], 'hip'], lean: 0.1,
      hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.6); cbShape(cbP.smooth([[0, 0], [-20, -130], [10, -170], [24, -60]]), '#ffffff', { flat: true, shade: 0, lw: 4 }); ctx.restore(); } }));
    const inl = lt > tA - 0.1;
    hum(slideIn(lt, tA - 0.6, 1250, 850, 0.5), G - 40, 0.88, P_(N3.vanessa, { focus: 'van', eyes: inl ? 'happy' : 'open', mouth: inl ? 'grin' : 'smile', blush: 1, arms: inl ? [[2.4, 2.2], [2.4, 2.2]] : ['down', 'down'], flip: true, lean: inl ? 0.18 : 0, walk: lt > tA - 0.6 && lt < tA - 0.1 ? 1.4 : 0 }));
    if (inl) s5Hearts(850, 600, lt - tA, 6);
  });
  sign('VANESSA', '= INVENTADA', lt, -1);
});
// ================================================================ 24 «…e nunca casou com ela.»
// he grabs his hat and runs out the door; she stays with her heart cracking in two, a tear
scene('vanessa3', { z1: 0.9, ty: 920, closeKey: 'van' }, (p, lt) => {
  const tN = cue(p, 'nunca');
  pl(0.2, () => study(lt));
  pl(1, () => {
    s3Floor(1300, '#7a4a2a', '#5a3418', {});
    cbShape(cbP.rr(860, 640, 220, 660, 8), '#3a2418', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(880, 660, 180, 640, 6), '#f2c27a', { flat: true, shade: 0, lw: 5 });
    const x = lerp(560, 1150, EZ.i2(clamp((lt - 0.1) / 0.9)));
    hum(x, G, 0.86, P_(N3.swift, { focus: lt < 0.8 ? 'swi' : null, eyes: 'wide', mouth: 'o', arms: ['swing', 'swing'], walk: 2.4, run: true, lean: 0.2 }));
    s5Dust(lt, x - 200, x - 40, G - 20, G + 20, 8, '#e8dcc0');
    hum(300, G + 20, 0.92, P_(N3.vanessa, { focus: 'van', eyes: lt > tN ? 'teary' : 'wide', mouth: lt > tN ? 'frown' : 'o', arms: ['hold', 'down'], flip: false }));
    n3BrokenHeart(300, 560, 1.6, clamp((lt - tN) / 0.4));
  });
  sign('VANESSA', '= INVENTADA', lt, -1);
});
// ================================================================ 25 «Beatriz: a que traz felicidade.»
// Florence in the sun: Beatriz twirls across the square, flowers and sparkles fly, the people she passes smile
scene('beatriz1', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tF = cue(p, 'felicidade'), on = lt > tF - 0.05;
  pl(0.2, () => { s5Grad(['#ffd27a', '#ffe8b0', '#fff6dc']); ctx.save(); ctx.translate(820, 1150); ctx.scale(0.6, 0.6); ctx.translate(-510, -1150); n3Florence(1150); ctx.restore(); });
  pl(1, () => {
    s5Ground(1300, '#e8c48a', '#c8a46a', { stones: '#f2d8a8' });
    for (let i = 0; i < 2; i++) hum([150, 930][i], G, 0.8, P_(C2.peasant(i + 1), { focus: null, eyes: on ? 'happy' : 'open', mouth: on ? 'grin' : 'flat', arms: on ? ['cheer', 'cheer'] : ['down', 'down'], flip: i === 1, jump: on ? hop1(lt, 14, 7 + i) : 0 }));
    const x = 540 + Math.sin(lt * 2.2) * 90;
    hum(x, G + 30, 0.96, P_(N3.beatriz, { focus: 'bea', eyes: 'happy', mouth: 'grin', arms: ['up', 'wave'], flip: Math.cos(lt * 2.2) < 0, jump: hop1(lt, 18, 4.4) }));
    for (let i = 0; i < 8; i++) { const u = mod(lt * 0.8 + i / 8, 1); ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); ctx.translate(x + Math.cos(i * 1.7 + lt) * (200 + u * 160), 800 - u * 380); ctx.rotate(lt * 3 + i); for (let k = 0; k < 5; k++) cbShape(cbP.ell(Math.cos(k * 1.26) * 14, Math.sin(k * 1.26) * 14, 11, 11), ['#ff5f7f', '#ffffff', '#ffd23f'][i % 3], { flat: true, shade: 0, lw: 2 }); ctx.restore(); }
    if (on) n1Spark(x, 700, lt, 7, 220);
  });
  sign('BEATRIZ', '= FELICIDADE', lt, 0);
});
// ================================================================ 26 «O Dante escreveu um livro inteiro pra ela…»
// Dante on the bridge over the Arno writes and writes, the book grows thicker and thicker; on «inteiro» it's huge
scene('beatriz2', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tI = cue(p, 'inteiro'), th = clamp(lt / 2.2);
  pl(0.2, () => { s5Grad(['#ffb46a', '#ffd89a', '#fff2d0']); ctx.save(); ctx.translate(860, 1060); ctx.scale(0.6, 0.6); ctx.translate(-510, -1060); n3Florence(1060); ctx.restore(); n2Water(1080, lt, '#5aa8c8', '#3a88a8'); });
  pl(1, () => {
    cbShape(cbP.rr(-200, 1240, 1480, 80, 6), '#c8a46a', { bb: [1240, 1320], shade: 8, lw: 6 }); for (let k = 0; k < 8; k++) cbShape(cbP.rr(-100 + k * 170, 1140, 30, 100, 8), '#c8a46a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-200, 1120, 1480, 30, 6), '#c8a46a', { flat: true, shade: 0, lw: 5 });
    hum(380, G - 70, 0.92, P_(N3.dante, { focus: 'dan', eyes: lt > tI ? 'wide' : 'happy', mouth: lt > tI ? 'o' : tk(lt, 0.3, 3), arms: [[1.1 + Math.sin(lt * 14) * 0.1, -0.5], [0.9, -0.2]], lean: 0.08,
      hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.6); cbShape(cbP.smooth([[0, 0], [-20, -130], [10, -170], [24, -60]]), '#ffffff', { flat: true, shade: 0, lw: 4 }); ctx.restore(); } }));
    n3Book(700, 1240 + (lt > tI ? Math.sin(lt * 40) * 3 : 0), 1.1, th, -0.03); focusAt(700, 1100, 200, 'book');
    s5Hearts(700, 900, lt, 4);
  });
  if (lt > tI - 0.05) fx(() => cbStamp('UM LIVRO INTEIRO', 540, 700, 70, clamp((lt - tI + 0.05) / 0.25), '#c4302a', -0.1));
  sign('DANTE', null, lt, 0);
});
// ================================================================ 27 «…e ela casou com um banqueiro.»
// the church door: Beatriz comes out arm in arm with the banker (money bags, coins raining) — Dante drops his book
scene('beatriz3', { z1: 0.85, ty: 930 }, (p, lt) => {
  const tB = cue(p, 'banqueiro'), on = lt > tB - 0.05;
  pl(0.2, () => { s5Grad(['#ffd27a', '#ffe8b0', '#fff6dc']); cbShape(cbP.rr(140, 220, 800, 1100, 8), '#f2ead8', { bb: [220, 1320], shade: 8, lw: 6 }); cbShape(cbP.rr(380, 700, 320, 600, [160, 160, 4, 4]), '#5a3a26', { flat: true, shade: 0, lw: 6 }); s4StainedGlass(540, 450, 220, 200, lt); });
  pl(1, () => {
    s5Ground(1300, '#e8c48a', '#c8a46a', { stones: '#f2d8a8' });
    const wx = slideIn(lt, 0, 540, 650, 1.0);
    hum(wx - 110, G, 0.9, P_(N3.beatriz, { focus: 'bea', eyes: 'happy', mouth: 'grin', arms: ['hold', [0.9, -1.6]], flip: false, cloth: { veil: true } }));
    hum(wx + 110, G, 0.92, P_(N3.banker, { focus: 'bnk', eyes: 'happy', mouth: 'smirk', arms: [[0.9, -1.6], 'hold'], flip: true, hold: (hx, hy) => s5Bag(hx, hy + 90, 0.8, '#e8c14a', 'R$') }));
    if (on) n1CoinRain(lt, tB, 16, 300, 980, 'bq');
    const g = hum(170, G + 80, 0.94, P_(N3.dante, { focus: 'dan', eyes: on ? 'wide' : 'open', mouth: on ? 'o' : 'smile', brows: 0.5, arms: on ? ['up', 'up'] : ['hold', 'hold'], jump: hopAt(lt, tB, 50, 0.35) }));
    if (on) { const u = clamp((lt - tB) / 0.4); n3Book(240, lerp(G - 280, G + 80, EZ.i2(u)), 0.7, 1, u * 1.2); } else n3Book(240, G - 280, 0.7, 1, 0);
  });
  if (on) fx(() => cbStamp('BANQUEIRO', 540, 700, 90, clamp((lt - tB + 0.05) / 0.25), '#c8a030', -0.1));
  sign('BEATRIZ', '= FELICIDADE', lt, -1);
});
// ================================================================ 28 «E os grandes?»
// a big square full of people, everyone turns to the camera
scene('grandes', { z1: 0.8, ty: 930 }, (p, lt) => {
  pl(0.2, () => { s5Grad(['#5fb8f0', '#a8dcff', '#e8f6ff']); for (let k = 0; k < 6; k++) s5Blocks(-180 + k * 230, 420 + (k % 3) * 70, 210, 900, ['#ffd23f', '#5bc0ff', '#ff9f8a', '#9be37a'][k % 4], { bh: 80, bw: 70 }); });
  pl(1, () => {
    s5Ground(1300, '#c8c8d0', '#a8a8b0', { stones: '#d8d8e0' });
    for (let r = 0; r < 2; r++) for (let k = 0; k < 6; k++) { const x = 90 + k * 180 + r * 90; hum(x, G - 120 + r * 160, 0.62 + r * 0.08, P_(C2.viewer(k + r), { focus: r === 1 && k === 2 ? 'v' : null, eyes: 'wide', mouth: 'o', arms: ['down', 'up'], jump: hopAt(lt, 0.1 + k * 0.05, 40, 0.3), flip: k % 2 === 0 })); }
  });
  fx(() => bigText('E OS GRANDES?', 540, 560, 110, inK(lt, 0, 0.2), { color: '#ffd23f', rot: -0.03 }));
});
// ================================================================ 29 «Gabriel, Rafael, Daniel, Manoel…»
// four guys pop up one per name, each with his name tag; the «EL» at the end of every tag glows yellow
const EL_NAMES = ['GABRI', 'RAFA', 'DANI', 'MANO'];
function elTag(x, y, i, k, glow) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); const a = EL_NAMES[i], s = 40, wa = cbTextW(a, s), we = cbTextW('EL', s), w = wa + we + 40;
  cbShape(cbP.rr(-w / 2, -36, w, 72, 14), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText(a, -w / 2 + 20 + wa / 2, 14, s, { color: '#2b2b30', stroke: 0 });
  if (glow) cbGlow(-w / 2 + 20 + wa + we / 2, 0, 70, '#ffd23f', 0.6 * glow); cbText('EL', -w / 2 + 20 + wa + we / 2, 14, s, { color: glow ? '#e0a000' : '#2b2b30', stroke: 0 }); ctx.restore(); }
scene('el1', { z1: 0.85, ty: 930 }, (p, lt) => {
  const T = ['Gabriel', 'Rafael', 'Daniel', 'Manoel'].map((w) => cue(p, w));
  pl(0.2, () => { s5Grad(['#7fc8f8', '#b8e2ff', '#fff2d0']); cbRays(540, 800, 1600, 1600, lt * 0.15, 0.12); });
  pl(1, () => {
    s5Ground(1300, '#c8c8d0', '#a8a8b0', {});
    for (let i = 0; i < 4; i++) { const k = EZ.back(clamp((lt - T[i] + 0.1) / 0.3)); if (k <= 0) continue; const x = 160 + i * 253;
      const g = hum(x, G + 40 - (1 - k) * 300, 0.72, P_(N3.el(i), { focus: i === 1 ? 'el' : (i === 2 ? 'el2' : null), eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], flip: i > 1, jump: hopAt(lt, T[i], 50, 0.35) }));
      elTag(x, G - 260, i, k, 0.5 + 0.5 * Math.sin(lt * 6 + i)); }
  });
});
// ================================================================ 30 «…esse «el» no final quer dizer Deus.»
// the four «EL»s lift off the tags and fly up into a golden sky where they meet: EL = DEUS, rays
scene('el2', { z1: 0.85, ty: 930 }, (p, lt) => {
  const tD = cue(p, 'Deus'), up = clamp(lt / 1.4);
  pl(0.2, () => { s5Grad([cbMix('#7fc8f8', '#ffd27a', up), cbMix('#b8e2ff', '#ffe8b0', up), '#fff6dc']); cbRays(540, 500, 1800, 1800, lt * 0.2, 0.1 + 0.15 * up); });
  pl(1, () => {
    s5Ground(1300, '#c8c8d0', '#a8a8b0', {});
    for (let i = 0; i < 4; i++) { const x = 160 + i * 253; hum(x, G + 40, 0.72, P_(N3.el(i), { focus: i === 1 ? 'el' : (i === 2 ? 'el2' : null), eyes: 'wide', mouth: 'o', arms: ['up', 'down'], flip: i > 1, look: -1 })); elTag(x, G - 260, i, 1, 0);
      const ex = lerp(x, 540, EZ.io(up)), ey = lerp(G - 260, 520, EZ.io(up)); cbGlow(ex, ey, 90, '#ffd23f', 0.6); cbText('EL', ex, ey + 20, 56 + 20 * up, { color: '#e0a000' }); }
  });
  if (lt > tD - 0.05) fx(() => { bigText('EL = DEUS', 540, 520, 130, inK(lt, tD - 0.05, 0.25), { color: '#ffd23f', rot: -0.03 }); });
});
// ================================================================ 31 «E o Miguel nem afirma: pergunta. «Quem é como Deus?»»
// Miguel scratches his head; a giant question mark grows over him on «pergunta», then the question appears
scene('miguel', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tP = cue(p, 'pergunta'), tQ = cue(p, 'Quem');
  pl(0.2, () => { s5Grad(['#b89cff', '#d8c8ff', '#f2ecff']); cbRays(540, 700, 1600, 1600, lt * 0.1, 0.08); });
  pl(1, () => {
    s5Ground(1300, '#a890e0', '#8a70c8', {});
    const g = hum(540, G + 20, 1.0, P_(N3.miguel, { focus: 'mig', eyes: lt > tP ? 'wide' : 'open', mouth: lt > tP ? 'o' : tk(lt, 0.4, 5), brows: 0.4, arms: lt > tP ? [[2.6, 1.3 + Math.sin(lt * 12) * 0.2], 'hip'] : ['shrug', 'shrug'], jump: hopAt(lt, tP, 50, 0.35) }));
    if (lt > tP - 0.05) { const k = EZ.back(clamp((lt - tP + 0.05) / 0.35)); ctx.save(); ctx.translate(g.head[0] + 40, g.head[1] - 260); ctx.scale(k, k); ctx.rotate(Math.sin(lt * 3) * 0.08); cbText('?', 0, 90, 300, { color: '#ffd23f', stroke: 26 }); ctx.restore(); }
    elTag(540, G - 20, 3, 0, 0);
    ctx.save(); ctx.translate(540, G - 430); cbShape(cbP.rr(-120, -36, 240, 72, 14), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('MIGU', -26, 14, 40, { color: '#2b2b30', stroke: 0 }); cbText('EL', 70, 14, 40, { color: '#e0a000', stroke: 0 }); ctx.restore();
  });
  if (lt > tQ - 0.05) fx(() => bigText('QUEM É COMO DEUS?', 540, 440, 84, inK(lt, tQ - 0.05, 0.22), { color: '#ffffff', rot: -0.02 }));
  else sign('MIGUEL', '= PERGUNTA', lt, 0);
});
// ================================================================ 32 «Ninguém.»
// an empty stage: a tumbleweed, crickets, NINGUÉM
scene('ninguem', { z1: 0.85, ty: 930, fixed: true }, (p, lt) => {
  s5Grad(['#f2d8a8', '#f6e6c4', '#fff2dc']); s5Ground(1300, '#e8b06a', '#d89448', {});
  n3Tumble(lerp(-100, 1200, clamp(lt / 1.0)), 1380, 0.9, lt);
  fx(() => bigText('NINGUÉM.', 540, 760, 140, inK(lt, 0, 0.2), { color: '#2b2b30', stroke: 0, rot: -0.02 }));
});
// ================================================================ 33 «Milhões de brasileiros carregam Deus no nome…»
// a huge crowd, little golden EL lights twinkle on over heads one by one; MILHÕES counter
scene('milhoes', { z1: 0.75, ty: 930 }, (p, lt) => {
  pl(0.2, () => { s5Grad(['#ffd27a', '#ffe8b0', '#fff6dc']); cbRays(540, 600, 1800, 1800, lt * 0.12, 0.12); s5Flag(900, 700, 1.0, lt, { c: '#3f9a4a' }); });
  pl(1, () => {
    s5Ground(1300, '#c8c8d0', '#a8a8b0', {});
    let k = 0; for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = 70 + i * 190 + (r % 2) * 95, y = G - 220 + r * 140, on = lt > 0.15 + k * 0.09;
      const g = hum(x, y, 0.5 + r * 0.06, P_(C2.viewer(k), { focus: r === 2 && i === 2 ? 'v' : null, eyes: on ? 'happy' : 'open', mouth: on ? 'grin' : 'smile', arms: on ? ['cheer', 'down'] : ['down', 'down'], flip: i % 2 === 0 }));
      if (on) { cbGlow(g.head[0], g.head[1] - 110, 50, '#ffd23f', 0.6); cbText('EL', g.head[0], g.head[1] - 96, 34, { color: '#e0a000' }); } k++; }
  });
  fx(() => bigText('MILHÕES', 540, 520, 120, inK(lt, 0, 0.25), { color: '#ffd23f', rot: -0.03 }));
});
// ================================================================ 34 «…e outras doze milhões… são rebeldes.»
// the callback to the hook: a crowd of Marias, all with MARIA tags, cross their arms and stomp on «rebeldes»
scene('rebeldes', { z1: 0.8, ty: 930 }, (p, lt) => {
  const tR = cue(p, 'rebeldes'), on = lt > tR - 0.1;
  pl(0.2, () => { s5Grad(['#ff9a5a', '#ffc27a', '#ffe2b0']); n3Dunes(1080, lt); });
  pl(1, () => {
    s5Ground(1300, '#e8b06a', '#d89448', {});
    const looks = [N3.maria, C2.maria, C2.ana, C2.ana2, C2.ana3, C2.aunt];
    for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { const x = 110 + i * 215 + r * 100, y = G - 150 + r * 170, idx = (i + r * 2) % looks.length, front = r === 1 && i === 2;
      const g = hum(x, y, front ? 0.86 : 0.64, P_(front ? N3.maria : looks[idx], { key: 'm' + r + i, focus: front ? 'mar' : null, eyes: on ? 'happy' : 'open', mouth: on ? 'smirk' : 'smile', brows: on ? -0.6 : 0, arms: on ? ['cross', 'cross'] : ['wave', 'down'], jump: hopAt(lt, tR - 0.2, 50, 0.35), flip: i > 2 }));
      ctx.save(); ctx.translate(g.head[0], g.head[1] + (front ? 300 : 230)); const s = front ? 1 : 0.75; ctx.scale(s, s); cbShape(cbP.rr(-70, -22, 140, 44, 10), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbText('MARIA', 0, 10, 28, { color: '#c4553a', stroke: 0 }); ctx.restore(); }
    if (on) s5Dust(lt - tR, 100, 1000, G - 40, G + 60, 20, '#f2d8a8');
  });
  fx(() => bigText('12 MILHÕES', 540, 520, 110, inK(lt, 0, 0.25), { color: '#ffffff', rot: -0.03 }));
  if (on) fx(() => cbStamp('REBELDES', 540, 720, 110, clamp((lt - tR + 0.1) / 0.25), '#e0403a', -0.1));
});
// ================================================================ 35 «E o seu? Comenta aqui.»
scene('pergunta', { z1: 1.0, ty: 940 }, (p, lt) => {
  const tE = cue(p, 'seu'), tC = cue(p, 'Comenta');
  pl(0.3, () => { s5Grad(['#ffd23f', '#ffb02e', '#ff8a3a']); cbRays(540, 900, 1600, 1600, 0.3 + lt * 0.05, 0.12); });
  pl(1, () => {
    s5Ground(1300, '#ff9a3a', '#e07a2a', {});
    ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.04 + Math.sin(lt * 2) * 0.01); const k = inK(lt, 0, 0.35); ctx.scale(k, k);
    cbShape(cbP.rr(-360, -230, 720, 460, 34), '#ffffff', { bb: [-230, 230], shade: 8, lw: 8 }); cbShape(cbP.rr(-360, -230, 720, 160, [34, 34, 0, 0]), '#e0403a', { flat: true, shade: 0, lw: 8 });
    cbText('OLÁ, MEU NOME É', 0, -130, 50, { color: '#ffffff', stroke: 0 }); cbLine([[-280, 140], [280, 140]], { w: 6, c: '#c8c8d0' });
    const n = Math.floor(clamp((lt - tE) / 0.6) * 4); if (n > 0) cbText('?'.repeat(Math.min(3, n)), 0, 110, 110, { color: '#2b2b30', stroke: 0 }); focusAt(0, 0, 220, 'tag'); ctx.restore();
    hum(130, G + 40, 0.72, P_(N3.maria, { focus: null, eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], jump: hop1(lt, 10, 6) }));
    const gc = hum(950, G + 40, 0.72, P_(N3.cesar, { focus: null, eyes: 'happy', mouth: 'smile', arms: ['hip', 'wave'], flip: true })); cbSparkle(gc.head[0] - 20, gc.head[1] - 60, 22);
    if (lt > tC) { const u = EZ.back(clamp((lt - tC) / 0.35)); n2Comment(780, 520, 0.9 * u, lt); }
  });
  if (lt > tC) fx(() => { bigText('COMENTA AQUI ↓', 540, 1250, 70, inK(lt, tC, 0.22), { color: '#ffffff', rot: -0.02 }); });
  else if (lt > tE - 0.1) fx(() => bigText('E O SEU NOME?', 540, 520, 84, inK(lt, tE - 0.1, 0.22), { color: '#ffffff', rot: -0.03 }));
});
