  // SCORE BODY (inside buildScore) for «Se você fosse Jeffrey Epstein»: a modern pop bed that follows the story.
  // 100 BPM in A minor, vi–IV–I–V (Am F C G); kick on 1 and 3, clap on 2 and 4, 8th hats, a plucked chord on the
  // off-beats, a glockenspiel riff (softer while the voice speaks). Sections: «dark» (the mistake → the videos
  // follow her: no hats, a low pad, a heartbeat kick), «sad» (the worst comes from home → Beirut: a pad only),
  // «up» (the reinvention, the jewellery, Paris: brighter, a whistle in the gaps), and a big ending with a chime.
  const T = TIMELINE;
  to = 'm';
  const BT0 = (sc) => { const b = BEAT_SRC.find((x) => x[1] === sc); return b ? b[0] : 0; };
  const S = { dark: [BT0('bali'), BT0('multa')], sad: [BT0('salario'), BT0('onlyfans')], up: [BT0('onlyfans'), BT0('explode')], up2: [BT0('lembra'), BT0('zoo')], end: [BT0('menina'), T.duration + 1] };   // «Se você fosse Bonnie Blue»
  const inR = (t, a) => t >= a[0] && t < a[1];
  const BPM = 100, BEAT = 60 / BPM, BAR = BEAT * 4;
  const CH = [['A1', ['A3', 'C4', 'E4', 'A4']], ['F1', ['A3', 'C4', 'F4', 'A4']], ['C2', ['G3', 'C4', 'E4', 'G4']], ['G1', ['G3', 'B3', 'D4', 'G4']]];
  const spoken = (t) => T.narration.some((n) => t >= n.t0 - 0.05 && t < n.t1 + 0.05);
  const glock = (t, n, vel, pan = 0) => {
    const f = nz(n), g = ac.createGain(); env(g, t, 0.002, vel, 0.55); osc('sine', f, t, t + 0.6).connect(g);
    const g2 = ac.createGain(); env(g2, t, 0.001, vel * 0.35, 0.09); osc('sine', f * 4.07, t, t + 0.15).connect(g2); g2.connect(g); out(g, pan, 0.3);
  };
  const whistle = (t, n, d, vel) => {
    const f = nz(n), o = osc('sine', f * 0.94, t, t + d + 0.1); o.frequency.exponentialRampToValueAtTime(f, t + 0.05);
    const lfo = osc('sine', 6.2, t, t + d + 0.1), lg = ac.createGain(); lg.gain.value = f * 0.01; lfo.connect(lg); lg.connect(o.frequency);
    const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.03); g.gain.setValueAtTime(vel, t + d * 0.75); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); out(g, 0.1, 0.3);
  };
  const RIFF = [[0, 3, 0], [1, 2, 0], [2, 1, 1], [3, 3, 0], [4, 2, 1], [5, 3, 0], [6, 1, 1], [7, 0, 1]];
  const TUNE = [[0, 'E5', 0.5], [0.5, 'A5', 0.5], [1, 'C6', 1], [2, 'B5', 0.5], [2.5, 'A5', 0.5], [3, 'G5', 1],
                [4, 'A5', 0.5], [4.5, 'G5', 0.5], [5, 'E5', 0.5], [5.5, 'D5', 0.5], [6, 'E5', 1.5]];
  const kick = (t, v) => { const k = osc('sine', 140, t, t + 0.3); k.frequency.exponentialRampToValueAtTime(42, t + 0.14); const g = ac.createGain(); env(g, t, 0.002, 0.34 * v, 0.24); k.connect(g); out(g); };
  for (let bar = 0; bar * BAR < T.duration - 0.2; bar++) {
    const t0 = bar * BAR, [root, tri] = CH[bar % 4];
    for (let e = 0; e < 8; e++) {
      const t = t0 + e * BEAT / 2; if (t > T.duration - 0.3) continue;
      const dark = inR(t, S.dark), sad = inR(t, S.sad), up = inR(t, S.up) || inR(t, S.up2), sp = spoken(t + 0.02);
      const v = sad ? 0.35 : dark ? 0.7 : up ? 1.15 : 1;
      if (!sad) bass(t, nz(root) * (e === 3 || e === 7 ? 2 : 1), (e % 2 ? 0.09 : 0.15) * v);
      if (sad) continue;
      if (e === 0 || e === 4 || (e === 5 && !dark)) kick(t, v);
      if (dark && (e === 1)) kick(t, 0.6);   // the heartbeat
      if (!dark && (e === 2 || e === 6)) { noiseHit(t, 0.12, 'bandpass', 1500, 0.9, 0.09 * v, -0.1, 0.2); noiseHit(t + 0.012, 0.09, 'bandpass', 2200, 1.2, 0.05 * v, 0.1, 0.2); }
      if (!dark) noiseHit(t, 0.04, 'highpass', 8000, 0.8, (e % 2 ? 0.02 : 0.03) * v, 0.3, 0.04);
      if (e % 2) tri.forEach((n, k) => pluck(t + k * 0.006, nz(n), 0.03 * v, -0.3 + k * 0.2, 0.14, dark ? 1800 : 4200, 0.1));
      const [, ci, upO] = RIFF[e]; if (!dark) glock(t, tri[ci].replace(/\d/, (d) => String(+d + 1 + upO)), (sp ? 0.018 : 0.045) * v, 0.25);
    }
    const half = bar % 2;
    for (const [bt, n, len] of TUNE) { const b2 = bt - half * 4; if (b2 < 0 || b2 >= 4) continue; const t = t0 + b2 * BEAT; if (t > T.duration - 0.4) continue;
      const up = inR(t, S.up) || inR(t, S.up2), end = inR(t, S.end); if (!(up || end) || (!end && spoken(t + 0.05))) continue;
      whistle(t, n, len * BEAT * 0.9, end ? 0.055 : 0.04); }
  }
  blip(0.0, 300, 1400, 0.3, 0.08);
  pad(S.dark[0], S.dark[1], ['A3', 'C4', 'E4'], 0.018, { cut: 900, att: 0.6, rel: 0.8 });
  pad(S.sad[0], S.sad[1], ['A3', 'C4', 'E4', 'G4'], 0.022, { cut: 1300, att: 0.6, rel: 1.0, type: 'triangle' });
  pad(S.end[0], S.end[1], ['A3', 'C4', 'E4'], 0.02, { cut: 2400, att: 0.3, rel: 0.4 });
  { const tEnd = T.duration - 1.2; chime(tEnd, [nz('A5'), nz('C6'), nz('E6')], 0.07, 0); bass(tEnd, nz('A1'), 0.22); kick(tEnd, 1.2); }
