  // SCORE BODY — the synthesized layer under the real recorded sfx (those are mixed by tools/mix.py):
  // a sub drone and dark pads that swell in the finale, a heartbeat in the waiting moments, crystal chimes.
  const cu = TIMELINE.cues, END = TIMELINE.duration - 0.2;
  to = 's';
  drone(0.0, END, nz('D1'), 0.05, { att: 2, rel: 1.5 });
  pad(cu.stoneBack - 6, cu.dome + 2, ['D2', 'A2'], 0.014, { type: 'triangle', cut: 500, att: 3, rel: 1 });
  pad(cu.axeThrow - 8, cu.cannon2, ['D2', 'F2', 'A2'], 0.018, { cut: 600, att: 4, rel: 0.2, send: 0.5 });
  pad(cu.arrow - 6, END, ['D2', 'A2', 'D3'], 0.016, { cut: 800, att: 3, rel: 1.5, send: 0.6 });
  const heart = (t0, t1, bpm) => { for (let t = t0; t < t1; t += 60 / bpm) { sub(t, 0.5); sub(t + 0.18, 0.3); } };
  heart(cu.stoneBack - 2.3, cu.stoneBack - 0.15, 78);
  heart(cu.axeThrow - 4.5, cu.axeHit - 0.2, 96);
  for (const [t, v] of [[cu.fieldFlash, 0.7], [cu.stoneBack + 0.06, 0.9], [cu.bigBack + 0.05, 1.1], [cu.axeHit, 1.3], [cu.arrow + 0.6, 1.4]]) chime(t, [nz('A5'), nz('E6'), nz('A6')], 0.08 * v);
  chime(cu.dome, [nz('D5'), nz('A5'), nz('D6'), nz('F6')], 0.07);
  chime(cu.win, [nz('D4'), nz('A4'), nz('D5')], 0.08);
