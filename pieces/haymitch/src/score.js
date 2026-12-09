  // SCORE BODY — sfx only (the music track carries the bed): a whoosh on every cut, a low tension drone,
  // a heartbeat in the waiting moments, risers into the reveals, crystal hits on the force field,
  // two cannons, the birds, glass cracks for the family, and the arrow at the end.
  const cu = TIMELINE.cues, END = TIMELINE.duration - 0.2, cuts = TIMELINE.cuts;
  to = 's';
  // tension bed (on the sfx bus, quiet): a sub drone and a dark pad that swell in the finale
  drone(0.0, END, nz('D1') * 1.0, 0.045, { att: 2, rel: 1.5 });
  pad(cu.stoneBack - 6, cu.dome + 2, ['D2', 'A2'], 0.012, { type: 'triangle', cut: 500, att: 3, rel: 1 });
  pad(cu.axeThrow - 8, cu.cannon2, ['D2', 'F2', 'A2'], 0.016, { cut: 600, att: 4, rel: 0.2, send: 0.5 });
  pad(cu.arrow - 6, END, ['D2', 'A2', 'D3'], 0.014, { cut: 800, att: 3, rel: 1.5, send: 0.6 });
  // a whoosh into every cut
  cuts.forEach((t, i) => sweep(t - 0.28, t + 0.02, 0.05, 500, 3200 + (i % 3) * 900, i % 2 ? 0.35 : -0.35));
  // a low hit on the first beat of each act
  TIMELINE.acts.slice(1).forEach((a) => { sub(a.t0 - 0.08, 0.6); noiseHit(a.t0 - 0.08, 0.9, 'lowpass', 220, 0.8, 0.5, 0, 0.6); });
  // heartbeat: while the stone is in the void, and before the axe
  const heart = (t0, t1, bpm) => { for (let t = t0; t < t1; t += 60 / bpm) { sub(t, 0.35); sub(t + 0.18, 0.22); } };
  heart(cu.stoneBack - 2.3, cu.stoneBack - 0.15, 78);
  heart(cu.axeThrow - 4.5, cu.axeHit - 0.2, 96);
  // crystal hit on the force field
  const crystal = (t, v = 1) => { riser(t - 0.6, t - 0.02, 0.03 * v); sub(t, 0.9 * v); noiseHit(t, 0.9, 'highpass', 3500, 0.7, 0.35 * v, 0.2, 0.8, 9000);
    chime(t, [nz('A5'), nz('E6'), nz('A6')], 0.09 * v); noiseHit(t, 1.6, 'bandpass', 900, 3, 0.2 * v, -0.2, 0.9, 200); };
  crystal(cu.fieldFlash, 0.7);
  crystal(cu.stoneBack + 0.06, 0.9);
  crystal(cu.bigBack + 0.05, 1.1);
  chime(cu.dome, [nz('D5'), nz('A5'), nz('D6'), nz('F6')], 0.07);   // the dome reveal
  // the scream and the birds
  noiseHit(cu.scream, 0.8, 'bandpass', 2600, 6, 0.25, -0.5, 0.7, 3400);
  for (let i = 0; i < 14; i++) blip(cu.scream + 1.3 + i * 0.22, 3200 + (i % 3) * 500, 1900, 0.12, 0.05, (i % 2 ? 0.6 : -0.6));
  // cannons
  const cannon = (t, v) => { sub(t, v); sub(t + 0.03, v * 0.6); noiseHit(t, 2.2, 'lowpass', 160, 0.7, 0.9 * v, 0, 0.9, 60); noiseHit(t, 0.25, 'lowpass', 1800, 0.7, 0.4 * v); };
  cannon(cu.cannon1, 0.9);
  // the axe: whoosh on the throw, spin, the giant hit, the return, the cannon
  sweep(cu.axeThrow, cu.axeThrow + 0.5, 0.08, 300, 4000, -0.3);
  for (let i = 0; i < 8; i++) sweep(cu.axeThrow + 1.6 + i * 0.22, cu.axeThrow + 1.78 + i * 0.22, 0.03, 600, 1800, 0.3);
  riser(cu.axeHit - 1.4, cu.axeHit - 0.03, 0.05);
  crystal(cu.axeHit, 1.4); noiseHit(cu.axeHit, 0.12, 'highpass', 5000, 0.7, 0.5, 0.3, 0.3);
  sweep(cu.axeBack - 0.1, cu.axeBack + 0.7, 0.07, 3500, 300, 0.4);
  noiseHit(cu.axeBack + 0.85, 0.15, 'lowpass', 900, 1, 0.5);   // the thud
  cannon(cu.cannon2, 1.3);
  chime(cu.win, [nz('D4'), nz('A4'), nz('D5')], 0.08);
  // the price: glass cracks
  const crack = (t, v) => { noiseHit(t, 0.08, 'highpass', 4000, 0.7, 0.6 * v, 0.2, 0.5); for (let i = 0; i < 6; i++) noiseHit(t + 0.04 + i * 0.03, 0.05, 'bandpass', 5000 + i * 700, 4, 0.2 * v, (i % 2 ? 0.4 : -0.4), 0.5); sub(t, 0.3 * v); };
  crack(cu.crack1, 0.8); crack(cu.crack2, 0.9); crack(cu.crack3, 1.1);
  noiseHit(cu.crack3 + 0.45, 1.4, 'highpass', 3000, 0.7, 0.4, 0, 0.9, 9000);   // Lenore shatters
  // the arrow: draw, release, the dome breaks
  sweep(cu.arrow - 0.7, cu.arrow + 0.1, 0.03, 300, 900, -0.2);
  sweep(cu.arrow + 0.15, cu.arrow + 0.6, 0.09, 1500, 6000, 0.3);
  crystal(cu.arrow + 0.6, 1.5); noiseHit(cu.arrow + 0.65, 2.5, 'highpass', 2500, 0.7, 0.5, 0, 1, 10000);
