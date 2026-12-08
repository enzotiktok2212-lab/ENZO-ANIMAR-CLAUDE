  // SCORE BODY (inside buildScore) for «Nomes 1»: a NEW cheerful tune, unlike the flute (1–2), marimba (3), polka-ska (4)
  // and ukulele-whistle (5): a bouncy PIZZICATO-AND-GLOCKENSPIEL march at 120 BPM in A major. Plucked strings play
  // offbeat chords, a tuba-like bass walks root–fifth, finger-snaps on 2 and 4, a soft brush kick, and a glockenspiel
  // melody that only sings in the gaps of the voice. During «o próximo… ninguém tem coragem» it drops to a creeping
  // tiptoe (bass + single pizz notes) so the suspense reads; a snap fill brings it back; a roll + riser lead into the
  // final question, which is a stop-time; a bright A-major end hit.
  const T = TIMELINE;
  to = 'm';
  const BT0 = (sc, k = 0) => { const b = BEAT_SRC.filter((x) => x[1] === sc)[k]; return b ? b[0] : T.duration; };
  const BT1 = (sc) => { const i = BEAT_SRC.findIndex((x) => x[1] === sc); return i >= 0 && BEAT_SRC[i + 1] ? BEAT_SRC[i + 1][0] : T.duration; };
  const S = { tiptoe: [BT0('proximo'), BT1('proximo')], roll: [BT0('pergunta') - 1.5, BT0('pergunta')], stop: [BT0('pergunta'), T.duration] };
  const inR = (t, a) => t >= a[0] && t < a[1];
  const BPM = 120, BEAT = 60 / BPM, BAR = BEAT * 4;
  // I – IV – V – I, vi – ii – V – I   (A major)
  const CH = [['A1', 'E2', ['A3', 'C#4', 'E4']], ['D2', 'A1', ['D4', 'F#4', 'A4']], ['E2', 'B1', ['E4', 'G#4', 'B4']], ['A1', 'E2', ['C#4', 'E4', 'A4']],
              ['F#2', 'C#2', ['F#3', 'A3', 'C#4']], ['B1', 'F#2', ['D4', 'F#4', 'B4']], ['E2', 'B1', ['D4', 'E4', 'G#4']], ['A1', 'E2', ['C#4', 'E4', 'A4']]];
  const pizz = (t, n, vel, pan = 0) => {   // a plucked string: sawtooth through a fast-closing lowpass
    const f = nz(n), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 2; lp.frequency.setValueAtTime(2600, t); lp.frequency.exponentialRampToValueAtTime(380, t + 0.14);
    const g = ac.createGain(); env(g, t, 0.003, vel, 0.16); osc('sawtooth', f, t, t + 0.22).connect(lp); lp.connect(g); out(g, pan, 0.15);
  };
  const chord = (t, notes, vel) => notes.forEach((n, i) => pizz(t + i * 0.006, n, vel, (i - 1) * 0.25));
  const tuba = (t, n, v, len = 0.32) => {   // a round brassy bass: two detuned squares, lowpassed, soft attack
    const f = nz(n), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; lp.Q.value = 0.8; const g = ac.createGain(); env(g, t, 0.02, v, len);
    osc('square', f, t, t + len + 0.1).connect(lp); osc('square', f * 1.004, t, t + len + 0.1).connect(lp); lp.connect(g); out(g, 0, 0.05);
  };
  const glock = (t, n, vel, pan = 0.15) => {   // a glockenspiel: bright sine + inharmonic partial, long ring
    const f = nz(n); for (const [m, a, d] of [[1, 1, 0.9], [2.76, 0.35, 0.25], [5.4, 0.12, 0.1]]) { const g = ac.createGain(); env(g, t, 0.001, vel * a, d); osc('sine', f * m, t, t + d + 0.1).connect(g); out(g, pan, 0.4); }
  };
  const snap = (t, v) => { noiseHit(t, 0.03, 'bandpass', 2600, 3, v, -0.2, 0.15); noiseHit(t + 0.004, 0.02, 'highpass', 6000, 1, v * 0.5, -0.2, 0.1); };
  const kick = (t, v) => { const k = osc('sine', 100, t, t + 0.2); k.frequency.exponentialRampToValueAtTime(45, t + 0.08); const g = ac.createGain(); env(g, t, 0.003, v, 0.16); k.connect(g); out(g); };
  const brush = (t, v) => noiseHit(t, 0.09, 'highpass', 5000, 0.6, v, 0.3, 0.05);
  // the glock tune: two 2-bar phrases, bouncy and hummable
  const TUNE = [[0, 'E5', 0.5], [0.5, 'A5', 0.5], [1, 'C#6', 0.5], [1.5, 'A5', 0.5], [2, 'B5', 1], [3, 'G#5', 1],
                [4, 'A5', 0.5], [4.5, 'F#5', 0.5], [5, 'E5', 0.5], [5.5, 'C#5', 0.5], [6, 'E5', 1.5]];
  const TUNE2 = [[0, 'F#5', 0.5], [0.5, 'A5', 0.5], [1, 'D6', 1], [2, 'B5', 0.5], [2.5, 'G#5', 0.5], [3, 'E5', 1],
                 [4, 'C#6', 0.5], [4.5, 'B5', 0.5], [5, 'A5', 0.5], [5.5, 'G#5', 0.5], [6, 'A5', 1.5]];
  const spoken = (t, d = 0) => T.narration.some((n) => t + d >= n.t0 - 0.05 && t < n.t1 + 0.05);
  // pickup before the voice
  glock(0.02, 'E5', 0.04); glock(0.02 + BEAT * 0.5, 'A5', 0.045); chord(0.02, CH[0][2], 0.035); tuba(0.02, 'A1', 0.16);
  for (let bar = 0; bar * BAR < T.duration - 0.2; bar++) {
    const t0 = bar * BAR, [root, fifth, tri] = CH[bar % 8], tip = inR(t0 + BAR * 0.5, S.tiptoe), roll = inR(t0 + BAR * 0.5, S.roll) || inR(t0 + BAR, S.roll), stop = inR(t0, S.stop);
    for (let b = 0; b < 4; b++) {
      const t = t0 + b * BEAT; if (t > T.duration - 0.3) continue;
      if (stop) { if (b === 0) { tuba(t, root, 0.15, 0.6); chord(t, tri, 0.03); } continue; }
      if (roll) continue;
      if (tip) { if (b % 2 === 0) tuba(t, b ? fifth : root, 0.1, 0.2); pizz(t + BEAT / 2, tri[b % 3], 0.03, b % 2 ? 0.3 : -0.3); continue; }
      tuba(t, b % 2 ? fifth : root, 0.17);                 // oom
      chord(t + BEAT / 2, tri, 0.026);                     // pah (offbeat)
      kick(t, b % 2 ? 0.07 : 0.13); if (b % 2) snap(t, 0.04);
      brush(t + BEAT / 2, 0.008);
    }
    if (roll || stop) continue;
    const tune = bar % 4 < 2 ? TUNE : TUNE2, half = bar % 2;
    for (const [bt, n, len] of tune) { const b2 = bt - half * 4; if (b2 < 0 || b2 >= 4) continue; const t = t0 + b2 * BEAT, d = len * BEAT; if (t > T.duration - 0.4 || spoken(t, d * 0.6)) continue;
      glock(t, n, tip ? 0.03 : 0.045); }
  }
  // out of the tiptoe: a snap fill and a full chord
  for (let i = 0; i < 4; i++) snap(S.tiptoe[1] - BEAT + i * BEAT / 4, 0.025 + i * 0.008);
  chord(S.tiptoe[1], ['A3', 'C#4', 'E4', 'A4'], 0.04); glock(S.tiptoe[1], 'A5', 0.04);
  // roll + riser into the final question
  for (let t = S.roll[0]; t < S.roll[1]; t += 0.075) snap(t, 0.01 + 0.03 * (t - S.roll[0]) / 1.5);
  riser(S.roll[0], S.roll[1], 0.03); kick(S.roll[1], 0.22); chord(S.roll[1], ['A3', 'C#4', 'E4', 'A4'], 0.04);
  // the final hit: A major
  { const tEnd = T.duration - 0.9; chord(tEnd, ['A3', 'C#4', 'E4', 'A4'], 0.045); glock(tEnd, 'A5', 0.05); glock(tEnd + 0.12, 'E6', 0.04); chime(tEnd, [nz('A6'), nz('C#7'), nz('E7')], 0.045, 0); tuba(tEnd, 'A1', 0.2, 0.7); kick(tEnd, 0.26); }
