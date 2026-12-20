  // SCORE BODY (inside buildScore) for «Sobrenomes 5»: a NEW, very happy tune — different from the folk flute (1–2),
  // the tropical marimba (3) and the polka-ska (4): a sunny UKULELE-WHISTLE POP at 124 BPM in G major. A strummed
  // ukulele (down-up 8ths with a muted chop), a bouncing octave bass, a light four-on-the-floor kick, hand-claps on 2 and 4,
  // a shaker on the 16ths, a «boing» bell on the bar line, and a whistled lead that only sings in the gaps of the voice.
  // Sections: the hook starts at once (a whistled pickup); during the bishop's pot (bispo → bispoComido) it drops to a
  // tiptoe — plucked uke + bass only — so the tension sounds read clearly; it comes back with a clap fill;
  // a clap roll + riser into the final question; the question bars are a stop-time; a bright G-major end hit.
  const T = TIMELINE;
  to = 'm';
  const BT0 = (sc, k = 0) => { const b = BEAT_SRC.filter((x) => x[1] === sc)[k]; return b ? b[0] : T.duration; };
  const BT1 = (sc) => { const i = BEAT_SRC.findIndex((x) => x[1] === sc); return i >= 0 && BEAT_SRC[i + 1] ? BEAT_SRC[i + 1][0] : T.duration; };
  const S = { tiptoe: [BT0('bispoComido'), BT1('bispoComido')], roll: [BT0('pergunta') - 1.5, BT0('pergunta')], stop: [BT0('pergunta'), T.duration] };
  const inR = (t, a) => t >= a[0] && t < a[1];
  const BPM = 124, BEAT = 60 / BPM, BAR = BEAT * 4;
  // I – vi – IV – V, then I – iii – IV – V   (G major)
  const CH = [['G2', ['G4', 'B4', 'D5', 'G5']], ['E2', ['E4', 'G4', 'B4', 'E5']], ['C2', ['C4', 'G4', 'C5', 'E5']], ['D2', ['D4', 'F#4', 'A4', 'D5']],
              ['G2', ['G4', 'B4', 'D5', 'G5']], ['B1', ['B3', 'F#4', 'B4', 'D5']], ['C2', ['C4', 'G4', 'C5', 'E5']], ['D2', ['D4', 'F#4', 'A4', 'D5']]];
  const uke = (t, n, vel, pan = 0) => {   // a nylon-ish pluck: triangle + a soft octave, quick lowpass sweep
    const f = nz(n), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 1.5; lp.frequency.setValueAtTime(3800, t); lp.frequency.exponentialRampToValueAtTime(600, t + 0.22);
    const g = ac.createGain(); env(g, t, 0.002, vel, 0.24); osc('triangle', f, t, t + 0.3).connect(lp); const g2 = ac.createGain(); g2.gain.value = 0.35; osc('square', f, t, t + 0.12).connect(g2); g2.connect(lp); lp.connect(g); out(g, pan, 0.12);
  };
  const strum = (t, notes, vel, up = false) => (up ? [...notes].reverse() : notes).forEach((n, i) => uke(t + i * 0.011, n, vel * (up ? 0.7 : 1), (i - 1.5) * 0.15));
  const chop = (t, v) => noiseHit(t, 0.035, 'bandpass', 1800, 1.2, v, 0.1, 0.05);
  const kick = (t, v) => { const k = osc('sine', 120, t, t + 0.22); k.frequency.exponentialRampToValueAtTime(48, t + 0.09); const g = ac.createGain(); env(g, t, 0.002, v, 0.18); k.connect(g); out(g); };
  const clap = (t, v) => { for (const dt of [0, 0.011, 0.023]) noiseHit(t + dt, 0.07, 'bandpass', 1500, 0.9, v, 0, 0.25); };
  const shaker = (t, v, pan = 0.4) => noiseHit(t, 0.04, 'highpass', 8500, 0.7, v, pan, 0.03);
  const bounceBass = (t, n, v) => { bass(t, nz(n), v); };
  const whistle = (t, n, len, vel) => {   // a whistle: sine with a little scoop and vibrato, breath noise on the attack
    const f = nz(n), o = osc('sine', f * 0.97, t, t + len + 0.1); o.frequency.exponentialRampToValueAtTime(f, t + 0.05);
    const vib = osc('sine', 6, t, t + len + 0.1), vg = ac.createGain(); vg.gain.value = f * 0.012; vib.connect(vg); vg.connect(o.frequency);
    const g = ac.createGain(); g.gain.value = 0.0001; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.03); g.gain.setValueAtTime(vel, t + Math.max(0.04, len - 0.06)); g.gain.exponentialRampToValueAtTime(0.0001, t + len + 0.05);
    o.connect(g); out(g, -0.1, 0.35); noiseHit(t, 0.05, 'bandpass', f * 2, 2, vel * 0.25, -0.1, 0.1);
  };
  const boing = (t, v) => { const o = osc('sine', 660, t, t + 0.35); o.frequency.exponentialRampToValueAtTime(990, t + 0.08); const g = ac.createGain(); env(g, t, 0.002, v, 0.3); o.connect(g); out(g, 0.3, 0.3); };
  // the whistled tune: two 2-bar phrases (beats from the phrase start), a skipping, sunny line
  const TUNE = [[0, 'D5', 0.5], [0.5, 'G5', 0.5], [1, 'B5', 1], [2, 'A5', 0.5], [2.5, 'G5', 0.5], [3, 'E5', 1],
                [4, 'C5', 0.5], [4.5, 'E5', 0.5], [5, 'G5', 1], [6, 'F#5', 0.5], [6.5, 'E5', 0.5], [7, 'D5', 1]];
  const TUNE2 = [[0, 'B5', 0.5], [0.5, 'A5', 0.5], [1, 'G5', 0.5], [1.5, 'B5', 0.5], [2, 'D6', 1.5],
                 [4, 'C6', 0.5], [4.5, 'B5', 0.5], [5, 'A5', 0.5], [5.5, 'G5', 0.5], [6, 'F#5', 0.5], [6.5, 'A5', 0.5], [7, 'G5', 1]];
  const spoken = (t, d = 0) => T.narration.some((n) => t + d >= n.t0 - 0.05 && t < n.t1 + 0.05);
  // a whistled pickup before the voice
  whistle(0.02, 'D5', 0.2, 0.05); whistle(0.02 + BEAT * 0.5, 'G5', 0.2, 0.05); strum(0.02, CH[0][1], 0.03);
  for (let bar = 0; bar * BAR < T.duration - 0.2; bar++) {
    const t0 = bar * BAR, [root, tri] = CH[bar % 8], tip = inR(t0 + BAR * 0.5, S.tiptoe), roll = inR(t0 + BAR * 0.5, S.roll) || inR(t0 + BAR, S.roll), stop = inR(t0, S.stop);
    if (!tip && !roll && !stop && bar % 4 === 0 && bar) boing(t0, 0.02);
    for (let b = 0; b < 4; b++) {
      const t = t0 + b * BEAT; if (t > T.duration - 0.3) continue;
      if (stop) { if (b === 0) { bounceBass(t, root, 0.16); strum(t, tri, 0.03); } continue; }
      if (roll) continue;
      // bass: root on the beat, octave up on the «and»
      bounceBass(t, root, tip ? 0.11 : 0.17); if (!tip) bounceBass(t + BEAT / 2, root.replace(/(\d)$/, (d) => String(+d + 1)), 0.1);
      if (tip) { uke(t, tri[(b * 2) % 4], 0.022, 0.2); uke(t + BEAT / 2, tri[(b * 2 + 1) % 4], 0.016, -0.2); continue; }
      kick(t, 0.17); if (b % 2) clap(t, 0.035);
      for (let s = 0; s < 4; s++) shaker(t + s * BEAT / 4, s % 2 ? 0.008 : 0.014);
      // strum: down on the beat, chop on the «e», up on the «and»
      strum(t, tri, 0.022); chop(t + BEAT / 4, 0.02); strum(t + BEAT / 2, tri, 0.02, true);
    }
    if (roll || stop) continue;
    // the whistle: only where the voice leaves a gap
    const tune = bar % 4 < 2 ? TUNE : TUNE2, half = bar % 2;
    for (const [bt, n, len] of tune) { const b2 = bt - half * 4; if (b2 < 0 || b2 >= 4) continue; const t = t0 + b2 * BEAT, d = len * BEAT; if (t > T.duration - 0.4 || spoken(t, d * 0.6)) continue;
      whistle(t, n, d * 0.9, tip ? 0.035 : 0.05); }
  }
  // out of the tiptoe: a clap fill and a full strum
  for (let i = 0; i < 4; i++) clap(S.tiptoe[1] - BEAT + i * BEAT / 4, 0.025 + i * 0.006);
  strum(S.tiptoe[1], ['G4', 'B4', 'D5', 'G5'], 0.035); boing(S.tiptoe[1], 0.025);
  // the clap roll + riser into the final question
  for (let t = S.roll[0]; t < S.roll[1]; t += 0.07) clap(t, 0.01 + 0.035 * (t - S.roll[0]) / 1.5);
  riser(S.roll[0], S.roll[1], 0.035); kick(S.roll[1], 0.26); strum(S.roll[1], ['G4', 'B4', 'D5', 'G5'], 0.04);
  // the final hit: G major — strum, whistle, chime, bass
  { const tEnd = T.duration - 0.9; strum(tEnd, ['G4', 'B4', 'D5', 'G5'], 0.045); whistle(tEnd, 'G5', 0.6, 0.05); chime(tEnd, [nz('G6'), nz('B6'), nz('D7')], 0.05, 0); bass(tEnd, nz('G2'), 0.22); kick(tEnd, 0.3); }
