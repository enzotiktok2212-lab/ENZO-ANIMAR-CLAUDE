  // SCORE BODY — a synthesized tension bed under the recorded sfx (those are mixed by mix.py):
  // a sub drone the whole way, dark pads that thicken toward the duel, heartbeats in the waiting, chimes on the reveals.
  const cu = TIMELINE.cues, END = TIMELINE.duration - 0.2;
  to = 's';
  drone(0.0, END, nz('D1'), 0.05, { att: 2, rel: 1.5 });
  pad(0.3, cu.title + 0.5, ['D2', 'A2'], 0.012, { type: 'triangle', cut: 450, att: 3, rel: 0.6 });
  pad(cu.title, cu.blind, ['D2', 'F2', 'A2'], 0.012, { cut: 550, att: 3, rel: 1 });
  pad(cu.blind - 2, cu.stand, ['D2', 'A2', 'C3'], 0.015, { cut: 650, att: 3, rel: 0.4, send: 0.5 });
  pad(cu.stand, cu.cannon, ['D2', 'F2', 'A2', 'D3'], 0.02, { cut: 900, att: 1.5, rel: 0.3, send: 0.6 });
  pad(cu.cannon + 0.5, END, ['D2', 'A2', 'D3'], 0.014, { cut: 700, att: 3, rel: 1.5, send: 0.6 });
  const heart = (t0, t1, bpm) => { for (let t = t0; t < t1; t += 60 / bpm) { sub(t, 0.5); sub(t + 0.18, 0.3); } };
  heart(cu.stand - 5.5, cu.stand - 0.1, 84);
  heart(cu.see, cu.jump, 110);
  for (const [t, v] of [[cu.kills, 0.7], [cu.blind, 1.2], [cu.ten, 0.9], [cu.kills0, 1.3], [cu.clock, 1]]) chime(t, [nz('A5'), nz('E6'), nz('A6')], 0.08 * v);
