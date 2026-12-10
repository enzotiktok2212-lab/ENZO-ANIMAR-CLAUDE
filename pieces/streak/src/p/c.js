// ===== STREAK · planos 27–44 (37–66 s): la casa vacía, el mensaje, la elección, rico… y Tim no aparece =====
const TIMH = GS.FREUND.userData, FZ = 340.05;           // fachada de la casa de Tim (puerta en x = 0)
const openDoor = a => { TIMH.door.rotation.y = a; };
// poste para el cartel VERMISST
const PFAHL = P_(new THREE.Group()); { const m = mat(0x5a5e66, { metalness: .7, roughness: .4 }); cyl(.25, .3, 12, m, 10, PFAHL, 0, 6, 0); sphere(.5, glowM(0xffe8b0, 1.4), PFAHL, 0, 12.2, 0, 10, 8); }
function vermisst(c, w, h) { c.fillStyle = '#f8f4e8'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8202a'; c.fillRect(0, 0, w, 90); txt(c, 'VERMISST', w / 2, 48, 62, '#ffffff');
  c.fillStyle = '#9ad0f0'; c.fillRect(52, 110, w - 104, 220); c.fillStyle = '#e8b890'; c.fillRect(w / 2 - 70, 160, 140, 130); c.fillStyle = '#141418'; c.beginPath(); for (let i = 0; i < 9; i++) { c.moveTo(w / 2 - 82 + i * 20, 180); c.lineTo(w / 2 - 70 + i * 20, 130 - (i % 2) * 18); c.lineTo(w / 2 - 58 + i * 20, 180); } c.fill(); c.fillRect(w / 2 - 80, 150, 160, 26);
  c.fillStyle = '#141418'; c.fillRect(w / 2 - 40, 208, 18, 22); c.fillRect(w / 2 + 22, 208, 18, 22); c.fillRect(w / 2 - 24, 258, 48, 8); c.fillStyle = '#4a6a9a'; c.fillRect(w / 2 - 100, 290, 200, 40);
  txt(c, 'TIM', w / 2, 372, 60, '#1a1a1a'); txt(c, 'WER HAT IHN GESEHEN?', w / 2, 428, 28, '#5a5a66'); fl2(c, w - 52, 372, .9, false); }
// ---- 27 · «also bin ich sofort zu ihm gelaufen» ----
shot(37.43, 'R', null, L => { townS(L, { dusk: true }); const x = -46 + L.lt * 14; sh(V(x, 0, 372), 28); put(ich, x, Math.abs(Math.sin(L.T * 13)) * .35, 372, PI / 2); actuar(ich, 0, [[0, runP(L.T, 0)]], { T: L.T }); cara(ich, L.T, { expr: 'determined', mouth: 'o' }); flame(ich, L.T, { on: false });
  dust(V(x - 1, 0, 372), Math.floor(L.T * 3) / 3, L.T, 6, .6); orbit(V(x + 1, 4.6, 372), 15, PI / 2 - .75, .1, 46); },
  [[0, 'steps_run', .7], [.5, 'breath_run', .5], [1.0, 'steps_run', .6]]);
// ---- 28 · «aber bei ihm zu Hause war niemand» ----
shot(38.92, 'Z', null, L => { townS(L, { dusk: true }); sh(V(0, 0, 345), 30); put(ich, .6, 2.2, 343.2, PI + .25); const kn = Math.abs(Math.sin(L.T * 12)) * (L.lt < .7 ? 1 : 0);
  actuar(ich, 0, [[0, { aRx: 1.5 + kn * .3, aRe: 1.2 - kn * .4, aLx: .2, headY: L.lt > .8 ? Math.sin(L.T * 3) * .5 : 0 }]], { T: L.T }); cara(ich, L.T, { expr: L.lt > .8 ? 'worried' : 'neutral' }); flame(ich, L.T, { on: false });
  if (L.lt > .75) badge('q', '?', W * .62, H * .3, (L.lt - .75) * 3, 1, 1); orb(L.k, V(0, 7, 342), null, [34, .55, .12, 46], [24, .4, .1, 44]); },
  [[.05, 'knock', .7], [.35, 'knock', .6], [.9, 'silence_tick', .4], [1.0, 'crickets', .4]]);
// ---- 29 · «nur sein Handy lag auf der Treppe vor der Tür» ----
shot(40.22, 'I', null, L => { townS(L, { dusk: true }); sh(V(0, 0, 344), 18); openDoor(.25); show(PHONE2, .4, 1.5, 344.95, 0, 1); PHONE2.rotation.set(-PI / 2, 0, .4);
  PHONE2.userData.draw('n0', (c, w, h) => { c.fillStyle = '#0e1420'; c.fillRect(0, 0, w, h); c.fillStyle = '#fffc00'; c.beginPath(); c.roundRect(20, 180, w - 40, 120, 20); c.fill(); txt(c, '1 NACHRICHT', w / 2, 240, 30, '#1a1a1a'); });
  put(ich, -1.2, 0, 350.5, PI); actuar(ich, 0, [[0, { lean: .3, aRx: .9, aLx: .9, headX: .4, crouch: .1 }]], { T: L.T }); cara(ich, L.T, { expr: 'worried' });
  cm([3.4, 7.5, 351, .4, 1.5, 344.6, 44], [2.2, 4.5, 348.6, .4, 1.6, 344.8, 40], L.k); },
  [[.1, 'phone_vibrate', .6], [.8, 'creak', .4]]);
// ---- 30 · «und auf dem Bildschirm stand eine Nachricht» ----
shot(42.19, 'C', null, L => { townS(L, { dusk: true }); sh(V(0, 0, 346), 18); openDoor(.25); put(ich, 0, 0, 347.4, PI * .15); const ph = holdPhone(ich, L, { phone: PHONE2, show: 0 });
  PHONE2.userData.draw('n1', (c, w, h) => { c.fillStyle = '#0e1420'; c.fillRect(0, 0, w, h); txt(c, 'UNBEKANNT', w / 2, 60, 30, '#ff4a4a'); });
  cara(ich, L.T, { expr: L.lt > .5 ? 'shock' : 'worried', mouth: L.lt > .5 ? 'o' : 'flat' }); flame(ich, L.T, { on: true }); onFace(ich, 9, 0, 1.2, 42, L.k, 7.5); },
  [[.1, 'cloth', .4], [.6, 'gasp_small', .6], [.9, 'tension_tick', .4]]);
// ---- 31 · el mensaje en pantalla ----
function msgScr(c, w, h, k) { c.fillStyle = '#0e1420'; c.fillRect(0, 0, w, h); txt(c, 'UNBEKANNT', w / 2, 56, 28, '#ff4a4a'); c.fillStyle = '#2a1a1e'; c.beginPath(); c.roundRect(16, 110, w - 32, 330, 24); c.fill(); c.strokeStyle = '#ff3a3a'; c.lineWidth = 3; c.stroke();
  const lines = ['WENN DU IHN', 'WIEDERSEHEN', 'WILLST, BRICH', 'DEINEN', 'SNAPCHAT-', 'STREAK.']; const n = Math.floor(k * lines.length + .001); lines.slice(0, Math.max(1, n)).forEach((t, i) => txt(c, t, w / 2, 152 + i * 50, 32, i >= 3 ? '#ffd23f' : '#ffffff')); fl2(c, w / 2, 500, 1.2, true); }
shot(44.00, 'W', null, L => { townS(L, { dusk: true }); sh(V(0, 0, 346), 18); put(ich, 0, 0, 347.4, PI * .15); const ph = holdPhone(ich, L, { phone: PHONE2, show: 1 }); const k = clamp((L.T - 44) / 1.9);
  PHONE2.userData.draw('m' + Math.floor(k * 6), (c, w, h) => msgScr(c, w, h, k)); cara(ich, L.T, { expr: 'shock' });
  const p = wpos(ph), f = faceDir(ich); cm([p.x + f.x * 7.5, p.y + .4, p.z + f.z * 7.5, p.x, p.y + .1, p.z, 40], [p.x + f.x * 5.8, p.y + .3, p.z + f.z * 5.8, p.x, p.y + .1, p.z, 38], L.k); },
  [[.05, 'notif', .5], [.5, 'heartbeat', .6]]);
// ---- 32 · «brich deinen Snapchat-Streak» (zoom lento a mi cara) ----
shot(45.14, 'S', 'slow', L => { townS(L, { dusk: true }); sh(V(0, 0, 346), 18); put(ich, 0, 0, 347.4, PI * .15); holdPhone(ich, L, { phone: PHONE2, show: .2 }); PHONE2.userData.draw('m6', (c, w, h) => msgScr(c, w, h, 1));
  cara(ich, L.T, { expr: 'shock', mouth: 'grimace' }); sweat(ich, L.T, 2); flame(ich, L.T, { on: true, s: 1.1 }); onFace(ich, 8.5, .3, .2, 42, L.k, 5.5); },
  [[.2, 'heartbeat', .6], [.9, 'heartbeat', .6]]);
// ---- 33 · «das heißt: wenn ich ihn breche» — el botón ----
shot(46.93, 'F', null, L => { kzS(L, { night: true }); sh(V(KZX - 8, 0, -4), 20); sit(ich, KZX - 8, 3.2, -3, PI / 2 - .3, L, {}); const ph = holdPhone(ich, L, { phone: PHONE, show: 1, sit: true, pose: sitPose({}) });
  const press = clamp((L.lt - .6) * 3); PHONE.userData.draw('b' + Math.round(press * 4), (c, w, h) => { chatScr(c, w, h, 'TIM', [], { on: true }); c.fillStyle = press > .5 ? '#8a1010' : '#e8202a'; c.beginPath(); c.roundRect(30, 240, w - 60, 110, 30); c.fill(); txt(c, 'STREAK', w / 2, 278, 36, '#ffffff'); txt(c, 'BRECHEN?', w / 2, 320, 36, '#ffffff'); });
  talk(ich, L.T, L.t0, L.t1, 'worried'); flame(ich, L.T, { on: true }); const p = wpos(ph), f = faceDir(ich); cm([p.x + f.x * 9, p.y + 1.8, p.z + f.z * 9, p.x, p.y + 1, p.z, 44], [p.x + f.x * 7, p.y + 1.6, p.z + f.z * 7, p.x, p.y + .9, p.z, 42], L.k); },
  [[.2, 'tension_tick', .5], [.7, 'button', .4]]);
// ---- 34 · «verliere ich mein ganzes Geld» ----
shot(48.49, 'R', null, L => { kzS(L, { night: true }); sh(V(KZX, 0, 0), 20); const k = clamp(L.lt * 1.1); show(BERG2, KZX + 3, 0, 1, 0, Math.max(.05, .9 * (1 - easeIn(k))));
  put(ich, KZX - 2.5, 0, 3, .5); actuar(ich, 0, [[0, GEST.shock]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'grimace' }); flame(ich, L.T, { on: k < .55, s: 1.1 });
  BILL.forEach((f, i) => { if (i >= 30) return; const r = RNG(i * 37), t = L.lt - r() * .3; if (t < 0) return; f.visible = true; f.position.set(KZX + 3 + (r() - .5) * 6 + Math.sin(t * 3 + i), .5 + t * (7 + r() * 5), 1 + (r() - .5) * 5); f.rotation.set(t * 5 + i, t * 3, i); });
  orb(L.k, V(KZX + .3, 5, 2), null, [21, .15, .12, 50], [18.5, .05, .1, 48]); },
  [[.1, 'whoosh_up', .6], [.4, 'money_burst', .5], [.9, 'sad_hit', .5]]);
// ---- 35 · «aber wenn nicht, verliere ich meinen besten Freund»: Tim se aleja entre la niebla ----
shot(49.74, 'Z', null, L => { townS(L, { dusk: true }); scene.fog.density = .006; sh(V(-20, 0, 118), 40); put(ich, -30, 0, 116.6, PI / 2 + .15); actuar(ich, 0, [[0, { aRx: 1.6, aRe: .1, aLx: .2, lean: .1 }]], { T: L.T });
  put(tim, -21 + L.lt * 4, 0, 118, PI / 2); actuar(tim, 0, [[0, walkP(L.T, 0)]], { T: L.T }); flame(tim, L.T, { on: false }); flame(ich, L.T, { on: true, light: false });
  cam([-42 + L.k, 7.6, 119.6], [-16, 4.4, 118], 44); },
  [[.1, 'wind_rise', .6], [.8, 'steps_slow', .5], [1.5, 'sad_tone', .5]]);
// ---- 36 · «einen Moment lang habe ich gezögert»: sentado en la escalera con los dos móviles ----
shot(51.94, 'W', null, L => { townS(L, { dusk: true }); sh(V(0, 0, 346), 18); openDoor(.25); sit(ich, 0, 1.4, 345.6, 0, L, {}); holdPhone(ich, L, { phone: PHONE2, sit: true, pose: sitPose({ aLx: .9, aLe: 1.2, aLz: -.1, headX: .4 }) });
  attach(PHONE, ich.aL.hand, [.1, -.6, .3], [-PI / 2, 0, 0], .8); cara(ich, L.T, { expr: 'worried', mouth: 'flat' }); sweat(ich, L.T, 2); flame(ich, L.T, { on: true });
  orb(L.k, V(0, 4.4, 345.6), null, [16, -.5, .12, 44], [14, -.15, .1, 42]); },
  [[.1, 'clock_tick', .6], [.7, 'clock_tick', .6], [1.2, 'breath_shaky', .5]]);
// ---- 37 · «was ich wählen soll»: a un lado el dinero, al otro Tim ----
shot(53.37, 'C', null, L => { townS(L, { dusk: true }); sh(V(0, 0, 0), 30); show(BERG, -7, 0, -4, 0, .55); put(tim, 6.5, 0, -4, -.4); actuar(tim, 0, [[0, 'wave']], { T: L.T }); cara(tim, L.T, { expr: 'happy', mouth: 'smile' }); flame(tim, L.T, { on: false });
  put(ich, 0, 0, 2, Math.sin(L.T * 3.2) * .9); cara(ich, L.T, { expr: 'confused', mouth: 'flat' }); actuar(ich, 0, [[0, { aRx: .3, aLx: .3, headY: Math.sin(L.T * 3.2) * .3 }]], { T: L.T }); flame(ich, L.T, { on: true });
  badge('q', '?', W / 2, H * .22, L.lt * 3, 1, 1.2); billRain(V(-7, 0, -4), L.T, 12, 6, 5, 12, 1); orb(L.k, V(0, 5.6, -1), null, [32, 0, .14, 50], [29, 0, .12, 48]); },
  [[.1, 'hmm', .6], [.8, 'question', .5], [1.5, 'tick', .4]]);
// ---- 38 · «das Richtige getan»: asiento con la cabeza y pulso ----
shot(55.51, 'I', null, L => { townS(L, { dusk: true }); sh(V(0, 0, 346), 18); openDoor(.25); put(ich, 0, 0, 348.5, PI * .1); const ph = holdPhone(ich, L, { phone: PHONE2, type: L.lt > 1.2 }); PHONE2.userData.draw('ok', (c, w, h) => chatScr(c, w, h, 'MAX', [['Snap!', 1]], { on: true }));
  const nod = L.lt > .5 && L.lt < 1.2 ? Math.sin((L.lt - .5) * 18) * .25 : 0; ich.head.rotation.x += nod; cara(ich, L.T, { expr: 'determined', mouth: 'smile' }); flame(ich, L.T, { on: true, s: 1.1 }); if (L.T > 57.3) grade.uniforms.flash.value = Math.max(0, .35 - (L.T - 57.3) * 2);
  onBody(ich, 13, .3, .1, 44, L.k, 10.5, .1, 4.4); },
  [[.5, 'nod', .4], [1.8, 'button_click', .6], [1.82, 'sparkle', .5]]);
// ---- 39 · «jetzt halte ich den Snapchat-Streak einfach selbst»: en mi cama con los dos móviles ----
shot(57.74, 'S', null, L => { kzS(L, { night: true }); sh(V(KZX - 8, 0, -4), 20); sit(ich, KZX - 8, 3.2, -3, PI / 2 - .3, L, {}); holdPhone(ich, L, { phone: PHONE2, type: true, sit: true, pose: sitPose({ aLx: 1.1, aLz: .6, aLe: .9 }) });
  attach(PHONE, ich.aL.hand, [.1, -.6, .3], [-PI / 2, 0, 0], .8); PHONE.userData.draw('m', (c, w, h) => chatScr(c, w, h, 'TIM', [['Snap!', 0]], { on: true })); PHONE2.userData.draw('t', (c, w, h) => chatScr(c, w, h, 'MAX', [['Snap!', 1]], { on: true }));
  grin(ich, L.T); flame(ich, L.T, { on: true, s: 1.2 }); orb(L.k, V(KZX - 8, 5.4, -3), null, [16, 1.1, .16, 44], [13, .7, .12, 42]); },
  [[.1, 'typing', .6], [.8, 'notif', .5], [1.3, 'notif', .5], [1.7, 'ignite', .5]]);
// ---- 40 · «von seinem Handy aus»: la pantalla amarilla de Tim enviando ----
shot(59.84, 'R', null, L => { kzS(L, { night: true }); sh(V(KZX - 8, 0, -4), 20); sit(ich, KZX - 8, 3.2, -3, PI / 2 - .3, L, {}); const ph = holdPhone(ich, L, { phone: PHONE2, show: 1, sit: true, pose: sitPose({}) }); const n = Math.min(3, 1 + Math.floor(L.lt * 3));
  PHONE2.userData.draw('s' + n, (c, w, h) => chatScr(c, w, h, 'MAX', [['Snap!', 1], ['Snap!', 1], ['Snap!', 1]].slice(0, n), { on: true })); grin(ich, L.T); flame(ich, L.T, { on: true, s: 1.2 });
  const p = wpos(ph), f = faceDir(ich); cm([p.x + f.x * 8, p.y + 1, p.z + f.z * 8, p.x, p.y + .6, p.z, 42], [p.x + f.x * 6.4, p.y + .8, p.z + f.z * 6.4, p.x, p.y + .5, p.z, 40], L.k); },
  [[.1, 'swipe', .5], [.4, 'pop', .5], [.75, 'pop', .5]]);
// ---- 41 · «und dadurch bin ich inzwischen»: sobre mi montaña de dinero junto al lago ----
shot(60.93, 'Z', 'punch', L => { seeS(L); sh(V(SVX + 22, 0, 6), 34); show(BERG, SVX + 22, 0, 6, 0, 1); put(ich, SVX + 22, 5.9, 6, .1); actuar(ich, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5, aLe: .3, aRe: .3 }]], { T: L.T }); laughF(ich, L.T); flame(ich, L.T, { s: 1.8 });
  billRain(V(SVX + 22, 0, 6), L.T, 50, 20, 14, 18, 3); FACES.push(ich); orb(L.k, V(SVX + 22, 9, 6), null, [26, -.25, .1, 46], [21, -.1, .05, 44]); },
  [[0, 'money_rain', .7], [.3, 'laugh_kid', .5], [.8, 'coins', .4]]);
// ---- 42 · «einer der Reichsten der ganzen Stadt»: la plaza me aplaude ----
shot(62.30, 'F', null, L => { townS(L); sh(V(0, 0, 0), 40); show(GOLDM, 0, 0, -14, 0, .7); put(ich, 0, 0, 2, 0); actuar(ich, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .45, aRz: .45, aLe: .3, aRe: .3 }]], { T: L.T }); laughF(ich, L.T); flame(ich, L.T, { s: 1.6 });
  crowdAt(L, 0, 2, 14, 6, 14, 7, { mode: 'cheer' }); confetti(V(0, 4, 2), L.t0, L.T, 60, 1.2); POST.push(() => { for (const c of EX) if (c.root.visible) flame(c, L.T, { s: .8, light: false }); });
  orb(L.k, V(0, 5.4, 1), null, [34, .1, .2, 48], [26, -.05, .12, 46]); },
  [[.05, 'crowd_cheer', .7], [.3, 'confetti_pop', .6], [.9, 'fanfare', .4]]);
// ---- 43 · «und mein Freund?»: delante de su casa, la puerta abierta, vacío ----
shot(63.70, 'W', null, L => { townS(L, { dusk: true }); sh(V(0, 0, 350), 26); openDoor(1.2); put(ich, 1.4, 0, 352.5, Math.sin(L.T * 2.6) * .7); cara(ich, L.T, { expr: 'worried', mouth: 'flat' }); actuar(ich, 0, [[0, { aRx: .2, aLx: .2, headY: Math.sin(L.T * 2.6) * .4 }]], { T: L.T });
  flame(ich, L.T, { on: true }); orb(L.k, V(.8, 6, 349), null, [22, .35, .1, 46], [19, .2, .08, 44]); },
  [[.05, 'wind_soft', .5], [.4, 'door_creak', .5]]);
// ---- 44 · «der ist bis heute nicht aufgetaucht»: el cartel VERMISST (zoom lento) ----
shot(64.50, 'S', 'slow', L => { townS(L, { dusk: true }); sh(V(12, 0, 360), 24); show(PFAHL, 12, 0, 360.5, 0, 1); show(POSTER, 12, 6.2, 360.85, 0, 1); POSTER.userData.draw('v', vermisst);
  cm([16.5, 6.6, 384, 11.4, 5.6, 360.9, 46], [14.6, 6.6, 377, 11.8, 5.8, 360.9, 44], L.k, easeOut); },
  [[.1, 'paper', .5], [.6, 'wind', .5], [1.2, 'sad_piano_hit', .5]]);
