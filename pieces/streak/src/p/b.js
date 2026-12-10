// ===== STREAK · planos 12–26 (14–37 s): 2.000 € por día, los millonarios, los abuelos, Rudi, la advertencia =====
const WDAY = ['MONTAG', 'DIENSTAG', 'MITTWOCH', 'DONNERSTAG', 'FREITAG'];
function kalDraw(c, w, h, day, o = {}) { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8323a'; c.fillRect(0, 0, w, 96); for (let i = 0; i < 6; i++) { c.fillStyle = '#c8c8d0'; c.beginPath(); c.arc(40 + i * 56, 16, 9, 0, 7); c.fill(); }
  txt(c, 'KALENDER', w / 2, 60, 40, '#ffffff'); fl2(c, w / 2, 190, 2.2, o.on ?? true); txt(c, day, w / 2, 300, 50, '#1a1a1a'); if (o.money) txt(c, o.money, w / 2, 360, 44, '#1ab84a', '#ffffff', 4);
  if (o.x > 0) { c.save(); c.globalAlpha = Math.min(1, o.x); c.strokeStyle = '#e8202a'; c.lineWidth = 26; c.lineCap = 'round'; const e = Math.min(1, o.x * 2), f = Math.max(0, Math.min(1, o.x * 2 - 1)); c.beginPath(); c.moveTo(40, 120); c.lineTo(40 + (w - 80) * e, 120 + (h - 160) * e); c.stroke(); if (f > 0) { c.beginPath(); c.moveTo(w - 40, 120); c.lineTo(w - 40 - (w - 80) * f, 120 + (h - 160) * f); c.stroke(); } c.restore(); } }
// ---- 12 · «hier bekommst du nämlich 2.000 Euro»: el banco paga; la caja marca 2.000 € ----
shot(14.02, 'C', null, L => { bankS(L); sh(V(BKX, 0, -2), 22); const a = EX[5]; put(banker, BKX, 0, -7.5, 0); BK.scr.userData.draw(c => { const g = c.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#1a2a6a'); g.addColorStop(1, '#0a1230'); c.fillStyle = g; c.fillRect(0, 0, 960, 400); fl2(c, 180, 200, 4.2); txt(c, 'STREAK-BONUS', 590, 130, 86, '#ffd23f', '#000', 8); txt(c, '2.000 € PRO TAG', 590, 270, 80, '#ffffff', '#000', 8); }); put(a, BKX + 3.4, 0, -1.6, -PI / 2 + .55); holdPhone(a, L, { show: 1 }); flame(a, L.T, { s: 1.1 });
  const k = clamp((L.T - 14.66) * 3); show(KASSE, BKX - 3, 4.2, -4.2, .45, .62); KASSE.userData.show(k > 0 ? '2.000 €' : '0 €'); KASSE.userData.drawer.position.z = 1 + easeOut(k) * 2.2;
  cara(banker, L.T, { expr: 'happy', mouth: 'open_smile' }); actuar(banker, 0, [[0, { aRx: 1.2 + k * .3, aRe: .6, aLx: .4 }]], { T: L.T }); grin(a, L.T); billBurst(V(BKX - 3, 5.5, -4), 14.75, L.T, 10, .6, 60);
  orb(L.k, V(BKX + .4, 6, -4.5), null, [22, .12, .1, 50], [19, -.08, .08, 48]); },
  [[.64, 'cash_reg', .8], [.75, 'money_burst', .6], [1.2, 'coins', .4]]);
// ---- 13 · «für jeden einzelnen Tag»: arranca la hoja del calendario cada día y cobra ----
shot(15.64, 'R', null, L => { townS(L); sh(V(44, 0, -30), 24); const a = EX[11]; put(a, 45, 0, -30, -PI / 2 + .5); const n = Math.min(3, Math.floor(L.lt / .7));
  show(KAL, 41.5, 6.2, -33, .5, 1); KAL.userData.draw('k' + n, (c, w, h) => kalDraw(c, w, h, WDAY[n], { money: n ? '+ ' + (2 * n) + '.000 €' : null }));
  const tear = (L.lt % .7) / .7; actuar(a, 0, [[0, { aRx: 1.7 - Math.max(0, tear - .7) * 2, aRz: .2, aRe: .3, aLx: .3 }]], { T: L.T }); grin(a, L.T); flame(a, L.T, { s: .9 + n * .12 });
  if (n) cashPop(a, '+ 2.000 €', (L.lt - n * .7) * 4, 'green', .8); orb(L.k, V(43.3, 5.8, -31.6), null, [20, -.85, .1, 44], [17.5, -.6, .08, 44]); },
  [[.05, 'page_turn', .6], [.7, 'paper', .6], [.75, 'cash', .5], [1.4, 'paper', .6], [1.45, 'cash', .5]]);
// ---- 14 · «die mit den meisten Tagen»: tres en fila, cada llama más grande ----
shot(17.83, 'I', null, L => { townS(L); sh(V(-4, 0, -30), 34); const P3 = [[EX[13], -6, .8], [EX[14], 0, 1.25], [EX[15], 6, 1.75]];
  P3.forEach(([c, x, s], i) => { put(c, x, 0, -30, .15); holdPhone(c, L, { type: i < 2, show: i === 2 ? .8 : 0, i }); cara(c, L.T, i === 2 ? { expr: 'smug', mouth: 'smile' } : { expr: 'happy' }); flame(c, L.T, { s }); });
  orb(L.k, V(-5, 6.6, -30), V(5, 7.4, -30), [21, .15, .1, 46], [17, -.05, .06, 44]); },
  [[.1, 'fire_crackle', .5], [.6, 'fire_whoosh', .5], [1.3, 'fire_roar', .5]]);
// ---- 15 · «längst Millionäre»: el millonario sobre su montaña de dinero junto al lago ----
shot(19.73, 'Z', 'punch', L => { seeS(L); sh(V(SVX + 22, 0, 6), 34); show(BERG, SVX + 22, 0, 6, 0, 1); put(mill, SVX + 22, 6.3, 6, .1); actuar(mill, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5, aLe: .3, aRe: .3 }]], { T: L.T }); laughF(mill, L.T); flame(mill, L.T, { s: 1.8 });
  billRain(V(SVX + 22, 0, 6), L.T, 50, 20, 14, 18, 3); FACES.push(mill); orb(L.k, V(SVX + 22, 9.5, 6), null, [30, .2, .08, 46], [24, .35, .02, 44]); },
  [[0, 'money_rain', .7], [.2, 'laugh_deep', .5], [.6, 'cheer_small', .4]]);
// ---- 16 · «meine Oma und mein Opa»: en el sofá, saludan; llamas encendidas ----
shot(20.59, 'W', null, L => { wzS(L); sh(V(WZX, 0, -8), 20); sit(oma, WZX - 2.6, 2.7, -8.4, .1, L, { aRx: 1.7, aRz: .9 + Math.sin(L.T * 9) * .25, aRe: .5, aLx: .4, aLe: .5 }); sit(opa, WZX + 2.6, 2.7, -8.4, -.1, L, { aLx: 1.7, aLz: .9 + Math.sin(L.T * 9 + 1) * .25, aLe: .5, aRx: .4, aRe: .5 });
  cara(oma, L.T, { expr: 'happy', mouth: 'open_smile' }); cara(opa, L.T, { expr: 'happy', mouth: 'smile' }); flame(oma, L.T, { s: 1.2 }); flame(opa, L.T, { s: 1.2 });
  orb(L.k, V(WZX, 6.6, -8.4), null, [21, -.2, .16, 50], [18.5, .12, .14, 48]); },
  [[.1, 'hello_f', .5], [.5, 'laugh_old', .5], [1.1, 'cushion', .4]]);
// ---- 17 · «schon bei 1.480 Tagen»: las dos llamas con el número (zoom lento) ----
shot(22.11, 'F', 'slow', L => { wzS(L); sh(V(WZX, 0, -8), 20); sit(oma, WZX - 2.4, 2.7, -8.4, .12, L, { aLx: .3, aRx: .3 }); sit(opa, WZX + 2.4, 2.7, -8.4, -.12, L, { aLx: .3, aRx: .3 });
  cara(oma, L.T, { expr: 'smug', mouth: 'smile' }); cara(opa, L.T, { expr: 'smug', mouth: 'smile' }); const k = (L.T - 22.79) * 3;
  flame(oma, L.T, { s: 1.4, days: k > 0 ? '1.480' : null, k: 1, ds: .8 }); flame(opa, L.T, { s: 1.4, days: k > 0 ? '1.480' : null, ds: .8 }); if (k > 0) DAYS.forEach(d => d.k = k);
  orb(L.k, V(WZX + .6, 8.4, -8.4), null, [21, 0, .08, 50], [17.5, 0, .06, 48], easeOut); },
  [[.68, 'pop_big', .6], [.7, 'fire_whoosh', .6], [1.2, 'sparkle', .4]]);
// ---- 18 · «schicken sie sich jeden Abend Videos»: de noche, la Oma graba, el Opa recibe ----
shot(24.12, 'S', null, L => { wzS(L, { night: true }); sh(V(WZX, 0, -8), 20); sit(oma, WZX - 3.2, 2.7, -8.4, .3, L, {}); sit(opa, WZX + 3.2, 2.7, -8.4, -.3, L, {});
  { const q = holdPhone(oma, L, { sit: true, pose: sitPose({ aRx: 1.5, aRz: .5, aRe: .6, headX: 0, headY: -.3 }) }); q.position.x -= 1.6; q.position.y += .9; q.rotation.y += .5; } laughF(oma, L.T);
  const ph = holdPhone(opa, L, { phone: PHONE, show: .8, sit: true, pose: sitPose({}) }); PHONE.userData.draw('v' + (L.lt > .6 ? 1 : 0), (c, w, h) => { chatScr(c, w, h, 'OMA', [], { on: true }); c.fillStyle = '#2a2a3a'; c.fillRect(20, 100, w - 40, 300); c.fillStyle = '#f4d0b8'; c.beginPath(); c.arc(w / 2, 230, 70, 0, 7); c.fill(); c.fillStyle = '#f0f0f0'; c.beginPath(); c.arc(w / 2, 150, 46, 0, 7); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(w / 2 - 30, 330); c.lineTo(w / 2 + 34, 362); c.lineTo(w / 2 - 30, 394); c.fill(); txt(c, 'VIDEO', w / 2, 450, 34, '#1a1a1a'); });
  cara(opa, L.T, { expr: 'happy', mouth: 'open_smile' }); flame(oma, L.T, { s: 1.2 }); flame(opa, L.T, { s: 1.2 });
  orb(L.k, V(WZX - .4, 6, -8.4), null, [21, .2, .14, 50], [18.5, .35, .12, 48]); },
  [[.05, 'camera_beep', .5], [.6, 'notif', .6], [1.2, 'laugh_old', .4]]);
// ---- 19 · «obwohl sie direkt nebeneinander auf dem Sofa sitzen»: la cámara se aleja; codo con codo, cada uno con su móvil ----
shot(26.11, 'R', null, L => { wzS(L, { night: true }); sh(V(WZX, 0, -8), 20); sit(oma, WZX - 1.8, 2.7, -8.4, .1, L, {}); sit(opa, WZX + 1.8, 2.7, -8.4, -.1, L, {});
  holdPhone(oma, L, { sit: true, type: true, i: 1, pose: sitPose({}) }); holdPhone(opa, L, { sit: true, type: true, i: 2, pose: sitPose({}) }); cara(oma, L.T, { expr: 'happy' }); cara(opa, L.T, { expr: 'happy' });
  flame(oma, L.T, { s: 1.1 }); flame(opa, L.T, { s: 1.1 });
  orb(L.k, V(WZX, 5, -8.4), null, [12, 0, .12, 42], [21, 0, .2, 46], easeOut); },
  [[.1, 'typing', .5], [.5, 'notif', .5], [.9, 'notif', .5], [1.4, 'chuckle_m', .4]]);
// ---- 20 · «sogar unser Papagei Rudi»: Rudi en el escritorio con su móvil ----
shot(28.05, 'C', null, L => { kzS(L); sh(V(KZX + 8, 0, -8), 18); show(rudi.root, KZX + 8, 4.2, -7.6, .3, 1); rudi.flap(L.T, .6); rudi.bob(L.T); const p = PHONES[0]; show(p, KZX + 9.6, 5.5, -7.2, -.5, .7); p.rotation.x = -.3;
  flame(rudi, L.T, { s: .9, dy: 1.4 }); put(ich, KZX + 3, 0, -4, .9); actuar(ich, 0, [[0, { aRx: 1.5, aRz: .1, aRe: .2 }]], { T: L.T }); talk(ich, L.T, L.t0, L.t1, 'happy'); flame(ich, L.T, { on: false });
  orb(L.k, V(KZX + 7.2, 7, -7.4), null, [15, .3, .1, 44], [12.5, .1, .08, 42]); },
  [[.1, 'feathers', .6], [.5, 'squeak', .4], [1.0, 'notif', .5]]);
// ---- 21 · «mit dem Hund vom Nachbarn»: Rudi en el buzón, el beagle en la acera; los dos con llama ----
shot(29.51, 'I', null, L => { townS(L); sh(V(9, 0, 355), 22); show(rudi.root, 7, 4.3, 353.6, .5, 1.3); rudi.flap(L.T, .4); rudi.bob(L.T); show(hund.root, 12.5, 0, 356.5, -.8, 1.3); hund.wag(L.T); hund.bob(L.T);
  const p1 = PHONES[1], p2 = PHONES[2]; show(p1, 8.2, 4.8, 354.4, .4, .6); p1.rotation.x = -.4; show(p2, 11.4, .6, 357.6, -.6, .6); p2.rotation.x = -1.1;
  flame(rudi, L.T, { s: .9, dy: 1.4 }); flame(hund, L.T, { s: .9, dy: 1.6 }); if (L.lt > .5) { const k = (L.lt - .5) * 3; badge('heart', '', W * .5, H * .3, k, 1, .5); }
  orb(L.k, V(9.2, 4.2, 355), null, [22, -.15, .12, 46], [19, .2, .1, 44]); },
  [[.1, 'bark', .6], [.4, 'feathers', .4], [.9, 'notif', .5], [1.4, 'bark', .5]]);
// ---- 22 · «aber Vorsicht»: me giro a la cámara con el dedo en alto ----
shot(31.55, 'Z', 'punch', L => { townS(L, { dusk: true }); sh(V(40, 0, 20), 24); put(ich, 40, 0, 20, -.2 + easeOut(clamp(L.lt * 4)) * .2); actuar(ich, 0, [[0, { aRx: 2.3, aRz: -.1, aRe: .9, aLx: .2, lean: .06 }]], { T: L.T }); talk(ich, L.T, L.t0, L.t1, 'angry'); flame(ich, L.T, { on: false });
  badge('red', 'VORSICHT!', W / 2, H * .12, (L.lt - .1) * 4, 1, 1); TINT = `rgba(200,0,0,${(.1 + Math.sin(L.T * 14) * .05).toFixed(3)})`; onBody(ich, 14, 0, .1, 44, L.k, 11, null, 5.2); },
  [[0, 'alarm_beep', .6], [.3, 'warning', .5]]);
// ---- 23 · «wenn der Snapchat-Streak reißt»: la llama se apaga y se vuelve gris (zoom lento) ----
shot(32.37, 'W', 'slow', L => { townS(L, { dusk: true }); sh(V(-30, 0, 60), 24); const a = EX[17]; put(a, -30, 0, 60, .3); const off = L.T > 33.12; holdPhone(a, L, { show: .3 }); cara(a, L.T, off ? { expr: 'shock', mouth: 'o' } : { expr: 'worried' });
  flame(a, L.T, { on: !off, s: off ? 1.3 - clamp((L.T - 33.12) * 3) * .2 : 1.3 }); if (off) grade.uniforms.flash.value = Math.max(0, .3 - (L.T - 33.12) * 3);
  onFace(a, 9, 1.4, .8, 42, L.k, 7); },
  [[.1, 'fire_crackle', .5], [.75, 'glass_crack', .7], [.8, 'steam', .5]]);
// ---- 24 · «auch nur für einen einzigen Tag»: el calendario, un día tachado ----
shot(33.66, 'F', null, L => { townS(L, { dusk: true }); sh(V(44, 0, -30), 24); show(KAL, 41.5, 6.2, -33, .5, 1); const x = clamp((L.T - 34.34) * 2.2);
  KAL.userData.draw('x' + Math.round(x * 20), (c, w, h) => kalDraw(c, w, h, 'MITTWOCH', { on: x < .5, x }));
  badge('red', '1 TAG', W / 2, H * .2, (L.T - 34.06) * 3, 1, 1); const p = KAL.position; cm([p.x + 9, p.y + 1.2, p.z + 8.5, p.x - .8, p.y + 1, p.z + .4, 46], [p.x + 6.8, p.y + 1, p.z + 6.4, p.x - .8, p.y + .9, p.z + .4, 44], L.k); },
  [[.4, 'pen', .5], [.68, 'chalk', .6], [.9, 'sad_hit', .5]]);
// ---- 25 · «dann nehmen sie dir alles weg»: su montaña de dinero sale volando ----
shot(35.14, 'S', null, L => { townS(L, { dusk: true }); sh(V(-30, 0, 10), 26); const a = EX[17]; const k = clamp(L.lt * 1.2); show(BERG2, -33, 0, 8, 0, Math.max(.05, 1 - easeIn(k)));
  put(a, -27, 0, 12, -.5); actuar(a, 0, [[0, GEST.shock]], { T: L.T }); cara(a, L.T, { expr: 'shock', mouth: 'grimace' }); flame(a, L.T, { on: false, s: 1.1 });
  BILL.forEach((f, i) => { if (i >= 40) return; const r = RNG(i * 31), t = L.lt - r() * .4; if (t < 0) return; f.visible = true; f.position.set(-33 + (r() - .5) * 8 + Math.sin(t * 3 + i) * t * 3, 1 + t * (9 + r() * 6), 8 + (r() - .5) * 6); f.rotation.set(t * 5 + i, t * 3, i); });
  orb(L.k, V(-30, 5, 10), null, [20, .5, .1, 44], [17, .3, .14, 44]); },
  [[.1, 'whoosh_up', .6], [.3, 'money_burst', .5], [.6, 'gasp', .5]]);
// ---- 26 · «was du jemals verdient hast»: sentado en la escalera del banco, llorando ----
shot(36.24, 'R', null, L => { townS(L, { dusk: true }); sh(V(0, 0, -78), 26); const a = EX[17]; sit(a, 4, 1.6, -78.4, -.2, L, { aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6, aLz: -.3, aRz: -.3, headX: .35 }); cara(a, L.T, { expr: 'cry', mouth: 'cry' }); tears(a, L.T); flame(a, L.T, { on: false, s: 1.1 });
  orb(L.k, V(3.6, 4, -78), null, [10.5, -.2, .06, 42], [13.5, -.1, .2, 44]); },
  [[.1, 'sob', .6], [.6, 'sad_piano_hit', .5]]);
