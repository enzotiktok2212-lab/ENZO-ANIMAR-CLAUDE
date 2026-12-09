// =====================================================================
//  SCENES «Nomes 3» — part A: Maria (hook) → Juliana → Luís → Lucas.
//  The Silva pace: every scene is cut into 1.2–2 s shots (src/timeline.js); everyone MOVES on the word the voice says
//  (a hop, a turn, a point, a stomp), the physics in src/n2-engine.js eases and swings it.
// =====================================================================
Object.assign(BADGE, { mariaRebelde: 1, mariaFofoca: 1, mariaCastigo: 1, juliBarba: 2, cesar: 2, luisClovis: 3, luisReis: 3, luisCabeca: 3, lucasCidade: 4, lucasMapa: 4, lucasRoca: 4 });
const tk = (lt, a = 0.5, f = 7) => (mod(lt * f, 1) < a ? 'o' : 'grin');   // talking mouth
const hop1 = (lt, a = 10, f = 6) => -Math.abs(Math.sin(lt * f)) * a;
const hopAt = (lt, t0, a = 60, d = 0.45) => (lt > t0 && lt < t0 + d ? -Math.sin((lt - t0) / d * Math.PI) * a : 0);
const slideIn = (lt, t0, x0, x1, d = 0.5) => lerp(x0, x1, EZ.o3(clamp((lt - t0) / d)));
const daySky = () => s5Grad(['#7fc8f8', '#b8e2ff', '#fff2d0']);

// ================================================================ 1 «Se o seu nome é Maria, você tem nome de rebelde.»
// the desert camp at noon: tents, a camel, Israelites; Maria plants her feet, arms crossed, chin up; on «rebelde» she
// stomps, the dust flies, the stamp REBELDE slams. The sign MARIA = REBELDE? is up from the very first frame.
scene('mariaRebelde', { z1: 0.95, ty: 930 }, (p, lt) => {
  const tR = cue(p, 'rebelde'), tM = cue(p, 'Maria');
  pl(0.2, () => { daySky(); s5Sun(860, 300, 90, lt); n3Dunes(1080, lt); });
  pl(1, () => {
    n3Tent(160, 1150, 0.9, '#c8a46a'); n3Tent(900, 1120, 0.8, '#c4553a', '#f2c27a'); s4Camel(980, 1300, 0.55, lt);
    s5Ground(1300, '#e8b06a', '#d89448', {});
    hum(190, G - 40, 0.72, P_(N3.hebrew(0), { focus: null, eyes: lt > tR ? 'wide' : 'open', mouth: lt > tR ? 'o' : 'smile', arms: lt > tR ? ['up', 'down'] : ['hold', 'down'] }));
    hum(880, G - 40, 0.72, P_(N3.hebrew(1), { focus: null, eyes: lt > tR ? 'wide' : 'happy', mouth: lt > tR ? 'o' : 'smile', arms: lt > tR ? ['down', 'up'] : ['down', 'hip'], flip: true }));
    const st = lt > tR;
    hum(540, G + 20, 0.98, P_(N3.maria, { focus: 'mar', eyes: st ? 'happy' : 'open', mouth: st ? 'smirk' : (lt > tM && lt < tM + 0.5 ? 'o' : 'smile'), brows: st ? -0.6 : -0.2,
      arms: st ? ['cross', 'cross'] : (lt < tM ? ['hip', 'hip'] : ['point', 'hip']), lean: st ? -0.08 : 0, jump: hopAt(lt, tR - 0.25, 70, 0.4) + hop1(lt, 4, 3) }));
    if (lt > tR) s5Dust(lt - tR, 360, 720, G - 40, G + 20, 14, '#f2d8a8');
  });
  if (lt > tR - 0.05) fx(() => cbStamp('REBELDE', 540, 700, 110, clamp((lt - tR + 0.05) / 0.25), '#e0403a', -0.12));
  flashOver(lt, tR, 0.18, 0.4);
  sign('MARIA', '= REBELDE?', lt, -1);
});
// ================================================================ 2 «A primeira Maria da Bíblia falou mal do próprio irmão, o Moisés…»
// by the tents: Maria leans to Aarão and whispers behind her hand (blá blá bubbles); Moisés, with the staff and the
// tablets, has his back to them — on «Moisés» he turns round and catches her
scene('mariaFofoca', { z1: 0.72, ty: 930 }, (p, lt) => {
  const tF = cue(p, 'falou'), tMo = cue(p, 'Moisés'), turned = lt > tMo - 0.1;
  pl(0.2, () => { s5Grad(['#ffb46a', '#ffd89a', '#fff2d0']); n3Dunes(1060, lt); });
  pl(1, () => {
    n3Tent(540, 1180, 1.1, '#c8a46a');
    s5Ground(1300, '#e8b06a', '#d89448', {});
    hum(60, G, 0.86, P_(N3.aarao, { focus: 'aar', eyes: turned ? 'wide' : 'happy', mouth: turned ? 'o' : tk(lt, 0.4, 5), arms: turned ? ['up', 'up'] : ['hold', 'down'], lean: turned ? -0.1 : 0.12 }));
    hum(470, G, 0.9, P_(N3.maria, { focus: 'mar', eyes: turned ? 'wide' : 'happy', mouth: turned ? 'o' : tk(lt), brows: turned ? 0.3 : -0.4, flip: true, lean: turned ? 0.1 : -0.2,
      arms: turned ? ['down', 'up'] : ['point', [2.3, -2.2]], jump: hopAt(lt, tMo, 50, 0.35) }));
    hum(900, G, 0.94, P_(N3.moises, { focus: 'moi', eyes: turned ? 'open' : 'closed', mouth: turned ? 'frown' : 'flat', brows: turned ? -0.7 : 0, flip: !turned,
      arms: ['hold', turned ? 'point' : 'down'], hold: (hx, hy) => n3Staff(hx, hy + 200, 0.9), holdL: (hx, hy) => n3Tablets(hx, hy, 0.8, 0.1) }));
    if (lt > tF && !turned) for (let i = 0; i < 3; i++) { const u = mod(lt * 1.6 + i / 3, 1); n3Bubble(300 + i * 30, 560 - u * 120, i % 2 ? 'blá' : 'blá blá', 0.7 * Math.sin(u * Math.PI), { size: 46 }); }
    if (turned) n3Bubble(820, 420, '!!', EZ.back(clamp((lt - tMo) / 0.2)), { size: 80, color: '#e0403a', tail: 1 });
  });
  sign('MARIA', '= REBELDE', lt, -1);
});
// ================================================================ 3 «…e pegou sete dias de castigo.»
// outside the camp: Maria sits alone on a rock, arms crossed, sulking; a tally board counts the 7 days stroke by stroke;
// a tumbleweed rolls past
scene('mariaCastigo', { z1: 0.95, ty: 940 }, (p, lt) => {
  const tS = cue(p, 'sete'), tC = cue(p, 'castigo');
  pl(0.2, () => { s5Grad(['#ff9a5a', '#ffc27a', '#ffe2b0']); n3Dunes(1100, lt); n3Tent(900, 1040, 0.4, '#c8a46a'); n3Tent(1000, 1050, 0.35, '#c4553a'); });
  pl(1, () => {
    s5Ground(1300, '#e8b06a', '#d89448', {});
    s3Boulder(420, 1330, 130);
    hum(420, G - 120, 0.9, P_(N3.maria, { focus: 'mar', eyes: lt > tC ? 'teary' : 'open', mouth: 'frown', brows: -0.6, arms: ['cross', 'cross'], lean: 0.06 }));
    // the tally board
    ctx.save(); ctx.translate(800, 1000); ctx.rotate(0.04); cbLine([[0, 0], [0, 320]], { w: 16, c: '#6a4a2a' }); cbShape(cbP.rr(-150, -200, 300, 230, 10), '#c8a46a', { bb: [-200, 30], shade: 6, lw: 6 });
    const n = Math.min(7, Math.floor(clamp((lt - tS + 0.1) / 0.9) * 7 + (lt > tS - 0.1 ? 1 : 0)));
    for (let k = 0; k < n; k++) k < 4 || k === 5 || k === 6 ? cbLine([[-110 + (k % 5) * 40 + (k > 4 ? 0 : 0), -170 + (k > 4 ? 100 : 0)], [-110 + (k % 5) * 40, -90 + (k > 4 ? 100 : 0)]], { w: 9, c: '#2b2b30' }) : cbLine([[-130, -100], [60, -160]], { w: 9, c: '#e0403a' });
    if (lt > tC - 0.05) cbText('7 DIAS', 0, 20, 54, { color: '#e0403a', stroke: 0 }); ctx.restore();
    n3Tumble(lerp(-200, 1300, clamp(lt / 2.0)), 1380, 0.8, lt);
  });
  if (lt > tC - 0.05) fx(() => cbStamp('CASTIGO', 540, 680, 96, clamp((lt - tC + 0.05) / 0.25), '#e0403a', -0.1));
  sign('MARIA', '= REBELDE', lt, -1);
});
// ================================================================ 4 «Juliana: a da primeira barba.»
// the bathroom mirror in the morning: Juliana brushes her hair, smiling — on «barba» a beard pops onto her face, she
// screams and jumps, the brush flies
scene('juliBarba', { z1: 1.0, ty: 930 }, (p, lt) => {
  const tB = cue(p, 'barba'), bd = lt > tB - 0.05;
  pl(0.2, () => { s4Wall('#bfe6f0', '#9fd0e0'); ctx.save(); ctx.globalAlpha = 0.35; for (let r = 0; r < 18; r++) for (let c = -2; c < 14; c++) cbShape(cbP.rr(c * 100 + 4, r * 100 - 400, 92, 92, 8), '#ffffff', { flat: true, shade: 0, lw: 2 }); ctx.restore(); });
  pl(1, () => {
    s3Floor(1300, '#f2ead8', '#d8ccb8', { tiles: true });
    cbShape(cbP.rr(620, 1000, 420, 300, 10), '#ffffff', { bb: [1000, 1300], shade: 8, lw: 6 }); cbShape(cbP.ell(830, 1010, 150, 30), '#bfe6f0', { flat: true, shade: 0, lw: 5 });
    s4Mirror(830, 960, 300, 380, 1); cbShape(cbP.ell(830, 770, 120, 160), '#e8f6fa', { flat: true, shade: 0, line: false });
    hum(830, 1000, 0.42, P_(N3.juliana, { focus: null, eyes: bd ? 'wide' : 'happy', mouth: bd ? 'shout' : 'smile', beard: bd ? HR.brown : undefined, arms: bd ? ['up', 'up'] : ['down', 'down'], noShadow: true, flip: true }));
    hum(400, G, 0.98, P_(N3.juliana, { focus: 'jul', eyes: bd ? 'wide' : 'happy', mouth: bd ? 'shout' : 'smile', beard: bd ? HR.brown : undefined, brows: bd ? 0.5 : 0,
      arms: bd ? ['up', 'up'] : ['down', [2.4, 0.9 + Math.sin(lt * 10) * 0.3]], jump: hopAt(lt, tB, 90, 0.5) + (bd ? Math.sin(lt * 40) * 3 : 0), lean: bd ? -0.12 : 0.05 }));
    if (bd) { const u = clamp((lt - tB) / 0.7); ctx.save(); ctx.translate(560 + u * 320, 700 - Math.sin(u * Math.PI) * 300); ctx.rotate(u * 9); cbShape(cbP.rr(-14, -60, 28, 120, 10), '#e0403a', { flat: true, shade: 0, lw: 4 }); ctx.restore(); n1Spark(400, 620, lt, 6, 160); }
  });
  if (bd) fx(() => cbStamp('BARBUDA?', 540, 700, 96, clamp((lt - tB + 0.05) / 0.25), '#e0403a', -0.1));
  sign('JULIANA', '= PRIMEIRA BARBA', lt, 0);
});
// ================================================================ 5 «E o Júlio mais famoso, o César… era careca.»
// the Roman senate: César poses proud with his laurel wreath among the senators; on «careca» a gust blows the wreath
// away, his bald head shines, the senators point and laugh, he covers his head
scene('cesar', { z1: 0.9, ty: 920, closeKey: 'ces' }, (p, lt) => {
  const tC = cue(p, 'César'), tK = cue(p, 'careca'), off = lt > tK - 0.05;
  pl(0.2, () => { s5Grad(['#f2d8a8', '#f6e6c4', '#fff2dc']); for (const x of [60, 300, 780, 1020]) n3Column(x, 1150, 760, 1, '#f6f0e0'); cbShape(cbP.rr(-200, 300, 1480, 90, 4), '#f6f0e0', { flat: true, shade: 0, lw: 6 }); });
  pl(1, () => {
    s3Floor(1300, '#e8dcc8', '#cfc0a8', { tiles: true });
    for (let i = 0; i < 3; i++) { const x = [140, 290, 900][i]; hum(x, G - 30, 0.74, P_(C2.roman(i), { focus: null, eyes: off ? 'happy' : 'open', mouth: off ? 'grin' : 'smile', arms: off ? ['point', 'hip'] : ['down', 'hold'], flip: x > 540, jump: off ? hop1(lt, 14, 9 + i) : 0 })); }
    const g = hum(560, G + 20, 0.98, P_(N3.cesar, { focus: 'ces', eyes: off ? 'wide' : (lt > tC ? 'happy' : 'open'), mouth: off ? 'o' : 'smirk', brows: off ? 0.4 : -0.2,
      arms: off ? ['up', 'up'] : (lt > tC ? ['hip', 'point'] : ['hip', 'hip']), jump: hopAt(lt, tK, 40, 0.3), lean: off ? 0.08 : -0.05 }));
    if (!off) n3Laurel(g.head[0], g.head[1] - 62, 1.05, 0);
    else { const u = clamp((lt - tK) / 0.9); n3Laurel(g.head[0] + u * 520, g.head[1] - 62 - Math.sin(u * Math.PI) * 260, 1.05, u * 7);
      cbSparkle(g.head[0] - 30, g.head[1] - 70, 30 + 10 * Math.sin(lt * 14)); cbSparkle(g.head[0] + 30, g.head[1] - 50, 18); s5Leaves(lt, 8, ['#5a9a3a', '#3f7f2c']); }
  });
  if (off) fx(() => cbStamp('CARECA', 540, 700, 100, clamp((lt - tK + 0.05) / 0.25), '#e0403a', -0.1));
  sign('JÚLIO CÉSAR', off ? '= CARECA' : null, lt, 0);
});
// ================================================================ 6 «Luís e Clóvis: o mesmo nome.»
// a hall of mirrors: Clóvis (Frankish warrior) and Luís (wig and crown) eye each other, a big «=» pops between them
// on «mesmo», they shrug and high-five
scene('luisClovis', { z1: 0.92, ty: 920 }, (p, lt) => {
  const tC = cue(p, 'Clóvis'), tM = cue(p, 'mesmo'), eq = lt > tM - 0.05;
  pl(0.2, () => { s4Wall('#f2d8a8', '#e8c48a'); for (let k = 0; k < 5; k++) { cbShape(cbP.rr(-120 + k * 280, 380, 200, 600, [100, 100, 6, 6]), '#d8e8f0', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(-130 + k * 280, 370, 220, 30, 6), '#e8c14a', { flat: true, shade: 0, lw: 5 }); } });
  pl(1, () => {
    s3Floor(1300, '#c8a46a', '#a8843a', { tiles: true });
    const x1 = slideIn(lt, 0, -150, 250, 0.5), x2 = slideIn(lt, tC - 0.3, 1250, 830, 0.5);
    hum(x1, G, 0.94, P_(N3.luis, { focus: 'lui', eyes: eq ? 'happy' : 'open', mouth: eq ? 'grin' : 'smile', arms: eq ? ['up', 'hip'] : ['hip', 'point'], walk: lt < 0.5 ? 1.4 : 0, jump: hopAt(lt, tM + 0.3, 40, 0.35) }));
    hum(x2, G, 0.94, P_(N3.clovis, { focus: 'clo', eyes: eq ? 'happy' : 'wide', mouth: eq ? 'grin' : 'o', arms: eq ? ['up', 'hip'] : ['shrug', 'shrug'], flip: true, walk: lt > tC - 0.3 && lt < tC + 0.2 ? 1.4 : 0, jump: hopAt(lt, tM + 0.3, 40, 0.35) }));
    if (eq) { const k = EZ.back(clamp((lt - tM + 0.05) / 0.3)); ctx.save(); ctx.translate(540, 760); ctx.scale(k, k); for (const dy of [-50, 50]) cbShape(cbP.rr(-110, dy - 26, 220, 52, 20), '#ffd23f', { flat: true, shade: 0, lw: 7 }); ctx.restore(); n1Spark(540, 760, lt, 6, 180); }
  });
  sign('LUÍS', eq ? '= CLÓVIS' : null, lt, 0);
});
// ================================================================ 7 «Dezoito reis Luís na França…»
// the royal gallery: kings pop in one after another, each with his number, and the counter runs up to XVIII
scene('luisReis', { z1: 0.85, ty: 930 }, (p, lt) => {
  const R = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII'];
  const n = Math.min(18, 1 + Math.floor(clamp(lt / 1.7) * 17));
  pl(0.2, () => { s4Wall('#3a5a9a', '#1f3a7a'); for (let k = 0; k < 40; k++) { const R2 = RNG('fl' + k); cbText('⚜', R2.r(-100, 1180), R2.r(-200, 1200), 50, { color: 'rgba(255,215,90,0.35)', stroke: 0 }); } });
  pl(1, () => {
    s3Floor(1320, '#c8a46a', '#a8843a', {});
    for (let k = 0; k < 6; k++) { const idx = n - 6 + k; if (idx < 0) continue; const row = k % 2, x = 150 + k * 156, y = G - 60 + row * 70;
      const born = idx / 17 * 1.7, j = hopAt(lt, born, 50, 0.35);
      hum(x, y, 0.62, P_(N3.king(idx), { focus: k === 5 ? 'kg' : null, eyes: 'happy', mouth: 'grin', arms: k === 5 ? ['up', 'wave'] : ['hip', 'wave'], jump: j, flip: k > 2 }));
      s4Tag(R[idx], x, y - 520 + j, 0.8, '#ffd23f'); }
  });
  fx(() => { bigText(R[n - 1], 540, 640, 150, 1, { color: '#ffd23f', rot: -0.03 }); });
  sign('LUÍS', '× 18', lt, 0);
});
// ================================================================ 8 «…e o décimo sexto perdeu a cabeça.»
// Paris, 1793: Luís XVI next to the guillotine (a cartoon, no blood): on «perdeu» the blade drops — a white flash —
// and on «cabeça» his crown flies up and lands in the basket; the crowd gasps
scene('luisCabeca', { z1: 0.9, ty: 930, closeKey: 'lui' }, (p, lt) => {
  const tP = cue(p, 'perdeu'), tC = cue(p, 'cabeça'), dr = clamp((lt - tP + 0.05) / 0.18);
  pl(0.2, () => { s5Grad(['#6a7a9a', '#9aa8c0', '#d8dce4']); for (let k = 0; k < 6; k++) cbShape(cbP.rr(-200 + k * 260, 520 - (k % 2) * 80, 240, 700, 4), ['#c8b8a8', '#b8a898', '#d8c8b8'][k % 3], { bb: [440, 1220], shade: 8, lw: 5 }); });
  pl(1, () => {
    s5Ground(1300, '#8a8a98', '#6a6a78', { stones: '#9a9aa8' });
    cbShape(cbP.rr(380, 1180, 520, 120, 6), '#6a4a2a', { bb: [1180, 1300], shade: 8, lw: 6 });
    n3Guillotine(720, 1180, 0.9, dr); n3Basket(560, 1180, 0.8);
    for (let i = 0; i < 3; i++) hum([90, 210, 1000][i], G + 60, 0.7, P_(C2.peasant(i), { focus: null, eyes: lt > tP ? 'wide' : 'open', mouth: lt > tP ? 'o' : 'flat', arms: lt > tP ? ['up', 'up'] : ['down', 'hold'], flip: i === 2 }));
    const g = hum(330, G - 120, 0.86, P_(N3.luis, { focus: 'lui', eyes: lt > tP ? 'wide' : 'open', mouth: lt > tP ? 'wavy' : 'flat', brows: 0.4, arms: lt > tP ? ['up', 'up'] : ['hold', 'hold'], jump: Math.sin(lt * 30) * 2, hat: lt > tC - 0.05 ? undefined : 'crown' }));
    if (lt > tC - 0.05) { const u = clamp((lt - tC + 0.05) / 0.6); n2Crown(lerp(g.head[0], 560, u), lerp(g.head[1] - 90, 1080, u) - Math.sin(u * Math.PI) * 300, 1.1, u * 8); }
  });
  flashOver(lt, tP, 0.2, 0.85);
  sign('LUÍS XVI', lt > tC ? '= SEM CABEÇA' : null, lt, 0);
});
// ================================================================ 9 «Sabe aquele Lucas que você conhece?»
// a city street: Lucas walks in, cap and sunglasses, phone in hand, and strikes a pose on «conhece»; a car zips by
scene('lucasCidade', { z1: 0.95, ty: 930 }, (p, lt) => {
  const tL = cue(p, 'Lucas'), tC = cue(p, 'conhece'), pose = lt > tC - 0.1;
  pl(0.2, () => { s5Grad(['#7fc8f8', '#b8e2ff', '#e8f6ff']); for (let k = 0; k < 6; k++) s5Blocks(-180 + k * 230, 340 + (k % 3) * 90, 210, 1000, ['#e0a46a', '#7fb8e8', '#ff9f8a', '#c8b8f0'][k % 4], { bh: 80, bw: 70 }); });
  pl(1, () => {
    s5Ground(1300, '#9a9aa8', '#7a7a88', {}); cbLine([[-900, 1460], [W + 900, 1460]], { w: 8, c: '#ffffff' });
    s5Car(lerp(-500, 1700, clamp(lt / 1.6)), 1520, 0.8, '#e0403a', lt, {});
    const x = slideIn(lt, 0, 1180, 560, 0.8);
    const gL = hum(x, G, 0.98, P_(N3.lucas, { focus: 'luc', eyes: 'happy', mouth: pose ? 'grin' : 'smile', arms: pose ? ['hip', 'wave'] : ['hold', 'swing'], flip: !pose, walk: lt < 0.8 ? 1.5 : 0, jump: hopAt(lt, tC, 40, 0.3),
      hold: pose ? undefined : (hx, hy) => n1Phone(hx, hy, 0.5) }));
    s5Shades(gL);
    if (pose) n1Spark(x + 100, 700, lt, 5, 120);
  });
  sign('LUCAS', null, lt, 0);
});
// ================================================================ 10 «Lucas vem da Lucânia…»
// the map of Italy: a red pin drops on Lucânia, Lucas points at it
scene('lucasMapa', { z1: 0.95, ty: 900 }, (p, lt) => {
  const tL = cue(p, 'Lucânia');
  pl(0.2, () => { s4Wall('#a8743f', '#8a5a2a'); });
  pl(1, () => {
    n3Italy(620, 860, 1.0, clamp((lt - tL + 0.1) / 0.35), lt); focusAt(620, 860, 300, 'map');
    hum(230, G + 120, 1.05, P_(N3.lucas, { focus: 'luc', eyes: lt > tL ? 'wide' : 'open', mouth: lt > tL ? 'o' : 'smile', arms: ['point', 'hip'], jump: hopAt(lt, tL, 40, 0.3) }));
  });
  sign('LUCAS', '= DA LUCÂNIA', lt, 0);
});
// ================================================================ 11 «…ou seja, é o do interior.»
// the Lucanian countryside: the same Lucas, now in a straw hat on a hay cart with a hen on his lap; on «interior» the
// hen flaps and DO INTERIOR stamps in
scene('lucasRoca', { z1: 0.95, ty: 920 }, (p, lt) => {
  const tI = cue(p, 'interior'), on = lt > tI - 0.05;
  pl(0.2, () => { daySky(); s5Clouds(lt, 380, 3); n3Hills(1150, lt); });
  pl(1, () => {
    s5Ground(1300, '#c8b06a', '#a8904a', { grass: '#8a7a3a' });
    const cx = slideIn(lt, 0, 380, 520, 1.6);
    s4Cart(cx, 1360, 0.9, lt, { load: true, roll: lt * 2 });
    hum(cx - 30, 1040, 0.8, P_(N3.lucasRoca, { focus: 'luc', eyes: on ? 'happy' : 'open', mouth: on ? 'grin' : 'smile', arms: on ? ['wave', 'hold'] : ['hold', 'hold'], noShadow: true, jump: hop1(lt, 8, 7) }));
    n3Hen(cx + 120, 1080 + hop1(lt, 6, 7), 0.7, lt, on ? 1 : 0);
    s4Ox(cx + 520, 1360, 0.6, lt, {});
  });
  if (on) fx(() => cbStamp('DO INTERIOR', 540, 700, 84, clamp((lt - tI + 0.05) / 0.25), '#3f8f5a', -0.1));
  sign('LUCAS', '= O DO INTERIOR', lt, 0);
});
