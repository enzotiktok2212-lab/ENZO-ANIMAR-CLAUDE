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
  const SILENT = [[76.45, 77.5]];
  const SOFT = [[12.1, 13.25], [34.8, 36.75], [65.0, 66.5], [87.6, 91.3]];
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
  pad(87.6, 95.2, ['D4', 'Fs4', 'A4'], 0.03, { cut: 1600, att: 1.0, rel: 1.0 });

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
  sub(0, 0.9); noiseHit(0, 0.6, 'highpass', 4000, 0.7, 0.35, 0, 0.4); whoosh(0, 0.25, 0.5, false); stamp(0.06, 0.5); partyHorn(0.25, 0.14); cheer(0.2, 0.1, 0.7);
  thunder(BT0('grumpy') + 0.3); thunder(BT0('grumpy') + 1.0, 0.25); for (let k = 0; k < 4; k++) pop(BT0('grumpy') + 0.15 + k * 0.12, 0.25, 300 + k * 90);
  fall(BT0('ipadDrop'), 0.32, 0.14); boing(BT0('ipadDrop') + 0.32, 0.3); ding(BT0('ipadDrop') + 0.4);
  pop(BT0('twins') + 0.02, 0.3); pop(BT0('twins') + 0.15, 0.3, 460); ding(BT0('twins') + 0.3, 0.14); pop(BT0('twins') + 0.35, 0.2, 600); pop(BT0('twins') + 0.45, 0.2, 700);
  whoosh(BT0('adultsPoint'), 0.3, 0.3); pop(WT('adultsPoint', 'criança') - 0.05, 0.35); boing(WT('adultsPoint', 'criança'), 0.25, 260);
  whoosh(WT('genZ', 'Alpha') - 0.05, 0.3, 0.5); boing(WT('genZ', 'Alpha') + 0.1, 0.25);
  whoosh(WT('genAlpha', 'Z') - 0.05, 0.3, 0.5, false); boing(WT('genAlpha', 'Z') + 0.1, 0.25, 230);
  trombone(BT0('nobody') + 0.02, 0.13);
  BEAT_SRC.forEach(([t, sc]) => { if (sc !== 'ageCard') return; pop(t + 0.02, 0.35, 340); partyHorn(t + 0.1, 0.12); ding(t + 0.2, 0.12); whoosh(t + 0.1, 0.25, 0.25, true); });
  ding(BT0('firstDay') + 0.1, 0.12, true); boing(BT0('firstDay') + 0.2, 0.18, 300);
  shutter(WT('momPhoto', 'foto'));
  whoosh(WT('dab', 'dab') - 0.3, 0.25, 0.4); shutter(WT('dab', 'dab'), 0.5); pop(WT('dab', 'dab') - 0.2, 0.3, 520);
  pop(WT('xmas', 'mostra') - 0.2, 0.3); jingle(WT('xmas', 'Natal') - 0.1);
  stamp(WT('spinBan', 'proíbe') - 0.02, 0.6); pop(WT('spinBan', 'proíbe') - 0.1, 0.25);
  zipper(BT0('backpack') + 0.03, 0.25); for (let k = 0; k < 3; k++) pop(WT('backpack', 'três') - 0.2 + k * 0.13, 0.35, 380 + k * 120); whirr(WT('backpack', 'três') - 0.1, 1.0);
  ding(BT0('musically') + 0.08, 0.14, true); for (let k = 0; k < 4; k++) pop(BT0('musically') + 0.3 + k * 0.35, 0.15, 700);
  dunDun(BT0('hideIt') + 0.02, 0.12); whoosh(WT('hideIt', 'achar') - 0.2, 0.3, 0.45); ding(WT('hideIt', 'achar') + 0.1, 0.14, true);
  for (let s = BT0('board2020') + 0.05; s < BT0('board2020') + 0.75; s += 0.065) noiseHit(s, 0.04, 'bandpass', 3500, 3, 0.14);
  pop(WT('teacher15', 'São') - 0.1, 0.35); cheer(WT('teacher15', 'dias') - 0.15, 0.16, 1.1); partyHorn(WT('teacher15', 'dias') - 0.1, 0.15);
  { const t = BT0('neverBack'); drone(t, t + 1.8, 70, 0.08); for (let k = 0; k < 10; k++) tick(t + 0.1 + k * 0.15, 0.14); blip(t + 0.3, 220, 160, 0.5, 0.08); }
  laptop(BT0('signLaptop') + 0.05); pop(BT0('signLaptop') + 0.15, 0.3); typing(BT0('signLaptop') + 0.8, BT0('signLaptop') + 1.6, 0.1);
  shutter(WT('callGrid', 'print'), 0.55); for (let k = 0; k < 4; k++) pop(BT0('callGrid') + 0.05 + k * 0.08, 0.12, 500 + k * 80);
  pop(WT('mute', 'você') - 0.1, 0.35); for (let k = 0; k < 7; k++) bonk(WT('mute', 'você') + 0.15 + k * 0.22, 0.2); ding(WT('mute', 'nome') - 0.6, 0.14);
  bell(BT0('newSchool'), 0.7, 0.05);
  for (let k = 0; k < 4; k++) pop(BT0('masks') + 0.1 + k * 0.12, 0.3, 350 + k * 60);
  whoosh(WT('friendFace', 'rosto') - 0.15, 0.3, 0.4); boing(WT('friendFace', 'rosto') + 0.15, 0.3, 240); pop(WT('friendFace', 'março') - 0.1, 0.35);
  typing(BT0('research') + 0.02, BT0('research') + 0.8, 0.14);
  for (const sc of ['pew', 'mccrindle']) { whoosh(BT0(sc) - 0.05, 0.3, 0.35); riser(BT0(sc) + 0.3, BT0(sc) + 0.9, 0.06); ding(BT0(sc) + 0.92, 0.16, true); pop(BT0(sc) + 0.9, 0.3); }
  pop(BT0('both') + 0.2, 0.3); pop(BT0('both') + 0.4, 0.3, 480); noiseHit(WT('both', 'duas') - 0.2, 0.08, 'bandpass', 1800, 1, 0.4); fanfare(WT('both', 'duas') - 0.15, 0.08);
  { const t = WT('neither', 'nenhuma') - 0.15; noiseHit(t, 0.4, 'lowpass', 1200, 0.7, 0.3, 0, 0.3); noiseHit(t + 0.05, 0.3, 'bandpass', 600, 1, 0.25); scratch(BT0('neither') + 0.02, 0.22); }
  { const t = BT0('skibidi'); kazoo(t + 0.1, [['A4', 0, 0.12], ['A4', 0.15, 0.12], ['B4', 0.3, 0.12], ['A4', 0.45, 0.25], ['Fs4', 0.8, 0.12], ['Fs4', 0.95, 0.12], ['E4', 1.1, 0.3], ['A4', 1.6, 0.12], ['A4', 1.75, 0.12], ['B4', 1.9, 0.12], ['D5', 2.05, 0.3], ['B4', 2.45, 0.12], ['A4', 2.6, 0.4]], 0.09); }
  dunDun(WT('grandma', 'olha') - 0.1, 0.15);
  noiseHit(BT0('fraction') + 0.1, 0.03, 'bandpass', 3000, 2, 0.2); noiseHit(BT0('fraction') + 0.25, 0.03, 'bandpass', 3000, 2, 0.2); pop(WT('fraction', 'quem') - 0.1, 0.35); boing(WT('fraction', 'quem') + 0.2, 0.15, 320);
  crickets(BT0('silence') + 0.05, BT0('silence') + 0.95, 0.07); whoosh(BT0('silence') + 0.1, 0.9, 0.12);
  harp(BT0('learnedMute') + 0.02, 0.08); bonk(WT('learnedMute', 'mudo') - 0.1, 0.4);
  for (let k = 0; k < 14; k++) tick(BT0('gallery') + 0.1 + k * 0.12, 0.12);
  whoosh(WT('gallery2020', 'centenas'), 1.0, 0.25); for (let k = 0; k < 18; k++) tick(WT('gallery2020', 'centenas') + k * 0.06, 0.1); ding(WT('gallery2020', 'centenas') + 0.3, 0.12);
  for (let k = 0; k < 6; k++) { whoosh(BT0('kitchenPhotos') + k * 0.32, 0.15, 0.2, false); noiseHit(BT0('kitchenPhotos') + k * 0.32 + 0.16, 0.05, 'lowpass', 1500, 0.8, 0.25); }
  for (let k = 0; k < 6; k++) rip(BT0('lostYear') + 0.1 + k * 0.18, 0.2);
  chime(BT0('momGained') + 0.1, [nz('D5'), nz('Fs5'), nz('A5')], 0.08); for (let k = 0; k < 4; k++) pop(BT0('momGained') + 0.3 + k * 0.3, 0.12, 700);
  chime(BT0('hugMom') + 0.05, [nz('D4'), nz('A4'), nz('Fs5')], 0.1); ding(WT('hugMom', '2010') - 0.15, 0.16, true); pop(WT('hugMom', '2010') - 0.15, 0.35);
  fanfare(BT0('goodNews') + 0.02, 0.1); for (let k = 0; k < 6; k++) pop(WT('goodNews', 'não') - 0.1 + k * 0.08, 0.25, 350 + k * 70);
  { const t0 = BT0('count') + 0.2, t1 = WT('count', 'Brasil'); for (let t = t0, d = 0.12; t < t1; t += d, d = Math.max(0.035, d * 0.93)) tick(t, 0.14); ding(t1, 0.18, true); cheer(t1, 0.14, 1.2); pop(BT0('count') + 0.02, 0.35); }
  for (let k = 0; k < 10; k++) bonk(BT0('allMute') + 0.1 + k * 0.13, 0.12);
  whoosh(BT0('sonDay') + 0.2, 0.9, 0.18, true, -0.6); whirr(BT0('sonDay') + 0.2, 1.4, 0.04);
  for (let s = BT0('makeSign') + 0.05; s < BT0('makeSign') + 1.1; s += 0.07) noiseHit(s, 0.045, 'bandpass', 3400, 3, 0.12);
  scratch(WT('sonAsk', 'Pera') - 0.15, 0.3); pop(WT('sonAsk', 'Pera') - 0.1, 0.3); for (let k = 0; k < 3; k++) pop(WT('sonAsk', 'Pera') + 0.2 + k * 0.1, 0.2, 600 + k * 100);
  for (let k = 0; k < 4; k++) blip(BT0('onlyYear') + 0.1 + k * 0.14, 600 - k * 60, 500 - k * 60, 0.08, 0.12);
  shutter(WT('takePhoto', 'foto') - 0.1, 0.55);
  pop(WT('ipadKid', 'Tá') - 0.1, 0.35); rimshot(WT('ipadKid', 'Tá') + 1.0, 0.45); pop(WT('ipadKid', 'Tá') + 0.6, 0.25);
  pop(BT0('cta') + 0.05, 0.4); ding(BT0('cta') + 0.15, 0.14, true); partyHorn(BT0('cta') + 0.2, 0.12);
  pop(BT0('follow') + 0.05, 0.35); for (let k = 0; k < 9; k++) tick(BT0('follow') + 0.05 + k * 0.06, 0.12); fanfare(BT0('follow') + 0.6, 0.09);
  to = 'm';
