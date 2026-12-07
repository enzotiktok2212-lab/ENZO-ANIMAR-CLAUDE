// =====================================================================
//  SCENES — «Sobrenomes 5» (remake of the @supposedlyhistory format: Farias → Coutinho → Mota → Pimenta → Toledo →
//  Amorim → Leite → Cerqueira → Salgado → Bispo → Cunha → Amaral → Xavier → Franco → Moura → Macedo → Pires…).
//  One scene per phrase (timeline.js), cut into shots of 1.5–1.8 s; every shot has someone DOING something, cued on
//  the words in the order the voice says them; every surname has its hanging sign (+ «= meaning» when it is said).
// =====================================================================
const BADGE5 = { farias1: 1, farias2: 1, castelo: 1, guardas: 1, esseS: 1, turma: 1, coutinho: 2, motaMoto: 3, motaMorro: 3, motaRua: 3,
  pimentaArde: 4, especiaria: 4, ouro: 4, pimentaHoje: 4, toledoTolo: 5, toledoFuga: 5, segredo: 5, amorimNamoro: 6, amora: 6,
  ordenha: 7, leiteHoje: 7, carvalho: 8, engordaVoce: 8, salgado: 9, colesterol: 9, bispo: 10, bispoComido: 10, cunhado: 11, espetinho: 11,
  cunhaFerro: 11, amaralAmor: 12, amargo: 12, tiradentes: 13, casaNova: 13, franco: 14, moura: 15, arabes: 15, pomar: 16, anitta: 16,
  cincoNomes: 17, filhos: 17, semNome: 17 };
Object.assign(BADGE, BADGE5);
const v5 = (p, n) => ((p.setup - 1) % n) + 1;              // which shot of the scene (1..n), to change the composition
const talk = (lt, on = true) => (on && mod(lt * 7, 1) < 0.5 ? 'o' : 'grin');
const bob = (lt, a = 10, f = 6) => -Math.abs(Math.sin(lt * f)) * a;
const wob = (lt, a = 0.25, f = 10) => Math.sin(lt * f) * a;

// ================================================================ 1 FARIAS
// «Se o seu sobrenome é Farias… seus antepassados passavam a noite inteira acordados com os rapazes.»
// the tower top at night: four young guards laugh around the brazier, one tells a story, mugs clink, one yawns
scene('farias1', { z1: 0.86, z2: 1.15, ty: 900 }, (p, lt) => {
  setTowerTop(lt, 0); const tN = cue(p, 'noite'), tA = cue(p, 'acordados'), tR = cue(p, 'rapazes');
  s5Brazier(540, 1330, lt, 1.0);
  const clink = lt > tR - 0.2 && lt < tR + 0.4;
  [[200, 0, false], [400, 1, false], [690, 2, true], [890, 3, true]].forEach(([x, i, f], k) => {
    const lau = Math.sin(lt * 9 + k) > 0;
    const arm = clink ? [2.3, -0.4] : (k === 1 ? [1.6 + wob(lt, 0.4, 8), -0.8] : [0.5, -1.2]);
    hum(x, G + (k % 2) * 20, 0.82, P_(C5.guard(i), { focus: k === 1 ? 'tell' : 'g' + k, eyes: lt > tA && k === 3 ? 'closed' : (lau ? 'happy' : 'open'), mouth: k === 1 ? talk(lt) : (lau ? 'grin' : 'smile'), arms: [k === 1 ? 'wave' : 'hip', arm], flip: f, jump: lau ? bob(lt, 6, 9) : 0,
      hold: (hx, hy) => s5Mug(hx, hy, 0.9, clink ? (f ? -0.4 : 0.4) : 0) }));
  });
  if (clink) { sparkBurst(540, G - 620, lt, tR - 0.15); fx(() => bigText('TIN-TIN!', 540, 640, 76, inK(lt, tR - 0.15, 0.2), { color: '#ffd23f', rot: -0.05 })); }
  if (lt > tN && lt < tA) fx(() => bigText('HA HA HA!', 540, 640, 80, inK(lt, tN, 0.2), { color: '#ffffff', rot: 0.04 }));
  sign('FARIAS', null, lt, cue(p, 'Farias') - 0.2);
});
// «Mas não do jeito que você tá pensando.»: record-scratch freeze — they all stop, look at us; a guard shakes his finger
scene('farias2', { z1: 0.92, z2: 1.25, ty: 900 }, (p, lt) => {
  setTowerTop(lt, 0); const tJ = cue(p, 'jeito'), tP = cue(p, 'pensando');
  s5Brazier(540, 1330, lt, 1.0);
  const fr = lt > 0.1;
  hum(290, G, 0.9, P_(C5.guard(0), { focus: 'g0', eyes: 'wide', mouth: 'o', arms: ['hip', 'hold'], hold: (hx, hy) => s5Mug(hx, hy, 0.9, 0) }));
  const g = hum(780, G, 0.92, P_(C5.guard(2), { focus: 'g2', eyes: lt > tJ ? 'open' : 'wide', mouth: lt > tJ ? 'flat' : 'o', brows: -0.3, arms: ['hip', lt > tJ ? [2.9, -0.25 + wob(lt, 0.35, 16)] : 'down'], flip: true }));
  if (fr) fx(() => { cbStamp('NÃO!', 540, 620, 80, clamp((lt - tJ + 0.1) / 0.25), '#e0403a', -0.12); });
  if (lt > tP - 0.1) fx(() => bigText('?!', 540, 820, 100, inK(lt, tP - 0.1, 0.2), {}));
  flashOver(lt, 0.02, 0.18, 0.5);
  sign('FARIAS', null, lt, -1);
});
// «Faria era um castelo lá no Brasil…»: the castle on its hill; a rider gallops up the road, the flag rises
scene('castelo', { z1: 0.95, z2: 1.2, ty: 980 }, (p, lt) => {
  setCastleHill(lt); const tC = cue(p, 'castelo');
  const u = clamp(lt / 1.8);
  rpHorse(lerp(360, 620, u), lerp(1500, 1260, u), 0.55, lt, { gallop: true, flip: false });
  const g = hum(lerp(360, 620, u) - 10, lerp(1500, 1260, u) - 190, 0.45, P_(C5.guard(1), { focus: 'rider', eyes: 'happy', mouth: 'grin', arms: ['wave', 'hold'] }));
  s4Tag('CASTELO DE FARIA', 540, 300 + 120, inK(lt, tC, 0.3)); focusAt(540, 760, 260, 'castle');
  sign('FARIAS', null, lt, -1);
});
// «…e eles eram os guardas, de vigia até o sol nascer.»: the guards patrol with spears; the sun rises; one yawns
scene('guardas', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  const tV = cue(p, 'vigia'), tS = cue(p, 'sol'), dawn = clamp((lt - tS + 0.6) / 1.2);
  setTowerTop(lt, dawn);
  const march = Math.sin(lt * 4);
  [[230, 0], [540, 2], [850, 3]].forEach(([x, i], k) => {
    const yawn = dawn > 0.5 && k === 1;
    hum(x + march * 20 * (k % 2 ? -1 : 1), G, 0.85, P_(C5.guard(i), { focus: 'gd' + k, eyes: yawn ? 'closed' : (lt > tV ? 'open' : 'happy'), mouth: yawn ? 'o' : 'flat', brows: -0.2, walk: lt < tS ? 1.2 : 0, arms: [yawn ? [2.9, -0.5] : 'swing', 'hold'], flip: k === 2,
      hold: (hx, hy) => s5Spear(hx, hy, 0.05, 0.9) }));
  });
  if (lt > tV) fx(() => s4Band('DE VIGIA', inK(lt, tV, 0.25), 560, '#ffffff', '#2f4f8f'));
  if (dawn > 0.5) fx(() => bigText('BOCEJO…', 540, 700, 64, inK(lt, tS + 0.4, 0.2), { color: '#ffffff', rot: 0.05 }));
  sign('FARIAS', '= OS GUARDAS', lt, cue(p, 'guardas') - 0.1);
});
// «E esse "s" no final?»: the scribe writes FARIA on a scroll; a giant S drops in and lands with a thump
scene('esseS', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  setTowerTop(lt, 1); const tS = cue(p, 's'), tF = cue(p, 'final');
  const g = hum(330, G, 0.95, P_(C5.scribe, { focus: 'scr', eyes: lt > tS ? 'wide' : 'open', mouth: lt > tS ? 'o' : 'flat', arms: ['hold', [1.0 + wob(lt, 0.3, 14), -1.2]], hold: (hx, hy) => { cbLine([[hx, hy], [hx + 30, hy - 120]], { w: 6, c: '#ffffff' }); } }));
  s5Scroll(720, 900, 520, 240, inK(lt, 0, 0.3), null);
  cbText('FARIA', 680, 930, 84, { color: '#5a3a26', stroke: 0 });
  const k = clamp((lt - tS + 0.1) / 0.3), y = lerp(200, 930, EZ.i2(k));
  if (k > 0) { cbText('S', 900, y, 120, { color: '#c4302a', stroke: 10 }); if (k >= 1) { sparkBurst(900, 900, lt, tS + 0.2); } }
  if (lt > tF) fx(() => rpBigQ(540, 600, 150 * inK(lt, tF, 0.25), lt));
  sign('FARIAS', null, lt, -1);
});
// «Só quer dizer: a turma dos Faria.»: the guard gang poses for a group picture at dawn, arms around each other, flash
scene('turma', { z1: 0.86, z2: 1.1, ty: 920 }, (p, lt) => {
  setTowerTop(lt, 1); const tT = cue(p, 'turma'), tF = cue(p, 'Faria');
  [[170, 3], [370, 0], [710, 1], [910, 2]].forEach(([x, i], k) => hum(x, G + (k % 2) * 16, 0.78, P_(C5.guard(i), { focus: 'tm' + k, eyes: 'happy', mouth: 'grin', arms: [k === 0 ? 'cheer' : [2.0, -2.0], k === 3 ? 'cheer' : [2.0, -2.0]], flip: k > 1, jump: lt > tF ? bob(lt, 18, 8) : 0 })));
  const g = hum(540, G - 10, 0.82, P_(C5.scribe, { focus: 'scr', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'], jump: lt > tF ? bob(lt, 18, 8) : 0 }));
  if (lt > tT) fx(() => s4Band('A TURMA DOS FARIA', inK(lt, tT, 0.25), 560, '#ffd23f', '#2b2b30'));
  flashOver(lt, tF, 0.3, 0.9);
  sign('FARIAS', '= A TURMA DOS FARIA', lt, -1);
});

// ================================================================ 2 COUTINHO — «Coutinho queria dizer… terreninho.»
// the neighbours ride past on huge farms; Coutinho proudly hammers the last post of his tiny fenced plot and plants ONE cabbage
scene('coutinho', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setFarmland(lt); const tT = cue(p, 'terreninho');
  s5Fence(1440, 380, 700, '#a8743f', 130, 80);
  const hit = lt < tT ? Math.max(0, Math.sin(lt * 9)) : 0;
  const g = hum(540, G, 0.92, P_(C5.coutinho, { focus: 'cou', eyes: lt > tT ? 'happy' : 'open', mouth: lt > tT ? 'grin' : 'flat', arms: [lt > tT ? 'cheer' : 'hip', lt > tT ? 'cheer' : [2.4 - hit * 1.6, -0.6]], jump: lt > tT ? bob(lt, 20, 8) : 0,
    hold: lt < tT ? (hx, hy) => s3Hammer(hx, hy, -2.4 + hit * 1.6, 0.6) : undefined }));
  ctx.save(); ctx.translate(440, 1470); cbShape(cbP.ell(0, 0, 50, 34), '#7fbf4a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(0, -6, 28, 20), '#a8e07a', { flat: true, shade: 0, lw: 3 }); ctx.restore();
  hum(1000, G - 80, 0.6, P_(C5.rich(0), { focus: 'rich', eyes: 'happy', mouth: 'smile', arms: ['wave', 'hip'], flip: true }));
  if (lt > tT) { fx(() => cbStamp('TERRENINHO', 540, 640, 66, clamp((lt - tT) / 0.25), '#3f8f5a', -0.1)); sparkRing(g.head[0], g.head[1], 150, 6, 16); }
  else if (lt > 0.2) fx(() => bigText('TUC! TUC!', 540, 680, 64, inK(lt, 0.2, 0.2), { color: '#ffffff', rot: -0.05 }));
  sign('COUTINHO', lt > tT ? '= TERRENINHO' : null, lt, -0.1);
});

// ================================================================ 3 MOTA
// «Mota? Relaxa. Ninguém tinha moto.»: a kid in a cap revs his imaginary bike; poof — the motorbike is replaced by a donkey
scene('motaMoto', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  const tN = cue(p, 'Ninguém'), tM = cue(p, 'moto'), swap = lt > tM - 0.1;
  setMotte(lt);
  if (!swap) { s5Moto(560, 1470, 0.9, lt, { rot: Math.sin(lt * 30) * 0.01 }); s5Smoke(220, 1380, lt, 5, 0.6, '#c8c8c8', 0.6); }
  else { s5Donkey(560, 1480, 0.75, lt, { walk: 1.2 }); s4Poof(560, 1300, lt, tM - 0.1, 260); }
  const g = hum(520, swap ? G - 150 : G - 120, 0.78, P_(C5.motaNow, { focus: 'mtn', eyes: swap ? 'wide' : 'happy', mouth: swap ? 'o' : 'grin', arms: ['hold', 'hold'], lean: swap ? 0 : -0.06 }));
  if (!swap && lt > 0.15) fx(() => bigText('VRUM VRUM!', 540, 640, 70, inK(lt, 0.15, 0.2), { color: '#ffffff', rot: -0.06 }));
  if (lt > tN - 0.1 && !swap) fx(() => bigText('RELAXA', 540, 760, 60, inK(lt, tN - 0.4, 0.2), { color: '#ffd23f' }));
  if (swap) fx(() => bigText('IÓÓÓ!', 760, 720, 66, inK(lt, tM + 0.1, 0.2), { color: '#ffffff', rot: 0.08 }));
  sign('MOTA', null, lt, cue(p, 'Mota') - 0.2);
});
// «Era o morrinho de terra onde ficava o castelo.»: the lord on top of the motte plants his banner; peasants shovel the earth
scene('motaMorro', { z1: 0.95, z2: 1.2, ty: 980 }, (p, lt) => {
  setMotte(lt); const tM = cue(p, 'morrinho'), tC = cue(p, 'castelo');
  const dig = Math.sin(lt * 7);
  hum(200, G, 0.8, P_(C5.villager(0), { focus: 'v0', eyes: 'open', mouth: 'flat', arms: [[0.8 + dig * 0.4, -1.0], [0.6 + dig * 0.4, -1.1]], lean: 0.1 + dig * 0.05, hold: (hx, hy) => s4Hoe ? s4Hoe(hx, hy, 0.4 + dig * 0.3, 0.8) : null }));
  hum(880, G, 0.8, P_(C5.villager(2), { focus: 'v2', eyes: 'open', mouth: 'flat', arms: [[0.8 - dig * 0.4, -1.0], [0.6 - dig * 0.4, -1.1]], flip: true, lean: -0.1 }));
  ctx.save(); ctx.translate(540, 900); hum(0, 0, 0.42, P_(C5.motaLord, { focus: 'lord', eyes: 'happy', mouth: 'grin', arms: ['hip', 'up'] })); ctx.restore();
  if (lt > tM) s4Arrow('MORRINHO', 830, 1000, inK(lt, tM, 0.25), -1);
  if (lt > tC) s4Tag('CASTELO', 540, 590, inK(lt, tC, 0.25));
  s3Splat(300, 1380, lt, mod(lt, 0.9) < 0.05 ? lt : -9, '#8a6a3a');
  sign('MOTA', '= MORRINHO', lt, tM - 0.1);
});
// «E até hoje todo Mota acha que é dono da rua.»: Mota stands in the middle of the street, arms crossed; cars brake and honk
scene('motaRua', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  setModernStreet(lt); const tD = cue(p, 'dono'), tR = cue(p, 'rua');
  const cx = lerp(-300, 180, EZ.o3(clamp(lt / 0.9)));
  s5Car(cx, 1640, 0.95, '#2f6fb3', lt); s5Car(lerp(1400, 920, EZ.o3(clamp((lt - 0.4) / 0.9))), 1700, 0.95, '#e0a42a', lt, { flip: true });
  const g = hum(540, 1560, 0.9, P_(C5.motaNow, { focus: 'mtn', eyes: 'happy', mouth: 'smile', brows: 0.2, arms: ['cross', 'cross'], jump: 0 }));
  s5Shades(g);
  s5Honk(260, 1200, lt, 0.9); s5Honk(860, 1180, lt, tD, 'BIIIII!');
  if (lt > tD) fx(() => s4Band('DONO DA RUA', inK(lt, tD, 0.25), 560, '#2b2b30', '#ffd23f'));
  sign('MOTA', '= MORRINHO', lt, -1);
});

// ================================================================ 4 PIMENTA
// «Pimenta parece picante…»: he bites a red pepper — face red, fire comes out of his mouth
scene('pimentaArde', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  setBazaar(lt); const tP = cue(p, 'picante'), hot = clamp((lt - tP + 0.3) / 0.4);
  s5SpiceRow(1530, lt);
  const g = hum(540, G, 0.95, P_(C5.pimenta, { focus: 'pim', eyes: hot > 0.5 ? 'closed' : 'happy', mouth: hot > 0.5 ? 'o' : 'grin', red: hot, arms: [hot > 0.5 ? [2.9, -0.8 + wob(lt, 0.4, 20)] : 'hip', 'hold'], jump: hot > 0.5 ? bob(lt, 24, 12) : 0,
    hold: (hx, hy) => s5Pepper(hx, hy - 30, 1.1, 0.6) }));
  if (hot > 0.5) { s5Fire(g.head[0] + 40, g.head[1] + 40, lt, 1.2); s5Sweat(g, lt); fx(() => bigText('AAAAI!', 540, 640, 92, inK(lt, tP, 0.2), { color: '#ff5f3f', rot: 0.06 })); }
  sign('PIMENTA', null, lt, cue(p, 'Pimenta') - 0.2);
});
// «…mas era só quem vendia especiaria.»: behind his stall, the merchant scoops spices for a customer, coins drop in his hand
scene('especiaria', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setBazaar(lt); const tV = cue(p, 'vendia'), tE = cue(p, 'especiaria');
  const sc = Math.sin(lt * 6);
  const g = hum(380, G, 0.9, P_(C5.pimenta, { focus: 'pim', eyes: 'happy', mouth: talk(lt, lt < tE), arms: [[1.3 + sc * 0.3, -0.9], 'wave'], holdL: (hx, hy) => { cbShape(cbP.rr(hx - 30, hy - 10, 60, 40, 10), '#c9cdd3', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(hx, hy - 10, 26, 10), '#e0a42a', { flat: true, shade: 0, lw: 2 }); } }));
  hum(820, G, 0.86, P_(C5.buyer(0), { focus: 'b0', eyes: 'happy', mouth: 'smile', arms: ['hold', 'hip'], flip: true, hold: (hx, hy) => s5Bag(hx, hy + 110, 0.6, '#c8a46a') }));
  s5SpiceRow(1600, lt);
  if (lt > tV) for (let i = 0; i < 4; i++) { const u = clamp((lt - tV - i * 0.15) / 0.4); if (u > 0 && u < 1) s5Coin(lerp(760, 420, u), lerp(1000, 900, u) - Math.sin(u * Math.PI) * 120, 0.8, lt * 8); }
  if (lt > tE) fx(() => s4Band('ESPECIARIA', inK(lt, tE, 0.25), 560, '#ffffff', '#e86a2a'));
  sign('PIMENTA', '= ESPECIARIA', lt, tE - 0.1);
});
// «Que valia mais que ouro.»: a big balance: one pepper on one side outweighs a heap of gold coins — clank!
scene('ouro', { z1: 0.95, z2: 1.2, ty: 900 }, (p, lt) => {
  setBazaar(lt); const tM = cue(p, 'mais'), tO = cue(p, 'ouro');
  const tilt = lerp(0, 0.32, EZ.back(clamp((lt - tM) / 0.5)));
  ctx.save(); ctx.translate(540, 1460); cbFloorShadow(0, 0, 200, 30, 0.3); cbShape(cbP.rr(-20, -560, 40, 560, 8), '#c8a030', { bb: [-560, 0], shade: 8, lw: 5 }); cbShape(cbP.rr(-140, -30, 280, 40, 10), '#a8843a', { flat: true, shade: 0, lw: 5 });
  ctx.translate(0, -560); ctx.rotate(-tilt); cbShape(cbP.rr(-330, -16, 660, 32, 12), '#e8c14a', { flat: true, shade: 0, lw: 5 });
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 310, 0); ctx.rotate(tilt); cbLine([[-70, 200], [0, 0], [70, 200]], { w: 4 }); cbShape(cbP.smooth([[-120, 200], [120, 200], [90, 250], [-90, 250]]), '#e8c14a', { flat: true, shade: 0, lw: 5 });
    if (sd < 0) s5Pepper(0, 150, 1.4, 1.4); else for (let i = 0; i < 9; i++) s5Coin(-70 + (i % 4) * 46, 186 - Math.floor(i / 4) * 24, 0.8, 0); ctx.restore(); }
  ctx.restore();
  hum(170, G, 0.78, P_(C5.pimenta, { focus: 'pim', eyes: lt > tO ? 'happy' : 'wide', mouth: lt > tO ? 'grin' : 'o', arms: ['point', 'hip'] }));
  hum(900, G, 0.78, P_(C5.buyer(1), { focus: 'b1', eyes: 'wide', mouth: 'o', arms: [[2.9, -1.6], [2.9, -1.6]], flip: true }));
  if (lt > tO) { fx(() => cbStamp('> OURO', 540, 620, 80, clamp((lt - tO) / 0.25), '#c8a030', -0.1)); sparkRing(540, 900, 300, 8, 20); }
  focusAt(540, 1000, 300, 'scale');
  sign('PIMENTA', '= ESPECIARIA', lt, -1);
});
// «Por isso o Pimenta acha que vale ouro até hoje.»: today's Pimenta in his flat, gold chain, sunglasses, kisses his reflection
scene('pimentaHoje', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  setFlatNight(lt); const tV = cue(p, 'vale'), tH = cue(p, 'hoje');
  cbShape(cbP.rr(760, 600, 260, 760, [130, 130, 10, 10]), '#c8a030', { bb: [600, 1360], shade: 8, lw: 6 }); cbShape(cbP.rr(780, 620, 220, 720, [110, 110, 6, 6]), '#bfe6ff', { flat: true, shade: 0, lw: 4 });
  const g = hum(470, G, 0.95, P_(C5.pimentaNow, { focus: 'pmn', eyes: 'happy', mouth: lt > tH ? 'o' : 'grin', blush: 1, arms: [[2.5, -2.3], lt > tV ? [1.6, -0.3] : 'hip'], lean: -0.04 + wob(lt, 0.03, 4) }));
  s5Chain(g, lt); s5Shades(g);
  ctx.save(); ctx.beginPath(); ctx.rect(780, 620, 220, 720); ctx.clip(); ctx.globalAlpha = 0.6; ctx.translate(1440 + 450, 0); ctx.scale(-1, 1); const g2 = hum(990, G - 80, 0.7, P_(C5.pimentaNow, { eyes: 'happy', mouth: 'grin', arms: [[2.5, -2.3], 'hip'], noShadow: true })); ctx.restore();
  if (lt > tH) { s5Hearts(890, 900, lt, 4); fx(() => bigText('MUAH!', 540, 640, 80, inK(lt, tH, 0.2), { color: '#ff6fe0', rot: -0.05 })); }
  for (let i = 0; i < 6; i++) { const u = mod(lt * 0.9 + i / 6, 1); cbSparkle(g.head[0] + Math.cos(i) * 180, g.head[1] - 100 + Math.sin(i * 2) * 120, 16 * Math.sin(u * Math.PI)); }
  sign('PIMENTA', '= ESPECIARIA', lt, -1);
});

// ================================================================ 5 TOLEDO
// «Toledo não era tolo.»: a jester with bells juggles; a big red ✕ crosses him out; a serious Toledo knight steps in
scene('toledoTolo', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  setToledoGate(lt); const tN = cue(p, 'não'), tT = cue(p, 'tolo');
  const out = lt > tT;
  if (!out) { const g = hum(540, G, 0.92, P_(C5.jester, { focus: 'jst', eyes: 'happy', mouth: 'grin', arms: [[2.4 + wob(lt, 0.4, 9), -0.6], [2.4 - wob(lt, 0.4, 9), -0.6]], jump: bob(lt, 26, 7) })); s5JesterHat(g, lt);
    for (let i = 0; i < 3; i++) { const a = lt * 6 + i * TAU / 3; cbShape(cbP.ell(540 + Math.cos(a) * 150, g.head[1] - 260 + Math.sin(a) * 70, 26, 26), ['#e0403a', '#ffd23f', '#2f6fb3'][i], { flat: true, shade: 0, lw: 4 }); } }
  else { const g = hum(540, G, 0.92, P_(C5.toledoDad, { focus: 'tdd', eyes: 'open', mouth: 'flat', brows: -0.3, arms: ['cross', 'cross'] })); }
  if (lt > tN) svBigX(540, 900, 300, out ? 0 : inK(lt, tN, 0.2));
  if (lt > tN && !out) fx(() => bigText('NÃO ERA TOLO', 540, 620, 66, inK(lt, tN, 0.2), { color: '#ffffff' }));
  if (out) fx(() => cbStamp('TOLEDO ≠ TOLO', 540, 620, 62, clamp((lt - tT) / 0.25), '#e0403a', -0.08));
  sign('TOLEDO', null, lt, cue(p, 'Toledo') - 0.2);
});
// «Era a cidade espanhola de onde a família fugiu…»: by night the family runs out of the gate with bundles, looking back
scene('toledoFuga', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  setToledoGate(lt); const tE = cue(p, 'espanhola'), tF = cue(p, 'fugiu');
  if (lt > tE - 0.1) cbFlagES5(880, 860, 0.6, lt);
  const run = clamp((lt - 0.3) / 2.2), dx = lerp(0, -560, EZ.i2(run));
  [[600, C5.toledoDad, 'tdd'], [780, C5.toledoMom, 'tdm'], [940, C5.toledoKid, 'tdk']].forEach(([x, c, k], i) => {
    const g = hum(x + dx, G + i * 10, i === 2 ? 0.7 : 0.88, P_(c, { focus: k, eyes: 'wide', mouth: 'o', walk: 2.4, run: true, flip: true, arms: ['swing', 'hold'], look: 1, hold: (hx, hy) => s5Bag(hx + 20, hy + 60, 0.55, '#a8843a') }));
  });
  if (lt > tF - 0.1) fx(() => bigText('CORRE!', 540, 640, 84, inK(lt, tF - 0.1, 0.2), { color: '#ffd23f', rot: -0.06 }));
  s4Tag('TOLEDO · ESPANHA', 540, 420, inK(lt, tE - 0.1, 0.25));
  sign('TOLEDO', '= CIDADE', lt, -1);
});
function cbFlagES5(x, y, s, lt) { if (typeof rpFlagES === 'function') rpFlagES(x, y, s, lt); }
// «…e ninguém conta por quê.»: at the family dinner the kid asks; grandma goes «shh», zips her lips; uncle whistles
scene('segredo', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  setDining(lt); const tN = cue(p, 'ninguém'), tQ = cue(p, 'quê');
  s5Table(1180, 920);
  rpFood(540, 1150, 0);
  const g1 = hum(220, G - 60, 0.82, P_(C5.toledoKid, { focus: 'tdk', eyes: 'open', mouth: lt < tN ? 'o' : 'flat', arms: [lt < tN ? 'point' : 'hip', 'hip'], look: 1 }));
  const g2 = hum(540, G - 60, 0.86, P_(C5.vovo, { focus: 'vov', eyes: lt > tN ? 'closed' : 'wide', mouth: 'flat', brows: -0.3, arms: [lt > tN ? [2.65, -2.6] : 'hold', 'hip'] }));
  hum(860, G - 60, 0.86, P_(C5.tio, { focus: 'tio', eyes: 'open', mouth: 'o', look: lt > tQ ? -1 : 1, arms: ['hip', 'cross'], flip: true }));
  if (lt < tN) say('POR QUE A GENTE FUGIU?', lt, 0.05, { x: 420, y: 560, tx: g1.head[0], ty: g1.head[1] - 90, size: 46 });
  else { fx(() => bigText('SHHH!', 540, 620, 90, inK(lt, tN, 0.2), { color: '#ffffff', rot: -0.04 })); if (lt > tQ) fx(() => bigText('♪ fiu-fiu ♪', 820, 800, 48, inK(lt, tQ, 0.2), { color: '#ffd23f', rot: 0.08 })); }
  sign('TOLEDO', '= CIDADE', lt, -1);
});

// ================================================================ 6 AMORIM
// «Amorim? Nada de namorado.»: a boy kneels with a flower, hearts float… POP! the heart bursts; the girl walks away
scene('amorimNamoro', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setBramble(lt); const tN = cue(p, 'namorado'), pop = lt > tN - 0.1;
  const gb = hum(360, G, 0.84, P_(C5.amorimBoy, { focus: 'amb', eyes: pop ? 'wide' : 'happy', mouth: pop ? 'o' : 'grin', blush: 1, arms: ['hold', [1.9, -0.5]], lean: pop ? 0 : 0.12,
    hold: (hx, hy) => { cbLine([[hx, hy], [hx + 20, hy - 140]], { w: 6, c: '#4f8f34' }); for (let i = 0; i < 6; i++) cbShape(cbP.ell(hx + 20 + Math.cos(i) * 24, hy - 150 + Math.sin(i) * 24, 16, 16), '#ff7fa8', { flat: true, shade: 0, lw: 3 }); } }));
  const away = pop ? clamp((lt - tN) / 1.2) : 0;
  hum(760 + away * 300, G, 0.86, P_(C5.amorimGirl, { focus: 'amg', eyes: pop ? 'closed' : 'happy', mouth: pop ? 'flat' : 'smile', brows: pop ? -0.3 : 0, arms: pop ? ['swing', 'hip'] : ['hip', [2.65, -2.5]], walk: pop ? 1.6 : 0, flip: !pop }));
  if (!pop) { s5Hearts(560, 900, lt, 5); cbHeart(560, 760 + Math.sin(lt * 4) * 10, 70 + 6 * Math.sin(lt * 8), '#ff4f7a'); }
  else { const u = clamp((lt - tN + 0.1) / 0.4); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ctx.save(); ctx.globalAlpha = 1 - u; cbHeart(560 + Math.cos(a) * 200 * u, 760 + Math.sin(a) * 200 * u, 20, '#ff4f7a'); ctx.restore(); } fx(() => bigText('POP!', 540, 640, 90, inK(lt, tN - 0.1, 0.15), { color: '#ffffff', rot: 0.06 })); }
  sign('AMORIM', null, lt, cue(p, 'Amorim') - 0.2);
});
// «Vem de amora: sua família vivia no meio do espinheiro… arranhada até o cotovelo.»
// s1 close-up of blackberries being picked; s2/s3 the family inside the bramble, «AI!», scratched elbows
scene('amora', { z1: 0.92, z2: 1.18, ty: 900 }, (p, lt) => {
  setBramble(lt); const tA = cue(p, 'amora'), tS = cue(p, 'sua'), tR = cue(p, 'arranhada'), tC = cue(p, 'cotovelo');
  if (lt < tS - 0.05) {   // the berry: a giant blackberry drops into a basket held by the mum
    s5Bush(540, 1300, 1.3, lt);
    const g = hum(540, G + 40, 0.9, P_(C5.amorimMom, { focus: 'amm', eyes: 'happy', mouth: 'grin', arms: ['hold', [2.6, -0.5]], hold: (hx, hy) => s5Berry(hx, hy - 30, 2.2) }));
    if (lt > tA - 0.1) fx(() => s4Band('AMORA', inK(lt, tA - 0.1, 0.25), 560, '#ffffff', '#5a1a5a'));
    sign('AMORIM', '= AMORA', lt, tA - 0.1); return;
  }
  s5Bush(180, 1460, 1.3, lt); s5Bush(900, 1460, 1.3, lt);
  const ouch = lt > tR - 0.1;
  const fam = [[330, C5.amorimDad, 'amd'], [560, C5.amorimMom, 'amm'], [770, C5.amorimBoy, 'amb']];
  fam.forEach(([x, c, k], i) => { const jiggle = ouch ? Math.sin(lt * 20 + i) * 8 : 0;
    const g = hum(x + jiggle, G + 20, 0.84, P_(c, { focus: k, eyes: ouch ? 'closed' : 'open', mouth: ouch ? 'o' : 'smile', arms: ouch ? [[2.0 + wob(lt, 0.3, 14), -2.2], 'hip'] : ['hold', 'hip'], flip: i === 2, hold: (hx, hy) => s5Berry(hx, hy, 1.4) }));
    s5Scratches(g, ouch ? clamp((lt - tR) / 0.4) : 0, 3); });
  s5Bush(540, 1660, 1.0, lt, { noBerries: false });
  if (ouch) fx(() => { bigText('AI!', 260, 700, 80, inK(lt, tR, 0.2), { color: '#ff5f3f', rot: -0.1 }); bigText('UI!', 820, 740, 70, inK(lt, tR + 0.2, 0.2), { color: '#ff5f3f', rot: 0.1 }); });
  if (lt > tC) fx(() => s4Band('ATÉ O COTOVELO', inK(lt, tC, 0.25), 560, '#ffffff', '#c4302a'));
  sign('AMORIM', '= AMORA', lt, -1);
});

// ================================================================ 7 LEITE
// «Leite era a moça que tirava leite da vaca.»: dawn, the milkmaid milks the cow, the bucket fills, the cow moos
scene('ordenha', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setPasture(lt); const tT = cue(p, 'tirava'), tV = cue(p, 'vaca');
  s5Cow(650, 1480, 1.0, lt, { moo: lt > tV });
  const sq = Math.sin(lt * 12);
  ctx.save(); ctx.translate(310, 1480); cbShape(cbP.rr(-60, -90, 120, 30, 8), '#a8743f', { flat: true, shade: 0, lw: 4 }); for (const sd of [-1, 1]) cbLine([[sd * 40, -60], [sd * 50, 0]], { w: 10, c: '#7a4a2a' }); ctx.restore();
  const g = hum(300, 1400, 0.8, P_(C5.milkmaid, { focus: 'mm5', eyes: 'happy', mouth: lt > tT ? talk(lt) : 'smile', arms: [[1.2 + sq * 0.15, -1.3], [1.2 - sq * 0.15, -1.3]], lean: 0.12 }));
  const fill = clamp((lt - tT) / 1.4);
  ctx.save(); ctx.translate(560, 1560); cbShape(cbP.poly([[-60, -110], [60, -110], [46, 0], [-46, 0]]), '#c9cdd3', { bb: [-110, 0], shade: 6, lw: 5 }); cbShape(cbP.ell(0, -110 + 0, 60, 14), '#ffffff', { flat: true, shade: 0, lw: 3 }); ctx.restore();
  if (lt > tT) for (let i = 0; i < 4; i++) { const u = mod(lt * 3 + i / 4, 1); cbShape(cbP.ell(600 + i * 6, 1360 + u * 80, 5, 10), '#ffffff', { flat: true, shade: 0, lw: 2 }); }
  if (lt > tV) fx(() => bigText('MUUU!', 800, 700, 80, inK(lt, tV, 0.2), { color: '#ffffff', rot: 0.08 }));
  sign('LEITE', lt > tT ? '= A ORDENHA' : null, lt, cue(p, 'Leite') - 0.2);
});
// «E o Leite de hoje? Intolerante à lactose.»: today's Leite drinks a glass of milk at the café… stomach rumbles, he runs to the WC
scene('leiteHoje', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setCafe(lt); const tI = cue(p, 'Intolerante'), tL = cue(p, 'lactose');
  const drink = clamp((lt - 0.2) / 0.8), sick = lt > tI - 0.1, runK = lt > tL ? clamp((lt - tL) / 0.9) : 0;
  hum(860, G - 40, 0.8, P_(C5.barista, { focus: 'bar', eyes: sick ? 'wide' : 'happy', mouth: sick ? 'o' : 'smile', arms: ['hip', sick ? [2.4, -0.5] : 'hip'], flip: true }));
  ctx.save(); ctx.translate(1020, 1400); cbShape(cbP.rr(-90, -380, 180, 380, 6), '#e8e0d0', { flat: true, shade: 0, lw: 5 }); cbText('WC', 0, -260, 56, { color: '#2f6fb3', stroke: 0 }); ctx.restore();
  const x = lerp(400, 1080, EZ.i2(runK));
  const g = hum(x, G + 40, 0.92, P_(C5.leiteNow, { focus: 'ltn', eyes: sick ? 'wide' : 'closed', mouth: sick ? 'wavy' : 'o', tint: sick ? ['#7fd06a', 0.35] : null, arms: [sick ? [0.6, -2.4] : 'hip', sick ? 'swing' : [2.6, -2.2 + drink * 0.4]], walk: runK > 0 ? 2.6 : 0, run: runK > 0,
    hold: !sick ? (hx, hy) => s5Glass(hx, hy, 0.9, 1 - drink * 0.8) : undefined }));
  if (sick && runK < 0.3) fx(() => bigText('GLUB… GRRRR', 540, 640, 64, inK(lt, tI - 0.1, 0.2), { color: '#7fd06a', rot: -0.05 }));
  if (runK > 0) for (let i = 0; i < 4; i++) dustPuff(x - 160 - i * 60, G + 40, lt, tL + i * 0.12);
  if (lt > tL) fx(() => cbStamp('INTOLERANTE', 540, 760, 56, clamp((lt - tL) / 0.25), '#e0403a', -0.1));
  sign('LEITE', '= A ORDENHA', lt, -1);
});

// ================================================================ 8 CERQUEIRA
// «Cerqueira vem do carvalho-cerquinho, que dava bolota pra engordar os porcos…»: under the big oak the swineherd
// knocks acorns down with a long pole; acorns rain; the pigs eat and grow round
scene('carvalho', { z1: 0.9, z2: 1.15, ty: 960 }, (p, lt) => {
  setOakWood(lt); const tC = cue(p, 'carvalho'), tB = cue(p, 'bolota'), tP = cue(p, 'porcos');
  const sw = Math.sin(lt * 7);
  hum(300, G + 40, 0.86, P_(C5.swine, { focus: 'swn', eyes: 'happy', mouth: 'grin', arms: [[2.5 + sw * 0.25, -0.2], [2.4 + sw * 0.25, -0.3]], hold: (hx, hy) => { cbLine([[hx - 40, hy + 120], [hx + 160 + sw * 60, hy - 560]], { w: 12, c: '#8a5a36' }); } }));
  if (lt > tB - 0.2) { const R = RNG('acr'); for (let i = 0; i < 10; i++) { const u = mod((lt - tB) * 1.1 + i / 10, 1); s5Acorn(R.r(380, 800), 500 + u * 900, 1.2, u * 8 + i); } }
  const fat = lt > tP ? clamp((lt - tP) / 0.6) : 0;
  [[700, 1560, 0.55], [900, 1500, 0.5], [560, 1640, 0.5]].forEach(([x, y, s], i) => { ctx.save(); ctx.translate(x, y); ctx.scale(1 + fat * 0.35, 1 + fat * 0.12); s4Pig(0, 0, s, lt + i, { mouth: mod(lt * 3 + i, 1) < 0.4, flip: i === 1 }); ctx.restore(); });
  if (lt > tC) s4Tag('CARVALHO-CERQUINHO', 540, 330, inK(lt, tC, 0.25));
  if (lt > tP) fx(() => bigText('NHAC NHAC!', 760, 760, 60, inK(lt, tP, 0.2), { color: '#ffffff', rot: 0.06 }));
  sign('CERQUEIRA', lt > tC ? '= CARVALHO' : null, lt, cue(p, 'Cerqueira') - 0.2);
});
// «…ou pra engordar você.»: the guy sits under the oak stuffing his face with acorns; his belly swells, the belt buckle pops
scene('engordaVoce', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  setOakWood(lt); const tE = cue(p, 'engordar'), tV = cue(p, 'você');
  const fat = clamp((lt - tE + 0.1) / 0.7), chew = Math.sin(lt * 14);
  ctx.save(); ctx.translate(540, G); ctx.scale(1 + fat * 0.4, 1); const g = hum(0, 0, 0.95, P_(C5.cerqueira, { focus: 'cer', eyes: 'happy', mouth: chew > 0 ? 'o' : 'grin', blush: fat, arms: ['hip', [2.6 + chew * 0.15, -2.4]], hold: (hx, hy) => s5Acorn(hx, hy - 10, 1.6) })); ctx.restore();
  if (lt > tV) { const u = clamp((lt - tV) / 0.6); ctx.save(); ctx.translate(540 + u * 380, G - 330 - Math.sin(u * Math.PI) * 300); ctx.rotate(u * 12); cbShape(cbP.rr(-16, -14, 32, 28, 4), '#d9b44a', { flat: true, shade: 0, lw: 3 }); ctx.restore(); fx(() => bigText('PLOC!', 820, 720, 76, inK(lt, tV + 0.1, 0.2), { color: '#ffd23f', rot: 0.1 })); }
  const R = RNG('ag2'); for (let i = 0; i < 8; i++) s5Acorn(R.r(200, 880), R.r(1450, 1650), 1.1);
  sign('CERQUEIRA', '= CARVALHO', lt, -1);
});

// ================================================================ 9 SALGADO
// «Salgado salgava a carne de porco.»: in the cellar he throws handfuls of salt over a big ham; salt glitters
scene('salgado', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setSaltCellar(lt); const tS = cue(p, 'salgava'), tC = cue(p, 'carne');
  ctx.save(); ctx.translate(700, 1500); cbFloorShadow(0, 0, 220, 30, 0.3); cbShape(cbP.rr(-220, -180, 440, 180, 10), '#8a5a36', { bb: [-180, 0], shade: 8, lw: 5 });
  cbShape(cbP.smooth([[-140, -190], [60, -260], [170, -220], [150, -170], [-150, -170]]), '#d87a5a', { bb: [-260, -170], shade: 8, lw: 5 }); cbShape(cbP.ell(170, -200, 30, 22), '#f2e6d8', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  s3Barrel(180, 1560, 0.7, 0); cbText('SAL', 180, 1420, 40, { color: '#ffffff', stroke: 6 });
  const th = mod(lt * 1.6, 1) < 0.35;
  const g = hum(420, G, 0.9, P_(C5.salgado, { focus: 'sal', eyes: 'happy', mouth: lt > tC ? 'grin' : 'smile', arms: ['hip', th ? [2.4, 0.3] : [1.4, -1.2]] }));
  if (lt > tS - 0.2) for (let i = 0; i < 16; i++) { const u = mod(lt * 1.6 + i / 16, 1); if (u > 0.5) continue; const R = RNG('salt' + i); cbShape(cbP.rr(lerp(520, R.r(560, 880), u * 2), lerp(900, 1290, u * 2) + R.r(-30, 30), 8, 8, 2), '#ffffff', { flat: true, shade: 0, lw: 2 }); }
  if (lt > tC) fx(() => s4Band('CARNE SALGADA', inK(lt, tC, 0.25), 560, '#ffffff', '#b8643a'));
  sign('SALGADO', lt > tS ? '= QUEM SALGAVA' : null, lt, cue(p, 'Salgado') - 0.2);
});
// «O colesterol é herança.»: at the doctor's, today's Salgado sees his chart shoot up; the doctor hands him the family portrait
scene('colesterol', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setDoctor(lt); const tC = cue(p, 'colesterol'), tH = cue(p, 'herança');
  const up = clamp((lt - tC + 0.2) / 0.8);
  ctx.save(); ctx.translate(540, 520); cbShape(cbP.rr(-220, -150, 440, 300, 12), '#ffffff', { flat: true, shade: 0, lw: 6 }); ctx.save(); ctx.lineWidth = 10; ctx.strokeStyle = '#e0403a'; ctx.beginPath(); ctx.moveTo(-180, 110); for (let k = 0; k <= 10; k++) { const u = k / 10; if (u > up) break; ctx.lineTo(-180 + u * 360, 110 - u * u * 240 + Math.sin(k * 2) * 12); } ctx.stroke(); ctx.restore(); ctx.restore();
  const g = hum(320, G, 0.9, P_(C5.salgadoNow, { focus: 'sln', eyes: 'wide', mouth: lt > tH ? 'wavy' : 'o', arms: [[0.7, -2.3], 'hip'] })); s5Sweat(g, lt);
  hum(780, G, 0.9, P_(C5.doctor, { focus: 'doc', eyes: 'open', mouth: lt > tH ? 'smile' : 'flat', arms: ['hip', lt > tH ? [1.6, -0.3] : 'point'], flip: true, hold: lt > tH ? (hx, hy) => { ctx.save(); ctx.translate(hx - 80, hy - 40); cbShape(cbP.rr(-80, -60, 160, 120, 6), '#7a4a2a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-66, -46, 132, 92, 4), '#e8d8b8', { flat: true, shade: 0, lw: 2 }); for (let i = 0; i < 3; i++) { cbShape(cbP.ell(-40 + i * 40, -10, 14, 16), '#d8a080', { flat: true, shade: 0, lw: 2 }); cbShape(cbP.rr(-54 + i * 40, 8, 28, 30, [12, 12, 0, 0]), '#e0403a', { flat: true, shade: 0, lw: 2 }); } ctx.restore(); } : undefined }));
  if (lt > tH) fx(() => s4Band('HERANÇA DE FAMÍLIA', inK(lt, tH, 0.25), 820, '#ffffff', '#e0403a'));
  sign('SALGADO', '= QUEM SALGAVA', lt, -1);
});

// ================================================================ 10 BISPO
// «Bispo? Bispo. Só isso.»: a bishop on the cathedral steps blesses the crowd… then shrugs
scene('bispo', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setCathedral(lt); const tS = cue(p, 'Só');
  const g = hum(540, G + 40, 0.95, P_(C5.bispo, { focus: 'bsp', eyes: lt > tS ? 'open' : 'happy', mouth: lt > tS ? 'flat' : 'smile', arms: lt > tS ? ['shrug', 'shrug'] : ['hold', [2.2 + wob(lt, 0.35, 6), -0.4]], hold: lt < tS ? (hx, hy) => { cbLine([[hx, hy + 200], [hx, hy - 260]], { w: 10, c: '#e8c14a' }); ctx.lineWidth = 10; ctx.strokeStyle = '#e8c14a'; ctx.beginPath(); ctx.arc(hx - 40, hy - 260, 40, 0, Math.PI, true); ctx.stroke(); } : undefined }));
  s5Mitre(g);
  for (const [x, i] of [[150, 0], [930, 2]]) hum(x, G + 120, 0.7, P_(C5.villager(i), { focus: 'vl' + i, eyes: 'happy', mouth: 'smile', arms: [[2.65, -2.6], 'hip'], flip: x > 540 }));
  if (lt > tS) fx(() => cbStamp('BISPO = BISPO', 540, 640, 64, clamp((lt - tS) / 0.25), '#7a2a8a', -0.08));
  sign('BISPO', lt > tS ? '= BISPO' : null, lt, cue(p, 'Bispo') - 0.2);
});
// «Mas o primeiro bispo do Brasil… foi comido.»: 1556, the wreck on the beach; the bishop sits in a big cauldron, steam,
// carrots and onions bobbing around him — a cartoon gag (nobody else on screen)
scene('bispoComido', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setWreckBeach(lt); const tP = cue(p, 'primeiro'), tB = cue(p, 'Brasil'), tC = cue(p, 'comido');
  const inPot = lt > tC - 0.15;
  if (!inPot) { const g = hum(540, G + 40, 0.92, P_(C5.bispo, { focus: 'bsp', eyes: 'wide', mouth: 'o', walk: 1.4, arms: ['swing', 'wave'] })); s5Mitre(g); s4Tag('1556', 540, 380, inK(lt, tP, 0.25)); if (lt > tB) fx(() => bigText('TERRA À VISTA!', 540, 640, 60, inK(lt, tB - 0.2, 0.2), { color: '#ffffff' })); }
  else s5Cauldron(540, 1600, 1.15, lt, { inside: () => { const g = hum(0, -160 + Math.sin(lt * 5) * 10, 0.75, P_(C5.bispo, { focus: 'bsp', eyes: 'wide', mouth: 'wavy', arms: [[2.6 + wob(lt, 0.3, 12), -0.4], [2.6 - wob(lt, 0.3, 12), -0.4]], noShadow: true })); s5Mitre(g); s5Sweat(g, lt);
    for (let i = 0; i < 4; i++) { const a = lt * 2 + i * 1.6; cbShape(cbP.rr(Math.cos(a) * 180 - 14, -360 + Math.sin(a) * 10, 28, 60, 12), i % 2 ? '#ff8a2a' : '#f2e6c8', { flat: true, shade: 0, lw: 3 }); } } });
  if (inPot) fx(() => cbStamp('FOI COMIDO', 540, 620, 66, clamp((lt - tC) / 0.25), '#e0403a', -0.1));
  sign('BISPO', '= BISPO', lt, -1);
});

// ================================================================ 11 CUNHA
// «Cunha? Tipo cunhado, churrasco no domingo?»: the brother-in-law at the barbecue waves the skewers, the family cheers
scene('cunhado', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  setQuintal(lt); const tT = cue(p, 'cunhado'), tC = cue(p, 'churrasco'), tD = cue(p, 'domingo');
  const fan = Math.sin(lt * 10);
  const g = hum(470, G, 0.92, P_(C5.cunhado, { focus: 'cnh', eyes: 'happy', mouth: talk(lt), arms: [[2.3 + fan * 0.3, -0.5], [1.6, -0.4]], jump: bob(lt, 8, 6), hold: (hx, hy) => s5Skewer(hx, hy, -0.6, 0.9), holdL: (hx, hy) => s5Skewer(hx, hy, 0.6, 0.9) }));
  hum(850, G + 20, 0.86, P_(C5.irma, { focus: 'irm', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'], flip: true, jump: lt > tD ? bob(lt, 14, 8) : 0 }));
  if (lt > tT) s4Tag('O CUNHADO', g.head[0], g.top - 10, inK(lt, tT, 0.25));
  if (lt > tC) fx(() => bigText('CHURRASCO!', 540, 640, 76, inK(lt, tC, 0.2), { color: '#ffd23f', rot: -0.04 }));
  sign('CUNHA', null, lt, cue(p, 'Cunha') - 0.2);
});
// «Nem um espetinho.»: record scratch — the grill is empty, a single sad skewer with nothing; a cricket chirps
scene('espetinho', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  setQuintal(lt); const tE = cue(p, 'espetinho');
  const g = hum(540, G, 0.95, P_(C5.cunhado, { focus: 'cnh', eyes: 'teary', mouth: 'frown', arms: ['hip', [1.4, -0.4]], hold: (hx, hy) => s5Skewer(hx, hy, -0.3, 1.0, false) }));
  if (lt > tE) fx(() => cbStamp('NEM UM ESPETINHO', 540, 640, 52, clamp((lt - tE) / 0.25), '#e0403a', -0.08));
  fx(() => bigText('…', 760, 820, 90, inK(lt, 0.1, 0.2), { color: '#ffffff' }));
  sign('CUNHA', '≠ CUNHADO', lt, -1);
});
// «Cunha era a peça de ferro que racha a lenha.»: the woodcutter hammers an iron wedge into a log — KRAK! it splits in two
scene('cunhaFerro', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setClearing(lt); const tP = cue(p, 'peça'), tR = cue(p, 'racha'), tL = cue(p, 'lenha');
  const split = clamp((lt - tR) / 0.35), swing = lt < tR ? (Math.sin(lt * 5) + 1) / 2 : 0;
  s5Log(620, 1560, 1.1, split, lt); if (split <= 0) s5Wedge(620, 1300 + swing * 6, 1.1, 0);
  const g = hum(330, G + 40, 0.92, P_(C5.lenhador, { focus: 'len', eyes: lt > tR ? 'happy' : 'open', mouth: lt > tR ? 'grin' : 'flat', brows: -0.3, arms: [[2.9 - swing * 1.4, -0.2], [2.9 - swing * 1.4, -0.3]], hold: (hx, hy) => s5Sledge(hx, hy, Math.PI - (2.9 - swing * 1.4) + 0.4, 1.0) }));
  if (lt > tP) s4Tag('CUNHA DE FERRO', 620, 1130, inK(lt, tP, 0.25));
  if (split > 0) { s3Chips(620, 1350, lt, tR, 12, '#e8c890'); fx(() => bigText('KRAK!', 540, 640, 92, inK(lt, tR, 0.15), { color: '#ffd23f', rot: 0.06 })); }
  sign('CUNHA', lt > tP ? '= CUNHA DE FERRO' : '≠ CUNHADO', lt, -1);
});

// ================================================================ 12 AMARAL
// «Amaral parece amor…»: a sunset picnic, the couple looks into each other's eyes, hearts rise
scene('amaralAmor', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setPicnic(lt); const tA = cue(p, 'amor');
  hum(370, G + 80, 0.86, P_(C5.amaralH, { focus: 'amh', eyes: 'happy', mouth: 'smile', blush: 1, arms: ['hip', [1.6, -0.5]], lean: 0.08 }));
  hum(710, G + 80, 0.86, P_(C5.amaralM, { focus: 'amw', eyes: 'happy', mouth: 'smile', blush: 1, arms: [[2.65, -2.5], [1.6, -0.5]], flip: true, lean: -0.08 }));
  s5Hearts(540, 900, lt, 6); if (lt > tA) cbHeart(540, 760, 60 + 8 * Math.sin(lt * 8), '#ff4f7a');
  sign('AMARAL', null, lt, cue(p, 'Amaral') - 0.2);
});
// «…mas pode vir de amaro. Amargo.»: she offers him a fruit from the basket; he bites — the bitterest face ever
scene('amargo', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  setPicnic(lt); const tA = cue(p, 'amaro'), tB = cue(p, 'Amargo'), bit = lt > tB - 0.15;
  hum(710, G + 80, 0.86, P_(C5.amaralM, { focus: 'amw', eyes: bit ? 'wide' : 'happy', mouth: bit ? 'o' : 'smile', arms: ['hip', bit ? [2.65, -2.5] : [1.5, -0.3]], flip: true, hold: !bit ? (hx, hy) => s5Apple(hx, hy - 10, 1.3, '#9ab83a') : undefined }));
  const g = hum(370, G + 80, 0.92, P_(C5.amaralH, { focus: 'amh', eyes: bit ? 'closed' : 'happy', mouth: bit ? 'wavy' : 'grin', tint: bit ? ['#9ab83a', 0.3] : null, brows: bit ? 0.5 : 0, arms: ['hip', bit ? [2.6, -2.4] : 'hip'], jump: bit ? Math.sin(lt * 40) * 6 : 0, hold: bit ? (hx, hy) => s5Apple(hx, hy - 10, 1.2, '#9ab83a') : undefined }));
  if (lt > tA) fx(() => s4Band('AMARO', inK(lt, tA, 0.25), 560, '#ffffff', '#6a8a2a'));
  if (bit) fx(() => cbStamp('AMARGO!', 540, 720, 76, clamp((lt - tB) / 0.25), '#6a8a2a', -0.08));
  sign('AMARAL', lt > tA ? '= AMARGO' : null, lt, -1);
});

// ================================================================ 13 XAVIER
// «Xavier, o sobrenome do Tiradentes, o maior herói do Brasil?»: Vila Rica, the hero raises the white-and-red flag, crowd cheers
scene('tiradentes', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  setVilaRica(lt); const tT = cue(p, 'Tiradentes'), tH = cue(p, 'herói');
  const g = hum(540, G, 0.95, P_(C5.tiradentes, { focus: 'tdt', eyes: 'open', mouth: lt > tH ? 'grin' : 'flat', brows: -0.2, arms: ['hip', 'up'] }));
  s5Flag(g.hand(1)[0], g.hand(1)[1] + 200, 0.9, lt, { tri: true, c: '#ffffff' });
  for (const [x, i] of [[150, 0], [930, 1]]) hum(x, G + 100, 0.72, P_(C5.villager(i), { focus: 'vx' + i, eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'], flip: x > 540, jump: lt > tH ? bob(lt, 18, 8) : 0 }));
  if (lt > tT) s4Tag('TIRADENTES', g.head[0], g.top - 20, inK(lt, tT, 0.25));
  if (lt > tH) { cbRays(540, 700, 1400, 1400, 0, 0.2); fx(() => bigText('HERÓI!', 540, 640, 80, inK(lt, tH, 0.2), { color: '#ffd23f' })); }
  sign('XAVIER', null, lt, cue(p, 'Xavier') - 0.2);
});
// «Vem do basco… e quer dizer "casa nova".»: a Basque farmer in a beret cuts the red ribbon of his brand-new farmhouse
scene('casaNova', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setBasque(lt); const tB = cue(p, 'basco'), tC = cue(p, 'casa'), cut = lt > tC;
  s5Caserio(560, 1330, 0.85, true, cut ? Math.max(0, 1 - (lt - tC) * 3) : 1);
  const g = hum(300, G + 60, 0.9, P_(C5.basque, { focus: 'bsq', eyes: 'happy', mouth: cut ? 'grin' : 'smile', arms: [cut ? 'cheer' : 'hip', cut ? 'cheer' : [1.7, -0.4]], jump: cut ? bob(lt, 16, 8) : 0, hold: !cut ? (hx, hy) => s4Scissors(hx, hy, 0.8, Math.abs(Math.sin(lt * 12)) * 0.6) : undefined }));
  s5Beret(g);
  if (lt > tB) s4Tag('BASCO: ETXE BERRI', 540, 380, inK(lt, tB, 0.25));
  if (cut) { cbConfetti('casa', 40); fx(() => s4Band('CASA NOVA', inK(lt, tC, 0.25), 560, '#ffffff', '#c4302a')); }
  sign('XAVIER', cut ? '= CASA NOVA' : null, lt, -1);
});

// ================================================================ 14 FRANCO — «E Franco, um dia, quis dizer… alemão.»
// a blond Frankish warrior by the longhouse raises his axe and shield and roars; a sign «FRANCOS = POVO GERMÂNICO»
scene('franco', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setFrankCamp(lt); const tD = cue(p, 'dia'), tA = cue(p, 'alemão');
  const roar = lt > tA - 0.1;
  const g = hum(560, G, 0.95, P_(C5.franco, { focus: 'frc', eyes: roar ? 'closed' : 'open', mouth: roar ? 'o' : 'flat', brows: -0.5, arms: [[1.2, -1.0], roar ? [2.9, 0.1] : 'hip'], jump: roar ? bob(lt, 10, 12) : 0,
    hold: roar ? (hx, hy) => svAxe(hx, hy, -0.3, 1.1) : undefined, holdL: (hx, hy) => { cbShape(cbP.ell(hx, hy, 110, 110), '#2f6fb3', { bb: [hy - 110, hy + 110], shade: 10, lw: 6 }); cbShape(cbP.ell(hx, hy, 34, 34), '#c9cdd3', { flat: true, shade: 0, lw: 4 }); } }));
  if (lt > tD) s4Tag('OS FRANCOS', 540, 380, inK(lt, tD, 0.25));
  if (roar) { fx(() => cbStamp('ALEMÃO!', 540, 640, 80, clamp((lt - tA) / 0.25), '#2b2b30', -0.08)); cbFlagDE(880, 1000, 0.5, lt); }
  sign('FRANCO', roar ? '= OS FRANCOS' : null, lt, cue(p, 'Franco') - 0.2);
});
function cbFlagDE(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbLine([[0, 0], [0, -520]], { w: 12, c: '#5a3a26' }); const f = (u) => Math.sin(lt * 5 + u * 6) * 14 * u; ['#2b2b30', '#e0302a', '#ffd23f'].forEach((c, k) => cbShape(() => { ctx.moveTo(6, -510 + k * 74 + f(0)); for (let i = 0; i <= 10; i++) ctx.lineTo(6 + i * 33, -510 + k * 74 + f(i / 10)); for (let i = 10; i >= 0; i--) ctx.lineTo(6 + i * 33, -436 + k * 74 + f(i / 10)); ctx.closePath(); }, c, { flat: true, shade: 0, lw: 4 })); ctx.restore(); }

// ================================================================ 15 MOURA
// «Moura era a estrangeira de pele escura.»: at the market by the walls, a foreign woman arrives with a basket on her head; the villagers turn to stare
scene('moura', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setWallMarket(lt); const tE = cue(p, 'estrangeira');
  const walk = clamp(lt / 1.6);
  const g = hum(lerp(860, 560, EZ.o3(walk)), G, 0.92, P_(C5.moura, { focus: 'mou', eyes: 'happy', mouth: 'smile', walk: walk < 1 ? 1.3 : 0, flip: true, arms: [[2.9, -0.4], 'swing'] }));
  ctx.save(); ctx.translate(g.head[0], g.top + 10); cbShape(cbP.smooth([[-90, 0], [90, 0], [70, -70], [-70, -70]]), '#c8a46a', { bb: [-70, 0], shade: 6, lw: 5 }); for (let i = 0; i < 4; i++) cbShape(cbP.ell(-50 + i * 34, -78, 22, 22), ['#ff8a2a', '#e0403a', '#ffd23f', '#9be37a'][i], { flat: true, shade: 0, lw: 3 }); ctx.restore();
  [[150, 0], [300, 1], [980, 2]].forEach(([x, i], k) => hum(x, G + 60, 0.72, P_(C5.villager(i), { focus: 'mv' + k, eyes: lt > tE ? 'wide' : 'open', mouth: lt > tE ? 'o' : 'flat', look: x < 540 ? 1 : -1, arms: [lt > tE && k === 1 ? 'point' : 'hip', 'down'], flip: x > 540 })));
  if (lt > tE) s4Tag('A ESTRANGEIRA', g.head[0], g.top - 110, inK(lt, tE, 0.25));
  sign('MOURA', lt > tE ? '= A ESTRANGEIRA' : null, lt, cue(p, 'Moura') - 0.2);
});
// «Era assim que os portugueses chamavam os árabes.»: in a Moorish court, a Portuguese knight points «MOUROS!»; two Arab scholars wave hello
scene('arabes', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  setMoorish(lt); const tP = cue(p, 'portugueses'), tA = cue(p, 'árabes');
  hum(220, G + 40, 0.88, P_(C5.guard(0), { focus: 'pt', eyes: 'open', mouth: lt > tP ? talk(lt) : 'flat', arms: ['hip', lt > tP ? 'point' : 'hold'], hold: lt < tP ? (hx, hy) => s5Spear(hx, hy, 0.05, 0.8) : undefined }));
  hum(640, G + 40, 0.86, P_(C5.arab(0), { focus: 'ar0', eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], flip: true }));
  hum(880, G + 40, 0.86, P_(C5.arab(1), { focus: 'ar1', eyes: 'happy', mouth: 'smile', arms: ['hip', 'wave'], flip: true, hold: (hx, hy) => { cbShape(cbP.rr(hx - 50, hy - 70, 100, 80, 6), '#2f6fb3', { flat: true, shade: 0, lw: 4 }); } }));
  if (lt > tP) say('MOUROS!', lt, tP, { x: 300, y: 600, tx: 240, ty: G - 760, size: 60 });
  if (lt > tA) fx(() => s4Band('ÁRABES = MOUROS', inK(lt, tA, 0.25), 520, '#ffffff', '#2f8a8a'));
  sign('MOURA', '= A ESTRANGEIRA', lt, -1);
});

// ================================================================ 16 MACEDO
// «Macedo era o pomar de maçã.»: in the blooming orchard, a girl shakes a branch and catches falling apples in her apron
scene('pomar', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setOrchard(lt); const tP = cue(p, 'pomar'), tM = cue(p, 'maçã');
  s5AppleTree(540, 1280, 1.15, lt);
  const shakeA = Math.sin(lt * 16) * (lt < tM ? 1 : 0);
  const g = hum(540, G + 40, 0.9, P_(C5.macedo, { focus: 'mac', eyes: 'happy', mouth: 'grin', arms: [[2.8 + shakeA * 0.08, -0.2], [2.8 - shakeA * 0.08, -0.2]] }));
  if (lt > tP - 0.2) for (let i = 0; i < 6; i++) { const u = mod((lt - tP) * 1.3 + i / 6, 1); s5Apple(380 + i * 60, 600 + u * 900, 1.3); }
  if (lt > tM) fx(() => s4Band('POMAR DE MAÇÃ', inK(lt, tM, 0.25), 560, '#ffffff', '#e0403a'));
  sign('MACEDO', lt > tP ? '= POMAR DE MAÇÃ' : null, lt, cue(p, 'Macedo') - 0.2);
});
// «Então a Anitta, Larissa de Macedo, era a menina do pomar.»: the orchard turns into a stage — a pop singer in sparkles
// sings into an apple-microphone, lights sweep, apples bounce to the beat
scene('anitta', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  const tL = cue(p, 'Larissa'), tM = cue(p, 'menina'), st = clamp((lt - 0.1) / 0.5);
  setOrchard(lt, st);
  const dance = Math.sin(lt * 8);
  const g = hum(540, G + 40, 0.95, P_(C5.popstar, { focus: 'pop', eyes: 'happy', mouth: talk(lt), arms: [[2.6 + dance * 0.3, -0.4], [2.5, -2.4]], lean: dance * 0.06, jump: bob(lt, 14, 8), hold: (hx, hy) => s5Apple(hx, hy - 10, 1.1) }));
  for (let i = 0; i < 6; i++) cbSparkle(g.head[0] + Math.cos(lt * 2 + i) * 220, g.head[1] + Math.sin(lt * 3 + i) * 200, 16);
  if (lt > tL) s4Tag('LARISSA DE MACEDO', 540, 380, inK(lt, tL, 0.25));
  if (lt > tM) fx(() => bigText('A MENINA DO POMAR', 540, 640, 60, inK(lt, tM, 0.2), { color: '#ffd23f', rot: -0.04 }));
  fx(() => bigText('♪ ♫', 860, 820, 70, inK(lt, 0.3, 0.2), { color: '#ffffff', rot: 0.1 }));
  sign('MACEDO', '= POMAR DE MAÇÃ', lt, -1);
});

// ================================================================ 17 PIRES, SIMÕES, PERES, ANTUNES, ESTEVES
// «Pires, Simões, Peres, Antunes, Esteves?»: five people queue at the notary's desk; each name pops on a card as it is said
const PNAMES = [['Pires', 'PIRES', 'PEDRO'], ['Simões', 'SIMÕES', 'SIMÃO'], ['Peres', 'PERES', 'PEDRO'], ['Antunes', 'ANTUNES', 'ANTÔNIO'], ['Esteves', 'ESTEVES', 'ESTÊVÃO']];
scene('cincoNomes', { z1: 0.86, z2: 1.1, ty: 920 }, (p, lt) => {
  setCartorio(lt);
  PNAMES.forEach(([w, N], i) => { const t = cue(p, w), on = lt > t - 0.1, x = 130 + i * 205;
    const g = hum(x, G + (i % 2) * 30, 0.74, P_(C5.son(i), { focus: 'pn' + i, eyes: on ? 'happy' : 'open', mouth: on ? 'grin' : 'smile', arms: [on ? 'up' : 'hip', 'hip'], jump: on && lt < t + 0.4 ? -30 * Math.sin((lt - t) * 8) : 0 }));
    if (on) labelW(N, x, g.top - 50, 40, inK(lt, t - 0.1, 0.2), ['#ffd23f', '#5bc0ff', '#ff9fb5', '#9be37a', '#ffb02e'][i]); });
  sign('PIRES…', null, lt, -0.1);
});
// «Filho do Pedro. Filho do Simão. Pedro de novo. Filho do Antônio. Filho do Estêvão.»: each father pops in behind
// his son with a hand on his shoulder, card «= FILHO DO X»; «Pedro de novo» — the same Pedro shows up twice and shrugs
scene('filhos', { z1: 0.86, z2: 1.1, ty: 940 }, (p, lt) => {
  setCartorio(lt);
  const cues = [cue(p, 'Pedro'), cue(p, 'Simão'), cue(p, 'novo') - 0.3, cue(p, 'Antônio'), cue(p, 'Estêvão')];
  PNAMES.forEach(([w, N, F], i) => { const t = cues[i], on = lt > t - 0.15, x = 130 + i * 205;
    if (on) { const k = popK(lt, t - 0.15); ctx.save(); ctx.translate(x + 40, G - 30); ctx.scale(k, k); hum(0, 0, 0.8, P_(C5.dad(i === 2 ? 0 : i), { focus: 'pd' + i, eyes: 'happy', mouth: i === 2 ? 'o' : 'grin', arms: [i === 2 ? 'shrug' : 'wave', 'hip'] })); ctx.restore(); s4Poof(x + 40, G - 400, lt, t - 0.15, 160); }
    const g = hum(x, G + 40, 0.68, P_(C5.son(i), { focus: 'pn' + i, eyes: on ? 'happy' : 'open', mouth: on ? 'grin' : 'smile', arms: ['hip', 'hip'] }));
    labelW(N, x, 520 + (i % 2) * 70, 34, 1, ['#ffd23f', '#5bc0ff', '#ff9fb5', '#9be37a', '#ffb02e'][i]);
    if (on) labelW(i === 2 ? 'PEDRO DE NOVO!' : '= ' + F, x, 680 + (i % 2) * 70, 28, inK(lt, t, 0.2), '#ffffff', '#c4302a'); });
  sign('PIRES…', '= FILHO DE…', lt, -1);
});
// «Sua família simplesmente ficou sem nome.»: the notary stamps the register — the name box stays empty; he shrugs, «?»
scene('semNome', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  setCartorio(lt); const tS = cue(p, 'simplesmente'), tN = cue(p, 'sem');
  s5Desk(1460, 760);
  ctx.save(); ctx.translate(540, 1100); cbShape(cbP.rr(-260, -80, 520, 160, 10), '#f6ecd0', { flat: true, shade: 0, lw: 5 }); cbText('SOBRENOME:', -100, -10, 38, { color: '#5a3a26', stroke: 0 }); cbShape(cbP.rr(30, -46, 200, 60, 6), '#ffffff', { flat: true, shade: 0, lw: 4 }); if (lt > tN) cbText('???', 130, 0, 44, { color: '#c4302a', stroke: 0 }); ctx.restore();
  const st = lt > tS ? Math.max(0, Math.sin((lt - tS) * 9)) : 0;
  const g = hum(540, 1180, 0.8, P_(C5.scribe, { focus: 'scr', eyes: lt > tN ? 'open' : 'closed', mouth: lt > tN ? 'flat' : 'smile', arms: lt > tN + 0.4 ? ['shrug', 'shrug'] : ['hip', [2.2 - st * 0.9, -0.6]], hold: lt < tN + 0.4 ? (hx, hy) => { cbShape(cbP.rr(hx - 30, hy - 10, 60, 70, 10), '#7a4a2a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(hx - 44, hy + 50, 88, 26, 6), '#c4302a', { flat: true, shade: 0, lw: 4 }); } : undefined }));
  if (lt > tN) fx(() => { rpBigQ(540, 600, 160 * inK(lt, tN, 0.25), lt); });
  sign('PIRES…', '= FILHO DE…', lt, -1);
});

// ================================================================ FECHO
// «Se o seu sobrenome não apareceu, tem outras partes no perfil.»: in the hall of names, the host runs along the wall
// pointing at plaques; arrows to «PARTE 1, 2, 3, 4»
scene('outrasPartes', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setNameHall(lt); const tO = cue(p, 'outras'), tP = cue(p, 'perfil');
  const x = lerp(260, 780, EZ.io(clamp(lt / 2.6)));
  const g = hum(x, G + 40, 0.92, P_(C5.host, { focus: 'hst', eyes: 'happy', mouth: talk(lt), walk: lt < 2.6 ? 1.2 : 0, arms: ['point', 'swing'] }));
  if (lt > tO) ['PARTE 1', 'PARTE 2', 'PARTE 3', 'PARTE 4'].forEach((s, i) => labelW(s, 200 + (i % 2) * 680, 620 + Math.floor(i / 2) * 140, 40, inK(lt, tO + i * 0.15, 0.2), ['#ffd23f', '#5bc0ff', '#ff9fb5', '#9be37a'][i]));
  if (lt > tP) fx(() => bigText('NO PERFIL!', 540, 1000, 70, inK(lt, tP, 0.2), { color: '#ffffff', rot: -0.04 }));
});
// «Ainda não achou? Então me diz… qual é o seu?»: the host holds up a blank plaque and a pen, points at us, a big «?»
scene('pergunta', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  setNameHall(lt); const tE = cue(p, 'Então'), tQ = cue(p, 'qual');
  const g = hum(540, G + 40, 0.98, P_(C5.host, { focus: 'hst', eyes: lt > tE ? 'happy' : 'open', mouth: talk(lt), arms: [lt > tE ? 'point' : 'shrug', 'hold'], lean: lt > tE ? -0.05 : 0, hold: (hx, hy) => { ctx.save(); ctx.translate(hx - 90, hy - 40); cbShape(cbP.rr(-150, -70, 300, 140, 14), '#8a5a36', { bb: [-70, 70], shade: 8, lw: 5 }); cbShape(cbP.rr(-136, -56, 272, 112, 10), '#a8743f', { flat: true, shade: 0, lw: 3 }); cbText(lt > tQ ? '???' : '…', 0, 18, 56, { color: '#ffe8b0', stroke: 0 }); ctx.restore(); } }));
  if (lt > tQ) { fx(() => rpBigQ(540, 640, 200 * inK(lt, tQ, 0.25), lt)); sparkRing(g.head[0], g.head[1], 180, 8, 18); }
  fx(() => labelW('COMENTA AQUI!', 540, 1000, 44, inK(lt, tQ + 0.2, 0.25), '#ffd23f'));
});
