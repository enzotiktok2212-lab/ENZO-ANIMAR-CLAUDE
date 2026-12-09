  // SCORE BODY — under the voice: a low drone, the rumble, the boom on "explotó", ticks on the counter,
  // a whoosh for every lap of the wave, and the hit on "cuatro". (inside buildScore(); see kit/score-head.js)
  const cu = TIMELINE.cues, END = TIMELINE.duration - 0.2;
  to = 'm';
  drone(0.0, END, nz('D2'), 0.05, {});
  pad(0.0, cu.boom - 0.05, ['D3', 'A3'], 0.025, { type: 'triangle', cut: 700, att: 0.6, rel: 0.1 });
  pad(cu.boom + 0.8, END, ['D3', 'F3', 'A3'], 0.03, { cut: 900, att: 0.8, rel: 0.4, send: 0.4 });
  to = 's';
  riser(cu.boom - 0.6, cu.boom - 0.02, 0.05);                            // the rumble climbs into the word
  sub(cu.boom, 1.0); noiseHit(cu.boom, 1.2, 'lowpass', 300, 0.8, 0.9, 0, 0.5);   // the boom
  noiseHit(cu.boom, 0.4, 'bandpass', 2400, 1.2, 0.35, 0.2, 0.4);
  for (let i = 0; i < 10; i++) blip(cu.km - 0.1 + i * 0.1, 1800, 1700, 0.03, 0.08, 0);   // the counter ticking
  chime(cu.km + 0.7, [nz('A5')], 0.08);                                  // Rodrigues hears it
  for (let i = 0; i < 2; i++) sweep(cu.wave + i * 1.25, cu.wave + i * 1.25 + 0.9, 0.012, 300, 2400, i % 2 ? 0.4 : -0.4);
  sweep(cu.four - 0.5, cu.four - 0.02, 0.015, 400, 4000, 0);
  to = 'm';
  chime(cu.four, [nz('D5'), nz('A5'), nz('D6')], 0.12); sub(cu.four, 0.7);   // the payoff
