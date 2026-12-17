// Shots 32–48 (55.6 – 88.6 s): closure chat, affection, trapped, bar, headphones off, mirror
function orbitBubble(x, y, r, t, kind, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = 'rgba(60,30,120,0.55)'; ctx.fill(); ctx.clip();
  if (kind === 0) { dreamStage(x, y + r * 0.6, r, 1, t); person(B, { x, y: y + r * 0.6, scale: r * 1.1, f: 1, pose: mixPose(PS.sing, PS.armsOpen, 0.5 + 0.5 * Math.sin(t * 3)), t, ghost: 1 }); }
  else if (kind === 1) { dreamBeach(x - r, y - r, 2 * r, 2 * r, t, 1); person(B, { x: x - r * 0.15, y: y + r * 0.6, scale: r * 0.9, f: 1, pose: PS.armsOpen, t, ghost: 1 }); person(CAST.leo, { x: x + r * 0.2, y: y + r * 0.6, scale: r * 0.95, f: -1, pose: P({ sN: 1.2, eN: 0.5 }), t, ghost: 1 }); }
  else { hearts(t, x, y + r * 0.5, 4, kind); person(CAST.leo, { x, y: y + r * 0.62, scale: r * 0.95, f: -1, pose: PS.kneel, t, ghost: 1 }); }
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(210,190,255,${0.7 * a})`; ctx.lineWidth = 6; ctx.shadowColor = '#b48cff'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore();
}
function friends(t, look = 0) {
  const lk = (base) => (look ? P(Object.assign({}, base, { head: 0.1 })) : base);
  const cheer = 0.5 + 0.5 * Math.sin(t * 5);
  person(CAST.caio, { x: 160, y: 1700, scale: 660, f: 1, pose: lk(mixPose(PS.toast, PS.laugh, look ? 0 : cheer)), t, glass: { c: '#f2b632' }, mouth: look ? 'neutral' : 'smile' });
  person(CAST.lara, { x: 420, y: 1700, scale: 640, f: -1, pose: lk(mixPose(PS.laugh, PS.toast, look ? 0 : cheer)), t, glass: { c: '#e86a8a' }, mouth: look ? 'neutral' : 'open' });
  person(CAST.nina, { x: 620, y: 1700, scale: 630, f: -1, pose: lk(PS.toast), t, glass: { c: '#f2b632' }, mouth: look ? 'neutral' : 'smile' });
}
function buildShots3() {
  // 32 — Pra algumas, é o jeito de viver (balcony, leaning on the railing with the phone, wind)
  shot(55.64, { set: 'balcony', cam: [[470, 1080, 1.3], [500, 1050, 1.5]], tr: 'whip',
    d: (t) => { setBalcony(t); person(BH, { x: 430, y: 1520, scale: 700, f: 1, pose: poseAt([[0, P({ lean: 0.18, sN: 1.0, eN: 0.6, sF: 0.9, eF: 0.7, head: 0.1 })], [1.0, P({ lean: 0.15, sN: 0.4, eN: 1.8, sF: 0.9, eF: 0.7, head: 0.35 })]], t), t, phone: {}, hairWind: 0.15, mouth: 'sad' }); motes(t, 0, 600, 1080, 900, 20, 41, '#ffd28a', 0.4, 20); } });
  // 33 — o final que nunca tiveram (chat: the reply only exists in her head)
  shot(57.7, { set: 'balcony', cam: [[560, 900, 2.4], [560, 890, 2.6]], tr: 'zoom',
    d: (t) => { setBalcony(t); person(BH, { x: 430, y: 1520, scale: 700, f: 1, pose: P({ lean: 0.15, sN: 0.4, eN: 1.8, sF: 0.9, eF: 0.7, head: 0.35 }), t, phone: {}, hairWind: 0.15, mouth: t > 0.9 && t < 1.5 ? 'smile' : 'sad' }); },
    ui: (t) => { popCard(t, 0.0, 540, 1120, () => { ctx.scale(0.92, 0.92); const fade = 1 - eo(inv(1.35, 1.7, t));
      chatCard(t, { status: t > 1.45 ? 'visto por último há 2 anos' : 'online', typing: t < 0.55 ? 0.15 : 0, list: [{ t: -1, me: 1, txt: 'Por que você foi embora?' }, { t: 0.6, ghost: 1, txt: fade > 0.05 ? 'Me desculpa. Eu devia\nter ficado.' : '' }].filter((m) => m.txt) }); }); } });
  // 34 — Pra outras, é o carinho… (alone on the sofa, a glowing figure sits beside her)
  shot(59.52, { set: 'living', cam: [[540, 1160, 1.3], [540, 1130, 1.48]], tr: 'fade',
    d: (t) => { setLiving(t); const a = eo(inv(0.6, 1.5, t)); person(CAST.leo, { x: 650, y: 1290, scale: 620, f: -1, mode: 'hip', pose: PS.sitChair, t, ghost: 1, alpha: a }); dissolve(1 - a, 560, 900, 200, 400, 30, 3);
      person(BH, { x: 430, y: 1290, scale: 600, f: 1, mode: 'hip', pose: poseAt([[0, PS.sitHug], [1.2, P(Object.assign({}, PS.sitHug, { head: -0.05 }))]], t), t, mouth: 'sad', noPhones: 1 }); } });
  // 35 — e a intimidade… que faltaram na vida real (the figure hugs her, she leans in)
  shot(61.5, { set: 'living', cam: [[520, 960, 2.1], [530, 950, 2.4]], tr: 'glow',
    d: (t) => { setLiving(t); const lean = eo(inv(0.2, 1.0, t));
      person(BH, { x: 450, y: 1290, scale: 600, f: 1, mode: 'hip', pose: P(Object.assign({}, PS.sitHug, { lean: 0.1 + 0.15 * lean, head: 0.25 * lean })), t, eyes: lean > 0.5 ? 'closed' : undefined, mouth: 'smile', noPhones: 1 });
      person(CAST.leo, { x: 640, y: 1290, scale: 620, f: -1, mode: 'hip', alpha: 0.85, pose: P({ hN: 1.5, kN: 1.45, hF: 1.42, kF: 1.35, sN: lerp(0.5, 1.55, lean), eN: lerp(0.9, 0.5, lean), sF: 0.9, eF: 1.0, lean: 0.12 * lean, head: 0.2 }), t, ghost: 1 });
      hearts(t, 520, 820, 4, 9); motes(t, 300, 700, 500, 500, 24, 43); } });
  // 36 — E com o tempo, elas ficam tão presas (floating in the dream space, scenes orbit her)
  shot(64.22, { set: 'dream', cam: [[540, 1060, 1.15], [540, 1040, 1.3, 0.04]], tr: 'glow',
    d: (t) => { setDream(t); for (let i = 0; i < 5; i++) { const an = t * 0.9 + i * TAU / 5; orbitBubble(540 + Math.cos(an) * 360, 1060 + Math.sin(an) * 520, 120 + 20 * (i % 2), t, i % 3, eo(t / 0.5)); }
      person(BH, { x: 540, y: 1060 + Math.sin(t * 2) * 14, scale: 560, f: 1, mode: 'hip', pose: P(Object.assign({}, PS.sitHug, { head: -0.15 })), t, music: 1, eyes: 'closed', mouth: 'smile' }); motes(t, 0, 300, 1080, 1500, 50, 45); } });
  // 37 — nessas vidas imaginárias… (a glowing sphere closes around her)
  shot(66.06, { set: 'dream', cam: [[540, 1040, 1.6], [540, 1040, 1.05]], tr: 'fade', e: eo,
    d: (t) => { setDream(t); const r = lerp(900, 380, eo(t / 1.6)); for (let i = 0; i < 6; i++) { const an = t * 1.3 + i * TAU / 6; orbitBubble(540 + Math.cos(an) * (r + 160), 1040 + Math.sin(an) * (r + 160), 90, t, i % 3, 0.8); }
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rg(540, 1040, r * 0.6, r, [[0, 'rgba(150,110,255,0)'], [1, 'rgba(190,150,255,0.35)']]); ctx.beginPath(); ctx.arc(540, 1040, r, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(220,200,255,0.8)'; ctx.lineWidth = 8; ctx.shadowColor = '#b48cff'; ctx.shadowBlur = 40; ctx.stroke(); ctx.restore();
      person(BH, { x: 540, y: 1060, scale: 520, f: 1, mode: 'hip', pose: P(Object.assign({}, PS.sitHug, { head: 0.3, lean: 0.2 })), t, music: 1, eyes: 'closed' }); } });
  // 38 — que passam correndo pelos momentos reais (bar: friends toast, she stares at her phone)
  shot(67.94, { set: 'bar', cam: [[560, 1180, 1.25], [580, 1160, 1.42]], tr: 'whip',
    d: (t) => { setBar(t, { counterLater: 1 }); friends(t); person(B, { x: 880, y: 1700, scale: 640, f: -1, pose: PS.phoneLook, t, phone: {}, music: 0 }); barCounter(); burst(0.5, t, 330, 1000, 14, '#ffe2a6', 90); },
    ui: (t) => { if (CUEREC) cue('cheers', 0.45); } });
  // 39 — só pra poder voltar pra lá (headphones on, she leaves fast, friends turn)
  shot(70.26, { set: 'bar', cam: [[640, 1180, 1.3], [820, 1170, 1.4]], tr: 'fade',
    d: (t) => { setBar(t, { counterLater: 1 }); friends(t, t > 0.5); const go = inv(0.7, 2.0, t); const x = lerp(880, 1400, ei(go));
      person(B, { x, y: 1700, scale: 640, f: 1, pose: go > 0 ? walkPose(t * 11, 1, 0.6) : poseAt([[0, PS.phoneLook], [0.35, PS.bothEars]], t), t, music: 1, phonesOff: 1 - eo(inv(0.1, 0.45, t)) }); barCounter(); } });
  // 40 — Até que tiram os fones… (park at dusk, she takes them off; the glowing figures are still around)
  shot(72.36, { set: 'park', cam: [[540, 1150, 1.3], [540, 1120, 1.5]], tr: 'dip', trDur: 0.35,
    d: (t) => { setPark(t); person(B, { x: 250, y: 1480, scale: 560, f: 1, pose: mixPose(PS.dance1, PS.dance2, 0.5 + 0.5 * Math.sin(t * 3)), t, ghost: 1, alpha: 0.85 }); person(CAST.leo, { x: 830, y: 1480, scale: 600, f: -1, pose: PS.armsOpen, t, ghost: 1, alpha: 0.85 });
      person(B, { x: 540, y: 1500, scale: 660, f: 1, pose: poseAt([[0, PS.standRelax], [0.4, PS.bothEars], [1.0, P({ sN: 0.06, eN: 0.3, sF: -0.04, eF: 0.25, head: 0.2 })]], t), t, phonesOff: eo(inv(0.5, 1.1, t)), music: t < 0.5 }); } });
  // 41 — e lembram que aqueles momentos (the figures dissolve into particles)
  shot(74.28, { set: 'park', cam: [[540, 1150, 1.5], [540, 1130, 1.65]], tr: 'fade',
    d: (t) => { setPark(t); const k = eo(t / 1.2); person(B, { x: 250, y: 1480, scale: 560, f: 1, pose: PS.dance2, t, ghost: 1, alpha: 0.85 * (1 - k) }); person(CAST.leo, { x: 830, y: 1480, scale: 600, f: -1, pose: PS.armsOpen, t, ghost: 1, alpha: 0.85 * (1 - k) });
      dissolve(k, 120, 950, 260, 540, 90, 5); dissolve(k, 700, 950, 260, 540, 90, 6);
      person(B, { x: 540, y: 1500, scale: 660, f: 1, pose: P({ sN: 0.06, eN: 0.3, sF: -0.04, eF: 0.25, head: 0.12 }), t, phonesOff: 1, mouth: 'sad' }); } });
  // 42 — que levaram horas imaginando… (close: sad face, a tear, particles pass)
  shot(75.62, { set: 'park', cam: [[600, 1000, 2.6], [600, 990, 2.9]], tr: 'zoom',
    d: (t) => { setPark(t); const r = person(B, { x: 540, y: 1500, scale: 660, f: 1, pose: P({ sN: 0.06, eN: 0.3, sF: -0.04, eF: 0.25, head: 0.25 }), t, phonesOff: 1, mouth: 'sad', eyes: t > 1.4 ? 'closed' : undefined });
      const ty = lerp(0, 40, eo(inv(0.5, 1.6, t))); if (t > 0.4) { ell(r.head[0] + 20, r.head[1] - 2 + ty * 0.6, 4, 6, 'rgba(220,230,255,0.85)'); } dissolve(0.5 + t * 0.25, 400, 850, 400, 300, 40, 9); } });
  // 43 — nunca aconteceram (alone on the bench, wide and quiet)
  shot(77.58, { set: 'park', cam: [[560, 1150, 1.45], [560, 1150, 1.05]], tr: 'fade', e: eo,
    d: (t) => { setPark(t, { bench: 1, lampOn: 0.6 + 0.4 * (Math.sin(t * 20) > -0.6 ? 1 : 0) }); person(B, { x: 560, y: 1322, scale: 620, f: 1, mode: 'hip', pose: PS.bench, t, phonesOff: 1, mouth: 'sad' }); } });
  // 44 — Mas o que mais faz falta (bathroom: she walks to the mirror)
  shot(78.92, { set: 'bathroom', cam: [[400, 1250, 1.25], [520, 1230, 1.35]], tr: 'whip',
    d: (t) => { const go = clamp(t / 1.3), x = lerp(-80, 330, eo(go)), pose = go < 1 ? mixPose(walkPose(t * 7, 0.7), PS.stand, eo(go) ** 3) : PS.stand;
      setBathroom(t, { inMirror: () => { ctx.save(); ctx.globalAlpha = 0.8; person(BH, { x: x + 330, y: 1700, scale: 640, f: -1, pose, t, noPhones: 1 }); ctx.restore(); } });
      person(BH, { x, y: 1760, scale: 700, f: 1, pose, t, noPhones: 1 }); } });
  // 45 — não é o mundo imaginário (over the shoulder, her plain reflection)
  shot(80.56, { set: 'bathroom', cam: [[540, 1060, 1.3], [540, 1030, 1.45]], tr: 'fade',
    d: (t) => { setBathroom(t, { inMirror: () => drawFront(BH, { x: 540, y: 880, scale: 760, t, noPhones: 1, smile: 0 }) }); drawBack(BH, { x: 540, y: 1420, scale: 1000, t, noPhones: 1 }); } });
  // 46 — É a pessoa que elas finalmente (the reflection becomes her glowing self)
  shot(82.34, { set: 'bathroom', cam: [[540, 980, 1.5], [540, 940, 1.75]], tr: 'glow',
    d: (t) => { const k = eo(inv(0.15, 1.2, t)); setBathroom(t, { inMirror: () => { ctx.save(); ctx.globalAlpha = 1 - k; drawFront(BH, { x: 540, y: 880, scale: 760, t, noPhones: 1 }); ctx.restore(); frontGhost(BH, { x: 540, y: 880 - 20 * k, scale: 760 + 40 * k, t, smile: 1, noPhones: 1 }, k); motes(t, 240, 360, 600, 820, 40, 51, '#e2d2ff', k, 80); } });
      drawBack(BH, { x: 540, y: 1420, scale: 1000, t, noPhones: 1 }); burst(0.6, t, 540, 760, 22, '#e2d2ff', 260); } });
  // 47 — conseguem ser… quando estão lá dentro (close on the glowing reflection, smiling)
  shot(84.16, { set: 'bathroom', cam: [[540, 800, 2.1], [540, 780, 2.4]], tr: 'zoom',
    d: (t) => { setBathroom(t, { inMirror: () => { frontGhost(BH, { x: 540, y: 860, scale: 800, t, smile: 1, noPhones: 1, tilt: Math.sin(t * 1.4) * 0.04 }, 1); motes(t, 240, 360, 600, 820, 50, 52, '#e2d2ff', 1, 80); for (let i = 0; i < 5; i++) sparkle(330 + i * 110, 520 + 60 * Math.sin(t * 2 + i), 16 * Math.abs(Math.sin(t * 3 + i)), 0.9); } }); } });
  // 48 — Espero que isso te ajude. (she touches the mirror, the hands meet)
  shot(86.74, { set: 'bathroom', cam: [[540, 1000, 1.55], [540, 1040, 1.3]], tr: 'fade',
    d: (t) => { const k = eo(inv(0.1, 0.8, t)); setBathroom(t, { inMirror: () => { frontGhost(BH, { x: 540, y: 880, scale: 780, t, smile: 1, noPhones: 1 }, 1 - 0.3 * eo(inv(1.2, 1.8, t))); } });
      drawBack(BH, { x: 540, y: 1420, scale: 1000, t, noPhones: 1, armUp: k }); const hx = 540 + lerp(190, 232, k), hy = 1420 + lerp(-150, -180, 1) * 1; if (k > 0.9) { glowAt(772, 1240, 160 + 40 * Math.sin(t * 4), '#e2d2ff', 0.6); burst(0.8, t, 772, 1240, 20, '#ffffff', 200); }
      rect(-400, -400, 2000, 2800, `rgba(6,3,14,${eo(inv(1.3, 1.86, t))})`); } });
}
