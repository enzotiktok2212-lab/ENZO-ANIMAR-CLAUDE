// =====================================================================
//  TIMELINE — beats start on words; each beat is split into shots of ~1.25s (cuts on the nearest word),
//  each shot has its own camera move, each cut its own transition (src/render.js) and sound (src/score.js).
// =====================================================================
// [t0 (a word start), scene, params]; yr = the year shown on the ruler (carried forward)
const BEAT_SRC = [
  [0.00, 'hook', { yr: 2010 }],
  [0.96, 'grumpy', {}],
  [2.48, 'ipadDrop', {}],
  [3.68, 'twins', {}],
  [4.88, 'adultsPoint', { yr: 2016 }],
  [7.92, 'genZ', {}],
  [10.24, 'genAlpha', {}],
  [12.16, 'nobody', {}],
  [13.20, 'ageCard', { title: '6 ANOS', age: 6, yr: 2016, c1: '#ffd23f', c2: '#ffe27a' }],
  [14.08, 'firstDay', {}],
  [15.31, 'momPhoto', {}],
  [17.47, 'dab', {}],
  [18.75, 'xmas', { yr: 2026 }],
  [21.07, 'ageCard', { title: '7 ANOS', age: 7, yr: 2017, c1: '#5bc0ff', c2: '#7fd0ff' }],
  [21.79, 'spinBan', {}],
  [24.11, 'backpack', {}],
  [25.71, 'ageCard', { title: '8 ANOS', age: 8, yr: 2018, c1: '#ff9fb5', c2: '#ffb9ca' }],
  [26.43, 'musically', {}],
  [28.19, 'hideIt', {}],
  [30.11, 'ageCard', { title: '4º ANO', age: 10, yr: 2020, c1: '#9be37a', c2: '#b5ec9a' }],
  [30.99, 'board2020', {}],
  [32.39, 'teacher15', {}],
  [34.87, 'neverBack', {}],
  [36.71, 'ageCard', { title: '5º ANO', age: 10, yr: 2021, c1: '#b89cff', c2: '#cbb6ff' }],
  [37.51, 'signLaptop', {}],
  [40.63, 'callGrid', {}],
  [43.67, 'mute', {}],
  [47.69, 'ageCard', { title: '6º ANO', age: 11, yr: 2022, c1: '#ff9f43', c2: '#ffb86b' }],
  [48.73, 'newSchool', {}],
  [49.69, 'masks', {}],
  [51.21, 'friendFace', {}],
  [54.73, 'research', {}],
  [55.61, 'pew', {}],
  [58.89, 'mccrindle', {}],
  [62.25, 'both', {}],
  [65.03, 'neither', {}],
  [66.47, 'ageCard', { title: '13 ANOS', age: 13, yr: 2023, c1: '#ffd23f', c2: '#ffe27a' }],
  [67.28, 'skibidi', {}],
  [70.72, 'grandma', {}],
  [72.23, 'ageCard', { title: '14 ANOS', age: 14, yr: 2024, c1: '#5bc0ff', c2: '#7fd0ff' }],
  [73.11, 'fraction', {}],
  [76.56, 'silence', {}],
  [77.44, 'learnedMute', { yr: 2020 }],
  [79.28, 'ageCard', { title: '16 ANOS', age: 16, yr: 2026, c1: '#ff9fb5', c2: '#ffb9ca' }],
  [80.39, 'gallery', {}],
  [82.36, 'gallery2020', {}],
  [85.16, 'kitchenPhotos', { yr: 2020 }],
  [87.64, 'lostYear', {}],
  [89.48, 'momGained', {}],
  [91.24, 'hugMom', { yr: 2026 }],
  [95.00, 'goodNews', {}],
  [97.54, 'count', { yr: 2010 }],
  [102.50, 'allMute', { yr: 2020 }],
  [104.42, 'ageCard', { title: '30 ANOS', age: 30, yr: 2040, c1: '#9be37a', c2: '#b5ec9a' }],
  [105.30, 'sonDay', {}],
  [107.14, 'makeSign', {}],
  [108.42, 'sonAsk', {}],
  [111.30, 'onlyYear', {}],
  [112.58, 'takePhoto', {}],
  [113.74, 'ipadKid', {}],
  [116.22, 'cta', { yr: 2010 }],
  [119.10, 'follow', {}],
];
const SHOT_LEN = 1.25, SHOT_MAX = 1.36;
const SHOT_LIST = [];
{
  let yr = 2010;
  BEAT_SRC.forEach(([t0, sc, p], i) => {
    const t1 = i + 1 < BEAT_SRC.length ? BEAT_SRC[i + 1][0] : DURATION;
    if (p.yr) yr = p.yr;
    const d = t1 - t0, n = d > SHOT_MAX ? Math.ceil(d / SHOT_LEN - 0.15) : 1, cuts = [t0];
    for (let k = 1; k < n; k++) {
      const ideal = t0 + d * k / n;
      const w = WORDS.filter((x) => x.t0 > cuts[cuts.length - 1] + 0.75 && x.t0 < t1 - 0.6 && Math.abs(x.t0 - ideal) < 0.3).sort((a, b) => Math.abs(a.t0 - ideal) - Math.abs(b.t0 - ideal))[0];
      cuts.push(w ? w.t0 : ideal);
    }
    cuts.forEach((c, k) => SHOT_LIST.push([c, sc, { ...p, yr, base: t0, end: t1, setup: k + 1, n }]));
  });
}
const ERA_LIST = SHOT_LIST.map(([t0, sc, p], i) => [t0, i + 1 < SHOT_LIST.length ? SHOT_LIST[i + 1][0] : DURATION, () => SCENES[sc](p)]);
const ERA_BG = SHOT_LIST.map(() => '#fff7ea');
const BRIDGES = [];
// a different transition on every cut (and a matching sound in src/score.js)
const TRANS_ORDER = ['zoom', 'whipL', 'flash', 'spin', 'slideUp', 'iris', 'glitch', 'whipR', 'star', 'wipe', 'bounce', 'zoomOut', 'slideDown', 'heart'];
const CUTS = SHOT_LIST.slice(1).map(([t0, sc], i) => ({ tc: t0, type: TRANS_ORDER[i % TRANS_ORDER.length], to: sc }));
const TIMELINE = {
  width: W, height: H, fps: FPS, duration: DURATION, frames: NFRAMES, loop: LOOP_T, safe: SAFE,
  format: 'beat-cut',
  shots: SHOT_LIST.map(([t0, sc, p], i) => ({ id: i + 1, key: sc + '-' + p.setup, era: i, t0, t1: ERA_LIST[i][1], title: sc })),
  cuts: CUTS.map((c) => c.tc),
  morphs: [],
  cues: { payoff: 115.0 },
  acts: [
    { name: '1 Hook', role: 'setup', t0: 0, t1: 13.2 },
    { name: '2 Childhood', role: 'journey', t0: 13.2, t1: 30.11 },
    { name: '3 Pandemic', role: 'journey', t0: 30.11, t1: 54.73 },
    { name: '4 Generations', role: 'turn', t0: 54.73, t1: 79.28 },
    { name: '5 Mom', role: 'gift', t0: 79.28, t1: 104.42 },
    { name: '6 2040', role: 'gift', t0: 104.42, t1: DURATION },
  ],
  board: [],
  narration: WORDS.map((w) => ({ t: w.t0, t0: w.t0, t1: w.t1, text: w.w })),
};
window.TIMELINE = TIMELINE;

// ---- cameras: every shot moves (push, pull, pans, tilt, a dutch roll), close-ups on the even set-ups
const MOVES = ['push', 'panR', 'pull', 'dutch', 'panL', 'tilt'];
function shotCam(i, t) {
  const [t0, sc, p] = SHOT_LIST[i], t1 = ERA_LIST[i][1], c = SCENE_CAM[sc] || {}, u = EZ.io(clamp((t - t0) / Math.max(0.1, t1 - t0)));
  const close = p.setup % 2 === 0 && c.close, f = close ? c.close : (c.focus || [540, 950]);
  let z = close ? (c.z2 ?? 1.35) : (c.z1 ?? 1.04), to = [540, close ? 860 : f[1]], rot = 0;
  const mv = MOVES[(i * 5 + p.setup) % MOVES.length];
  if (mv === 'push') z *= 1 + 0.12 * u;
  else if (mv === 'pull') z *= 1.14 - 0.12 * u;
  else if (mv === 'panR') { z *= 1.08; to = [to[0] + 60 - 120 * u, to[1]]; }
  else if (mv === 'panL') { z *= 1.08; to = [to[0] - 60 + 120 * u, to[1]]; }
  else if (mv === 'tilt') { z *= 1.08; to = [to[0], to[1] + 50 - 100 * u]; }
  else if (mv === 'dutch') { z *= 1.06 + 0.06 * u; rot = -0.05 + 0.07 * u; }
  if (i === 0) z *= 1 + 1.8 * (1 - EZ.o3(clamp(t / 0.28)));   // the very first frame: a fast zoom out of a close-up
  return { z, p: f, to, rot };
}
