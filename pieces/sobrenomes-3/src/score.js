  // SCORE BODY (inside buildScore) for «Sobrenomes 3»: a NEW happy tune, different from the folk flute of the earlier
  // pieces — a bright tropical-pop groove at 124 BPM in D major: a syncopated bass (the 3-3-2 "tresillo"), a marimba
  // (sine + 4th harmonic, fast decay) playing the chords in a bouncing pattern, claps on 2 and 4, a shaker on the 16ths,
  // a kick on every beat, and a whistled lead (square-ish, soft) that answers the narration in the gaps.
  // Sections: the night hook is lighter (no kick, pizzicato marimba); a drum roll + riser into «Mas um nome ganha de
  // todos»; from the bell (1810) on, mariachi-flavoured brass stabs (detuned saws) and a bigger groove; a bright end hit.
  // Every sound effect is a real recording (CC0), placed by tools/sfx.py; tools/mix_dynamic.py keeps the voice on top.
  const T = TIMELINE;
  to = 'm';
  const BT0 = (sc, k = 0) => { const b = BEAT_SRC.filter((x) => x[1] === sc)[k]; return b ? b[0] : T.duration; };
  const S = { night: [0, BT0('pedreira')], roll: [BT0('fidalgo') - 1.2, BT0('fidalgo')], mex: [BT0('sino'), T.duration] };
  const inR = (t, a) => t >= a[0] && t < a[1];
  const BPM = 124, BEAT = 60 / BPM, BAR = BEAT * 4;
  // I – vi – IV – V in D, then I – iii – IV – V
  const CH = [['D2', ['D4', 'F#4', 'A4']], ['B1', ['B3', 'D4', 'F#4']], ['G2', ['G3', 'B3', 'D4']], ['A2', ['A3', 'C#4', 'E4']],
              ['D2', ['D4', 'F#4', 'A4']], ['F#2', ['F#3', 'A3', 'C#4']], ['G2', ['G3', 'B3', 'D4']], ['A2', ['A3', 'C#4', 'E4']]];
  const marimba = (t, f, vel, pan = 0) => {
    const o = osc('sine', f, t, t + 0.5), o2 = osc('sine', f * 4, t, t + 0.12), g = ac.createGain(), g2 = ac.createGain();
    env(g, t, 0.003, vel, 0.32); env(g2, t, 0.002, vel * 0.35, 0.06); o.connect(g); o2.connect(g2); out(g, pan, 0.18); out(g2, pan, 0.1);
  };
  const whistle = (t, n, d, vel) => {
    const f = nz(n), o = osc('triangle', f, t, t + d + 0.1), lfo = osc('sine', 6, t, t + d + 0.1), lg = ac.createGain(); lg.gain.value = f * 0.01; lfo.connect(lg); lg.connect(o.frequency);
    o.frequency.setValueAtTime(f * 0.96, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.05);
    const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.03); g.gain.setValueAtTime(vel, t + d * 0.65); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); out(g, 0.1, 0.3);
  };
  const brass = (t, notes, d, vel) => notes.forEach((n, k) => { for (const dt of [-6, 6]) { const o = osc('sawtooth', nz(n), t, t + d + 0.1); o.detune.value = dt; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(600, t); lp.frequency.exponentialRampToValueAtTime(2600, t + 0.05); lp.frequency.exponentialRampToValueAtTime(900, t + d); const g = ac.createGain(); env(g, t, 0.02, vel, d); o.connect(lp); lp.connect(g); out(g, -0.25 + k * 0.25, 0.25); } });
  const kick = (t, v) => { const k = osc('sine', 120, t, t + 0.3); k.frequency.exponentialRampToValueAtTime(48, t + 0.12); const g = ac.createGain(); env(g, t, 0.002, v, 0.24); k.connect(g); out(g); };
  const clap = (t, v) => { for (const dt of [0, 0.012, 0.024]) noiseHit(t + dt, 0.09, 'bandpass', 1500, 0.9, v, 0, 0.25); };
  const TUNE = [[0, 'F#5', 0.5], [0.75, 'A5', 0.25], [1, 'A5', 0.5], [1.5, 'B5', 0.5], [2, 'A5', 0.75], [3, 'F#5', 0.5], [3.5, 'E5', 0.5],
                [4, 'D5', 0.5], [4.75, 'E5', 0.25], [5, 'F#5', 0.5], [5.5, 'E5', 0.5], [6, 'D5', 1.5]];
  const TUNE2 = [[0, 'A5', 0.5], [0.5, 'B5', 0.5], [1, 'C#6', 0.5], [1.5, 'B5', 0.5], [2, 'A5', 1], [3, 'F#5', 1],
                 [4, 'G5', 0.5], [4.5, 'F#5', 0.5], [5, 'E5', 0.5], [5.5, 'C#5', 0.5], [6, 'D5', 1.5]];
  const spoken = (t) => T.narration.some((n) => t >= n.t0 - 0.05 && t < n.t1 + 0.05);
  const TRES = [0, 0.75, 1.5, 2, 2.75, 3.5];   // the tresillo bass pattern, in beats
  for (let bar = 0; bar * BAR < T.duration - 0.2; bar++) {
    const t0 = bar * BAR, [root, tri] = CH[bar % 8], night = inR(t0, S.night), mex = inR(t0, S.mex), roll = inR(t0 + BAR * 0.5, S.roll);
    const v = night ? 0.6 : mex ? 1.15 : 0.9;
    // bass (tresillo), fifth on the "and"
    for (const [i, bt] of TRES.entries()) { const t = t0 + bt * BEAT; if (t > T.duration - 0.25 || roll) continue; bass(t, nz(root) * (i % 3 === 1 ? 1.5 : 1) * (i >= 3 ? 1 : 1), 0.17 * v); }
    for (let b = 0; b < 4; b++) {
      const t = t0 + b * BEAT; if (t > T.duration - 0.25) continue;
      if (!night && !roll) kick(t, 0.24 * v);
      if ((b === 1 || b === 3) && !roll) clap(t, (night ? 0.03 : 0.07) * v);
      for (let s16 = 0; s16 < 4; s16++) noiseHit(t + s16 * BEAT / 4, 0.04, 'highpass', 8000, 0.7, (s16 % 2 ? 0.016 : 0.028) * v, 0.3, 0.05);
      // marimba: chord tones bouncing 1-3-5-3 on the 8ths
      if (!roll) [0, 0.5].forEach((h, j) => { const n = tri[[0, 2, 1, 2][(b * 2 + j) % 4]]; marimba(t + h * BEAT, nz(n) * (night ? 2 : 1), (night ? 0.05 : 0.065) * v, j ? 0.3 : -0.3); });
    }
    if (mex) { // mariachi stabs on the offbeats of 2 and 4
      for (const bt of [1.5, 3.5]) { const t = t0 + bt * BEAT; if (t < T.duration - 0.4) brass(t, tri.map((n) => n.replace(/(\d)/, (d) => String(+d + 1))), 0.22, 0.03); } }
    // the whistled lead: only in the gaps of the narration (always in the Mexican ending's bars without speech)
    const tune = bar % 4 < 2 ? TUNE : TUNE2, half = bar % 2;
    for (const [bt, n, len] of tune) { const b2 = bt - half * 4; if (b2 < 0 || b2 >= 4) continue; const t = t0 + b2 * BEAT; if (t > T.duration - 0.4 || spoken(t + 0.05) || roll) continue;
      whistle(t, n, len * BEAT * 0.95, (mex ? 0.06 : 0.045) * (night ? 0.7 : 1)); }
  }
  // the night hook: a soft pad under the street
  pad(0.2, S.night[1], ['D3', 'A3', 'F#4'], 0.014, { cut: 1200, att: 0.6, rel: 0.4, type: 'triangle' });
  // the drum roll + riser into «Mas um nome ganha de todos»
  for (let t = S.roll[0]; t < S.roll[1]; t += 0.045) noiseHit(t, 0.05, 'bandpass', 900, 0.8, 0.02 + 0.05 * (t - S.roll[0]) / 1.2, 0, 0.2);
  riser(S.roll[0], S.roll[1], 0.05); kick(S.roll[1], 0.3); chime(S.roll[1], [nz('D5'), nz('F#5'), nz('A5')], 0.05, 0);
  // the bell section opens with a big brass chord
  brass(S.mex[0] + 0.05, ['D4', 'F#4', 'A4', 'D5'], 0.9, 0.035);
  // the final hit: D major, brass + chime + bass
  { const tEnd = T.duration - 1.2; brass(tEnd, ['D4', 'F#4', 'A4', 'D5'], 1.0, 0.04); chime(tEnd, [nz('D6'), nz('F#6'), nz('A6')], 0.06, 0); bass(tEnd, nz('D2'), 0.22); kick(tEnd, 0.3); }
