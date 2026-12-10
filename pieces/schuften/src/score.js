  // SCORE BODY (inside buildScore) for «Schuften vs Zocken»: the Nomes bop turned to A minor and 124 BPM (a cheeky groove, not the kids tune).
  // 132 BPM in C major, I–V–vi–IV with a turnaround; a jumpy staccato bass (root–octave), a ukulele strumming
  // 8ths, a kick on every beat + claps on 2 and 4 + a shaker on the 16ths, a bright glockenspiel riff that never stops
  // (softer while the voice speaks) and a whistle melody in the gaps. Lighter under the Raimundo poem (mist), a big
  // swell at «E os fortes?», and a «ta-da» at the end.
  // Every sound effect is a real recording (CC0), placed by tools/sfx.py; tools/mix_dynamic.py keeps the voice on top.
  const T = TIMELINE;
  to = 'm';
  const BT0 = (sc, k = 0) => BEAT_SRC.filter((b) => b[1] === sc)[k][0];
  const S = { mist: [BT0('month'), BT0('kevmonth')], big: [BT0('boom'), BT0('ask')], end: [BT0('ask'), T.duration] };
  const inR = (t, a) => t >= a[0] && t < a[1];
  const BPM = 124, BEAT = 60 / BPM, BAR = BEAT * 4;
  const CH = [['A2', ['A3', 'C4', 'E4', 'A4']], ['F2', ['A3', 'C4', 'F4', 'A4']], ['C2', ['C4', 'E4', 'G4', 'C5']], ['G2', ['B3', 'D4', 'G4', 'B4']],
              ['A2', ['A3', 'C4', 'E4', 'A4']], ['F2', ['A3', 'C4', 'F4', 'A4']], ['D2', ['A3', 'D4', 'F4', 'A4']], ['E2', ['G#3', 'B3', 'E4', 'G#4']]];
  const spoken = (t) => T.narration.some((n) => t >= n.t0 - 0.05 && t < n.t1 + 0.05);
  // glockenspiel: sine + a fast-dying 4x partial, a tiny click of metal
  const glock = (t, n, vel, pan = 0) => {
    const f = nz(n), g = ac.createGain(); env(g, t, 0.002, vel, 0.55); osc('sine', f, t, t + 0.6).connect(g);
    const g2 = ac.createGain(); env(g2, t, 0.001, vel * 0.35, 0.09); osc('sine', f * 4.07, t, t + 0.15).connect(g2); g2.connect(g); out(g, pan, 0.3);
  };
  // whistle: sine with a quick scoop up into the note and vibrato
  const whistle = (t, n, d, vel) => {
    const f = nz(n), o = osc('sine', f * 0.94, t, t + d + 0.1); o.frequency.exponentialRampToValueAtTime(f, t + 0.05);
    const lfo = osc('sine', 6.2, t, t + d + 0.1), lg = ac.createGain(); lg.gain.value = f * 0.01; lfo.connect(lg); lg.connect(o.frequency);
    const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.03); g.gain.setValueAtTime(vel, t + d * 0.75); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); out(g, 0.1, 0.3);
  };
  // the riff (1 bar, 8ths) follows the chord: [8th index, chord-tone index (0..3), octave up?]
  const RIFF = [[0, 3, 0], [1, 2, 0], [2, 3, 0], [3, 1, 1], [4, 2, 1], [5, 3, 0], [6, 1, 1], [7, 2, 0]];
  // the whistle tune (2 bars, beats)
  const TUNE = [[0, 'E5', 0.5], [0.5, 'G5', 0.5], [1, 'C6', 1], [2, 'B5', 0.5], [2.5, 'G5', 0.5], [3, 'A5', 1],
                [4, 'G5', 0.5], [4.5, 'E5', 0.5], [5, 'F5', 0.5], [5.5, 'D5', 0.5], [6, 'C5', 1.5]];
  const kick = (t, v) => { const k = osc('sine', 150, t, t + 0.25); k.frequency.exponentialRampToValueAtTime(48, t + 0.12); const g = ac.createGain(); env(g, t, 0.002, 0.3 * v, 0.2); k.connect(g); out(g); };
  for (let bar = 0; bar * BAR < T.duration - 0.2; bar++) {
    const t0 = bar * BAR, [root, tri] = CH[bar % 8];
    for (let e = 0; e < 8; e++) {
      const t = t0 + e * BEAT / 2; if (t > T.duration - 0.3) continue;
      const mist = inR(t, S.mist), big = inR(t, S.big), v = mist ? 0.5 : big ? 1.2 : 1, sp = spoken(t + 0.02);
      // bass: root on the beat, octave on the «and» (bouncy), a walk-up at the end of the bar
      bass(t, nz(root) * (e % 2 ? 2 : 1) * (e === 7 ? 1.122 : 1), (e % 2 ? 0.11 : 0.17) * v);
      // ukulele strum on every 8th, down-up (accents on the off-beats)
      tri.forEach((n, k) => pluck(t + (e % 2 ? (3 - k) : k) * 0.008, nz(n), (e % 2 ? 0.04 : 0.026) * v, -0.35 + k * 0.2, 0.16, 4600, 0.12));
      // drums: kick on every beat, clap on 2 and 4, shaker on the 16ths
      if (!mist && e % 2 === 0) kick(t, v);
      if (!mist && (e === 2 || e === 6)) { noiseHit(t, 0.12, 'bandpass', 1500, 0.9, 0.09 * v, -0.1, 0.2); noiseHit(t + 0.012, 0.09, 'bandpass', 2200, 1.2, 0.05 * v, 0.1, 0.2); }
      for (const h of [0, 0.25]) noiseHit(t + h * BEAT, 0.05, 'highpass', 8000, 0.8, (h ? 0.022 : 0.034) * v, 0.3, 0.05);
      // the glockenspiel riff: always there, softer while the voice speaks
      const [, ci, up] = RIFF[e]; glock(t, tri[ci].replace(/\d/, (d) => String(+d + 1 + up)), (sp ? 0.022 : 0.05) * v, 0.25);
    }
    // the whistle tune: only in the gaps, always in the swell and the end
    const half = bar % 2;
    for (const [bt, n, len] of TUNE) { const b2 = bt - half * 4; if (b2 < 0 || b2 >= 4) continue; const t = t0 + b2 * BEAT; if (t > T.duration - 0.4) continue;
      const end = inR(t, S.end), big = inR(t, S.big); if (!end && !big && spoken(t + 0.05)) continue;
      whistle(t, n, len * BEAT * 0.9, (end || big ? 0.06 : 0.045) * (inR(t, S.mist) ? 0.6 : 1)); }
  }
  // a bright riser into the very first word
  blip(0.0, 400, 1600, 0.25, 0.08);
  pad(S.mist[0], S.mist[1], ['A3', 'C4', 'E4'], 0.016, { cut: 1600, att: 0.3, rel: 0.4, type: 'triangle' });
  pad(S.big[0], S.big[1], ['C4', 'E4', 'G4'], 0.02, { cut: 2200, att: 0.2, rel: 0.3 });
  { const tEnd = T.duration - 1.1; chime(tEnd, [nz('A5'), nz('C6'), nz('E6')], 0.07, 0); bass(tEnd, nz('A1'), 0.22); kick(tEnd, 1.2); }
