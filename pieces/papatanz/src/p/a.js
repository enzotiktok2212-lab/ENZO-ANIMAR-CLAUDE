// ---------- a: gancho, la abuela, el cartero, Lukas, el alcalde (0 – 28,7 s) ----------
// objeto en la mano (posición del mundo)
const inHand = (obj, ch, side = 'R', s = 1, dy = -.9, fwd = .5, ry = 0) => POST.push(() => { ch.root.updateMatrixWorld(true); const p = wpos((side === 'R' ? ch.aR : ch.aL).hand); const a = ch.root.rotation.y; show(obj, p.x + Math.sin(a) * fwd * (ch.spec.scale || 1), p.y + dy * (ch.spec.scale || 1), p.z + Math.cos(a) * fwd * (ch.spec.scale || 1), a + ry, s); });
// Zzz en un punto 3D
function zzzAt(p3, T, sc = 1) { FX2D.push(c => { const [x, y, z] = proj(p3); if (z >= 1) return; c.save(); c.font = `700 ${80 * sc}px ${FONT}`; c.textAlign = 'center'; for (let i = 0; i < 3; i++) { const k = (T * .5 + i / 3) % 1; c.globalAlpha = Math.sin(k * PI); c.lineWidth = 10; c.strokeStyle = '#1a2a5a'; c.strokeText('Z', x + k * 120 * sc, y - k * 220 * sc); c.fillStyle = '#ffffff'; c.fillText('Z', x + k * 120 * sc, y - k * 220 * sc); } c.restore(); }); }
// gente bailando el baile en un círculo/zona de la calle
function tanzCrowd(L, cx, cz, n, r0, r1, seed = 1, o = {}) { POST.push(() => { const list = CR.filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(seed); const placed = o.avoid ? [...o.avoid] : [];
  list.forEach((c, i) => { let x, z, tries = 0; do { const a = (o.arc ?? 6.283) * (i + r() * .8) / list.length + (o.a0 ?? 0); const d = r0 + r() * (r1 - r0); x = cx + Math.cos(a) * d; z = cz + Math.sin(a) * d; tries++; } while (tries < 10 && placed.some(p => Math.hypot(p[0] - x, p[1] - z) < 3.4));
    placed.push([x, z]); put(c, x, 0, z, Math.atan2(camera.position.x - x, camera.position.z - z) + (r() - .5) * .5); tanz(c, L, i + seed, { sync: o.sync, k: o.k, face: o.face, bpm: o.bpm });
    if (o.euro) plusEuro(c, ((L.T * .8 + i * .37) % 2.2) - .3); }); }); }
// billete que baja planeando hasta una mano
function scheinZu(ch, L, t0 = 0, d = .7, side = 'R') { const k = clamp((L.lt - t0) / d); POST.push(() => { ch.root.updateMatrixWorld(true); const p = wpos((side === 'R' ? ch.aR : ch.aL).hand); const y = p.y + (1 - easeOut(k)) * 9; show(SCHEIN, p.x + Math.sin(L.T * 6) * (1 - k) * 1.2, y, p.z + .4, Math.sin(L.T * 5) * (1 - k), 1.1); SCHEIN.rotation.x = (1 - k) * Math.sin(L.T * 7) * .8 - .3; }); }

// 1 «Papa Fritas,» (canción): golpe de zoom sobre la calle: todo el pueblo baila el baile de Papa Frita bajo la lluvia de euros
shot(0, 'Z', null, L => { stadt(L, { rain: 1.1 }); tanzCrowd(L, 0, 40, 16, 3, 15, 1, { sync: true }); POST.push(() => [0, 3, 6, 9].forEach((j, q) => { const c = CR.filter(x => x.root.visible)[j]; if (c) plusEuro(c, ((L.lt + q * .3) % 1.2)); }));
  cm([0, 26, 96, 0, 6, 30, 46], [0, 14, 70, 0, 5, 34, 46], L.k, easeOut); sh(V(0, 0, 40), 40); }, [[0, 'whoosh_up', .5], [.1, 'crowd_cheer', .35], [.4, 'cash_reg', .35]]);
// 2 «Papa Papa Fritas,»: dos niñas delante del café, mismo paso; les cae un billete a cada una
shot(wt('Papa', 2), 'F', null, L => { stadt(L); const a = EX[0], b = EX[2]; put(a, -9, 0, 30, .5); put(b, -4, 0, 33, .2); tanz(a, L, 0, { sync: true }); tanz(b, L, 0, { sync: true }); plusEuro(a, L.lt - .2); plusEuro(b, L.lt - .45);
  tanzCrowd(L, -6, 18, 5, 2, 9, 3, { from: 2 }); orbit(V(-6.5, 3.6, 31), lerp(19, 16, L.k), .45, .08, 44); sh(V(-6, 0, 30), 30); }, [[0, 'pling', .45], [.3, 'pling', .4]]);
// 3 «una,»: un señor en el balcón baila y atrapa el euro al vuelo
shot(wt('una', 1), 'R', null, L => { stadt(L); const c = EX[3]; put(c, 22, 0, -8, -1.2); tanz(c, L, 2, { sync: true, face: { expr: 'joy' } }); plusEuro(c, L.lt - .1); scheinZu(c, L, 0, .5, 'L');
  onBody(c, 15, .15, .1, 42, L.k, 12.5); sh(V(22, 0, -8), 25); }, [[0, 'cash_reg', .45]]);
// 4 «dos!»: zoom de golpe a una niña que salta con los brazos arriba; monedas
shot(wt('dos', 1), 'C', 'punch', L => { stadt(L); const c = EX[4]; put(c, 6, 0, 52, -.3); saltar(c, L.lt, 0, { h: 2.2, dur: .5 }); cara(c, L.T, { expr: 'joy' }); plusEuro(c, L.lt);
  coinBurst(V(9, 0, 50), 0, L.lt, 10); onBody(c, 15, -.1, .05, 44, L.k, 13); sh(V(6, 0, 52), 25); }, [[0, 'coins', .45], [.1, 'pop', .4]]);
// 5 «In dieser Stadt»: yo, en el centro de la calle, me giro hacia la cámara; detrás todos bailan
shot(wt('In', 1), 'W', null, L => { stadt(L); put(ich, 0, 0, 20, 0); actuar(ich, L.lt, [[0, 'idle'], [.2, 'wave', { dur: .3 }]], { T: L.T }); cara(ich, L.T, { expr: 'happy', mouth: 'open_smile' });
  tanzCrowd(L, 0, 4, 10, 4, 13, 5, { sync: true }); onBody(ich, 20, 0, .12, 44, L.k, 15); sh(V(0, 0, 15), 35); }, [[0, 'swipe', .3]]);
// 6 «bekommst du jedes Mal,»: un chico baila un paso y el billete le cae en la mano
shot(wt('bekommst'), 'S', null, L => { stadt(L); const c = EX[5]; put(c, 10, 0, 60, -.5); tanz(c, L, 1, { face: { expr: 'happy' } }); scheinZu(c, L, .1, .55); plusEuro(c, L.lt - .6);
  onBody(c, 16, -.2, .1, 42, L.k, 13); sh(V(10, 0, 60), 25); }, [[.55, 'cash_reg', .5]]);
// 7 «wenn du den Papa-Frita-Tanz tanzt,»: tres a la vez, el baile entero, cámara lateral
shot(wt('wenn', 1), 'I', null, L => { stadt(L); [EX[6], EX[7], EX[8]].forEach((c, i) => { put(c, -5 + i * 5, 0, -30 - Math.abs(i - 1) * 2, 0); tanz(c, L, 0, { sync: true }); });
  cm([-10, 6, -8, 0, 3.6, -31, 44], [8, 6, -10, 0, 3.6, -31, 44], L.k); sh(V(0, 0, -30), 30); }, [[0, 'steps', .35], [.4, 'woo', .3]]);
// 8 «1 Euro.»: un billete de 100… no: de 1 € gigante baja planeando; cifra en el cielo
shot(wt('1', 1), 'Z', 'punch', L => { stadt(L, { rain: .5 }); const y = lerp(16, 7, easeOut(L.k)); show(MUENZE, 0, y, 30, L.T * 4, 2.6);
  badge('green', '1 €', W * .5, H * .26, clamp(L.lt / .2), 1, 1.4); cm([0, 9, 46, 0, 8, 30, 44], [0, 8, 42, 0, 7, 30, 44], L.k); sh(V(0, 0, 30), 30); }, [[0, 'cash_reg', .6], [.1, 'sparkle', .4]]);
// 9 «Und das Geld fällt einfach»: mirando al cielo: nubes y miles de billetes cayendo
shot(wt('Und', 1), 'S', null, L => { stadt(L, { rain: { n: 1.15, d: .8 } }); cm([0, 4, 40, 0, 60, -40, 60], [0, 4, 40, 0, 50, -40, 58], L.k); sh(V(0, 0, 20), 60); }, [[0, 'wind', .4], [.2, 'paper_flutter', .4]]);
// 10 «vom Himmel.»: grúa hacia abajo: la calle llena de billetes y gente con las manos arriba
shot(wt('vom', 1), 'W', null, L => { stadt(L, { geld: .25 }); crowdAt(L, 0, 10, 10, 3, 14, 7, { mode: 'cheer', full: true });
  cm([4, 30, 50, 0, 10, 0, 50], [4, 14, 44, 0, 4, 6, 48], L.k); sh(V(0, 0, 10), 40); }, [[0, 'crane_down', .4], [.3, 'crowd_cheer', .3]]);
// 11 «Oma tanzt ihn»: la cocina de la abuela: baila con el rodillo… con la masa en la mesa
shot(wt('Oma', 1), 'R', null, L => { innen('OK', L); put(oma, OKX + 2, 0, 0, -.2); tanz(oma, L, 3, { face: { expr: 'joy' } }); show(KUCHEN[0], OKX - 1.5, 4.1, -1, 0, .9);
  onBody(oma, 13, -.15, .12, 44, L.k, 11); sh(V(OKX, 0, 0), 25); }, [[0, 'whirl', .3], [.2, 'giggle', .35]]);
// 12 «beim Kuchenbacken.»: saca el pastel del horno bailando; le caen billetes dentro de la cocina
shot(wt('beim', 1), 'F', null, L => { innen('OK', L); put(oma, OKX - 6, 0, -6, .4); actuar(oma, L.lt, [[0, { aLx: 1.3, aRx: 1.3, aLe: .6, aRe: .6, lean: .1, twist: Math.sin(L.T * 6.6) * .3, sx: Math.sin(L.T * 6.6) * .1 }]], { T: L.T }); oma.root.position.y += Math.abs(Math.cos(L.T * 6.6)) * .3; cara(oma, L.T, { expr: 'joy' });
  inHand(KUCHEN[0], oma, 'R', .8, -.4, .9); moneyRain(V(OKX - 4, 0, -4), L.T, 50, 14, 10, 14);
  onBody(oma, 12, .5, .12, 42, L.k, 10.5); sh(V(OKX - 5, 0, -5), 25); BILLSUSED = 1; }, [[0, 'oven_ding', .4], [.3, 'paper_flutter', .35]]);
// 13 «Papa Fritas,» (canción): la abuela da vueltas con el pastel en alto
shot(wt('Papa', 1, 10.4), 'C', 'punch', L => { innen('OK', L); put(oma, OKX, 0, -1, L.T * 3); tanz(oma, L, 0, { sync: true }); show(KUCHEN[1], OKX + 5, 4.1, -1, 0, .9);
  moneyRain(V(OKX, 0, 0), L.T, 60, 18, 12, 14); BILLSUSED = 1; orbit(V(OKX, 4.2, -1), 10.5, -.2, .1, 46); sh(V(OKX, 0, 2), 25); }, [[0, 'whoosh_soft', .35]]);
// 14 «Papa Papa Fritas,»: el suelo de la cocina ya está lleno de billetes hasta los tobillos
shot(wt('Papa', 2, 10.4), 'W', null, L => { innen('OK', L); boden(GELDW, OKX, .4, 0, .5); put(oma, OKX + 1, .3, 0, .3); tanz(oma, L, 0, { sync: true }); plusEuro(oma, L.lt - .2, '+1 €');
  moneyRain(V(OKX, 0, 0), L.T, 70, 18, 12, 14); BILLSUSED = 1; cm([OKX - 6, 4, 10, OKX + 1, 3, 0, 46], [OKX - 3, 4.5, 10.5, OKX + 1, 3.2, 0, 46], L.k); sh(V(OKX, 0, 0), 25); }, [[0, 'cash_reg', .4]]);
// 15 «una, dos!»: plano cenital: la abuela en medio de un montón de billetes, sigue bailando
shot(wt('una', 1, 12), 'S', null, L => { innen('OK', L); boden(GELDW, OKX, .7, 0, .5); show(HAUF[0], OKX - 5, 0, -3, 0, 1); show(HAUF[1], OKX + 6, 0, -5, 1, .8); put(oma, OKX, .5, 0, 0); tanz(oma, L, 0, { sync: true });
  moneyRain(V(OKX, 0, 0), L.T, 70, 18, 12, 14); BILLSUSED = 1; cm([OKX, 13, 8, OKX, 2, 0, 50], [OKX, 12, 7, OKX, 2, 0, 46], L.k); sh(V(OKX, 0, 0), 25); }, [[0, 'pop', .35], [.4, 'pop', .35]]);
// 16 «Jetzt gehören ihr»: la abuela, con gafas de sol, delante de su panadería
shot(wt('Jetzt', 1), 'I', null, L => { stadt(L, { bak: 1 }); const h = FH.H[4]; put(oma, -21, 0, h.z + 2, 1.2); actuar(oma, L.lt, [[0, { aRx: 1.6, aRz: .2, aRe: .2, aLx: .3, aLz: -.5, aLe: 1.6 }]], { T: L.T }); cara(oma, L.T, { expr: 'smug', mouth: 'smirk' });
  orbit(V(-21, 4.4, h.z + 2), lerp(17, 14, L.k), 1.05, .12, 44); sh(V(-22, 0, h.z), 30); }, [[0, 'pling', .35]]);
// 17 «7 Bäckereien.»: vuelo a lo largo de la calle: un cartel «OMAS BÄCKEREI» tras otro, se cuentan hasta 7
shot(wt('7', 1), 'R', null, L => { stadt(L, { bak: 1 }); const z = lerp(95, 42, easeInOut(L.k)); cm([-6, 11, z, -26, 9, z - 30, 50], [-6, 11, z, -26, 9, z - 30, 50], 0); const n = Math.min(7, 1 + Math.floor(L.k * 7.5));
  badge('gold', n + (n === 1 ? ' BÄCKEREI' : ' BÄCKEREIEN'), W * .5, H * .22, clamp(L.lt / .2)); sh(V(-10, 0, z - 20), 50); }, [[0, 'whoosh', .4], [.3, 'tick', .3], [.6, 'tick', .3], [.9, 'tick', .3]]);
// 18 «Der Postbote tanzt ihn»: el cartero baila delante de una puerta con la carta en la mano
shot(wt('Der', 1), 'W', null, L => { use('HT'); setEnv('day', .45); day(); RAIN.push(.7); put(post, HTX + 1, 0, 8, .3); tanz(post, L, 4, { face: { expr: 'joy' } });
  onBody(post, 14, -.1, .12, 44, L.k, 12, .1); sh(V(HTX, 0, 6), 25); }, [[0, 'steps', .3], [.3, 'woo', .3]]);
// 19 «an jeder Haustür.»: llama al timbre, la carta al buzón, baile, +1 €
shot(wt('an', 1, 15), 'F', null, L => { use('HT'); setEnv('day', .45); day(); RAIN.push(.7); put(post, HTX + 3, 0, 6, -.5); const k2 = clamp(L.lt / .35);
  if (k2 < 1) actuar(post, L.lt, [[0, { aRx: 1.5, aRe: .3, lean: .1 }]], { T: L.T }); else tanz(post, L, 4, { face: { expr: 'joy' } }); plusEuro(post, L.lt - .45);
  cm([HTX - 6, 6, 15, HTX + 2, 4, 5, 44], [HTX - 4.5, 6, 13.5, HTX + 2, 4, 5, 44], L.k); sh(V(HTX, 0, 4), 25); }, [[0, 'doorbell', .5], [.4, 'cash_reg', .4]]);
// 20 «Jetzt liefert er»: el globo del correo sube por encima de los tejados
shot(wt('Jetzt', 2), 'Z', null, L => { stadt(L); const y = lerp(16, 26, L.k); show(BALL, 6, y, 20, L.T * .2, 1); put(post, 6, y + .8, 20, .3); actuar(post, L.lt, [[0, 'wave']], { T: L.T }); cara(post, L.T, { expr: 'joy' }); post.blob.visible = false;
  cm([-10, 8, 64, 6, y + 8, 20, 48], [-12, 8, 60, 6, y + 9, 20, 48], L.k); sh(V(6, 0, 20), 40); }, [[0, 'burner', .45], [.3, 'wind', .3]]);
// 21 «mit dem Heißluftballon.»: desde el globo: el cartero tira cartas a los balcones bailando
shot(wt('mit', 1), 'S', null, L => { stadt(L); const y = 24; show(BALL, 0, y, -20, .4, 1); put(post, 0, y + .8, -20, .4); tanz(post, L, 4, { k: .6, face: { expr: 'joy' } }); post.blob.visible = false;
  orbit(V(0, y + 6, -20), 22, .9 + L.k * .3, .12, 46); sh(V(0, 0, -20), 40); }, [[0, 'burner', .45], [.5, 'paper_flutter', .35]]);
const LUKY = 3.0, LUKZ = 4.5;
// 22 «Lukas tanzt ihn»: Lukas duerme… y sus piernas hacen el baile bajo la manta
shot(wt('Lukas', 1), 'B', null, L => { innen('ZI', L, { h: .6, fill: 20 }); TINT = 'rgba(20,24,80,.25)'; const b = ZI.BED.position; put(lukas, ZIX + b.x, LUKY, b.z + LUKZ, 0); lukas.root.rotation.set(-PI / 2, 0, 0);
  const s1 = Math.sin(L.T * 6.6); actuar(lukas, 0, [[0, { aLx: 2.5 + s1 * .5, aRx: 2.5 - s1 * .5, lLx: Math.max(0, s1) * .8, lRx: Math.max(0, -s1) * .8, lLk: Math.max(0, s1), lRk: Math.max(0, -s1) }]], { T: L.T }); cara(lukas, L.T, { eyes: 'closed', mouth: 'smile' }); lukas.blob.visible = false;
  zzzAt(hp(lukas).add(V(0, 1.5, 0)), L.T); cm([ZIX + b.x - 5, 12, b.z + 12, ZIX + b.x, 3, b.z + 1, 46], [ZIX + b.x - 4, 11, b.z + 10, ZIX + b.x, 3, b.z + 1, 46], L.k); sh(V(ZIX + b.x, 0, b.z), 20); }, [[0, 'snore', .45]]);
// 23 «sogar im Schlaf.»: primer plano: duerme sonriendo; billetes caen sobre la cama
shot(wt('sogar'), 'I', null, L => { innen('ZI', L, { h: .6, fill: 20 }); TINT = 'rgba(20,24,80,.25)'; const b = ZI.BED.position; put(lukas, ZIX + b.x, LUKY, b.z + LUKZ, 0); lukas.root.rotation.set(-PI / 2, 0, 0);
  const s1 = Math.sin(L.T * 6.6); actuar(lukas, 0, [[0, { aLx: 2.5 + s1 * .5, aRx: 2.5 - s1 * .5 }]], { T: L.T }); cara(lukas, L.T, { eyes: 'closed', mouth: 'open_smile' }); lukas.blob.visible = false;
  moneyRain(V(ZIX + b.x, 2, b.z), L.T, 50, 8, 6, 10); BILLSUSED = 1; const h = hp(lukas); cm([h.x + .5, h.y + 4, h.z + 7, h.x, h.y, h.z, 44], [h.x + .3, h.y + 3.5, h.z + 6, h.x, h.y, h.z, 44], L.k); zzzAt(h.clone().add(V(0, 1.2, 0)), L.T, .8); sh(V(h.x, 0, h.z), 15); }, [[0, 'paper_flutter', .4]]);
// 24 «Er ist unter 3 Metern Geld»: el cuarto lleno de billetes hasta arriba; zoom lento hacia el montón
shot(wt('Er', 1, 21), 'Z', 'slow', L => { innen('ZI', L, { h: .9, fill: 30, env: 'day' }); boden(GELDW, ZIX, 7.5, 0, .8); show(HAUF[0], ZIX - 4, 5, -6, 0, 2.2); show(HAUF[1], ZIX + 6, 5, 2, 1, 2);
  badge('green', '3 METER', W * .5, H * .22, clamp((L.lt - .2) / .25)); cm([ZIX + 2, 14, 12, ZIX, 8, -3, 48], [ZIX + 1, 12.5, 9, ZIX, 8, -3, 44], L.k, easeIn); sh(V(ZIX, 5, 0), 25); }, [[0, 'rumble', .3]]);
// 25 «aufgewacht.»: ¡pum! Lukas saca la cabeza del montón con los ojos como platos
shot(wt('aufgewacht'), 'C', 'punch', L => { innen('ZI', L, { h: .9, fill: 30, env: 'day' }); boden(GELDW, ZIX, 7.5, 0, .8); const up = easeOut(clamp(L.lt / .3)); put(lukas, ZIX, lerp(1, 4.6, up), 2, 0); actuar(lukas, L.lt, [[0, { aLx: 2.8, aRx: 2.8, aLz: .5, aRz: .5 }]], { T: L.T }); cara(lukas, L.T, { expr: 'shock', mouth: 'o' }); lukas.blob.visible = false;
  billsAlong(24, L.T, (i, T) => { const r = RNG(i * 7 + 1), t = L.lt + r() * .2, a = r() * 6.283, v = 4 + r() * 5; return [ZIX + Math.cos(a) * v * t, 8 + (6 + r() * 4) * t - 9.8 * t * t, 2 + Math.sin(a) * v * t]; });
  onBody(lukas, 11, 0, .15, 44, L.k, 10); sh(V(ZIX, 5, 2), 20); }, [[0, 'pop_out', .55], [.05, 'paper_burst', .4]]);
// 26 «Der Bürgermeister tanzt ihn»: en el escenario de la plaza, el alcalde baila detrás del atril
shot(wt('Der', 1, 23), 'W', null, L => { stadt(L); put(bm, 0, 3.2, -208, 0); tanz(bm, L, 6, { face: { expr: 'joy' } }); crowdAt(L, 0, -186, 8, 5, 12, 9, { mode: 'clap', face: V(0, 6, -208), full: false });
  onBody(bm, 16, 0, .08, 44, L.k, 13); sh(V(0, 3, -205), 30); }, [[0, 'crowd_murmur', .3], [.3, 'mic_feedback', .25]]);
// 27 «in jeder Rede.»: plano general: la plaza llena, el alcalde con el micro bailando
shot(wt('in', 1, 24), 'R', null, L => { stadt(L); put(bm, 0, 3.2, -208, 0); tanz(bm, L, 6, { k: .7, face: { expr: 'happy', mouth: Math.sin(L.T * 9) > 0 ? 'talk_wide' : 'open_smile' } }); crowdAt(L, 0, -184, 14, 6, 18, 11, { mode: 'idle', face: V(0, 6, -208), full: false });
  cm([12, 14, -150, 0, 6, -200, 48], [6, 12, -158, 0, 6, -200, 48], L.k); sh(V(0, 0, -190), 40); }, [[0, 'speech_mumble', .35]]);
// 28 «11 Stunden lang.»: atardece y anochece en segundos: el alcalde sigue; reloj «11 STUNDEN»
shot(wt('11', 1), 'F', null, L => { const nk = L.k; stadt(L, nk > .55 ? { night: 1 } : { dusk: 1 }); put(bm, 0, 3.2, -208, 0); tanz(bm, L, 6, { k: .8, face: { expr: 'tired', mouth: 'talk_wide' } }); crowdAt(L, 0, -186, 8, 5, 12, 13, { mode: 'idle', expr: 'tired', face: V(0, 6, -208) });
  badge('gold', '11 STUNDEN', W * .5, H * .2, clamp(L.lt / .2)); onBody(bm, 20, .3, .08, 44, L.k, 18); sh(V(0, 3, -200), 30); }, [[0, 'clock_tick', .45], [.3, 'clock_spin', .35]]);
// 29 «Jede Stadt hat so einen,»: el público bosteza y se duerme de pie
shot(wt('Jede', 1, 25), 'S', null, L => { stadt(L, { dusk: 1 }); const a = EX[9], b = EX[10]; put(a, -1.7, 0, -150, 0); put(b, 1.7, 0, -150.5, 0); actuar(a, L.lt, [[0, { aRx: 1.9, aRe: 2.0, headX: -.2 }]], { T: L.T }); cara(a, L.T, { mouth: 'yawn', eyes: 'closed' });
  actuar(b, L.lt, [[0, { headZ: .4, headX: .2 }]], { T: L.T }); cara(b, L.T, { eyes: 'closed', mouth: 'flat' }); zzzAt(hp(b).add(V(.5, 1.6, 0)), L.T, .8);
  cm([0, 6, -137, 0, 4.4, -150, 44], [0, 5.6, -140, 0, 4.4, -150, 44], L.k); sh(V(0, 0, -150), 25); }, [[0, 'yawn', .5]]);
// 30 «der einfach nie aufhört.»: de noche, la plaza vacía… y el alcalde sigue bailando solo
shot(wt('der', 1, 26), 'B', null, L => { stadt(L, { night: 1, rain: .5 }); put(bm, 0, 3.2, -208, 0); tanz(bm, L, 6, { face: { expr: 'joy' } });
  cm([-14, 7, -168, 0, 6, -206, 48], [-10, 7, -174, 0, 6, -206, 48], L.k); sh(V(0, 0, -200), 30); }, [[0, 'crickets', .4]]);
