  // SCORE BODY (inside buildScore) for "onde você vai nascer · favela": only the MUSIC bed is synthesized here — a light
  // funk carioca groove (130 BPM, the "tamborzão" kick + hand-drum pattern, an 808 bass and a short synth stab),
  // soft under the facts, full at the baile funk, a riser into the hook's pin and a music-box tag on the outro.
  // Every sound effect is a real recording (CC0), placed by tools/sfx.py; tools/mix_dynamic.py keeps the voice on top.
  const T = TIMELINE;
  to = 'm';
  const BT0 = (sc, k = 0) => BEAT_SRC.filter((b) => b[1] === sc)[k][0];
  const S = {
    hook: [0, BT0('zoomRio')],
    soft: [BT0('plant'), BT0('rocinha')],
    baile: [BT0('baile'), BT0('mj')],
    outro: [BT0('outro'), T.duration],
  };
  const inR = (t, a) => t >= a[0] && t < a[1];
  const BPM = 130, ST = 60 / BPM / 4, BAR = ST * 16;
  // tamborzão: kick on 16ths 0,3,6,10,13 ; the hand drum (tom) on 2,5,8,11,14 ; a clap on 4,12
  const KICK = [0, 3, 6, 10, 13], TOM = [2, 5, 8, 11, 14], CLAP = [4, 12];
  const roots = ['A1', 'A1', 'F1', 'G1'], stab = [['A4', 'C5', 'E5'], ['A4', 'C5', 'E5'], ['F4', 'A4', 'C5'], ['G4', 'B4', 'D5']];
  riser(0.0, BT0('zoomRio') - 0.05, 0.05);
  for (let bar = 0; bar * BAR + S.hook[1] < T.duration - 0.3; bar++) {
    const t0 = S.hook[1] + bar * BAR;
    for (let s = 0; s < 16; s++) {
      const t = t0 + s * ST; if (t > T.duration - 0.2) continue;
      if (inR(t, S.outro)) continue;
      const big = inR(t, S.baile), soft = inR(t, S.soft), v = big ? 1.25 : soft ? 0.45 : 0.75;
      if (KICK.includes(s)) { const k = osc('sine', 150, t, t + 0.3); k.frequency.exponentialRampToValueAtTime(42, t + 0.14); const g = ac.createGain(); env(g, t, 0.003, 0.3, 0.2 * v); k.connect(g); out(g); }
      if (TOM.includes(s) && !soft) noiseHit(t, 0.1, 'bandpass', s % 3 ? 420 : 300, 3, 0.1 * v, s % 2 ? -0.3 : 0.3, 0.15);
      if (CLAP.includes(s)) noiseHit(t, 0.12, 'bandpass', 1500, 1.1, (soft ? 0.05 : 0.1) * v, 0, 0.3);
      if (s % 2 === 0 && !soft) noiseHit(t, 0.03, 'highpass', 8500, 0.8, 0.03 * v, 0.2);
      if (s === 0 || s === 10) bass(t, nz(roots[bar % 4]), (soft ? 0.08 : 0.14) * v);
      if ((s === 4 || s === 7) && !soft) stab[bar % 4].forEach((n, k) => pluck(t + k * 0.008, nz(n), 0.05 * v, -0.2 + k * 0.2, 0.18, big ? 4200 : 2600, 0.2));
    }
  }
  { const [a, b] = S.outro, tune = ['E5', 'C5', 'A4', 'C5', 'E5', 'G5', 'E5', 'A5'];
    pad(a, b, ['A3', 'C4', 'E4'], 0.024, { cut: 1500, att: 0.3, rel: 0.8 });
    for (let t = a + 0.1, i = 0; t < b - 0.2; t += 0.3, i++) chime(t, [nz(tune[i % 8])], 0.04, 0.3); }
  pad(S.soft[0], S.soft[1], ['A3', 'C4', 'E4'], 0.018, { cut: 1200, att: 0.3, rel: 0.4 });
