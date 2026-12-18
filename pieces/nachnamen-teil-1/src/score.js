  // SCORE BODY (inside buildScore) for "Was dein Nachname bedeutet": a HAPPY folk tune (a medieval village fair):
  // 118 BPM in G major, a bouncy oom-pah bass, a strummed lute (plucked triads on the off-beats), a tambourine and a
  // frame drum, and a whistled-flute melody (sine + vibrato) that plays in the gaps between sentences. It drops to a
  // lighter texture under the Teutoburg forest and the Rhine, swells at "Und die ganz Großen?" and ends on a bright cadence.
  // Every sound effect is a real recording (CC0), placed by tools/sfx.py; tools/mix_dynamic.py keeps the voice on top.
  const T = TIMELINE;
  to = 'm';
  const BT0 = (sc, k = 0) => BEAT_SRC.filter((b) => b[1] === sc)[k][0];
  const S = { mist: [BT0('legionen'), BT0('wolf')], big: [BT0('grossen'), BT0('sen')], end: [BT0('mehlende'), T.duration] };
  const inR = (t, a) => t >= a[0] && t < a[1];
  const BPM = 118, BEAT = 60 / BPM, BAR = BEAT * 4;
  const CH = [['G2', ['G4', 'B4', 'D5']], ['D2', ['F#4', 'A4', 'D5']], ['E2', ['E4', 'G4', 'B4']], ['C2', ['E4', 'G4', 'C5']],
              ['G2', ['G4', 'B4', 'D5']], ['C2', ['E4', 'G4', 'C5']], ['D2', ['F#4', 'A4', 'D5']], ['G2', ['G4', 'B4', 'D5']]];
  // the flute: a short sine voice with vibrato, a breathy attack
  const flute = (t, n, d, vel) => {
    const f = nz(n), o = osc('sine', f, t, t + d + 0.1), lfo = osc('sine', 5.5, t, t + d + 0.1), lg = ac.createGain(); lg.gain.value = f * 0.008; lfo.connect(lg); lg.connect(o.frequency);
    const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.04); g.gain.setValueAtTime(vel, t + d * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    const o2 = osc('triangle', f * 2, t, t + d + 0.1), g2 = ac.createGain(); g2.gain.value = 0.12; o2.connect(g2); g2.connect(g);
    o.connect(g); out(g, 0.15, 0.35); noiseHit(t, 0.05, 'bandpass', f * 2, 2, vel * 0.25, 0.15);
  };
  // the tune (2 bars = 8 beats), notes as [beat, note, length in beats]
  const TUNE = [[0, 'D5', 0.5], [0.5, 'B4', 0.5], [1, 'G4', 0.5], [1.5, 'B4', 0.5], [2, 'D5', 1], [3, 'E5', 0.5], [3.5, 'D5', 0.5],
                [4, 'C5', 0.5], [4.5, 'A4', 0.5], [5, 'F#4', 0.5], [5.5, 'A4', 0.5], [6, 'G4', 1.5]];
  const TUNE2 = [[0, 'G5', 0.5], [0.5, 'F#5', 0.5], [1, 'E5', 0.5], [1.5, 'D5', 0.5], [2, 'E5', 1], [3, 'C5', 1],
                 [4, 'D5', 0.5], [4.5, 'B4', 0.5], [5, 'A4', 0.5], [5.5, 'B4', 0.5], [6, 'G4', 1.5]];
  const spoken = (t) => T.narration.some((n) => t >= n.t0 - 0.05 && t < n.t1 + 0.05);
  // a quick bright swoosh-riser into the first word
  for (let bar = 0; bar * BAR < T.duration - 0.2; bar++) {
    const t0 = bar * BAR, [root, tri] = CH[bar % 8];
    for (let b = 0; b < 4; b++) {
      const t = t0 + b * BEAT; if (t > T.duration - 0.25) continue;
      const mist = inR(t, S.mist), big = inR(t, S.big), end = inR(t, S.end), v = mist ? 0.5 : big ? 1.2 : 0.85;
      // oom-pah: bass on 1 and 3 (root / fifth), the lute chord on 2 and 4 (+ off-beat 8ths)
      if (b % 2 === 0) bass(t, nz(b === 0 ? root : root.replace(/\d/, (d) => d)) * (b === 2 ? 1.5 : 1), 0.16 * v);
      else tri.forEach((n, k) => pluck(t + k * 0.012, nz(n), 0.045 * v, -0.3 + k * 0.3, 0.22, 3600, 0.2));
      tri.forEach((n, k) => pluck(t + BEAT / 2 + k * 0.01, nz(n) * (k === 2 ? 1 : 1), 0.022 * v, 0.3 - k * 0.3, 0.14, 4200, 0.15));
      // frame drum on 1, tambourine jingles on every 8th, a clap on 4
      if (b === 0 && !mist) { const k = osc('sine', 110, t, t + 0.3); k.frequency.exponentialRampToValueAtTime(55, t + 0.15); const g = ac.createGain(); env(g, t, 0.003, 0.26, 0.25 * v); g.gain.value; k.connect(g); out(g); }
      if (b === 2 && !mist) { const k = osc('sine', 130, t, t + 0.25); k.frequency.exponentialRampToValueAtTime(70, t + 0.12); const g = ac.createGain(); env(g, t, 0.003, 0.14, 0.2); k.connect(g); out(g); }
      for (const h of [0, 0.5]) noiseHit(t + h * BEAT, 0.07, 'highpass', 7000, 0.8, (h ? 0.028 : 0.04) * v, 0.35, 0.1);
      if (b === 3 && !mist) noiseHit(t, 0.12, 'bandpass', 1600, 1.0, 0.06 * v, -0.1, 0.25);
    }
    // the flute tune: only where nobody speaks (it answers the narration), always in the end and the big swell
    const tune = bar % 4 < 2 ? TUNE : TUNE2, half = bar % 2;
    for (const [bt, n, len] of tune) { const b2 = bt - half * 4; if (b2 < 0 || b2 >= 4) continue; const t = t0 + b2 * BEAT; if (t > T.duration - 0.4) continue;
      const end = inR(t, S.end), big = inR(t, S.big); if (!end && !big && spoken(t + 0.05)) continue;
      flute(t, n, len * BEAT * 0.95, (end || big ? 0.07 : 0.05) * (inR(t, S.mist) ? 0.6 : 1)); }
  }
  // the river mist: a soft high pad
  pad(S.mist[0], S.mist[1], ['G3', 'D4', 'B4'], 0.018, { cut: 1400, att: 0.4, rel: 0.5, type: 'triangle' });
  // the big swell and the final cadence (G – D – G, a bell)
  pad(S.big[0], S.big[1], ['G3', 'B3', 'D4'], 0.02, { cut: 1800, att: 0.2, rel: 0.3 });
  { const tEnd = T.duration - 1.1; chime(tEnd, [nz('G5'), nz('B5'), nz('D6')], 0.06, 0); bass(tEnd, nz('G2'), 0.2); }
