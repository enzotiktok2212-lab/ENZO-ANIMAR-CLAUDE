  // SCORE BODY (inside buildScore) for "nascer em março": only the MUSIC bed is synthesized here (a light
  // ukulele-pop loop in D, softer in the dull/hot passages, a music box + pad at the pyramid and the day/night fact).
  // Every sound effect is a real recording (CC0), placed by tools/sfx.py on the cuts and on what happens in each
  // scene; tools/mix_dynamic.py keeps the voice on top.
  const T = TIMELINE;
  to = 'm';
  const BT0 = (sc, k = 0) => BEAT_SRC.filter((b) => b[1] === sc)[k][0];
  const S = {
    cold: [BT0('boring'), BT0('hospitalFront')],
    sad: [BT0('heatComplain'), BT0('youNo')],
    night: [BT0('serpent'), BT0('ageCard', 4)],
    warm: [BT0('sunForYou'), T.duration],
  };
  const inR = (t, a) => t >= a[0] && t < a[1];
  const BPM = 118, BT = 60 / BPM, BAR = BT * 4;
  const prog = [['D4', 'Fs4', 'A4'], ['B3', 'D4', 'Fs4'], ['G3', 'B3', 'D4'], ['A3', 'Cs4', 'E4']];
  const roots = ['D3', 'B2', 'G2', 'A2'];
  const melody = ['A5', 'Fs5', 'E5', 'D5', 'E5', 'Fs5', 'A5', 'B5', 'A5', 'Fs5', 'D5', 'E5', 'Fs5', 'E5', 'D5', 'A4'];
  for (let bar = 0; bar * BAR < T.duration - 0.3; bar++) {
    const t0 = bar * BAR;
    for (let b8 = 0; b8 < 8; b8++) {
      const t = t0 + b8 * BT / 2; if (t > T.duration - 0.2 || t < 2.4) continue;   // the hook is the baby: no music under the cry
      if (inR(t, S.night)) continue;
      const ch = prog[bar % 4], soft = inR(t, S.cold) || inR(t, S.sad), v = soft ? 0.45 : 1;
      if ([0, 3, 4, 7].includes(b8)) ch.forEach((n, k) => pluck(t + k * 0.011, nz(n), 0.08 * v, -0.25 + k * 0.25, 0.3, soft ? 1500 : 3200, 0.15));
      if (b8 % 4 === 0) bass(t, nz(roots[bar % 4]), 0.12 * v);
      if (b8 === 6) bass(t, nz(roots[bar % 4]) * 1.5, 0.07 * v);
      if (soft) continue;
      noiseHit(t, 0.04, 'highpass', 8000, 0.8, b8 % 2 ? 0.03 : 0.045, 0.25);
      if (b8 === 0 || b8 === 4 || b8 === 5) { const k = osc('sine', 140, t, t + 0.25); k.frequency.exponentialRampToValueAtTime(45, t + 0.12); const g = ac.createGain(); env(g, t, 0.003, 0.28, 0.18); k.connect(g); out(g); }
      if (b8 === 2 || b8 === 6) noiseHit(t, 0.12, 'bandpass', 1700, 1.2, 0.1, -0.05, 0.25);
    }
    if (bar % 2 === 1 && !inR(t0, S.night) && !inR(t0, S.cold) && !inR(t0, S.sad) && t0 > 2) for (let k = 0; k < 4; k++) chime(t0 + k * BT, [nz(melody[(bar * 2 + k) % 16])], 0.035, 0.2);
  }
  { const [a, b] = S.night, tune = ['A5', 'Fs5', 'D5', 'Fs5', 'A5', 'B5', 'A5', 'Fs5'];
    pad(a, b + 0.4, ['D4', 'Fs4', 'A4'], 0.026, { cut: 1300, att: 0.4, rel: 0.8 });
    for (let t = a + 0.1, i = 0; t < b - 0.2; t += 0.32, i++) chime(t, [nz(tune[i % 8])], 0.04, 0.3); }
  pad(S.warm[0], T.duration, ['D4', 'Fs4', 'A4', 'Cs5'], 0.018, { cut: 1800, att: 0.6, rel: 1.0 });
  pad(S.sad[0], S.sad[1], ['B3', 'D4', 'Fs4'], 0.02, { cut: 1100, att: 0.3, rel: 0.4 });
