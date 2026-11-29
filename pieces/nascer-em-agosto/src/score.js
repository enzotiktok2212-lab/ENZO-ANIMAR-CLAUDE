  // SCORE BODY (inside buildScore) for "nascer em agosto": a music bed that changes with the story (ukulele pop,
  // a suspense cue for the history class, a music box at midnight, a party groove at the wedding) + a sound on
  // every cut and on everything that appears or moves. Variety rule: a cut never reuses the sound recipe of any of
  // the last 6 cuts, every hit gets its own pitch/pan, and scene effects use their own instruments.
  // The final mix (voice + music stem + sfx stem) is made by tools/mix.sh.
  const T = TIMELINE;
  // ---------------------------------------------------------------- instruments
  function boing(t, vel = 0.3, f = 190) {
    const o = osc('sine', f, t, t + 0.6); o.frequency.linearRampToValueAtTime(f * 1.9, t + 0.45);
    const l = osc('sine', 24, t, t + 0.6), lg = ac.createGain(); lg.gain.setValueAtTime(f * 0.45, t); lg.gain.exponentialRampToValueAtTime(1, t + 0.5); l.connect(lg); lg.connect(o.frequency);
    const g = ac.createGain(); env(g, t, 0.005, vel, 0.5); o.connect(g); out(g, 0, 0.15);
  }
  function pop(t, vel = 0.3, f = 380) { blip(t, f, f * 2.6, 0.07, vel); noiseHit(t, 0.03, 'bandpass', 2500, 1.2, vel * 0.4); }
  function ding(t, vel = 0.12, hi = false) { chime(t, hi ? [nz('E6'), nz('A6')] : [nz('A5'), nz('E6')], vel); }
  function tick(t, vel = 0.12) { noiseHit(t, 0.012, 'highpass', 5000, 0.8, vel); }
  function whoosh(t0, d = 0.3, vel = 0.4, up = true, pan = 0, k = 1) { sweep(t0, t0 + d, vel, (up ? 400 : 6000) * k, (up ? 6000 : 400) * k, pan); }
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
  function fanfare(t, vel = 0.1, up = 0) {
    [[['D4', 'Fs4', 'A4'], 0, 0.14], [['D4', 'Fs4', 'A4'], 0.16, 0.14], [['G4', 'B4', 'D5'], 0.32, 0.5]].forEach(([ch, dt, d]) => ch.forEach((n, i) => { const s = t + dt, o = osc('sawtooth', nz(n) * 2 ** (up / 12), s, s + d + 0.05), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(800, s); lp.frequency.linearRampToValueAtTime(2600, s + 0.06); const g = ac.createGain(); env(g, s, 0.02, vel, d); o.connect(lp); lp.connect(g); out(g, (i - 1) * 0.3, 0.3); }));
  }
  function partyHorn(t, vel = 0.12) { const o = osc('sawtooth', 520, t, t + 0.45); o.frequency.linearRampToValueAtTime(880, t + 0.12); const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1600; bp.Q.value = 1.5; const g = ac.createGain(); env(g, t, 0.01, vel, 0.4); o.connect(bp); bp.connect(g); out(g, 0.2, 0.2); }
  function scratch(t, vel = 0.3) { const o = osc('sawtooth', 300, t, t + 0.35); o.frequency.exponentialRampToValueAtTime(1600, t + 0.1); o.frequency.exponentialRampToValueAtTime(200, t + 0.3); const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1500; const g = ac.createGain(); env(g, t, 0.005, vel, 0.3); o.connect(bp); bp.connect(g); out(g); noiseHit(t, 0.3, 'bandpass', 2500, 2, vel * 0.6, 0, 0, 600); }
  function bell(t, d = 0.8, vel = 0.06) { for (let s = t; s < t + d; s += 0.055) chime(s, [nz('E6'), nz('B5') * 1.01], vel); }
  function thunder(t, vel = 0.35) { noiseHit(t, 1.2, 'lowpass', 380, 0.7, vel, 0, 0.3); noiseHit(t, 0.15, 'bandpass', 1600, 1, vel * 0.5); sub(t, vel * 0.6); }
  function fall(t, d = 0.32, vel = 0.12, f0 = 2200, f1 = 500) { const o = osc('sine', f0, t, t + d + 0.02); o.frequency.exponentialRampToValueAtTime(f1, t + d); const g = ac.createGain(); env(g, t, 0.01, vel, d); o.connect(g); out(g, 0, 0.2); }
  function harp(t, vel = 0.07, up = true) { const N = ['D5', 'E5', 'Fs5', 'A5', 'B5', 'D6', 'E6', 'Fs6']; (up ? N : N.slice().reverse()).forEach((n, i) => chime(t + i * 0.045, [nz(n)], vel)); }
  function bonk(t, vel = 0.35) { blip(t, 700, 140, 0.16, vel); noiseHit(t, 0.04, 'bandpass', 1000, 1, vel * 0.5); }
  function dunDun(t, vel = 0.16) { [[0, 0.22], [0.3, 0.22], [0.62, 0.9]].forEach(([dt, d], i) => { const s = t + dt; ['D3', 'F3', 'Gs3'].slice(0, i === 2 ? 3 : 2).forEach((n) => { const o = osc('sawtooth', nz(i === 2 ? 'Cs3' : n) * (n === 'F3' ? 1.19 : 1), s, s + d + 0.05), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; const g = ac.createGain(); env(g, s, 0.01, vel, d); o.connect(lp); lp.connect(g); out(g, 0, 0.4); }); sub(s, vel * 1.5); }); }
  // new ones for this episode
  function windGust(t, d = 1.2, vel = 0.25, pan = 0) {   // a gust: band-passed noise sweeping up and down
    const src = ac.createBufferSource(); src.buffer = noise; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.4;
    f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(1500, t + d * 0.45); f.frequency.exponentialRampToValueAtTime(400, t + d);
    const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + d * 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    const p = ac.createStereoPanner(); p.pan.setValueAtTime(-pan, t); p.pan.linearRampToValueAtTime(pan, t + d);
    src.connect(f); f.connect(g); g.connect(p); out(p, 0, 0.35); src.start(t, (t * 3.1) % 2); src.stop(t + d + 0.05);
  }
  function whistleWind(t, d = 1.0, vel = 0.05) { const o = osc('sine', 900, t, t + d); o.frequency.linearRampToValueAtTime(1400, t + d * 0.5); o.frequency.linearRampToValueAtTime(1000, t + d); const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + d * 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); out(g, 0.3, 0.5); }
  function bark(t, vel = 0.3, f = 520) { for (let k = 0; k < 2; k++) { const s = t + k * 0.18, o = osc('sawtooth', f, s, s + 0.12); o.frequency.exponentialRampToValueAtTime(f * 0.6, s + 0.1); const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 1.2; const g = ac.createGain(); env(g, s, 0.005, vel, 0.1); o.connect(bp); bp.connect(g); out(g, 0.2, 0.1); noiseHit(s, 0.06, 'bandpass', 1800, 1, vel * 0.4); } }
  function whine(t, vel = 0.08) { const o = osc('sine', 1300, t, t + 0.9); o.frequency.linearRampToValueAtTime(1700, t + 0.3); o.frequency.linearRampToValueAtTime(900, t + 0.85); const v = osc('sine', 9, t, t + 0.9), vg = ac.createGain(); vg.gain.value = 30; v.connect(vg); vg.connect(o.frequency); const g = ac.createGain(); env(g, t, 0.05, vel, 0.8); o.connect(g); out(g, -0.1, 0.3); }
  function lockClick(t, vel = 0.35) { noiseHit(t, 0.02, 'highpass', 3000, 1, vel); noiseHit(t + 0.06, 0.03, 'bandpass', 1500, 3, vel * 0.8); blip(t + 0.06, 900, 600, 0.03, vel * 0.3); }
  function doorSlam(t, vel = 0.45) { sub(t, vel); noiseHit(t, 0.25, 'lowpass', 600, 0.8, vel); noiseHit(t + 0.02, 0.08, 'bandpass', 1800, 1, vel * 0.4); }
  function clockTick(t0, t1, vel = 0.1) { let k = 0; for (let t = t0; t < t1; t += 0.5, k++) { noiseHit(t, 0.02, 'bandpass', k % 2 ? 2600 : 3400, 4, vel); blip(t, k % 2 ? 1800 : 2200, 1600, 0.02, vel * 0.3); } }
  function bong(t, vel = 0.12, f = 'D4') { const b = nz(f); [1, 2.4, 3.01, 4.2].forEach((m, i) => { const o = osc('sine', b * m, t, t + 2.2), g = ac.createGain(); env(g, t, 0.004, vel / (i + 1), 2.0 - i * 0.3); o.connect(g); out(g, 0, 0.5); }); }
  function cashRegister(t, vel = 0.25) { for (let k = 0; k < 3; k++) noiseHit(t + k * 0.05, 0.03, 'bandpass', 2400 + k * 300, 3, vel * 0.6); bell(t + 0.18, 0.25, 0.08); chime(t + 0.2, [nz('E6'), nz('Gs6'), nz('B6')], 0.12); noiseHit(t + 0.35, 0.3, 'highpass', 5000, 0.7, vel * 0.4); for (let k = 0; k < 8; k++) noiseHit(t + 0.45 + k * 0.04, 0.03, 'highpass', 6000 + k * 300, 0.9, vel * 0.3); }
  function crack(t, vel = 0.35) { const R = RNG('crk', t); for (let k = 0; k < 7; k++) noiseHit(t + k * R.r(0.015, 0.035), 0.02, 'highpass', R.r(2500, 6000), 1, vel * R.r(0.5, 1)); sub(t + 0.1, vel * 0.5); }
  function slideWhistle(t, up = true, d = 0.5, vel = 0.1) { const o = osc('sine', up ? 500 : 1800, t, t + d + 0.05); o.frequency.exponentialRampToValueAtTime(up ? 1800 : 450, t + d); const v = osc('sine', 6, t, t + d), vg = ac.createGain(); vg.gain.value = 12; v.connect(vg); vg.connect(o.frequency); const g = ac.createGain(); env(g, t, 0.02, vel, d); o.connect(g); out(g, 0, 0.2); }
  function xylo(t, notes, vel = 0.1, step = 0.07, pan = 0) { notes.forEach((n, i) => { const s = t + i * step, f = nz(n); [1, 3.9].forEach((m, j) => { const o = osc('sine', f * m, s, s + 0.4), g = ac.createGain(); env(g, s, 0.002, vel / (j * 3 + 1), j ? 0.08 : 0.3); o.connect(g); out(g, pan, 0.2); }); }); }
  function musicBox(t, notes, vel = 0.06, step = 0.28) { notes.forEach((n, i) => { const s = t + i * step, f = nz(n); [1, 2, 5.4].forEach((m, j) => { const o = osc('sine', f * m, s, s + 1.4), g = ac.createGain(); env(g, s, 0.002, vel / (j * 2 + 1), 1.2 - j * 0.4); o.connect(g); out(g, (i % 2 ? 0.25 : -0.25), 0.45); }); }); }
  function gasp(t, vel = 0.12, d = 0.6) { const src = ac.createBufferSource(); src.buffer = noise; const f1 = ac.createBiquadFilter(); f1.type = 'bandpass'; f1.frequency.setValueAtTime(700, t); f1.frequency.linearRampToValueAtTime(1100, t + d); f1.Q.value = 4; const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.08); g.gain.exponentialRampToValueAtTime(0.0001, t + d); src.connect(f1); f1.connect(g); out(g, 0, 0.4); src.start(t, (t * 2.3) % 2); src.stop(t + d + 0.05); }
  function ooh(t, vel = 0.06, d = 0.9) { ['A3', 'Cs4', 'E4', 'A4'].forEach((n, i) => { const o = osc('sawtooth', nz(n) * (1 + (i - 1.5) * 0.004), t, t + d + 0.1); o.frequency.linearRampToValueAtTime(nz(n) * 0.94, t + d); const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 650; bp.Q.value = 3; const g = ac.createGain(); env(g, t, 0.12, vel, d); o.connect(bp); bp.connect(g); out(g, (i - 1.5) * 0.3, 0.4); }); }
  function drumroll(t0, t1, vel = 0.12) { for (let t = t0; t < t1; t += 0.035) noiseHit(t, 0.03, 'bandpass', 1500, 1.2, vel * (0.4 + 0.6 * (t - t0) / (t1 - t0))); }
  function gong(t, vel = 0.15) { [55, 82, 110.5, 147, 196.3].forEach((f, i) => { const o = osc('sine', f * 2, t, t + 3), g = ac.createGain(); env(g, t, 0.01, vel / (i + 1), 2.8); o.connect(g); out(g, (i % 2 ? 0.3 : -0.3), 0.6); }); noiseHit(t, 0.5, 'bandpass', 600, 0.7, vel * 0.5, 0, 0.5); }
  function steps(t0, t1, vel = 0.12, gap = 0.22) { let k = 0; for (let t = t0; t < t1; t += gap, k++) noiseHit(t, 0.05, 'lowpass', k % 2 ? 900 : 1200, 0.8, vel); }
  function pageFlip(t, vel = 0.2) { noiseHit(t, 0.1, 'bandpass', 3000, 0.8, vel, -0.2, 0, 1200); noiseHit(t + 0.05, 0.06, 'highpass', 4000, 0.8, vel * 0.6, 0.2); }
  function chalk(t0, t1, vel = 0.08) { const R = RNG('chk', t0); for (let t = t0; t < t1; t += R.r(0.08, 0.16)) noiseHit(t, R.r(0.05, 0.1), 'bandpass', R.r(3500, 5500), 3, vel); }
  function swish(t, vel = 0.25, pan = 0) { noiseHit(t, 0.18, 'bandpass', 2500, 1.4, vel, pan, 0, 700); }
  function magic(t, vel = 0.07) { for (let k = 0; k < 10; k++) chime(t + k * 0.03, [nz(['A5', 'B5', 'Cs6', 'E6', 'Fs6', 'A6', 'B6', 'Cs7', 'E7', 'A7'][k])], vel * (1 - k * 0.06)); }
  function coin(t, vel = 0.12) { blip(t, nz('B5'), nz('B5'), 0.07, vel); blip(t + 0.07, nz('E6'), nz('E6'), 0.3, vel); }
  function meow(t, vel = 0.12) { const o = osc('sawtooth', 600, t, t + 0.6); o.frequency.linearRampToValueAtTime(900, t + 0.2); o.frequency.linearRampToValueAtTime(500, t + 0.55); const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 3; bp.frequency.setValueAtTime(800, t); bp.frequency.linearRampToValueAtTime(1600, t + 0.25); bp.frequency.linearRampToValueAtTime(700, t + 0.55); const g = ac.createGain(); env(g, t, 0.05, vel, 0.5); o.connect(bp); bp.connect(g); out(g, 0.3, 0.3); }
  function babyCry(t, d = 1.1, vel = 0.07) { for (let s = t; s < t + d; s += 0.36) { const o = osc('sawtooth', 520, s, s + 0.33); o.frequency.linearRampToValueAtTime(680, s + 0.08); o.frequency.linearRampToValueAtTime(470, s + 0.3); const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1400; bp.Q.value = 2; const g = ac.createGain(); env(g, s, 0.03, vel, 0.28); o.connect(bp); bp.connect(g); out(g, 0, 0.3); } }
  function rain(t0, t1, vel = 0.05) { const src = ac.createBufferSource(); src.buffer = noise; src.loop = true; const f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 2500; const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vel, t0 + 0.2); g.gain.setValueAtTime(vel, t1 - 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t1); src.connect(f); f.connect(g); out(g, 0, 0.3); src.start(t0); src.stop(t1 + 0.05); }
  function notify(t, vel = 0.12) { chime(t, [nz('Cs6')], vel); chime(t + 0.09, [nz('Fs6')], vel); }
  function plane(t, vel = 0.25) { whoosh(t, 0.7, vel, true, 0.7, 0.8); blip(t + 0.05, 600, 1400, 0.5, vel * 0.25, 0.6); }
  function splash(t, vel = 0.25) { noiseHit(t, 0.35, 'lowpass', 2000, 0.8, vel, 0, 0.2, 500); for (let k = 0; k < 4; k++) blip(t + 0.05 + k * 0.05, 1200 - k * 150, 700, 0.04, vel * 0.2); }
  function sparkle(t, vel = 0.06) { const R = RNG('spk', t); for (let k = 0; k < 6; k++) chime(t + k * 0.05, [nz(['E6', 'Gs6', 'B6', 'Cs7', 'E7', 'Fs7'][R.i(0, 5)])], vel, R.n(0.6)); }
  function heartbeat(t, vel = 0.3) { sub(t, vel); sub(t + 0.18, vel * 0.7); }
  function squeak(t, vel = 0.12) { blip(t, 1800, 2600, 0.06, vel); blip(t + 0.07, 2600, 1900, 0.06, vel * 0.8); }

  // ---------------------------------------------------------------- music: a bed that follows the story
  to = 'm';
  const BT0 = (sc, k = 0) => BEAT_SRC.filter((b) => b[1] === sc)[k][0];
  const WT = (sc, w, k = 0) => BT0(sc, k) + cue({ base: BT0(sc, k) }, w);
  const S = {
    hist: [BT0('historyClass'), BT0('classTurns')],          // suspense
    sad: [BT0('breakup'), BT0('ageCard', 5)],                // the breakup: soft and slow
    box: [BT0('ageCard', 5) + 0.6, BT0('goodNews')],         // midnight with grandma: the music box
    wed: [BT0('goodNews'), BT0('share')],                    // the wedding groove, a tone up
    end: [BT0('ageCard', 6), T.duration],                    // the daughter: soft, then the final hit
  };
  const inR = (t, a) => t >= a[0] && t < a[1];
  const BPM = 122, BT = 60 / BPM, BAR = BT * 4;
  const prog = [['D4', 'Fs4', 'A4'], ['A3', 'Cs4', 'E4'], ['B3', 'D4', 'Fs4'], ['G3', 'B3', 'D4']];
  const roots = ['D3', 'A2', 'B2', 'G2'];
  const melody = ['Fs5', 'A5', 'B5', 'A5', 'Fs5', 'E5', 'D5', 'E5', 'Fs5', 'A5', 'D6', 'B5', 'A5', 'Fs5', 'E5', 'D5'];
  const melody2 = ['A5', 'B5', 'D6', 'E6', 'D6', 'B5', 'A5', 'Fs5', 'G5', 'A5', 'B5', 'A5', 'Fs5', 'E5', 'Fs5', 'A5'];
  const DIPS = [[WT('vovoSays', 'mês') - 0.05, WT('vovoSays', 'mês') + 1.0], [BT0('dogBathroom'), BT0('ageCard', 2)], [WT('vovoAvisei', 'Eu') - 0.1, BT0('ageCard', 5)], [BT0('azar'), BT0('lowSeason')]];
  const inDip = (t) => DIPS.some(([a, b]) => t > a && t < b);
  for (let bar = 0; bar * BAR < T.duration - 0.3; bar++) {
    const t0 = bar * BAR;
    for (let b8 = 0; b8 < 8; b8++) {
      const t = t0 + b8 * BT / 2; if (t > T.duration - 0.2 || t < 0.05) continue;
      if (inR(t, S.box)) continue;   // the music box plays there (below)
      const tr = inR(t, S.wed) ? 2 : 0, f = (n) => nz(n) * 2 ** (tr / 12);
      if (inR(t, S.hist)) {   // suspense: low pizzicato in D minor + ticking hats, no clap
        const hp = [['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['G2', 'Bb2', 'D3'], ['A2', 'Cs3', 'E3']][bar % 4];
        if (b8 % 2 === 0) pluck(t, nz(hp[(b8 / 2) % 3]) * 2, 0.07, -0.2 + (b8 % 4) * 0.1, 0.25, 900, 0.3);
        if (b8 === 0) bass(t, nz(hp[0]) / 2, 0.12);
        noiseHit(t, 0.02, 'highpass', 9000, 0.8, 0.025, 0.3);
        continue;
      }
      const ch = prog[bar % 4], soft = inDip(t) || inR(t, S.sad) || inR(t, S.end), v = soft ? 0.4 : 1;
      if ([0, 3, 4, 7].includes(b8)) ch.forEach((n, k) => pluck(t + k * 0.011, f(n), 0.085 * v, -0.25 + k * 0.25, 0.3, soft ? 1500 : 3400, 0.15));
      if (b8 % 4 === 0) bass(t, f(roots[bar % 4]), 0.13 * v);
      if (b8 === 6) bass(t, f(roots[bar % 4]) * 1.5, 0.08 * v);
      if (soft) continue;
      noiseHit(t, 0.04, 'highpass', 8000, 0.8, b8 % 2 ? 0.035 : 0.05, 0.25);
      if (b8 === 0 || b8 === 4 || b8 === 5) { const k = osc('sine', 140, t, t + 0.25); k.frequency.exponentialRampToValueAtTime(45, t + 0.12); const g = ac.createGain(); env(g, t, 0.003, 0.32, 0.18); k.connect(g); out(g); }
      if (b8 === 2 || b8 === 6) { noiseHit(t, 0.14, 'bandpass', 1700, 1.2, 0.13, -0.05, 0.25); noiseHit(t + 0.012, 0.1, 'bandpass', 1100, 1.4, 0.08, 0.1, 0.2); }
      if (inR(t, S.wed) && b8 % 2 === 1) noiseHit(t, 0.05, 'bandpass', 5000, 2, 0.04, 0.4);   // shaker for the wedding
    }
    if (bar % 2 === 1 && !inR(t0 + BT, S.hist) && !inR(t0 + BT, S.box) && !inDip(t0 + BT) && !inR(t0 + BT, S.sad)) {
      const M = inR(t0, S.wed) ? melody2 : melody, tr = inR(t0, S.wed) ? 2 : 0;
      for (let k = 0; k < 4; k++) (inR(t0, S.wed) ? xylo : (tt, nn, vv) => chime(tt, [nz(nn[0])], vv, 0.2))(t0 + k * BT, [M[(bar * 2 + k) % 16]], 0.04);
      void tr;
    }
  }
  // the music box at midnight (D major lullaby) over a warm pad
  { const [a, b] = S.box, tune = ['A5', 'Fs5', 'D5', 'Fs5', 'A5', 'B5', 'A5', 'Fs5', 'G5', 'E5', 'Cs5', 'E5', 'G5', 'A5', 'G5', 'E5'];
    for (let t = a, i = 0; t < b - 0.3; t += 0.3, i++) musicBox(t, [tune[i % 16]], 0.05, 0.3);
    pad(a, b, ['D4', 'Fs4', 'A4'], 0.025, { cut: 1400, att: 1.0, rel: 1.0 }); }
  pad(BT0('ageCard', 6), BT0('smileFinal'), ['D4', 'Fs4', 'A4', 'Cs5'], 0.028, { cut: 1600, att: 0.8, rel: 1.0 });
  pad(BT0('breakup'), BT0('ageCard', 5), ['B3', 'D4', 'Fs4'], 0.025, { cut: 1200, att: 0.4, rel: 0.6 });
  drone(S.hist[0], S.hist[1], nz('D2'), 0.04, {});

  // ---------------------------------------------------------------- transitions: a large pool of recipes
  to = 's';
  const RECIPES = {
    whoosh: (t, s, k) => { whoosh(t - 0.16, 0.24, 0.5, true, s, k); },
    whooshDown: (t, s, k) => { whoosh(t - 0.14, 0.26, 0.45, false, s, k); pop(t + 0.08, 0.15, 260 * k); },
    swishPop: (t, s, k) => { swish(t - 0.1, 0.3, s); pop(t + 0.06, 0.22, 420 * k); },
    riserHit: (t, s, k) => { riser(t - 0.2, t, 0.12); sub(t, 0.45); noiseHit(t, 0.2, 'highpass', 3000 * k, 0.7, 0.16); },
    zap: (t, s, k) => { blip(t - 0.08, 1500 * k, 240, 0.22, 0.2, s); sub(t + 0.03, 0.3); },
    spinUp: (t, s, k) => { blip(t - 0.1, 300 * k, 1800 * k, 0.26, 0.16, s); whoosh(t - 0.12, 0.28, 0.25, true, -s); },
    sparkleCut: (t, s, k) => { sparkle(t - 0.02, 0.07); noiseHit(t, 0.25, 'highpass', 5000, 0.7, 0.16, 0, 0.3); },
    glitchy: (t, s, k) => { const R = RNG('gl', t); for (let j = 0; j < 6; j++) { const u = t - 0.1 + j * 0.045; blip(u, R.r(300, 2400), R.r(300, 2400), 0.03, 0.1, R.n(0.7)); noiseHit(u, 0.025, 'bandpass', R.r(800, 4000), 3, 0.16); } },
    popTick: (t, s, k) => { pop(t, 0.3, 420 * k); tick(t + 0.12, 0.14); },
    starRun: (t, s, k) => { xylo(t - 0.04, ['A5', 'Cs6', 'E6', 'A6'], 0.07, 0.04, s); },
    heartBlip: (t, s, k) => { chime(t, [nz('Fs5') * k, nz('D6') * k], 0.09); blip(t, 500 * k, 900 * k, 0.1, 0.12); },
    boing: (t, s, k) => { boing(t, 0.24, 190 * k); },
    slideUp: (t, s, k) => { slideWhistle(t - 0.12, true, 0.3, 0.08); },
    slideDown: (t, s, k) => { slideWhistle(t - 0.12, false, 0.3, 0.08); },
    flipCard: (t, s, k) => { pageFlip(t - 0.05, 0.22); tick(t + 0.1, 0.1); },
    clockWipe: (t, s, k) => { for (let j = 0; j < 5; j++) noiseHit(t + j * 0.045, 0.015, 'bandpass', 2800 + j * 200, 4, 0.14); ding(t + 0.24, 0.08, k > 1); },
    dropThud: (t, s, k) => { fall(t - 0.05, 0.2, 0.08, 1800 * k, 400); bonk(t + 0.18, 0.25); },
    blindsTick: (t, s, k) => { for (let j = 0; j < 8; j++) noiseHit(t + j * 0.025, 0.012, 'highpass', 4500 + j * 250, 1, 0.12, (j % 2 ? 0.4 : -0.4)); },
    kalimba: (t, s, k) => { pluck(t, nz('E5') * k, 0.12, s, 0.5, 2600, 0.3); pluck(t + 0.08, nz('B5') * k, 0.1, -s, 0.5, 2600, 0.3); },
    snap: (t, s, k) => { noiseHit(t, 0.03, 'bandpass', 2200 * k, 2, 0.35, s); noiseHit(t + 0.01, 0.06, 'highpass', 6000, 1, 0.12); },
    woodblock: (t, s, k) => { blip(t, 900 * k, 880 * k, 0.05, 0.2, s); blip(t + 0.1, 1200 * k, 1180 * k, 0.05, 0.16, -s); },
    bubble: (t, s, k) => { for (let j = 0; j < 3; j++) blip(t + j * 0.06, 400 * k + j * 120, 900 * k + j * 200, 0.06, 0.12, s); },
    camera: (t, s, k) => { noiseHit(t, 0.025, 'highpass', 3500, 0.8, 0.35); noiseHit(t + 0.07, 0.04, 'bandpass', 1800, 1.5, 0.3); },
    zipper: (t, s, k) => { for (let u = t - 0.1; u < t + 0.12; u += 0.014) noiseHit(u, 0.008, 'bandpass', 3000 + (u - t) * 8000, 3, 0.1); },
  };
  const BY_TYPE = {
    whipL: ['whoosh', 'swishPop', 'zipper'], whipR: ['whoosh', 'swishPop', 'snap'], slideUp: ['slideUp', 'whoosh', 'bubble'], slideDown: ['slideDown', 'whooshDown', 'woodblock'],
    zoom: ['riserHit', 'snap', 'camera'], zoomOut: ['zap', 'dropThud', 'whooshDown'], spin: ['spinUp', 'boing', 'zipper'], flash: ['sparkleCut', 'camera', 'kalimba'],
    glitch: ['glitchy', 'zap'], iris: ['popTick', 'bubble', 'kalimba'], star: ['starRun', 'sparkleCut'], heart: ['heartBlip', 'kalimba', 'starRun'],
    wipe: ['swishPop', 'whoosh', 'zipper'], bounce: ['boing', 'bubble', 'woodblock'], radial: ['clockWipe', 'blindsTick'], flip: ['flipCard', 'woodblock', 'snap'],
    drop: ['dropThud', 'slideDown', 'boing'], blinds: ['blindsTick', 'zipper', 'flipCard'],
  };
  { const last = [], R = RNG('trsfx');
    CUTS.forEach((c, i) => {
      const opts = BY_TYPE[c.type] || Object.keys(RECIPES); let pick = opts.find((o) => !last.includes(o));
      if (!pick) pick = Object.keys(RECIPES).find((o) => !last.includes(o));
      last.push(pick); if (last.length > 6) last.shift();
      RECIPES[pick](c.tc, R.n(0.6), R.r(0.85, 1.2));
    }); }

  // ---------------------------------------------------------------- scene sounds (each beat its own)
  // hook
  thunder(0.02, 0.4); sub(0, 0.8); for (let k = 0; k < 4; k++) pageFlip(0.02 + k * 0.16, 0.18); meow(0.35, 0.09); gong(0.64, 0.12); noiseHit(0.64, 0.4, 'highpass', 4000, 0.7, 0.3, 0, 0.4);
  babyCry(BT0('hookB') + 0.05, 0.7, 0.06); rain(BT0('hookB'), BT0('hookC') + 0.1, 0.06);
  { const t = BT0('hookC'); stamp(t + 0.12, 0.6); windGust(t, 0.9, 0.18, 0.6); }
  // birth + grandma
  { const t = BT0('born'); harp(t + 0.05, 0.07); chime(t + 0.5, [nz('D5'), nz('A5'), nz('Fs6')], 0.07); squeak(WT('born', 'domingo') - 0.05, 0.08); }
  { const t = BT0('vovoCal'); steps(t + 0.05, t + 0.6, 0.1, 0.25); pageFlip(t + 0.6, 0.15); gasp(WT('vovoCal', 'suspira') + 0.05, 0.08, 0.9); }
  { const t = BT0('vovoSays'), m = WT('vovoSays', 'mês'); pop(t, 0.3); dunDun(m - 0.05, 0.12); thunder(m + 0.6, 0.22); rain(m + 0.2, BT0('ageCard') - 0.1, 0.04); }
  // age cards: every one different
  const AGE_SFX = [
    (t) => { partyHorn(t + 0.1, 0.13); pop(t + 0.02, 0.3, 340); ding(t + 0.2, 0.1); },
    (t) => { xylo(t + 0.02, ['D5', 'Fs5', 'A5', 'D6'], 0.09, 0.05); boing(t + 0.3, 0.14, 240); },
    (t) => { kazoo(t + 0.05, [['D5', 0, 0.12], ['Fs5', 0.13, 0.12], ['A5', 0.26, 0.3]], 0.07); pop(t, 0.25, 500); },
    (t) => { bell(t + 0.05, 0.4, 0.05); woodblockHit(t + 0.1); chime(t + 0.35, [nz('E5'), nz('B5')], 0.08); },
    (t) => { fanfare(t + 0.02, 0.07, 3); swish(t, 0.2); },
    (t) => { bong(t + 0.05, 0.08, 'A3'); sparkle(t + 0.2, 0.05); },
    (t) => { cheer(t + 0.05, 0.1, 0.8); partyHorn(t + 0.15, 0.1); magic(t + 0.3, 0.05); },
    (t) => { harp(t + 0.05, 0.07); boing(t + 0.35, 0.12, 300); },
  ];
  function woodblockHit(t) { blip(t, 900, 880, 0.05, 0.18); blip(t + 0.12, 700, 690, 0.05, 0.15); }
  BEAT_SRC.filter((b) => b[1] === 'ageCard').forEach(([t], i) => { AGE_SFX[i % AGE_SFX.length](t); whoosh(t + 0.06, 0.25, 0.22, true, i % 2 ? 0.5 : -0.5); });
  // 5: Father's Day
  { const t = BT0('paisDay'); pageFlip(t + 0.05, 0.15); for (let k = 0; k < 6; k++) tick(t + 0.2 + k * 0.08, 0.1); const d = WT('paisDay', 'Dia'); stamp(d + 0.05, 0.45); fanfare(d + 0.1, 0.06, 5); }
  { const t = BT0('cakePais'), f = WT('cakePais', 'Feliz'); drumroll(t + 0.1, f - 0.05, 0.1); cheer(f, 0.14, 1.2); partyHorn(f + 0.05, 0.14); partyHorn(f + 0.3, 0.1); for (let k = 0; k < 4; k++) pop(f + 0.2 + k * 0.15, 0.14, 500 + k * 90); }
  { const t = BT0('tinyName'), p = WT('tinyName', 'Pequenininho'); slideWhistle(p - 0.15, false, 0.5, 0.07); for (let k = 0; k < 4; k++) squeak(p + 0.4 + k * 0.12, 0.05); trombone(p + 0.5, 0.08); void t; }
  // 7: the dog
  { const t = BT0('wantDog'); bark(t + 0.2, 0.22, 640); boing(t + 0.5, 0.18, 260); sparkle(t + 0.9, 0.05); }
  { const t = BT0('vovoForbid'), p = WT('vovoForbid', 'proíbe'), a = WT('vovoForbid', 'Agosto'); stamp(p - 0.02, 0.5); scratch(p - 0.1, 0.22); whine(p + 0.3, 0.06); dunDun(a + 0.1, 0.1); thunder(WT('vovoForbid', 'louco'), 0.2); void t; }
  { const t = BT0('dogBathroom'), tr = WT('dogBathroom', 'trancado'); doorSlam(t + 0.05, 0.45); lockClick(tr + 0.05, 0.4); whine(tr + 0.4, 0.07); kazoo(tr + 0.9, [['A4', 0, 0.3], ['Fs4', 0.3, 0.3], ['D4', 0.6, 0.6]], 0.05); }
  // 10: the windy yard
  { const t = BT0('yardParty'); cheer(t + 0.05, 0.1, 1.0); partyHorn(t + 0.2, 0.12); for (let k = 0; k < 3; k++) pop(t + 0.3 + k * 0.2, 0.13, 600 + k * 80); }
  { const t = BT0('windy'), v = WT('windy', 'ventania'); windGust(t, 1.4, 0.2, -0.7); windGust(v - 0.2, 1.6, 0.32, 0.7); whistleWind(v - 0.1, 1.2, 0.05); for (let k = 0; k < 5; k++) noiseHit(v + k * 0.17, 0.06, 'bandpass', 1400 + k * 200, 2, 0.12, (k % 2 ? 0.5 : -0.5)); }
  { const t = BT0('windCandles'), a = WT('windCandles', 'apaga'), p = WT('windCandles', 'pedido'); for (let k = 0; k < 3; k++) noiseHit(t + 0.3 + k * 0.4, 0.3, 'lowpass', 500, 0.8, 0.05); windGust(a - 0.45, 0.8, 0.4, -0.8); for (let k = 0; k < 5; k++) noiseHit(a - 0.1 + k * 0.05, 0.05, 'bandpass', 3000, 2, 0.15); gasp(p - 0.1, 0.1, 0.5); bonk(p + 0.2, 0.25); }
  { const t = BT0('hatFly'); windGust(t, 1.2, 0.3, 0.8); slideWhistle(t + 0.15, true, 0.8, 0.08); steps(t + 0.4, t + 1.6, 0.11, 0.15); boing(WT('hatFly', 'chapeuzinho'), 0.16, 320); }
  // 13: history
  { const t = BT0('historyClass'); bell(t, 0.5, 0.05); chalk(t + 0.1, t + 1.0, 0.07); }
  { const t = BT0('agostoFama'), a = WT('agostoFama', 'azarado'); chalk(t + 0.05, t + 0.6, 0.07); meow(t + 0.7, 0.08); thunder(a, 0.3); ooh(a + 0.1, 0.05, 0.9); }
  ['getulio', 'janio', 'jk'].forEach((sc, i) => { const t = BT0(sc); bong(t + 0.02, 0.1, ['D3', 'C3', 'A2'][i]); pageFlip(t + 0.35, 0.15); stamp(t + 0.4, 0.3); if (i === 1) { swish(t + 0.5, 0.25); swish(t + 0.75, 0.2, 0.4); } if (i === 2) heartbeat(t + 0.9, 0.2); });
  { const t = BT0('classTurns'); for (let r = 0; r < 3; r++) { whoosh(t + 0.12 + r * 0.12, 0.16, 0.35, true, (r - 1) * 0.6, 1.2); noiseHit(t + 0.26 + r * 0.12, 0.05, 'bandpass', 1300, 1, 0.22); } crickets(t + 0.6, BT0('squadAgo') - 0.05, 0.05); }
  { const t = BT0('squadAgo'); for (let k = 0; k < 2; k++) RECIPES.camera(t + 0.05 + k * 1.2, 0, 1); cheer(t + 0.05, 0.08, 0.8); rain(t + 0.2, BT0('comment'), 0.03); }
  { const t = BT0('comment'); pop(t + 0.02, 0.35); notify(t + 0.15, 0.12); typing(t + 0.3, t + 1.2, 0.12); for (let k = 0; k < 6; k++) coin(t + 0.85 + k * 0.1, 0.05); }
  // 17: breakup
  { const t = BT0('breakup'), a = WT('breakup', 'acaba'); steps(t + 0.3, t + 1.7, 0.1, 0.3); crack(a + 0.05, 0.35); fall(a + 0.4, 0.6, 0.08, 1400, 300); }
  { const t = BT0('emAgosto'); rain(t, BT0('vovoAvisei'), 0.06); stamp(t + 0.28, 0.55); thunder(t + 0.4, 0.25); }
  { const t = BT0('vovoAvisei'), e = WT('vovoAvisei', 'Eu'); rimshot(e + 0.5, 0.4); sparkle(e - 0.05, 0.06); void t; }
  // 18: midnight
  { const t = BT0('midnight'); clockTick(t, t + 0.5, 0.12); bong(t + 0.5, 0.14, 'D3'); bong(t + 0.75, 0.08, 'D3'); crickets(t + 0.1, BT0('fubaCake'), 0.04); }
  { const t = BT0('vovoWaited'); steps(t + 0.05, t + 0.5, 0.08, 0.2); squeak(t + 0.6, 0.06); }
  { const t = BT0('fubaCake'); noiseHit(t + 0.1, 0.3, 'bandpass', 1500, 1, 0.05); blip(t + 0.15, 300, 900, 0.3, 0.06); magic(WT('fubaCake', 'Uma') - 0.05, 0.05); }
  { const t = BT0('bestDesgosto'); harp(t + 0.05, 0.06, false); heartbeat(t + 0.6, 0.18); chime(t + 1.2, [nz('D5'), nz('Fs5'), nz('A5'), nz('D6')], 0.06); }
  { const t = BT0('loveAugust'), a = WT('loveAugust', 'ama'); stamp(a - 0.05, 0.4); sparkle(a, 0.08); cheer(a + 0.1, 0.08, 0.8); magic(t + 0.05, 0.05); }
  // 26: the wedding
  { const t = BT0('goodNews'); fanfare(t + 0.02, 0.1, 2); cheer(t + 0.2, 0.12, 1.0); }
  { const t = BT0('wedding26'); bell(t + 0.05, 1.0, 0.05); cheer(t + 0.3, 0.1, 1.2); xylo(WT('wedding26', 'aniversário') - 0.1, ['E5', 'Gs5', 'B5', 'E6'], 0.08, 0.06); }
  { const t = BT0('warnAll'); for (let k = 0; k < 4; k++) gasp(t + 0.05 + k * 0.1, 0.07, 0.5); dunDun(t + 0.5, 0.08); }
  { const t = BT0('azar'); thunder(t + 0.02, 0.35); meow(t + 0.5, 0.1); ooh(t + 0.3, 0.06, 1.0); }
  { const t = BT0('lowSeason'); crickets(t + 0.1, BT0('halfPrice') - 0.05, 0.06); windGust(t + 0.3, 1.2, 0.1, 0.5); }
  { const t = BT0('halfPrice'), m = WT('halfPrice', 'metade'); swish(t + 0.05, 0.2); scratch(m - 0.05, 0.15); cashRegister(m + 0.2, 0.3); cheer(m + 0.4, 0.12, 1.0); }
  { const t = BT0('share'), m = WT('share', 'manda'); for (let k = 0; k < 3; k++) tick(t + 0.2 + k * 0.3, 0.1); pop(m - 0.15, 0.3); notify(m + 0.05, 0.1); plane(m + 0.35, 0.3); }
  // 30: the daughter
  { const t = BT0('bornDaughter'); harp(t + 0.05, 0.07); babyCry(t + 0.4, 0.5, 0.04); }
  { const t = BT0('domingo'); pageFlip(t + 0.05, 0.15); for (let k = 0; k < 5; k++) tick(t + 0.2 + k * 0.08, 0.1); stamp(t + 0.9, 0.35); rimshot(t + 1.05, 0.3); }
  { const t = BT0('bisavo'); steps(t + 0.05, t + 1.6, 0.08, 0.38); for (let k = 0; k < 4; k++) noiseHit(t + 0.2 + k * 0.38, 0.03, 'bandpass', 900, 3, 0.15); gasp(WT('bisavo', 'suspira') + 0.05, 0.07, 1.0); chime(WT('bisavo', 'Logo'), [nz('A4'), nz('D5')], 0.06); }
  { const t = BT0('smileFinal'); harp(t + 0.05, 0.06); musicBox(WT('smileFinal', 'O'), ['A5', 'Fs5', 'D5', 'A5', 'D6'], 0.06, 0.2); }
  { const t = BT0('question'); fanfare(t + 0.02, 0.1, 0); for (let k = 0; k < 12; k++) xylo(t + 0.1 + k * 0.11, [['D5', 'E5', 'Fs5', 'G5', 'A5', 'B5', 'Cs6', 'D6', 'E6', 'Fs6', 'G6', 'A6'][k]], 0.05, 0.05); pop(t + 1.25, 0.3); ding(t + 1.35, 0.12, true); cheer(t + 1.3, 0.1, 1.0); }
  to = 'm';
