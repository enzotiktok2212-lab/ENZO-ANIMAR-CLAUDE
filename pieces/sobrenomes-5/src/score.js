  // SCORE BODY (inside buildScore) for «Sobrenomes 4»: a NEW, very happy tune — different from the folk flute (1–2) and
  // the tropical marimba (3): a bouncy POLKA-SKA at 150 BPM in F major. An «oom-pah» (bass on 1 and 3, a short brassy
  // chord stab on 2 and 4), a banjo-like pluck rolling the chord on the 8ths, a tambourine on the off-beats, a light kick,
  // and a glockenspiel lead that sings in the gaps of the narration.
  // Sections: the hook starts at once (a 2-beat pickup on the glockenspiel); the castle night (muralha) drops to a
  // tiptoe — pizzicato bass + glockenspiel only — so the tension sounds read clearly; it comes back with a big «pah»;
  // a snare roll + riser into the final question; the question bars are a stop-time; a bright F-major end hit.
  // Every sound effect is a real recording (CC0), placed by tools/sfx.py; tools/mix_dynamic.py keeps the voice on top.
  const T = TIMELINE;
  to = 'm';
  const BT0 = (sc, k = 0) => { const b = BEAT_SRC.filter((x) => x[1] === sc)[k]; return b ? b[0] : T.duration; };
  const S = { tiptoe: [BT0('muralha'), BT0('celular')], roll: [BT0('pergunta') - 1.6, BT0('pergunta')], stop: [BT0('pergunta'), T.duration] };
  const inR = (t, a) => t >= a[0] && t < a[1];
  const BPM = 150, BEAT = 60 / BPM, BAR = BEAT * 4;
  // I – V – vi – IV, then I – V – IV – V   (F major)
  const CH = [['F2', 'C3', ['F4', 'A4', 'C5']], ['C2', 'G2', ['E4', 'G4', 'C5']], ['D2', 'A2', ['D4', 'F4', 'A4']], ['A#1', 'F2', ['D4', 'F4', 'A#4']],
              ['F2', 'C3', ['F4', 'A4', 'C5']], ['C2', 'G2', ['E4', 'G4', 'C5']], ['A#1', 'F2', ['D4', 'F4', 'A#4']], ['C2', 'G2', ['E4', 'G4', 'C5']]];
  const up = (n, k = 1) => n.replace(/(-?\d)$/, (d) => String(+d + k));
  const glock = (t, n, vel, pan = 0.15) => {   // a glockenspiel: sine + inharmonic partial, a short bright ring
    const f = nz(n), o = osc('sine', f, t, t + 0.9), o2 = osc('sine', f * 2.76, t, t + 0.25), o3 = osc('sine', f * 5.4, t, t + 0.08), g = ac.createGain(), g2 = ac.createGain(), g3 = ac.createGain();
    env(g, t, 0.002, vel, 0.7); env(g2, t, 0.002, vel * 0.4, 0.18); env(g3, t, 0.001, vel * 0.2, 0.05); o.connect(g); o2.connect(g2); o3.connect(g3); out(g, pan, 0.25); out(g2, pan, 0.2); out(g3, pan, 0.1);
  };
  const banjo = (t, n, vel, pan) => {   // banjo-ish: a bright saw with a fast lowpass sweep
    const o = osc('sawtooth', nz(n), t, t + 0.25), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(4200, t); lp.frequency.exponentialRampToValueAtTime(700, t + 0.12);
    const g = ac.createGain(); env(g, t, 0.002, vel, 0.16); o.connect(lp); lp.connect(g); out(g, pan, 0.08);
  };
  const pah = (t, notes, vel, d = 0.11) => notes.forEach((n, k) => { for (const dt of [-8, 8]) { const o = osc('square', nz(n), t, t + d + 0.08); o.detune.value = dt; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(2600, t); lp.frequency.exponentialRampToValueAtTime(900, t + d);
    const g = ac.createGain(); env(g, t, 0.004, vel, d); o.connect(lp); lp.connect(g); out(g, (k - 1) * 0.25, 0.12); } });
  const kick = (t, v) => { const k = osc('sine', 130, t, t + 0.25); k.frequency.exponentialRampToValueAtTime(50, t + 0.1); const g = ac.createGain(); env(g, t, 0.002, v, 0.2); k.connect(g); out(g); };
  const snare = (t, v) => { noiseHit(t, 0.12, 'bandpass', 2200, 0.7, v, 0, 0.2); const o = osc('triangle', 190, t, t + 0.08); const g = ac.createGain(); env(g, t, 0.002, v * 0.6, 0.06); o.connect(g); out(g); };
  const tamb = (t, v, pan = 0.35) => { for (const dt of [0, 0.008, 0.016]) noiseHit(t + dt, 0.06, 'highpass', 7500, 0.8, v, pan, 0.06); };
  // the lead: two 2-bar phrases (beats from the phrase start), a skipping polka tune
  const TUNE = [[0, 'C5', 0.5], [0.5, 'F5', 0.5], [1, 'A5', 0.5], [1.5, 'C6', 0.5], [2, 'A5', 0.5], [2.5, 'F5', 0.5], [3, 'G5', 1],
                [4, 'E5', 0.5], [4.5, 'G5', 0.5], [5, 'C6', 0.5], [5.5, 'G5', 0.5], [6, 'E5', 0.5], [6.5, 'D5', 0.5], [7, 'C5', 1]];
  const TUNE2 = [[0, 'A5', 0.5], [0.5, 'G5', 0.5], [1, 'F5', 0.5], [1.5, 'A5', 0.5], [2, 'D6', 1], [3, 'C6', 1],
                 [4, 'A#5', 0.5], [4.5, 'A5', 0.5], [5, 'G5', 0.5], [5.5, 'A#5', 0.5], [6, 'C6', 0.5], [6.5, 'E5', 0.5], [7, 'G5', 1]];
  const spoken = (t) => T.narration.some((n) => t >= n.t0 - 0.05 && t < n.t1 + 0.05);
  // a 2-beat glockenspiel pickup before the voice (the punch-in zoom lands on it)
  glock(0.02, 'C6', 0.07); glock(0.02 + BEAT * 0.5, 'F6', 0.07); pah(0.02, ['F4', 'A4', 'C5'], 0.03, 0.18);
  for (let bar = 0; bar * BAR < T.duration - 0.2; bar++) {
    const t0 = bar * BAR, [root, fifth, tri] = CH[bar % 8], tip = inR(t0 + BAR * 0.5, S.tiptoe), roll = inR(t0 + BAR * 0.5, S.roll) || inR(t0 + BAR, S.roll), stop = inR(t0, S.stop);
    const v = tip ? 0.55 : 1;
    for (let b = 0; b < 4; b++) {
      const t = t0 + b * BEAT; if (t > T.duration - 0.3) continue;
      if (stop) { if (b === 0) { bass(t, nz(root), 0.16); pah(t, tri, 0.03, 0.2); } continue; }   // stop-time under the question
      if (roll) continue;
      // oom (bass root / fifth) – pah (chord) – oom – pah
      if (b % 2 === 0) { bass(t, nz(b === 0 ? root : fifth), (tip ? 0.12 : 0.19)); if (!tip) kick(t, 0.2); }
      else if (!tip) pah(t, tri, 0.022);
      if (!tip) { tamb(t + BEAT / 2, 0.022); if (b === 3) snare(t, 0.03); }
      // banjo roll on the 8ths (tiptoe: plucked an octave up, softer, only on the beat)
      [0, 0.5].forEach((h, j) => { if (tip && j) return; const n = [tri[0], tri[2], tri[1], tri[2]][(b * 2 + j) % 4]; banjo(t + h * BEAT, tip ? up(n) : n, (tip ? 0.018 : 0.026), j ? 0.3 : -0.3); });
    }
    if (roll || stop) continue;
    // the glockenspiel lead: only in the gaps of the narration
    const tune = bar % 4 < 2 ? TUNE : TUNE2, half = bar % 2;
    for (const [bt, n, len] of tune) { const b2 = bt - half * 4; if (b2 < 0 || b2 >= 4) continue; const t = t0 + b2 * BEAT; if (t > T.duration - 0.4 || spoken(t + 0.05)) continue;
      glock(t, n, (tip ? 0.05 : 0.065)); }
  }
  // coming out of the castle night: a big «pah» + glock sparkle
  pah(S.tiptoe[1], ['F4', 'A4', 'C5', 'F5'], 0.035, 0.3); glock(S.tiptoe[1], 'F6', 0.06);
  // the snare roll + riser into the final question
  for (let t = S.roll[0]; t < S.roll[1]; t += 0.05) snare(t, 0.012 + 0.04 * (t - S.roll[0]) / 1.6);
  riser(S.roll[0], S.roll[1], 0.04); kick(S.roll[1], 0.28); pah(S.roll[1], ['F4', 'A4', 'C5', 'F5'], 0.035, 0.35);
  // the final hit: F major, brass + chime + bass
  { const tEnd = T.duration - 0.9; pah(tEnd, ['F4', 'A4', 'C5', 'F5'], 0.04, 0.7); chime(tEnd, [nz('F6'), nz('A6'), nz('C7')], 0.05, 0); bass(tEnd, nz('F2'), 0.22); kick(tEnd, 0.3); }
