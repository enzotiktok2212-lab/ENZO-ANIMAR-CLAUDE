// Shots 15–31 (23.2 – 55.6 s): bills, emptiness, teaser, bus, pacing, repeated song in the rain
const BH = CAST.biaHome;
function appIcon(col, letter) { return () => { }; }
function notif(t, t0, y, app, title, body, col, letter, out = 99) {
  popCard(t, t0, 540, y, () => { notifCard(app, title, body, col, letter); }, out, 'ping');
}
function trail(c, xs, o, t) { xs.forEach((x, i) => person(c, Object.assign({}, o, { x, ghost: 1, alpha: 0.12 + i * 0.08, bloom: 0.5 }))); }
function buildShots2() {
  // 15 — Porque lá fora a realidade é imprevisível (home desk, rubbing her eyes)
  shot(23.2, { set: 'homedesk', cam: [[430, 1090, 1.45], [470, 1080, 1.7]], tr: 'whip',
    d: (t) => { setHomeDesk(t); person(BH, { x: 300, y: 1352, scale: 600, f: 1, mode: 'hip', pose: poseAt([[0, PS.sitType], [0.5, PS.sitRub], [1.6, PS.sitRub], [2.2, PS.sitType]], t), t, eyes: t > 0.4 && t < 1.8 ? 'closed' : undefined, mouth: 'sad', noPhones: 1 }); } });
  // 16 — o chefe (flinch + notification)
  shot(25.7, { set: 'homedesk', cam: [[470, 1040, 2.0], [480, 1030, 2.15]], tr: 'cut', punch: 1.6,
    d: (t) => { setHomeDesk(t); person(BH, { x: 300, y: 1352, scale: 600, f: 1, mode: 'hip', pose: poseAt([[0, PS.sitType], [0.15, P(Object.assign({}, PS.sitType, { lean: -0.1, head: -0.15 }))], [0.9, PS.sitType]], t, ), t, browUp: -4, mouth: 'sad', noPhones: 1 }); },
    ui: (t) => notif(t, 0.04, 640, 'WhatsApp', 'Chefe', 'Amanhã você entra às 7h. Sem atraso.', '#2fbf71', 'C') });
  // 17 — o boleto
  shot(26.92, { set: 'homedesk', cam: [[480, 1030, 2.15], [490, 1020, 2.3]], tr: 'cut', punch: 1.3,
    d: (t) => { setHomeDesk(t); person(BH, { x: 300, y: 1352, scale: 600, f: 1, mode: 'hip', pose: poseAt([[0, PS.sitType], [0.3, PS.sitChin]], t), t, mouth: 'sad', noPhones: 1 }); },
    ui: (t) => { notif(9, -99, 640, 'WhatsApp', 'Chefe', 'Amanhã você entra às 7h. Sem atraso.', '#2fbf71', 'C'); notif(t, 0.04, 820, 'Banco', 'Fatura do cartão vence hoje', 'Valor: R$ 892,40', '#8a4dff', '$'); } });
  // 18 — o aluguel que subiu de novo (head on the desk)
  shot(27.86, { set: 'homedesk', cam: [[470, 1060, 2.3], [450, 1100, 2.5]], tr: 'cut', punch: 1.4,
    d: (t) => { setHomeDesk(t); person(BH, { x: 300, y: 1352, scale: 600, f: 1, mode: 'hip', pose: poseAt([[0, PS.sitChin], [0.6, PS.sitChin], [1.1, PS.sitHeadDesk]], t), t, eyes: t > 1 ? 'closed' : undefined, mouth: 'sad', noPhones: 1 }); },
    ui: (t) => { notif(9, -99, 640, 'WhatsApp', 'Chefe', 'Amanhã você entra às 7h. Sem atraso.', '#2fbf71', 'C'); notif(9, -99, 820, 'Banco', 'Fatura do cartão vence hoje', 'Valor: R$ 892,40', '#8a4dff', '$'); notif(t, 0.04, 1000, 'Proprietário', 'Aluguel no mês que vem:', 'R$ 1.450 (era R$ 1.200)', '#e8604a', 'A'); } });
  // 19 — ou simplesmente não preenche (empty room, she sits on the edge of the bed, pull out)
  shot(29.52, { set: 'bedroom', cam: [[600, 1180, 1.6], [600, 1150, 1.12]], tr: 'dip', trDur: 0.4, e: eo,
    d: (t) => { setBedroom(t, { lampOn: 0 }); rect(-400, -400, 2000, 2600, 'rgba(8,4,20,0.25)'); person(BH, { x: 700, y: 1318, scale: 600, f: -1, mode: 'hip', pose: poseAt([[0, PS.sitChair], [1.2, PS.sitSlump]], t), t, mouth: 'sad', noPhones: 1 }); } });
  // 20 — E o que essas pessoas mais sentem falta… (extreme close, headphones pulse)
  shot(31.86, { set: 'bedroom', cam: [[650, 830, 2.7], [640, 850, 3.1]], tr: 'zoom',
    d: (t) => { setBedroom(t, { lampOn: 0 }); rect(-400, -400, 2000, 2600, 'rgba(8,4,20,0.3)'); person(BH, { x: 700, y: 1318, scale: 600, f: -1, mode: 'hip', pose: poseAt([[0, PS.sitSlump], [1.4, P(Object.assign({}, PS.sitChair, { head: -0.15 }))]], t), t, music: 1 }); glowAt(650, 860, 260, '#a07cff', 0.2 + 0.15 * Math.sin(t * 5)); motes(t, 500, 700, 300, 400, 20, 31, '#d9c4ff', 0.8, 60); } });
  // 21 — não é o que você imagina (teaser: glowing silhouette in the window reflection)
  shot(34.0, { set: 'bedroom', cam: [[430, 860, 1.4], [380, 760, 1.75]], tr: 'fade',
    d: (t) => { setBedroom(t, { lampOn: 0, noLamp: 0 }); rect(-400, -400, 2000, 2600, 'rgba(8,4,20,0.2)');
      const a = eo(inv(0.4, 1.4, t)) * (0.6 + 0.2 * Math.sin(t * 6)); ctx.save(); rr(120, 360, 460, 640, 6); ctx.clip(); person(BH, { x: 330, y: 1010, scale: 520, f: 1, pose: PS.armsOpen, t, ghost: 1, alpha: a, mouth: 'smile' }); ctx.restore();
      person(BH, { x: 700, y: 1520, scale: 640, f: -1, pose: poseAt([[0, PS.standRelax], [0.6, P({ head: -0.1, sN: 0.2, eN: 0.6 })]], t), t, music: 1 }); } });
  // 22 — Elas conseguem passar uma viagem inteira (crowded bus, sway)
  shot(36.04, { set: 'bus', cam: [[560, 1150, 1.2], [600, 1120, 1.38], [0, 0, 0, 0]].slice(0, 2), tr: 'whip',
    d: (t) => { setBusInside(t); const sw = Math.sin(t * 2.6) * 0.04;
      person(CAST.leo, { x: 220, y: 1560, scale: 640, f: 1, pose: P({ sN: 2.9, eN: 0.25, sF: 0.1, eF: 0.4, lean: sw }), t });
      person(B, { x: 640, y: 1380, scale: 600, f: -1, mode: 'hip', pose: P(Object.assign({}, PS.sitWindow, { lean: -0.05 + sw * 0.5 })), t, music: 1 });
      person(CAST.lara, { x: 960, y: 1580, scale: 660, f: -1, pose: P({ sN: 2.85, eN: 0.3, sF: 0.3, eF: 1.7, lean: -sw, head: 0.3 }), t, phone: { hand: 'far' } }); } });
  // 23 — de ônibus olhando pela janela (exterior, the bus drives past, her face in a window)
  shot(38.46, { set: 'street', cam: [[300, 1250, 1.35], [700, 1220, 1.6]], tr: 'fade',
    d: (t) => { setStreetDusk(t); const bx = lerp(180, 760, t / 2.2); drawBus(bx, 1500, t, { i: 2, draw: (x, y) => { person(B, { x: x + 20, y: y + 200, scale: 400, f: -1, mode: 'hip', pose: PS.sitWindow, t, music: 1 }); } }); } });
  // 24 — imaginando uma vida (close window, imagined beach & ghost couple walking)
  shot(40.66, { set: 'bus', cam: [[420, 860, 1.9], [400, 840, 2.15]], tr: 'zoom',
    d: (t) => { setBusInside(t, { speed: 200 }); ctx.save(); rr(-260 + 520, 520, 470, 520, 6); ctx.clip(); rect(260, 520, 470, 520, 'rgba(20,10,40,0.45)'); dreamBeach(260, 520, 470, 520, t, eo(t / 0.6)); person(B, { x: 420 + t * 30, y: 980, scale: 260, f: 1, pose: walkPose(t * 6, 0.6), t, ghost: 1 }); person(CAST.leo, { x: 500 + t * 30, y: 980, scale: 280, f: 1, pose: walkPose(t * 6 + 0.3, 0.6), t, ghost: 1 }); ctx.restore();
      person(B, { x: 640, y: 1380, scale: 600, f: -1, mode: 'hip', pose: PS.sitWindow, t, music: 1, mouth: 'smile' }); } });
  // 25 — nada a ver com a delas (the imagined couple dances under the moon)
  shot(42.14, { set: 'bus', cam: [[490, 800, 2.6], [495, 790, 3.0]], tr: 'glow',
    d: (t) => { setBusInside(t, { speed: 150 }); ctx.save(); rr(260, 520, 470, 520, 6); ctx.clip(); rect(260, 520, 470, 520, 'rgba(20,10,40,0.55)'); dreamBeach(260, 520, 470, 520, t, 1); const sp = t * 2.4;
      person(B, { x: 470 + Math.sin(sp) * 20, y: 990, scale: 300, f: 1, pose: mixPose(PS.dance1, PS.armsOpen, 0.5 + 0.5 * Math.sin(sp)), t, ghost: 1 }); person(CAST.leo, { x: 545 - Math.sin(sp) * 20, y: 990, scale: 320, f: -1, pose: P({ sN: 1.3, eN: 0.6, sF: 0.9, eF: 0.9 }), t, ghost: 1 }); hearts(t, 510, 800, 4); ctx.restore(); } });
  // 26 — Algumas andam de um lado pro outro no quarto… (pacing with afterimages, 01:30)
  shot(43.84, { set: 'bedroom', cam: [[560, 1180, 1.12], [560, 1160, 1.22]], tr: 'whip', dir: -1,
    d: (t) => { setBedroom(t, { lampOn: 1, clock: '01:30' }); const per = 1.4; const ph = (t % (2 * per)) / per; const fwd = ph < 1; const x = fwd ? lerp(240, 860, ease(ph)) : lerp(860, 240, ease(ph - 1));
      const xs = [1, 2, 3].map((i) => { const pp = ((t - i * 0.12 + 10) % (2 * per)) / per; return pp < 1 ? lerp(240, 860, ease(pp)) : lerp(860, 240, ease(pp - 1)); }).reverse();
      trail(BH, xs, { y: 1640, scale: 640, f: fwd ? 1 : -1, pose: walkPose(t * 8, 0.8), t }, t);
      darkPool(x, 1640, 150, 18, 0.5); person(BH, { x, y: 1640, scale: 640, f: fwd ? 1 : -1, pose: mixPose(walkPose(t * 8, 0.8), P({ sN: 0.3, eN: 2.3 }), 0.25), t, music: 1 }); } });
  // 27 — por horas (clock time-lapse, the moon crosses the window)
  shot(46.58, { set: 'bedroom', cam: [[120, 1130, 2.6], [110, 1150, 2.9]], tr: 'zoom',
    d: (t) => { const m = 90 + Math.floor(eo(t / 1.0) * 137); const hh = String(Math.floor(m / 60)).padStart(2, '0'), mm = String(m % 60).padStart(2, '0'); setBedroom(t, { lampOn: 1, clock: hh + ':' + mm });
      const x = lerp(860, 240, (t * 1.6) % 1); person(BH, { x, y: 1640, scale: 640, f: -1, pose: walkPose(t * 8, 0.8), t, ghost: 1, alpha: 0.5 }); }, ui: (t) => { if (CUEREC) for (let i = 0; i < 8; i++) cue('tick', i * 0.12); } });
  // 28 — Repetem a mesma música (rain street, walking with the phone)
  shot(47.66, { set: 'rain', cam: [[420, 1150, 1.25], [560, 1130, 1.35]], tr: 'whip',
    d: (t) => { setRainStreet(t); const x = lerp(260, 620, t / 1.4); person(B, { x, y: 1560, scale: 640, f: 1, pose: mixPose(walkPose(t * 7, 0.6), PS.phoneLook, 0.55), t, music: 1, phone: {} }); rain(t, 200, 0.35); } });
  // 29 — dez, vinte, trinta vezes… (player with the repeat counter)
  shot(49.06, { set: 'rain', cam: [[640, 1020, 2.4], [650, 1000, 2.6]], tr: 'fade',
    d: (t) => { setRainStreet(t); person(B, { x: 640, y: 1560, scale: 640, f: 1, pose: PS.phoneLook, t, music: 1, phone: {} }); rain(t, 220, 0.4); },
    ui: (t) => { const n = t < 0.78 ? 10 : t < 1.48 ? 20 : 30; popCard(t, 0.02, 540, 1150, () => { ctx.scale(0.95, 0.95); playerCard(t, 'Nossa música', n); const kk = Math.min(...[0.06, 0.78, 1.48].map((q) => Math.abs(t - q))); if (kk < 0.15) { ctx.globalCompositeOperation = 'lighter'; circ(205, 86, 70 * (1 - kk / 0.15), 'rgba(200,170,255,0.4)'); } }); if (CUEREC) [0.06, 0.78, 1.48].forEach((q) => cue('click', q)); } });
  // 30 — porque cada vez que ela recomeça (stops under the streetlight, replay, ghost couple appears)
  shot(51.56, { set: 'rain', cam: [[620, 1150, 1.4], [660, 1120, 1.55]], tr: 'fade',
    d: (t) => { setRainStreet(t); const a = eo(inv(0.5, 1.2, t)); dreamStage(850, 1560, 260, a, t);
      person(B, { x: 850, y: 1560, scale: 520, f: -1, pose: mixPose(PS.dance1, PS.armsOpen, 0.5 + 0.5 * Math.sin(t * 2)), t, ghost: 1, alpha: a }); person(CAST.leo, { x: 940, y: 1560, scale: 560, f: -1, pose: P({ sN: 1.2, eN: 0.5, sF: 0.8, eF: 0.8 }), t, ghost: 1, alpha: a });
      person(B, { x: 470, y: 1560, scale: 640, f: 1, pose: poseAt([[0, PS.phoneLook], [0.3, P(Object.assign({}, PS.phoneLook, { eN: 1.55 }))], [0.5, PS.phoneLook], [1.0, P({ sN: 0.3, eN: 1.6, sF: 0.1, eF: 0.4, head: -0.05 })]], t), t, music: 1, phone: {}, mouth: t > 1 ? 'smile' : 'neutral' }); rain(t, 200, 0.35); burst(0.32, t, 560, 1140, 12, '#d9c4ff', 90); } });
  // 31 — dá pra mudar o que acontece na cena (rewind, then he kneels with a ring)
  shot(53.52, { set: 'rain', cam: [[800, 1250, 1.9], [810, 1240, 2.1]], tr: 'glow',
    d: (t) => { setRainStreet(t); dreamStage(850, 1560, 260, 1, t); const rw = t < 0.8;
      person(B, { x: rw ? 850 + t * 60 : 830, y: 1560, scale: 520, f: 1, pose: rw ? PS.armsOpen : poseAt([[0.8, PS.stand], [1.3, P({ sN: 0.9, eN: 2.2, sF: 0.8, eF: 2.3, head: 0.2 })]], t), t, ghost: 1, mouth: 'smile' });
      person(CAST.leo, { x: rw ? 940 + t * 80 : 990, y: 1560, scale: 560, f: -1, pose: rw ? PS.stand : poseAt([[0.8, PS.stand], [1.3, PS.kneel]], t), t, ghost: 1 });
      if (!rw) { const k = eo(inv(1.2, 1.5, t)); if (k > 0) { glowAt(930, 1290, 80 * k, '#ffffff', 0.9); sparkle(930, 1290, 30 * k, k); } burst(1.3, t, 930, 1290, 16, '#fff2c8', 120); }
      rain(t, 160, 0.3); },
    ui: (t) => { if (t < 0.8) { ctx.save(); ctx.globalAlpha = 0.85 * Math.sin(t / 0.8 * PI); ctx.fillStyle = '#fff'; poly([600, 700, 540, 740, 600, 780], '#fff'); poly([540, 700, 480, 740, 540, 780], '#fff'); ctx.restore(); if (CUEREC) cue('rewind', 0); } } });
}
