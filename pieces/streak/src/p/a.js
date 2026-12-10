// ===== STREAK · planos 1–11 (0–14 s): gancho, la regla, Tim no contesta =====
// llama 2D (para pantallas y carteles)
function fl2(c, x, y, s = 1, on = true) { c.save(); c.translate(x, y); c.scale(s, s); const P = (k, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, 26 * k); c.bezierCurveTo(-22 * k, 22 * k, -24 * k, -4 * k, -6 * k, -30 * k); c.bezierCurveTo(-4 * k, -14 * k, 4 * k, -10 * k, 6 * k, -18 * k); c.bezierCurveTo(22 * k, -6 * k, 22 * k, 20 * k, 0, 26 * k); c.fill(); };
  P(1.12, on ? '#7a1800' : '#2a2a30'); P(1, on ? '#ff5a10' : '#7a7a82'); P(.68, on ? '#ffb21a' : '#9c9ca4'); P(.36, on ? '#fff2a0' : '#c4c4ca'); c.restore(); }
// chat estilo Snapchat: cabecera amarilla con nombre y llama, burbujas; msgs = [[texto, mío?], …]
function chatScr(c, w, h, name, msgs, o = {}) { c.fillStyle = '#f4f4f6'; c.fillRect(0, 0, w, h); c.fillStyle = '#fffc00'; c.fillRect(0, 0, w, 78); c.fillStyle = '#1a1a1a'; c.font = `700 30px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(name, 74, 42);
  c.fillStyle = '#ffd8a0'; c.beginPath(); c.arc(38, 40, 24, 0, 7); c.fill(); c.fillStyle = '#1a1a1a'; c.font = `700 26px ${FONT}`; c.textAlign = 'center'; c.fillText(name[0], 38, 42); fl2(c, w - 40, 42, .8, o.on ?? true); if (o.days) { c.font = `700 26px ${FONT}`; c.textAlign = 'right'; c.fillText(o.days, w - 62, 42); }
  let y = 120; for (const [t, me, col] of msgs) { c.font = `700 24px ${FONT}`; const tw = Math.min(w - 90, c.measureText(t).width + 34); const x = me ? w - 16 - tw : 16; c.fillStyle = col || (me ? '#3a8aff' : '#ffffff'); c.beginPath(); c.roundRect(x, y, tw, 46, 18); c.fill(); if (!me) { c.strokeStyle = '#d8d8e0'; c.lineWidth = 2; c.stroke(); } c.fillStyle = me ? '#ffffff' : '#1a1a1a'; c.textAlign = 'left'; c.fillText(t, x + 17, y + 24); y += 60; }
  if (o.status) { c.fillStyle = '#8a8a96'; c.font = `700 20px ${FONT}`; c.textAlign = 'right'; c.fillText(o.status, w - 20, y + 4); } }
const TR_ = ['W', 'Z', 'F', 'S', 'R', 'I', 'C'];
// ---- 1 · gancho: plaza llena, todos con el móvil y su llama encendida (zoom rápido) ----
shot(0, 'W', 'punch', L => { townS(L); sh(V(0, 0, -6), 46); orb(L.k, V(0, 4.2, -2), V(0, 4.2, 2), [44, .08, .16, 46], [25, -.1, .1, 44]);
  crowdAt(L, 0, -2, 18, 5, 17, 3, { mode: i => i % 4 === 3 ? 'walk' : 'phone', speed: 1.4, from: 1 }); const a = EX[0]; put(a, 0, 0, 4, 0); holdPhone(a, L, { type: true }); cara(a, L.T, { expr: 'happy', mouth: 'smile' }); POST.push(() => { for (const c of EX) if (c.root.visible) flame(c, L.T, { on: true, k: (L.T - (c.seed % 7) * .04) * 3, s: c === a ? 1.15 : 1 }); }); },
  [[.05, 'fire_whoosh', .7], [.35, 'typing', .6], [.6, 'notif', .5], [.85, 'ignite', .5]]);
// ---- 2 · «alle schon»: dos amigas delante del FRISEUR se enseñan la racha ----
shot(1.01, 'Z', null, L => { townS(L); sh(V(-46, 0, 24), 26); const a = EX[2], b = EX[7]; put(a, -46, 0, 21.5, PI / 2 + .5); put(b, -46, 0, 26.5, PI / 2 - .5);
  holdPhone(a, L, { show: clamp(L.k * 2), i: 1 }); holdPhone(b, L, { type: true, i: 2 }); laughF(a, L.T); cara(b, L.T, { expr: 'joy', mouth: 'open_smile' });
  flame(a, L.T); flame(b, L.T, { k: (L.lt - .35) * 3 }); crowdAt(L, -38, 8, 4, 2, 6, 5, { mode: 'phone', from: 8 });
  orb(L.k, V(-46, 5.2, 24), null, [27, 1.4, .1, 44], [23, 1.72, .08, 44]); },
  [[.1, 'notif', .5], [.45, 'ignite', .45], [.8, 'laugh_f', .4]]);
// ---- 3 · «außer uns»: Tim y yo en un banco del parque, llamas grises ----
shot(2.29, 'F', null, L => { townS(L); sh(V(-10, 0, 104), 26); sit(ich, -10.8, 2.4, 102.4, PI / 2, L, { aLx: .4, aRx: .4, aLe: .6, aRe: .6, headX: .25 }); sit(tim, -10.8, 2.4, 106, PI / 2, L, { aLx: .3, aRx: .3, aLe: .5, aRe: .5, headX: .2 });
  cara(ich, L.T, { expr: 'sad', mouth: 'frown' }); cara(tim, L.T, { expr: 'sad', mouth: 'flat' }); flame(ich, L.T, { on: false }); flame(tim, L.T, { on: false });
  orb(L.k, V(-10.5, 4.6, 104.2), null, [19, 1.5, .1, 42], [15, 1.4, .08, 40]); },
  [[.05, 'sad_tone', .5], [.3, 'wind_soft', .4]]);
// ---- 4 · HUSS × 3: salto y grito ----
shot(2.87, 'C', 'punch', L => { townS(L); sh(V(10, 0, 20), 26); put(ich, 10, 0, 20, .2); const hs = [2.87, 3.09, 3.37]; let j = 0; for (const t of hs) { const d = L.T - t; if (d >= 0 && d < .3) j = Math.max(j, Math.sin(d / .3 * PI)); }
  ich.root.position.y = j * 1.4; actuar(ich, 0, [[0, { aLx: 2.6 + j * .3, aRx: 2.6 + j * .3, aLz: .5, aRz: .5, aLe: .3, aRe: .3, lean: -.12, headX: -.2, lLk: j * .8, lRk: j * .8 }]], { T: L.T }); cara(ich, L.T, { expr: 'shout', eyes: 'squint', mouth: 'open' });
  flame(ich, L.T, { on: false }); hs.forEach((t, i) => comic(ich, (L.T - t) * 4, 'HUSS!', .8 + i * .15, i % 2 ? -1 : 1));
  orbit(V(10, 4.6 + j * .6, 20), 17 - L.k * 2, .2, -.1, 44); },
  [[0, 'punch', .7], [.22, 'punch', .7], [.5, 'punch', .8], [0, 'shout', .5]]);
// ---- 5 · HUSS × 2: Tim también ----
shot(3.71, 'R', 'punch', L => { townS(L); sh(V(-12, 0, -20), 26); put(tim, -9.5, 0, -20, -.25); put(ich, -14, 0, -20.6, .3); const hs = [3.71, 3.99]; let j = 0; for (const t of hs) { const d = L.T - t; if (d >= 0 && d < .3) j = Math.max(j, Math.sin(d / .3 * PI)); }
  for (const [c, k] of [[tim, j], [ich, j * .6]]) { c.root.position.y = k * 1.2; actuar(c, 0, [[0, { aLx: 2.7, aRx: 2.7, aLz: .45 + k * .3, aRz: .45 + k * .3, aLe: .2, aRe: .2, lean: -.1, headX: -.2 }]], { T: L.T }); cara(c, L.T, { expr: 'shout', mouth: 'open' }); flame(c, L.T, { on: false }); }
  hs.forEach((t, i) => comic(i ? ich : tim, (L.T - t) * 4, 'HUSS!', 1 + i * .2, i ? -1 : 1, '#ff7a1a', i ? 150 : 40, i ? 0 : 300)); orbit(V(-12, 4.8, -20.5), 21 - L.k * 3, -.15, .05, 44); },
  [[0, 'punch', .8], [.28, 'impact', .7], [.5, 'whoosh_up', .4]]);
// ---- 6 · «denn hier wirst du sogar dafür bezahlt»: delante del banco le llueven billetes ----
shot(4.44, 'S', null, L => { townS(L); sh(V(0, 0, -70), 34); const a = EX[4]; put(a, 0, 0, -68, 0); holdPhone(a, L, { show: clamp(L.lt * 3) * .7 }); cara(a, L.T, { expr: 'joy', mouth: 'open_smile' }); flame(a, L.T, { s: 1.1 });
  billDrop(a, 4.6, L.T, 14, 2.4, 90); billFall(V(0, 0, -71), 4.6, L.T, 26, 18, 6, 16, 0); FACES.push(a);
  crowdAt(L, 0, -66, 6, 7, 13, 9, { mode: 'cheer', from: 10 }); POST.push(() => { for (const c of EX) if (c.root.visible && c !== a) flame(c, L.T, { s: .9 }); });
  orb(L.k, V(0, 4.8, -68), V(0, 4.6, -68), [19, .12, .14, 44], [15, -.1, .08, 42]); },
  [[.15, 'money_rain', .7], [.5, 'cash', .6], [1.1, 'cheer_small', .5]]);
// ---- 7 · «deinen Snapchat-Streak zu halten»: el chat con la llama y «+ €» ----
shot(6.13, 'I', null, L => { townS(L); sh(V(-20, 0, 40), 24); const a = EX[9]; put(a, -20, 0, 40, .4); const ph = holdPhone(a, L, { phone: PHONE, show: 1 }); cara(a, L.T, { expr: 'happy', mouth: 'smile' }); flame(a, L.T, { s: .9 });
  const n = Math.min(3, Math.floor(L.lt * 3) + 1); PHONE.userData.draw('c' + n, (c, w, h) => chatScr(c, w, h, 'LENA', [['Guten Morgen!', 0], ['Snap! 📸', 1], ['🔥🔥', 0]].slice(0, n).map(m => [m[0].replace(/[^\w! .ÄÖÜäöüß]/g, '').trim() || 'Snap!', m[1]]), { on: true }));
  if (L.lt > .7) badge('green', '+ €', W * .66, H * .3, (L.lt - .7) * 3, 1, .9);
  const p = wpos(ph); const f = faceDir(a); cm([p.x + f.x * 11 + 2, p.y + 1.4, p.z + f.z * 11, p.x, p.y + .9, p.z, 44], [p.x + f.x * 8.5 + 1, p.y + 1.2, p.z + f.z * 8.5, p.x, p.y + .7, p.z, 42], L.k); },
  [[.1, 'notif', .6], [.45, 'typing', .5], [.8, 'cash', .5], [1.2, 'pop', .4]]);
// ---- 8 · «aber mein bester Freund»: Tim pasea por el parque, móvil en el bolsillo, llama gris ----
shot(7.58, 'Z', null, L => { townS(L); sh(V(0, 0, 112), 28); put(tim, -1, 0, 98 + L.lt * 3, 0); actuar(tim, 0, [[0, walkP(L.T, 0)]], { T: L.T }); tim.root.position.y = Math.abs(Math.sin(L.T * 9)) * .1; cara(tim, L.T, { expr: 'smug', mouth: 'smile' }); flame(tim, L.T, { on: false });
  crowdAt(L, 0, 118, 5, 9, 16, 4, { mode: 'phone', from: 12 }); POST.push(() => { for (const c of EX) if (c.root.visible) flame(c, L.T, { s: .8, light: false }); });
  orb(L.k, V(-1, 4.4, 99), V(-1, 4.4, 102.5), [18, .45, .08, 44], [14, .15, .06, 42]); },
  [[.1, 'steps', .5], [.6, 'birds', .4], [1.0, 'whistle_inno', .4]]);
// ---- 9 · «als würde ihn jede Nachricht Geld kosten»: le suena el móvil, lo mira y lo guarda; monedas que se escapan ----
shot(9.02, 'W', null, L => { townS(L); sh(V(-18, 0, 126), 24); put(tim, -18, 0, 126, .35); const k = clamp((L.lt - .2) * 2.5), back = clamp((L.lt - 1.1) * 3);
  const ph = holdPhone(tim, L, { phone: PHONE2, show: 0 }); PHONE2.userData.draw('n', (c, w, h) => chatScr(c, w, h, 'MAX', [['Hey Tim!', 0]], { on: false })); ph.position.y -= back * 1.6; ph.rotation.x -= back * .8;
  cara(tim, L.T, { expr: k > .5 && back < .5 ? 'sus' : 'smug', mouth: back > .3 ? 'smile' : 'flat' }); flame(tim, L.T, { on: false });
  const pp = wpos(ph); coins(pp.clone().add(V(0, -5, 0)), 9.35, L.T, 8); badge('red', '- €', W * .68, H * .28, (L.lt - .4) * 3, 1, .85);
  orb(L.k, V(-18, 4.8, 126), null, [17, .6, .1, 44], [14, .8, .08, 42]); },
  [[.1, 'phone_vibrate', .6], [.45, 'coins', .6], [.9, 'coin_flip', .5], [1.3, 'cloth', .4]]);
// ---- 10 · «deshalb muss ich ihm immer zuerst schreiben»: yo en la cama tecleando como loco ----
shot(10.88, 'F', null, L => { kzS(L); sh(V(KZX - 8, 0, -4), 20); sit(ich, KZX - 8, 3.2, -3, PI / 2 - .3, L, {}); holdPhone(ich, L, { phone: PHONE, type: true, sit: true, pose: sitPose({ headX: .35 }) });
  const n = Math.min(4, Math.floor(L.lt * 3.4) + 1); PHONE.userData.draw('w' + n, (c, w, h) => chatScr(c, w, h, 'TIM', [['Hi Tim!', 1], ['Snap?', 1], ['Streak!!', 1], ['Bitte!!!', 1]].slice(0, n), { on: false }));
  talk(ich, L.T, L.t0, L.t1, 'worried'); sweat(ich, L.T, 2); flame(ich, L.T, { on: false });
  orb(L.k, V(KZX - 8, 5, -3), null, [15, 1.2, .2, 44], [12, .8, .14, 42]); },
  [[.05, 'typing', .7], [.6, 'typing', .6], [1.1, 'pop', .4]]);
// ---- 11 · «und heute hat er mir nicht mal geantwortet»: «Zugestellt», sin respuesta ----
shot(12.43, 'S', null, L => { kzS(L); sh(V(KZX - 8, 0, -4), 20); sit(ich, KZX - 8, 3.2, -3, PI / 2 - .3, L, {}); const ph = holdPhone(ich, L, { phone: PHONE, sit: true, show: 1, pose: sitPose({ headX: .1 }) });
  PHONE.userData.draw('z', (c, w, h) => chatScr(c, w, h, 'TIM', [['Hi Tim!', 1], ['Snap?', 1], ['Streak!!', 1], ['Bitte!!!', 1], ['Tim???', 1]], { on: false, status: 'Zugestellt' })); cara(ich, L.T, { expr: 'sad', mouth: 'frown' }); flame(ich, L.T, { on: false });
  const p = wpos(ph), f = faceDir(ich); cm([p.x + f.x * 8, p.y + .8, p.z + f.z * 8, p.x, p.y + .15, p.z, 44], [p.x + f.x * 6.5, p.y + 1.8, p.z + f.z * 6.5, p.x, p.y + 1.1, p.z, 42], L.k); },
  [[.1, 'silence_tick', .5], [.8, 'sad_tone', .5], [1.1, 'sigh_kid', .5]]);
