// word anchors -> times (the first shot always starts at 0)
const SHOT_SRC = SHOT_WORDS.map(([i, sc, p], k) => [k ? WORDS[i].t0 : 0, sc, p]);
const AT = (sc, n = 0, dt = 0) => SHOT_SRC.filter((x) => x[1] === sc)[n][0] + dt;   // the start of the n-th shot of a scene
const AGE = (a, dt = 0) => SHOT_SRC.find((x) => x[1] === 'ageCard' && x[2].age === a)[0] + dt;
// split long shots into two set-ups on the word nearest their middle
const SHOT_LIST = [];
SHOT_SRC.forEach(([t0, sc, p], i) => {
  const t1 = i + 1 < SHOT_SRC.length ? SHOT_SRC[i + 1][0] : DURATION;
  const base = { ...p, base: t0, end: t1 };
  if (t1 - t0 > 2.15 && sc !== 'title') {
    const mid = (t0 + t1) / 2, w = WORDS.filter((x) => x.t0 > t0 + 0.9 && x.t0 < t1 - 0.9).sort((a, b) => Math.abs(a.t0 - mid) - Math.abs(b.t0 - mid))[0];
    if (w) { SHOT_LIST.push([t0, sc, { ...base, setup: 1 }]); SHOT_LIST.push([w.t0, sc, { ...base, setup: 2 }]); return; }
  }
  SHOT_LIST.push([t0, sc, { ...base, setup: 1 }]);
});
const ERA_LIST = SHOT_LIST.map(([t0, sc, p], i) => [t0, i + 1 < SHOT_LIST.length ? SHOT_LIST[i + 1][0] : DURATION, () => SCENES[sc](p)]);
const TIMELINE = {
  width: W, height: H, fps: FPS, duration: DURATION, frames: NFRAMES, loop: LOOP_T, safe: SAFE,
  format: 'beat-cut',
  shots: SHOT_LIST.map(([t0, sc, p], i) => ({ id: i + 1, key: sc + '-' + p.setup, era: i, t0, t1: ERA_LIST[i][1], title: sc })),
  cuts: SHOT_LIST.slice(1).map(([t0]) => t0),
  morphs: [],
  cues: { payoff: AT('liftBaby', 3) },
  acts: [
    { name: '1 Birth', role: 'setup', t0: 0, t1: AGE(5) },
    { name: '2 Childhood', role: 'journey', t0: AGE(5), t1: AGE(9) },
    { name: '3 Growing up', role: 'journey', t0: AGE(9), t1: AT('goodNews') },
    { name: '4 Science', role: 'turn', t0: AT('goodNews'), t1: AGE(30) },
    { name: '5 The circle', role: 'gift', t0: AGE(30), t1: DURATION },
  ],
  board: [],
  narration: WORDS.map((w) => ({ t: w.t0, t0: w.t0, t1: w.t1, text: w.w })),
};
window.TIMELINE = TIMELINE;
