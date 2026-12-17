// Shots 1–14 (0 – 23.2 s): bedroom dream, office, hallway door
const B = CAST.bia;
function lying(t, o = {}) { // Bia lying on her back on the bed, head on the pillow (left)
  const tap = Math.sin(t * 7.5) * 0.5 + 0.5;
  const pose = mixPose(PS.lieBack, P({ sN: 0.12 + tap * 0.05, eN: 0.32 + tap * 0.18, sF: 0.15, eF: 0.4, hN: 0.12, kN: 0.3, hF: 0.18, kF: 0.4, head: o.head ?? -0.05 }), 1);
  return person(o.c || CAST.biaBed, { x: 640, y: 1296, scale: 600, f: 1, rot: -PI / 2, mode: 'hip', pose, t, music: 1, eyes: o.eyes, mouth: o.mouth || 'neutral', blink: o.blink });
}
function ghostDancers(t, cx, cy, sc, a, n = 4) {
  const casts = [CAST.lara, CAST.leo, CAST.nina, CAST.caio];
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? 1 : -1, dist = (Math.floor(i / 2) + 1) * 190, ph = t * 3.6 + i * 1.3;
    const pose = mixPose(PS.dance1, PS.dance2, 0.5 + 0.5 * Math.sin(ph));
    person(casts[i], { x: cx + side * dist, y: cy + Math.floor(i / 2) * 30 - Math.abs(Math.sin(ph)) * 22, scale: sc * (1 - Math.floor(i / 2) * 0.12), f: -side, pose, t, ghost: 1, alpha: a * (0.85 - Math.floor(i / 2) * 0.2) });
  }
}
function buildShots1() {
  // 1 — As pessoas que passam horas
  shot(0, { set: 'bedroom', cam: [[600, 1180, 1.06], [560, 1230, 1.3]], tr: 'cut', punch: 1.4,
    d: (t) => { setBedroom(t, { duvetLater: 1 }); lying(t); bedDuvet(t); motes(t, 200, 900, 700, 500, 22, 3, '#cdb6ff', 0.6); } });
  // 2 — criando cenas que nunca aconteceram (close face, glow rising from the headphones)
  shot(1.46, { set: 'bedroom', cam: [[350, 1250, 2.7], [380, 1215, 3.1]], tr: 'zoom',
    d: (t) => { setBedroom(t, { duvetLater: 1 }); lying(t, { mouth: t > 0.9 ? 'smile' : 'neutral' }); bedDuvet(t); motes(t, 250, 1000, 260, 260, 24, 5, '#d9c4ff', 0.9, 90); glowAt(350, 1250, 200 + 30 * Math.sin(t * 4), '#a07cff', 0.25 * eo(t / 0.8)); } });
  // 3 — ouvindo música (player pops in)
  shot(3.6, { set: 'bedroom', cam: [[520, 1230, 1.8], [500, 1240, 1.95]], tr: 'fade',
    d: (t) => { setBedroom(t, { duvetLater: 1 }); lying(t, { mouth: 'smile' }); bedDuvet(t); notes(t, 360, 1180, 6, 3); },
    ui: (t) => popCard(t, 0.12, 540, 1180, () => { ctx.scale(0.9, 0.9); playerCard(t, 'Cenas da madrugada'); }, 1.05) });
  // 4 — ou deitadas antes de dormir (lamp off, a glowing stage starts above the bed)
  shot(4.84, { set: 'bedroom', cam: [[620, 1230, 1.3], [620, 1020, 1.02]], tr: 'fade',
    d: (t) => { const on = t < 0.55 ? 1 : 0; setBedroom(t, { duvetLater: 1, lampOn: on }); if (!on) rect(-400, -400, 2000, 2600, 'rgba(8,4,20,0.25)'); lying(t, { eyes: t > 0.7 ? 'closed' : undefined }); bedDuvet(t);
      const a = eo(inv(0.6, 1.8, t)); dreamStage(650, 1010, 380, a, t); motes(t, 300, 600, 700, 500, 30, 8, '#cdb6ff', a); } });
  // 5 — podem estar vivendo um fenômeno (imaginary concert above the bed, camera rises)
  shot(6.88, { set: 'bedroom', cam: [[630, 1000, 1.0], [640, 820, 1.2]], tr: 'glow',
    d: (t) => { setBedroom(t, { duvetLater: 1, lampOn: 0 }); rect(-400, -400, 2000, 2600, 'rgba(8,4,20,0.25)'); lying(t, { eyes: 'closed', mouth: 'smile' }); bedDuvet(t);
      dreamStage(650, 1000, 420, 1, t); ghostDancers(t, 650, 1000, 330, eo(t / 0.5));
      const ph = t * 2.2; person(B, { x: 650, y: 1000 - Math.abs(Math.sin(t * 3.6)) * 10, scale: 400, f: 1, pose: mixPose(PS.sing, PS.armsOpen, 0.5 + 0.5 * Math.sin(ph)), t, ghost: 1, mouth: 'open' }); notes(t, 650, 700, 7, 6); } });
  // 6 — psicológico chamado (close on the imaginary singer, crowd hands)
  shot(8.5, { set: 'bedroom', cam: [[660, 760, 2.0], [650, 790, 2.35]], tr: 'zoom',
    d: (t) => { setBedroom(t, { duvetLater: 1, lampOn: 0 }); rect(-400, -400, 2000, 2600, 'rgba(8,4,20,0.35)'); dreamStage(650, 1000, 420, 1, t); ghostDancers(t, 650, 1000, 330, 1);
      person(B, { x: 650, y: 1000, scale: 400, f: 1, pose: mixPose(PS.sing, PS.wave, 0.5 + 0.5 * Math.sin(t * 3)), t, ghost: 1, mouth: 'open' }); hearts(t, 700, 760, 5); motes(t, 450, 600, 400, 500, 30, 4);
    } });
  // 7 — devaneio excessivo (glowing title)
  shot(9.68, { set: 'bedroom', cam: [[620, 1150, 1.25], [620, 1110, 1.4]], tr: 'glow', punch: 1.6,
    d: (t) => { setBedroom(t, { duvetLater: 1, lampOn: 0 }); rect(-400, -400, 2000, 2600, 'rgba(8,4,20,0.3)'); lying(t, { eyes: 'closed', mouth: 'smile' }); bedDuvet(t); dreamStage(650, 1000, 420, 0.6, t); ghostDancers(t, 650, 1000, 330, 0.35); motes(t, 200, 500, 800, 800, 50, 9); burst(0.15, t, 540, 820, 26, '#e2d2ff', 340); },
    ui: (t) => { titleGlow(t, 0.08, 'DEVANEIO\nEXCESSIVO', 800, 124); if (CUEREC) cue('title', 0.08); } });
  // 8 — E não… não é a mesma coisa (office: she types fast, then stops and looks out)
  shot(11.68, { set: 'office', cam: [[560, 1180, 1.25], [600, 1170, 1.5]], tr: 'whip',
    d: (t) => { setOffice(t); const typing = t < 1.1; const pose = typing ? mixPose(PS.sitType, P(Object.assign({}, PS.sitType, { eN: 0.95, eF: 0.8 })), 0.5 + 0.5 * Math.sin(t * 22)) : mixPose(PS.sitType, P(Object.assign({}, PS.sitType, { head: -0.2, lean: 0.04 })), eo((t - 1.1) / 0.4));
      person(CAST.biaWork, { x: 400, y: 1372, scale: 600, f: 1, mode: 'hip', pose, t, mouth: 'neutral' }); } });
  // 9 — que sonhar acordado de vez em quando (chin on hand, thought bubble pops)
  shot(13.76, { set: 'office', cam: [[470, 1080, 2.0], [490, 1060, 2.25]], tr: 'fade',
    d: (t) => { setOffice(t); person(CAST.biaWork, { x: 400, y: 1372, scale: 600, f: 1, mode: 'hip', pose: poseAt([[0, PS.sitType], [0.35, PS.sitChin]], t), t, mouth: t > 0.5 && t < 1.6 ? 'smile' : 'neutral', eyes: t > 0.6 && t < 1.6 ? 'closed' : undefined }); burst(1.65, t, 640, 860, 18, '#ffffff', 160); },
    ui: (t) => { popCard(t, 0.3, 610, 760, () => thoughtBubble('Que vontade de praia…'), 1.62); popCard(t, 0.75, 860, 600, () => { shadowCard(170, 170, 40, '#fbf8ff'); ctx.save(); rr(-70, -70, 140, 140, 28); ctx.clip(); vgrad(-70, -70, 140, 140, '#7fc8f0', '#bfe6f6'); circ(30, -30, 22, '#ffd65a'); rect(-70, 20, 140, 50, '#f2d79a'); rect(-70, 8, 140, 16, '#3fa0d8'); ctx.restore(); }, 1.62); } });
  // 10 — É um jeito que a mente encontra (hallway, she walks in tired, camera follows)
  shot(15.88, { set: 'hallway', cam: [[330, 1300, 1.15], [470, 1260, 1.3]], tr: 'whip',
    d: (t) => { setHallway(t); const x = lerp(120, 470, t / 1.7); darkPool(x, 1760, 160, 20, 0.5); person(B, { x, y: 1760, scale: 760, f: 1, pose: mixPose(walkPose(t * 7.2, 0.65), PS.tired, 0.35), t, phone: null, noPhones: 1 }); } });
  // 11 — de aguentar a vida (leans on the wall, bag drops, head back)
  shot(17.56, { set: 'hallway', cam: [[400, 1260, 1.6], [400, 1240, 1.8]], tr: 'fade',
    d: (t) => { setHallway(t); const pose = poseAt([[0, PS.standRelax], [0.4, P({ lean: -0.12, head: -0.35, sN: 0.02, eN: 0.05, sF: -0.1, eF: 0.1 })], [1.0, P({ lean: -0.1, head: 0.35, sN: 0.0, eN: 0.05, sF: -0.1, eF: 0.1 })]], t);
      darkPool(420, 1760, 160, 20, 0.5); person(B, { x: 420, y: 1760, scale: 760, f: 1, pose, t, noPhones: 1, eyes: t > 0.5 ? 'closed' : undefined, mouth: 'sad' });
      const by = Math.min(1760 - 40, 1380 + 900 * Math.max(0, t - 0.25) ** 2); fillRR(470, by - 70, 120, 110, 18, '#7a4a3a'); ctx.strokeStyle = '#5a3428'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(530, by - 70, 40, PI, TAU); ctx.stroke(); } });
  // 12 — usar a imaginação pra construir (puts the headphones on, glow)
  shot(18.76, { set: 'hallway', cam: [[440, 1020, 2.4], [440, 1000, 2.6]], tr: 'zoom',
    d: (t) => { setHallway(t, { doorGlow: 0.15 * eo(t) }); const pose = poseAt([[0, PS.standRelax], [0.35, PS.bothEars], [0.95, PS.bothEars], [1.3, PS.standRelax]], t);
      person(B, { x: 420, y: 1760, scale: 760, f: 1, pose, t, music: t > 0.5, phonesOff: 1 - eo(inv(0.1, 0.55, t)), eyes: t > 0.7 ? 'closed' : undefined, mouth: t > 0.8 ? 'smile' : 'neutral' });
      motes(t, 330, 850, 260, 300, 18, 12, '#d9c4ff', eo(inv(0.5, 1, t)), 70); } });
  // 13 — um lugar onde o coração (the door at the end glows and opens)
  shot(20.1, { set: 'hallway', cam: [[540, 1150, 1.25], [540, 1110, 1.55]], tr: 'fade',
    d: (t) => { const g = eo(inv(0.0, 0.8, t)); setHallway(t, { doorGlow: g, doorOpen: inv(0.4, 1.2, t) }); motes(t, 300, 700, 480, 700, 40, 14, '#e2d2ff', g, 60); drawBack(B, { x: 260, y: 1420, scale: 900, t, armUp: 0 }); } });
  // 14 — fica mais feliz (walks into the light; hearts)
  shot(21.38, { set: 'hallway', cam: [[540, 1150, 1.5], [540, 1080, 1.75]], tr: 'glow',
    d: (t) => { setHallway(t, { doorGlow: 1, doorOpen: 1 }); const k = eo(t / 1.8); const bob = Math.abs(Math.sin(t * 7)) * 10;
      drawBack(B, { x: lerp(400, 540, k), y: lerp(1000, 900, k) - bob * (1 - k) * 0.5, scale: lerp(620, 260, k), t, legs: 1, walk: t * 7 }); glowAt(540, 1080, 300, '#ffffff', 0.2 * k); hearts(t, 540, 1000, 6, 2); motes(t, 300, 700, 480, 700, 50, 15, '#e2d2ff', 1, 80); glowAt(540, 1080, 500, '#d8c4ff', 0.25 + 0.15 * k); } });
}
