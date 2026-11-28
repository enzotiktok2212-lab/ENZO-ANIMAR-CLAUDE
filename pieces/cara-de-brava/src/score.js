  // SCORE BODY (inside buildScore): a bright ukulele-pop bed with drums + a sound on every transition and on every
  // thing that appears or moves. The final mix (voice + music stem + sfx stem) is made by tools/mix.sh.
  const T = TIMELINE;
  // ---------------- extra instruments
  function boing(t, vel = 0.3, f = 190) {
    const o = osc('sine', f, t, t + 0.6); o.frequency.linearRampToValueAtTime(f * 1.9, t + 0.45);
    const l = osc('sine', 24, t, t + 0.6), lg = ac.createGain(); lg.gain.setValueAtTime(f * 0.45, t); lg.gain.exponentialRampToValueAtTime(1, t + 0.5); l.connect(lg); lg.connect(o.frequency);
    const g = ac.createGain(); env(g, t, 0.005, vel, 0.5); o.connect(g); out(g, 0, 0.15);
  }
  function pop(t, vel = 0.3, f = 380) { blip(t, f, f * 2.6, 0.07, vel); noiseHit(t, 0.03, 'bandpass', 2500, 1.2, vel * 0.4); }
  function ding(t, vel = 0.12, hi = false) { chime(t, hi ? [nz('E6'), nz('A6')] : [nz('A5'), nz('E6')], vel); }
  function tick(t, vel = 0.12) { noiseHit(t, 0.012, 'highpass', 5000, 0.8, vel); }
  function whoosh(t0, d = 0.3, vel = 0.4, up = true, pan = 0) { sweep(t0, t0 + d, vel, up ? 400 : 6000, up ? 6000 : 400, pan); }
  function shutter(t, vel = 0.45) { noiseHit(t, 0.025, 'highpass', 3500, 0.8, vel); noiseHit(t + 0.07, 0.04, 'bandpass', 1800, 1.5, vel * 0.8); blip(t + 0.07, 1200, 900, 0.03, vel * 0.3); }
  function stamp(t, vel = 0.5) { sub(t, vel); noiseHit(t, 0.12, 'lowpass', 900, 0.8, vel * 0.8); }
  function trombone(t, vel = 0.12) {
    [['G3', 0, 0.32], ['Fs3', 0.34, 0.32], ['F3', 0.68, 0.32], ['E3', 1.02, 0.9]].forEach(([n, dt, d]) => {
      const s = t + dt, o = osc('sawtooth', nz(n), s, s + d + 0.05), v = osc('sine', 6, s, s + d + 0.05), vg = ac.createGain(); vg.gain.value = dt > 1 ? 6 : 2; v.connect(vg); vg.connect(o.frequency);
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100; const g = ac.createGain(); env(g, s, 0.03, vel, d); o.connect(lp); lp.connect(g); out(g, 0, 0.2);
    });
  }
  function crickets(t0, t1, vel = 0.06) { for (let t = t0; t < t1; t += 0.36) for (let k = 0; k < 3; k++) { const g = ac.createGain(), s = t + k * 0.05; env(g, s, 0.004, vel, 0.035); osc('sine', 4700, s, s + 0.05).connect(g); out(g, 0.3, 0.3); } }
  function typing(t0, t1, vel = 0.12) { const R = RNG('type', t0); for (let t = t0; t < t1; t += R.r(0.05, 0.11)) noiseHit(t, 0.015, 'bandpass', R.r(1800, 3200), 2, vel); }
  function rimshot(t, vel = 0.4) {
    [[t, 210, 120], [t + 0.15, 150, 85]].forEach(([s, a, b]) => { const o = osc('sine', a, s, s + 0.3); o.frequency.exponentialRampToValueAtTime(b, s + 0.2); const g = ac.createGain(); env(g, s, 0.003, vel, 0.22); o.connect(g); out(g); noiseHit(s, 0.05, 'bandpass', 900, 1, vel * 0.5); });
    noiseHit(t + 0.32, 1.1, 'highpass', 6000, 0.7, vel * 0.55, 0.2, 0.3);
  }
  function kazoo(t, notes, vel = 0.08) {
    notes.forEach(([n, dt, d]) => { const s = t + dt, o = osc('sawtooth', nz(n), s, s + d + 0.05), bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1300; bp.Q.value = 2.5; const v = osc('sine', 7, s, s + d), vg = ac.createGain(); vg.gain.value = 5; v.connect(vg); vg.connect(o.frequency); const g = ac.createGain(); env(g, s, 0.01, vel, d); o.connect(bp); bp.connect(g); out(g, -0.2, 0.15); });
  }
  function cheer(t, vel = 0.12, d = 1.0) { const src = ac.createBufferSource(); src.buffer = noise; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1400; f.Q.value = 0.8; const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.15); g.gain.exponentialRampToValueAtTime(0.0001, t + d); src.connect(f); f.connect(g); out(g, 0, 0.4); src.start(t, (t * 1.7) % 2); src.stop(t + d + 0.05); for (let i = 0; i < 6; i++) blip(t + i * 0.09, 900 + i * 140, 1500 + i * 100, 0.08, vel * 0.5, (i % 2) * 0.6 - 0.3); }
  function fanfare(t, vel = 0.1) {
    [[['D4', 'Fs4', 'A4'], 0, 0.14], [['D4', 'Fs4', 'A4'], 0.16, 0.14], [['G4', 'B4', 'D5'], 0.32, 0.5]].forEach(([ch, dt, d]) => ch.forEach((n, i) => { const s = t + dt, o = osc('sawtooth', nz(n), s, s + d + 0.05), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(800, s); lp.frequency.linearRampToValueAtTime(2600, s + 0.06); const g = ac.createGain(); env(g, s, 0.02, vel, d); o.connect(lp); lp.connect(g); out(g, (i - 1) * 0.3, 0.3); }));
  }
  function partyHorn(t, vel = 0.12) { const o = osc('sawtooth', 520, t, t + 0.45); o.frequency.linearRampToValueAtTime(880, t + 0.12); const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1600; bp.Q.value = 1.5; const g = ac.createGain(); env(g, t, 0.01, vel, 0.4); o.connect(bp); bp.connect(g); out(g, 0.2, 0.2); }
  function rip(t, vel = 0.25) { for (let i = 0; i < 6; i++) noiseHit(t + i * 0.035, 0.03, 'bandpass', 1200 + i * 400, 1.5, vel); }
  function scratch(t, vel = 0.3) { const o = osc('sawtooth', 300, t, t + 0.35); o.frequency.exponentialRampToValueAtTime(1600, t + 0.1); o.frequency.exponentialRampToValueAtTime(200, t + 0.3); const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1500; const g = ac.createGain(); env(g, t, 0.005, vel, 0.3); o.connect(bp); bp.connect(g); out(g); noiseHit(t, 0.3, 'bandpass', 2500, 2, vel * 0.6, 0, 0, 600); }
  function bell(t, d = 0.8, vel = 0.06) { for (let s = t; s < t + d; s += 0.055) chime(s, [nz('E6'), nz('B5') * 1.01], vel); }
  function thunder(t, vel = 0.35) { noiseHit(t, 1.2, 'lowpass', 380, 0.7, vel, 0, 0.3); noiseHit(t, 0.15, 'bandpass', 1600, 1, vel * 0.5); sub(t, vel * 0.6); }
  function jingle(t, d = 0.9, vel = 0.1) { for (let s = t; s < t + d; s += 0.11) { noiseHit(s, 0.06, 'highpass', 7000, 0.8, vel, 0.3); noiseHit(s + 0.04, 0.05, 'highpass', 8000, 0.8, vel * 0.7, -0.3); } chime(t, [nz('E6'), nz('B5')], vel * 0.8); }
  function fall(t, d = 0.32, vel = 0.12) { const o = osc('sine', 2200, t, t + d + 0.02); o.frequency.exponentialRampToValueAtTime(500, t + d); const g = ac.createGain(); env(g, t, 0.01, vel, d); o.connect(g); out(g, 0, 0.2); }
  function harp(t, vel = 0.07) { ['D5', 'E5', 'Fs5', 'A5', 'B5', 'D6', 'E6', 'Fs6'].forEach((n, i) => chime(t + i * 0.045, [nz(n)], vel)); }
  function bonk(t, vel = 0.35) { blip(t, 700, 140, 0.16, vel); noiseHit(t, 0.04, 'bandpass', 1000, 1, vel * 0.5); }
  function dunDun(t, vel = 0.16) { [[0, 0.22], [0.3, 0.22], [0.62, 0.9]].forEach(([dt, d], i) => { const s = t + dt; ['D3', 'F3', 'Gs3'].slice(0, i === 2 ? 3 : 2).forEach((n) => { const o = osc('sawtooth', nz(i === 2 ? 'Cs3' : n) * (n === 'F3' ? 1.19 : 1), s, s + d + 0.05), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; const g = ac.createGain(); env(g, s, 0.01, vel, d); o.connect(lp); lp.connect(g); out(g, 0, 0.4); }); sub(s, vel * 1.5); }); }
  function zipper(t, d = 0.25, vel = 0.12) { for (let s = t; s < t + d; s += 0.014) noiseHit(s, 0.008, 'bandpass', 3000 + (s - t) * 4000, 3, vel); }
  function laptop(t, vel = 0.12) { chime(t, [nz('D5'), nz('A5'), nz('D6')], vel); }
  function whirr(t, d, vel = 0.05) { const o = osc('triangle', 90, t, t + d); const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.1); g.gain.exponentialRampToValueAtTime(0.0001, t + d); const l = osc('sine', 30, t, t + d), lg = ac.createGain(); lg.gain.value = 20; l.connect(lg); lg.connect(o.frequency); o.connect(g); out(g); }

  // ---------------- music: D major ukulele pop, 122 BPM, kick/clap/hats; softer or silent where the story asks
  to = 'm';
  const BPM = 122, BT = 60 / BPM, BAR = BT * 4;
  const prog = [['D4', 'Fs4', 'A4'], ['A3', 'Cs4', 'E4'], ['B3', 'D4', 'Fs4'], ['G3', 'B3', 'D4']];
  const roots = ['D3', 'A2', 'B2', 'G2'];
  const melody = ['Fs5', 'A5', 'B5', 'A5', 'Fs5', 'E5', 'D5', 'E5', 'Fs5', 'A5', 'D6', 'B5', 'A5', 'Fs5', 'E5', 'D5'];
  const SILENT = [];
  const SOFT = [[BEAT_SRC.find((b) => b[1] === 'alone')[0], BEAT_SRC.find((b) => b[1] === 'friend')[0]], [BEAT_SRC.find((b) => b[1] === 'quiet')[0], BEAT_SRC.find((b) => b[1] === 'customer')[0]], [BEAT_SRC.find((b) => b[1] === 'night')[0], BEAT_SRC.find((b) => b[1] === 'brazil')[0]]];
  const inR = (t, R) => R.some(([a, b]) => t > a && t < b);
  for (let bar = 0; bar * BAR < T.duration - 0.3; bar++) {
    const t0 = bar * BAR, ch = prog[bar % 4];
    for (let b8 = 0; b8 < 8; b8++) {
      const t = t0 + b8 * BT / 2; if (t > T.duration - 0.2 || inR(t, SILENT)) continue;
      const soft = inR(t, SOFT), v = soft ? 0.45 : 1;
      if ([0, 3, 4, 7].includes(b8)) ch.forEach((n, k) => pluck(t + k * 0.011, nz(n), 0.085 * v, -0.25 + k * 0.25, 0.3, soft ? 1600 : 3400, 0.15));
      if (b8 % 4 === 0) bass(t, nz(roots[bar % 4]), 0.13 * v);
      if (b8 === 6) bass(t, nz(roots[bar % 4]) * 1.5, 0.08 * v);
      if (soft) continue;
      noiseHit(t, 0.04, 'highpass', 8000, 0.8, b8 % 2 ? 0.035 : 0.05, 0.25);            // hats
      if (b8 === 0 || b8 === 4 || b8 === 5) { const k = osc('sine', 140, t, t + 0.25); k.frequency.exponentialRampToValueAtTime(45, t + 0.12); const g = ac.createGain(); env(g, t, 0.003, 0.32, 0.18); k.connect(g); out(g); }   // kick
      if (b8 === 2 || b8 === 6) { noiseHit(t, 0.14, 'bandpass', 1700, 1.2, 0.13, -0.05, 0.25); noiseHit(t + 0.012, 0.1, 'bandpass', 1100, 1.4, 0.08, 0.1, 0.2); }   // clap
    }
    if (bar % 2 === 1 && !inR(t0 + BT, SOFT) && !inR(t0 + BT, SILENT)) for (let k = 0; k < 4; k++) chime(t0 + k * BT, [nz(melody[(bar * 2 + k) % 16])], 0.04, 0.2);
  }
  pad(BEAT_SRC.find((b) => b[1] === 'born')[0], BEAT_SRC.find((b) => b[1] === 'furious')[0], ['D4', 'Fs4', 'A4'], 0.03, { cut: 1600, att: 1.0, rel: 1.0 });

  // ---------------- transitions: each type has its own sound
  to = 's';
  CUTS.forEach((c, i) => {
    const t = c.tc, side = i % 2 ? 0.5 : -0.5;
    switch (c.type) {
      case 'whipL': case 'whipR': whoosh(t - 0.16, 0.22, 0.55, true, c.type === 'whipL' ? -0.6 : 0.6); noiseHit(t, 0.05, 'bandpass', 1200, 1, 0.15); break;
      case 'slideUp': whoosh(t - 0.12, 0.26, 0.45, true); pop(t + 0.1, 0.2, 300); break;
      case 'slideDown': whoosh(t - 0.12, 0.26, 0.45, false); pop(t + 0.1, 0.2, 260); break;
      case 'zoom': riser(t - 0.2, t, 0.16); sub(t, 0.55); noiseHit(t, 0.2, 'highpass', 3000, 0.7, 0.2); break;
      case 'zoomOut': blip(t - 0.1, 1500, 240, 0.28, 0.25); sub(t + 0.05, 0.35); break;
      case 'spin': blip(t - 0.1, 300, 1800, 0.3, 0.2, side); whoosh(t - 0.12, 0.3, 0.3, true, -side); break;
      case 'flash': ding(t, 0.16, true); noiseHit(t, 0.3, 'highpass', 5000, 0.7, 0.25, 0, 0.3); break;
      case 'glitch': { const R = RNG('gl', i); for (let k = 0; k < 6; k++) { const s = t - 0.1 + k * 0.045; blip(s, R.r(300, 2400), R.r(300, 2400), 0.03, 0.12, R.n(0.7)); noiseHit(s, 0.025, 'bandpass', R.r(800, 4000), 3, 0.2); } break; }
      case 'iris': pop(t, 0.35, 420); tick(t + 0.12, 0.15); break;
      case 'star': ['A5', 'Cs6', 'E6', 'A6'].forEach((n, k) => chime(t + k * 0.04, [nz(n)], 0.08)); whoosh(t - 0.05, 0.2, 0.2); break;
      case 'heart': chime(t, [nz('Fs5'), nz('D6')], 0.1); blip(t, 500, 900, 0.1, 0.15); break;
      case 'wipe': whoosh(t - 0.05, 0.3, 0.5, true, side); break;
      case 'bounce': boing(t, 0.3); break;
    }
  });

  // ---------------- things that appear or move on screen
  const BT0 = (sc, k = 0) => BEAT_SRC.filter((b) => b[1] === sc)[k][0];
  const WT = (sc, w, k = 0) => BT0(sc, k) + cue({ base: BT0(sc, k) }, w);
  // the hook: the very first frame
  sub(0, 0.9); noiseHit(0, 0.6, 'highpass', 4000, 0.7, 0.35, 0, 0.4); whoosh(0, 0.25, 0.5, false); stamp(0.06, 0.5);
  pop(0.05, 0.35, 420); stamp(WT('hookB', 'brava') - 0.05, 0.45); for (let k = 0; k < 3; k++) noiseHit(0.3 + k * 0.45, 0.3, 'bandpass', 900, 1, 0.12);   // the steam
  pop(BT0('hookC') + 0.02, 0.35, 520); chime(BT0('hookC') + 0.05, [nz('A5'), nz('E6')], 0.1); boing(BT0('hookC') + 0.1, 0.22); for (let k = 0; k < 3; k++) blip(BT0('hookC') + 0.3 + k * 0.15, 2600, 3400, 0.05, 0.06);
  BEAT_SRC.forEach(([t, sc]) => { if (sc !== 'ageCard') return; pop(t + 0.02, 0.35, 340); partyHorn(t + 0.1, 0.12); ding(t + 0.2, 0.12); whoosh(t + 0.08, 0.25, 0.25, true); boing(t + 0.4, 0.15, 260); });
  // 5: the puppy
  { const t = BT0('puppy'); pop(t + 0.15, 0.4, 300); cheer(t + 0.25, 0.1, 0.8); boing(t + 0.3, 0.3, 220); for (let k = 0; k < 3; k++) blip(t + 0.9 + k * 0.16, 1400, 1900, 0.06, 0.12); fall(t + 0.5, 0.25, 0.08); }
  fanfare(BT0('bestDay') + 0.05, 0.1); partyHorn(BT0('bestDay') + 0.2, 0.14); cheer(BT0('bestDay') + 0.2, 0.12, 1.2); for (let k = 0; k < 5; k++) pop(BT0('bestDay') + 0.3 + k * 0.2, 0.15, 500 + k * 70);
  { const t = WT('momFreeze', 'congela') - 0.05; for (let k = 0; k < 3; k++) tick(BT0('momFreeze') + 0.15 + k * 0.28, 0.12); scratch(t - 0.05, 0.3); chime(t + 0.05, [nz('E6'), nz('B6')], 0.1); noiseHit(t + 0.05, 0.6, 'highpass', 6000, 0.6, 0.18, 0, 0.3); }
  pop(BT0('momAsk') - 0.02, 0.35); dunDun(BT0('momAsk') + 0.5, 0.1);
  harp(BT0('happyFace') + 0.05, 0.07); pop(WT('happyFace', 'feliz') - 0.15, 0.35); ding(WT('happyFace', 'feliz'), 0.14, true);
  // 8
  for (let s = BT0('fraction') + 0.05; s < BT0('fraction') + 0.7; s += 0.07) noiseHit(s, 0.045, 'bandpass', 3400, 3, 0.12); for (let k = 0; k < 4; k++) pop(BT0('fraction') + 0.4 + k * 0.22, 0.14, 700 + k * 60); bell(BT0('fraction'), 0.5, 0.04);
  { const t = WT('teacher', 'meio'); for (let s = BT0('teacher') + 0.05; s < t - 0.1; s += 0.08) noiseHit(s, 0.04, 'bandpass', 3200, 3, 0.1); noiseHit(t, 0.06, 'bandpass', 2400, 2, 0.35); scratch(t + 0.02, 0.28); }
  pop(BT0('teacherAsk') - 0.02, 0.35); dunDun(BT0('teacherAsk') + 0.6, 0.1);
  whoosh(BT0('note'), 0.3, 0.4); noiseHit(BT0('note') + 0.25, 0.15, 'bandpass', 2200, 1, 0.2); stamp(WT('note', 'atitude') - 0.05, 0.55); for (let k = 0; k < 2; k++) noiseHit(WT('note', 'atitude') + 0.1 + k * 0.25, 0.18, 'bandpass', 2800, 2, 0.18);
  // 11
  for (let t = BT0('photoDay'); t < BT0('capricha'); t += 0.9) shutter(t + 0.02, 0.45);
  for (let t = BT0('capricha'); t < BT0('photogLower'); t += 0.5) shutter(t + 0.02, 0.4); harp(BT0('capricha') + 0.05, 0.07);
  fall(BT0('photogLower') + 0.2, 1.0, 0.08); blip(BT0('photogLower') + 0.6, 400, 300, 0.25, 0.08);
  pop(BT0('neutra') - 0.02, 0.35); trombone(BT0('neutra') + 0.7, 0.1);
  // 14
  bell(BT0('newSchool'), 0.7, 0.05); for (let k = 0; k < 4; k++) noiseHit(BT0('newSchool') + 0.1 + k * 0.2, 0.05, 'lowpass', 1500, 0.8, 0.2);
  { const t = BT0('alone'); cheer(t + 0.1, 0.05, 1.6); whoosh(t + 0.5, 1.4, 0.12, false); const m = WT('alone', 'mês'); for (let k = 0; k < 14; k++) tick(m - 0.25 + k * 0.05, 0.12); ding(m + 0.5, 0.12); }
  whoosh(BT0('friend'), 0.4, 0.3); boing(BT0('friend') + 0.45, 0.2, 260); chime(BT0('friend') + 0.6, [nz('D5'), nz('A5')], 0.08);
  pop(BT0('friendSays') - 0.02, 0.35); for (let k = 0; k < 3; k++) blip(BT0('friendSays') + 0.4 + k * 0.18, 700, 500, 0.08, 0.1);
  pop(WT('friendAsk', 'Tá') - 0.08, 0.35); dunDun(WT('friendAsk', 'Tá') + 0.3, 0.08);
  shutter(BT0('squad') + 0.3, 0.5); cheer(BT0('squad') + 0.05, 0.12, 1.0); for (let k = 0; k < 4; k++) pop(BT0('squad') + 0.1 + k * 0.1, 0.18, 400 + k * 90);
  { const t = BT0('comment'); pop(t + 0.02, 0.4); ding(t + 0.15, 0.14, true); typing(t + 0.3, t + 1.3, 0.12); for (let k = 0; k < 6; k++) blip(t + 0.95 + k * 0.18, 900 + k * 120, 1300 + k * 120, 0.05, 0.1); }
  // 17
  { const t = BT0('shop'); for (let k = 0; k < 3; k++) { pop(t + 0.45 + k * 0.9, 0.25, 260); blip(t + 0.2 + k * 0.9, 300, 700, 0.12, 0.08); } ding(WT('shop', 'sorveteria'), 0.12, true); }
  for (let k = 0; k < 3; k++) pop(BT0('quiet') + 0.25 + k * 0.25, 0.18, 800); crickets(BT0('quiet') + 0.3, BT0('customer') - 0.1, 0.05);
  { const t = WT('customer', 'cliente'); stamp(t - 0.05, 0.45); pop(t - 0.1, 0.35); for (let k = 0; k < 3; k++) noiseHit(t + 0.2 + k * 0.12, 0.08, 'bandpass', 700, 2, 0.2); }
  for (let k = 0; k < 4; k++) noiseHit(BT0('manager') + k * 0.12, 0.05, 'lowpass', 1500, 0.8, 0.22); pop(WT('manager', 'Sorri') - 0.08, 0.35); chime(WT('manager', 'Sorri'), [nz('A5'), nz('Cs6'), nz('E6')], 0.08);
  { const t = BT0('smileMore'); harp(t + 0.05, 0.06); for (let k = 0; k < 6; k++) blip(t + 0.3 + k * 0.15, 1800, 2000, 0.03, 0.08); }
  { const t = BT0('kidCry'); fall(t + 0.1, 0.4, 0.12); noiseHit(t + 0.5, 0.1, 'lowpass', 600, 0.8, 0.35); kazoo(t + 0.55, [['E5', 0, 0.5], ['Cs5', 0.5, 0.6], ['A4', 1.1, 0.5]], 0.07); }
  // 26
  chime(BT0('wedding') + 0.05, [nz('D5'), nz('Fs5'), nz('A5'), nz('D6')], 0.08); bell(BT0('wedding') + 0.3, 0.8, 0.04); cheer(BT0('wedding') + 0.2, 0.08, 1.0);
  pop(WT('priest', 'alguém') - 0.12, 0.35); for (let k = 0; k < 2; k++) tick(WT('priest', 'opõe') + 0.3 + k * 0.4, 0.1);
  { const t = BT0('turn'); for (let r = 0; r < 3; r++) { whoosh(t + 0.08 + r * 0.12, 0.18, 0.4, true, (r - 1) * 0.6); noiseHit(t + 0.22 + r * 0.12, 0.05, 'bandpass', 1200, 1, 0.25); } dunDun(t + 0.5, 0.13); }
  pop(WT('bride', 'Tá') - 0.08, 0.35); scratch(WT('bride', 'Tá') - 0.12, 0.25);
  // research + science
  typing(BT0('night') + 0.05, BT0('fact01') - 0.1, 0.1); laptop(BT0('night') + 0.05, 0.1);
  { const t = BT0('fact01'); riser(t + 0.05, t + 0.5, 0.06); for (let k = 0; k < 10; k++) tick(t + 0.2 + k * 0.05, 0.14); ding(t + 0.7, 0.16, true); pop(t + 0.2, 0.3); }
  { const t = BT0('brows'); for (let s = t + 0.15; s < t + 0.65; s += 0.03) noiseHit(s, 0.03, 'bandpass', 2600, 3, 0.1); const r = WT('brows', 'raiva'); riser(r - 0.6, r - 0.2, 0.06); stamp(r - 0.18, 0.5); }
  { const t = BT0('computer'); for (let k = 0; k < 6; k++) blip(t + 0.1 + k * 0.1, 1200, 1600, 0.04, 0.1); bonk(t + 0.8, 0.3); }
  // Brazil
  { const t = BT0('brazil'); fanfare(t + 0.02, 0.08); pop(t + 0.1, 0.3); }
  { const t = BT0('poucos'); pop(t + 0.02, 0.3); trombone(WT('poucos', 'amigos') + 0.2, 0.09); }
  { const t = BT0('many'); for (let k = 0; k < 6; k++) { whoosh(t + 0.05 + k * 0.07, 0.15, 0.25, true, k % 2 ? 0.6 : -0.6); boing(t + 0.3 + k * 0.07, 0.08, 220 + k * 30); } cheer(t + 0.3, 0.16, 1.3); partyHorn(WT('many', 'vários') - 0.05, 0.14); }
  // share
  { const t = BT0('share'); for (let k = 0; k < 4; k++) tick(t + 0.2 + k * 0.25, 0.1); const m = WT('share', 'manda'); pop(m - 0.15, 0.35); ding(m + 0.05, 0.12, true); whoosh(m + 0.35, 0.5, 0.45, true, 0.6); }
  { const t = BT0('swear'); pop(t + 0.05, 0.35); const j = WT('swear', 'Juro'); chime(j - 0.05, [nz('A5'), nz('E6'), nz('A6')], 0.1); boing(j, 0.2, 300); }
  // 35
  harp(BT0('born') + 0.05, 0.07); chime(BT0('born') + 0.4, [nz('D5'), nz('A5'), nz('Fs6')], 0.08);
  { const o = WT('eyesOpen', 'olhos'); blip(o - 0.05, 600, 1400, 0.12, 0.15); ding(o + 0.05, 0.12, true); }
  thunder(BT0('furious') + 0.02, 0.35); stamp(BT0('furious') + 0.03, 0.5); thunder(BT0('furious') + 0.6, 0.2);
  pop(BT0('sameFace') + 0.02, 0.3); pop(BT0('sameFace') + 0.17, 0.3, 480); ding(BT0('sameFace') + 0.35, 0.14); pop(WT('sameFace', 'cara') - 0.15, 0.35);
  whoosh(BT0('grandma') + 0.05, 0.5, 0.2, false); pop(WT('grandma', 'Tá') - 0.08, 0.35);
  { const t = BT0('final'); pop(WT('final', 'Mãe') - 0.08, 0.35); const e = WT('final', 'feliz'); rimshot(e + 0.35, 0.45); chime(e + 0.9, [nz('D5'), nz('Fs5'), nz('A5'), nz('D6')], 0.08); }
  to = 'm';
