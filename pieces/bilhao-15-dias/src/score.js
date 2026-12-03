  // SCORE BODY (inside buildScore) for "1 bilhão em 15 dias": only the MUSIC bed is synthesized here — a dark,
  // expensive trap beat (140 BPM, half-time: 808 kick + long sub, a clap on 3, rolling hats), a minor bell
  // melody for the money montage, a tense pad for the rules and the "serious" turn, a stop on the phone call.
  // Every sound effect is a real recording (CC0), placed by tools/sfx.py; tools/mix_dynamic.py keeps the voice on top.
  const T = TIMELINE;
  to = 'm';
  const BT0 = (sc, k = 0) => BEAT_SRC.filter((b) => b[1] === sc)[k][0];
  const tCall = WORDS.find((w) => w.t0 > BT0('call') && nrm(w.w).startsWith('toca')).t0;
  const S = {
    rules: [BT0('easy'), BT0('accept')],
    spend: [BT0('pix'), BT0('still850')],
    tense: [BT0('still850'), BT0('jet')],
    big: [BT0('jet'), tCall],
    end: [tCall, T.duration],
  };
  const inR = (t, a) => t >= a[0] && t < a[1];
  const BPM = 140, ST = 60 / BPM / 4, BAR = ST * 16;
  const KICK = [0, 7, 10], CLAP = [8], roots = ['A1', 'A1', 'F1', 'E1'], bells = [['A4', 'C5', 'E5'], ['A4', 'C5', 'E5'], ['F4', 'A4', 'C5'], ['E4', 'G4', 'B4']];
  const MEL = ['E5', 'C5', 'A4', 'B4', 'C5', 'E5', 'D5', 'B4'];
  riser(0.0, 0.35, 0.05);
  for (let bar = 0; bar * BAR < T.duration - 0.3; bar++) {
    const t0 = 0.0 + bar * BAR;
    for (let s = 0; s < 16; s++) {
      const t = t0 + s * ST; if (t > T.duration - 0.2) continue;
      if (inR(t, S.end)) continue;
      const tense = inR(t, S.tense), rules = inR(t, S.rules), big = inR(t, S.big) || inR(t, S.spend), v = big ? 1.1 : rules ? 0.6 : tense ? 0.55 : 0.85;
      if (KICK.includes(s) && !(tense && s !== 0)) { const k = osc('sine', 160, t, t + 0.6); k.frequency.exponentialRampToValueAtTime(40, t + 0.12); const g = ac.createGain(); env(g, t, 0.003, 0.5, 0.24 * v); k.connect(g); out(g); }
      if (CLAP.includes(s) && !tense) noiseHit(t, 0.16, 'bandpass', 1600, 1.0, 0.12 * v, 0, 0.35);
      const roll = (bar % 4 === 3 && s >= 12) ? 2 : 1;   // a hat roll at the end of every 4th bar
      if (!tense) for (let r = 0; r < roll; r++) if (s % 2 === 0 || roll > 1) noiseHit(t + r * ST / 2, 0.03, 'highpass', 9000, 0.8, (rules ? 0.02 : 0.035) * v, s % 4 ? 0.25 : -0.25);
      if (s === 0 || s === 7 || s === 10) bass(t, nz(roots[bar % 4]), (tense ? 0.1 : 0.16) * v);
      if (big && (s === 0 || s === 6 || s === 12)) bells[bar % 4].forEach((n, k) => pluck(t + k * 0.01, nz(n), 0.035 * v, -0.3 + k * 0.3, 0.5, 3800, 0.35));
      if (inR(t, S.spend) && s % 4 === 2) chime(t, [nz(MEL[(bar * 4 + s / 4) % 8 | 0])], 0.025, 0.2);
    }
  }
  pad(S.rules[0], S.rules[1], ['A3', 'C4', 'E4'], 0.02, { cut: 1300, att: 0.3, rel: 0.5 });
  pad(S.tense[0], S.tense[1], ['A2', 'E3', 'C4'], 0.026, { cut: 900, att: 0.2, rel: 0.4 });
  pad(S.end[0] + 0.3, T.duration, ['A2', 'D#3', 'A3'], 0.03, { cut: 700, att: 0.8, rel: 1.0 });
