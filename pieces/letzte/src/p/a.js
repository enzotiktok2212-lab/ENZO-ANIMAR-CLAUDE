// ---------- a: gancho, Greta 23, 8 mil millones de ojos, regla 1 (0 – 25,57 s) ----------
// helpers de esta pieza
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, 0, [[0, typeof p === 'string' ? p : { headY: Math.sin(L.T * .9 + ch.seed) * .1, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); return ch; }
const SW = .3;   // altura de la acera
// pantallas de noticias / móvil
function wrap(c, t, x, y, maxW, lh) { const words = t.split(' '); let line = '', yy = y; for (const w of words) { const tt = line ? line + ' ' + w : w; if (c.measureText(tt).width > maxW && line) { c.fillText(line, x, yy); line = w; yy += lh; } else line = tt; } c.fillText(line, x, yy); }
function newsDraw(c, w, h, head, sub = '', o = {}) { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0c1430'); g.addColorStop(1, '#1a2a5a'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = '#d8202a'; c.fillRect(0, h * .08, w, h * .16); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${h * .1}px ${FONT}`; c.fillText(o.tag ?? 'EILMELDUNG', w / 2, h * .165);
  c.font = `700 ${h * (o.size ?? .095)}px ${FONT}`; wrap(c, head, w / 2, h * .38, w * .88, h * .115);
  if (o.sil) { c.fillStyle = '#3a4a7a'; c.beginPath(); c.arc(w / 2, h * .72, h * .08, 0, 7); c.fill(); c.beginPath(); c.ellipse(w / 2, h * .9, h * .14, h * .08, 0, PI, 0); c.fill(); c.fillStyle = '#ffd23f'; c.font = `700 ${h * .12}px ${FONT}`; c.fillText('?', w / 2, h * .73); }
  if (sub) { c.fillStyle = '#ffd23f'; c.font = `700 ${h * .065}px ${FONT}`; c.fillText(sub, w / 2, h * .88); } }
function phoneNews(k = 1) { PHONE.userData.scr.userData.draw('news' + (k > .5), (c, w, h) => { c.fillStyle = '#0e1a2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = `700 56px ${FONT}`; c.fillText('07:12', w / 2, 90);
  for (let i = 0; i < (k > .5 ? 3 : 1); i++) { const y = 150 + i * 140; c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.roundRect(14, y, w - 28, 124, 18); c.fill(); c.fillStyle = '#d8202a'; c.fillRect(30, y + 14, 120, 26); c.fillStyle = '#fff'; c.font = `700 18px ${FONT}`; c.textAlign = 'left'; c.fillText('EILMELDUNG', 38, y + 34);
    c.fillStyle = '#111'; c.font = `700 22px ${FONT}`; wrap(c, 'HEUTE NACHT SIND ALLE FRAUEN DER WELT GESTORBEN', 30, y + 66, w - 60, 26); c.textAlign = 'center'; } }); }
function phoneMap(k) { PHONE.userData.scr.userData.draw('map' + Math.floor(k * 6), (c, w, h) => { c.fillStyle = '#e8e4d8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 18; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(0, 60 + i * 100); c.lineTo(w, 20 + i * 110); c.stroke(); c.beginPath(); c.moveTo(30 + i * 60, 0); c.lineTo(i * 50, h); c.stroke(); }
  c.fillStyle = '#a8d8a0'; c.fillRect(180, 380, 90, 120); c.fillStyle = 'rgba(216,32,42,.25)'; c.beginPath(); c.arc(w / 2, h / 2, 40 + (k * 6 % 1) * 120, 0, 7); c.fill(); c.fillStyle = '#d8202a'; c.beginPath(); c.arc(w / 2, h / 2 - 30, 26, PI, 0); c.lineTo(w / 2, h / 2 + 20); c.closePath(); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(w / 2, h / 2 - 30, 10, 0, 7); c.fill();
  c.fillStyle = '#d8202a'; c.fillRect(0, h - 90, w, 90); c.fillStyle = '#fff'; c.font = `700 30px ${FONT}`; c.textAlign = 'center'; c.fillText('STANDORT GEFUNDEN', w / 2, h - 36); }); }
function bigNews(key, head, sub, o = {}) { BIG.userData.scr.userData.draw(key, (c, w, h) => newsDraw(c, w, h, head, sub, o)); }
function tvNews(key, head, sub, o = {}) { TV.userData.scr.userData.draw(key, (c, w, h) => newsDraw(c, w, h, head, sub, o)); }
// latido (2D): pulso rojo en los bordes
function pulse(T, a = .5) { const b = Math.pow(Math.max(0, Math.sin(T * 9.5)), 8); FX2D.push(c => { const g = c.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(160,0,10,0)'); g.addColorStop(1, `rgba(160,0,10,${(a * b).toFixed(3)})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }); }
// red de caza (2D): líneas rojas que se tejen sobre la imagen
function netFX(k, cx = W / 2, cy = H * .45) { FX2D.push(c => { const r = RNG(5); c.save(); c.strokeStyle = 'rgba(255,40,60,.75)'; c.lineWidth = 3; c.shadowColor = '#ff2040'; c.shadowBlur = 12; const P = Array.from({ length: 26 }, () => [r() * W, H * .08 + r() * H * .62]);
  P.forEach((p, i) => { const q = P[(i * 7 + 3) % P.length], e = clamp(k * 1.6 - i / P.length * .6); if (e <= 0) return; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(lerp(p[0], q[0], e), lerp(p[1], q[1], e)); c.stroke(); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(lerp(p[0], cx, e), lerp(p[1], cy, e)); c.stroke(); c.fillStyle = '#ff3a50'; c.beginPath(); c.arc(p[0], p[1], 6, 0, 7); c.fill(); });
  c.restore(); }); }
// contador grande (2D) con fondo oscuro
function counter(text, k, y = H * .2, kind = 'red') { badge(kind, text, W / 2, y, k * 3); }
// multitud de hombres en la calle (todos miran a pos)
function hombres(L, n, x0, x1, z0, z1, seed, mode, face, o = {}) { crowdBox(L, x0, x1, z0, z1, n, seed, { mode, face, jit: .2, ...o }); }

// móvil: en la mano (pequeño) o, en primeros planos, delante del personaje mirando a cámara
function phoneHand(ch, side = 'R') { attach(PHONE, (side === 'R' ? ch.aR : ch.aL).hand, [0, -.55, .15], [0, 0, 0], .34); POST.push(() => { PHONE.updateMatrixWorld(true); const p = wpos(PHONE); PHONE.parent.remove(PHONE); scene.add(PHONE); PHONE.position.copy(p); PHONE.scale.setScalar(.34); PHONE.lookAt(camera.position); }); }
// cámara del dormitorio (coordenadas locales del set × SZI)
const zi = (x, y, z) => [ZIX + x * SZI, y * SZI, z * SZI];
const BEDY = 1.8;   // altura del colchón
// 1 «In dieser Welt bist du»: GANCHO. Mañana en la calle: Greta (rubia, jersey verde) sola sobre las vías; a su alrededor DECENAS DE HOMBRES se giran y la señalan;
// pantalla gigante con «EILMELDUNG». Golpe de zoom + zoom lento hacia ella (cámara a lo largo de la calle).
shot(0, 'C', 'hook', L => { strasse(L, 'dawn'); show(BIG, -40, 20, -16, .5); bigNews('h1', 'ALLE FRAUEN DER WELT SIND GESTORBEN', '0 FRAUEN', {});
  pose(greta, 0, 0, 0, PI / 2 - .25, L, { aLx: .4, aRx: .4, aLz: -.3, aRz: -.3, headY: Math.sin(L.T * 2) * .35, lean: -.05 }, 'shock', { mouth: 'o' });
  hombres(L, 26, -34, 12, -11, 11, 3, i => ['point', 'shock', 'look', 'point', 'shock'][i % 5], V(0, 3, 0), { avoid: [[0, 0], [4, 0], [8, 0], [12, 0], [6, 3], [6, -3], [10, 3], [10, -3]], expr: 'shock' });
  orb(L.k, V(0, 3.2, 0), null, [20, PI / 2 - .15, .14, 46], [13, PI / 2 - .1, .1, 44]); SHC = V(0, 0, 0); }, [[0, 'crowd_gasp', .7], [.3, 'city_morning', .5]]);
// 2 «die letzte Frau.»: la Tierra desde el espacio: los puntos rosas (mujeres) se apagan; queda UNO amarillo. Contador 4.000.000.000 → 1
shot(1.45, 'Z', 'punch', L => { weltall(L); const e = GLOB.userData.earth; e.rotation.y = .2 + L.T * .05; GLOB.userData.clouds.rotation.y = .2 + L.T * .06; GLOB.userData.dots.userData.set(clamp(L.k * 1.4));
  cm([GX + 10, 30, 150, GX, 0, 0, 40], [GX + 6, 22, 125, GX, 0, 0, 40], L.k); const n = Math.round(4e9 * (1 - clamp(L.k * 1.4))); counter(n > 1 ? n.toLocaleString('de-DE') : '1', 1, H * .17, n > 1 ? 'red' : 'gold'); }, [[0, 'whoosh_down', .6], [.6, 'ding_reveal', .7]]);
// 3 «Heute Nacht sind alle anderen»: su dormitorio al amanecer: Greta se incorpora en la cama y mira el móvil; tele encendida con la noticia
shot(2.36, 'W', null, L => { zimmerS(L, 'dawn'); show(TV, ...zi(16.3, 9, -2), -PI / 2, .42); tvNews('t1', 'ALLE FRAUEN DER WELT GESTORBEN', '', {});
  sit(greta, zi(1.5, 0, 0)[0], BEDY, zi(0, 0, -2)[2], -.45, L, { aRx: 1.35, aRe: 1.5, aRz: -.1, headX: .3, aLx: .3, lLx: 1.2, lRx: 1.2, lLk: .2, lRk: .2 }); phoneHand(greta); phoneNews(L.k);
  cara(greta, L.T, { expr: 'worried', mouth: 'flat' }); onBody(greta, 12, .25, .14, 46, L.k, 10.5, null, 2.4); }, [[0, 'sheet_rustle', .6], [.2, 'phone_buzz', .8]]);
// 4 «gestorben.»: primer plano del móvil: notificaciones «EILMELDUNG» una tras otra; detrás, su cara de susto
shot(3.32, 'F', null, L => { zimmerS(L, 'dawn'); sit(greta, zi(1.5, 0, 0)[0], BEDY, zi(0, 0, -2)[2], .5, L, { aRx: 1.5, aRe: 1.6, aRz: -.2, headX: .35, lLx: 1.2, lRx: 1.2, lLk: .2, lRk: .2 }); phoneHand(greta); phoneNews(1); cara(greta, L.T, { expr: 'shock', mouth: 'o' });
  POST.unshift(() => { const p = wpos(greta.aR.hand).add(V(0, .4, 0)); const h = hp(greta); const d = h.clone().sub(p).setY(0).normalize(); const c = p.clone().addScaledVector(d, -lerp(2.6, 2.1, L.k)).add(V(0, .5, 0)); cam([c.x, c.y, c.z], [p.x, p.y, p.z], 40); }); DOF = .5; }, [[0, 'notif', .8], [.35, 'notif', .7], [.7, 'notif', .6]]);
// 5 «Verrate es niemandem.»: primer plano de Greta llevándose el dedo a los labios («pssst»), mirando a cámara
shot(4.40, 'S', null, L => { zimmerS(L, 'dawn'); sit(greta, zi(1.5, 0, 0)[0], BEDY, zi(0, 0, -2)[2], .3, L, { aRx: 2.2, aRe: 2.5, aRz: -.5, headX: -.05, aLx: .2, lLx: 1.2, lRx: 1.2, lLk: .2, lRk: .2 }); cara(greta, L.T, { expr: 'determined', mouth: 'o', eyes: 'squint' });
  onFace(greta, 4.2, .1, 0, 40, L.k, 3.6); }, [[0, 'shh', .7]]);
// 6 «Denn du bist die Einzige,»: la Tierra: zoom hacia el único punto amarillo; «DAS BIST DU»
shot(5.57, 'I', 'slow', L => { weltall(L); const e = GLOB.userData.earth; e.rotation.y = .2 + 5.57 * .05; GLOB.userData.clouds.rotation.y = .2 + L.T * .06; GLOB.userData.dots.userData.set(1); e.updateMatrixWorld(true);
  const q = GLOB.userData.P0.clone().applyMatrix4(e.matrixWorld); const dir = q.clone().sub(V(GX, 0, 0)).normalize(); const cp = q.clone().addScaledVector(dir, lerp(150, 85, easeInOut(L.k))).add(V(0, 0, 10)); cam([cp.x, cp.y, cp.z], [lerp(GX, q.x, .5), lerp(0, q.y, .5), lerp(0, q.z, .5)], 40);
  badge3('gold', 'DAS BIST DU', q.clone().add(V(0, 7, 0)), (L.lt - .2) * 3, .8); }, [[0, 'heartbeat', .7]]);
// 7 «die noch übrig ist.»: Greta en la ventana mirando la calle; plano de perfil, luz del amanecer en la cara
shot(6.55, 'W', null, L => { zimmerS(L, 'dawn'); pose(greta, ...zi(-13.8, 0, -2), -PI / 2 + .3, L, { aLx: 1.1, aLe: 1, aLz: .1, headY: .15 }, 'sad', { mouth: 'flat' });
  greta.head.rotation.y += .5; const p = greta.root.position; cm([p.x + 3.4, 4.6, p.z + 3.4, p.x - 1.2, 3.8, p.z, 46], [p.x + 2.9, 4.4, p.z + 3, p.x - 1.2, 3.8, p.z, 44], L.k); }, [[0, 'wind_soft', .5]]);
// 8 «Greta, dreiundzwanzig.»: «ficha» de Greta: de frente en la acera, marco de escáner y GRETA · 23 JAHRE
shot(7.66, 'F', 'punch', L => { strasse(L, 'dawn'); pose(greta, 6, SW, 13.6, -1.3, L, { aLz: -.15, aRz: -.15, headY: .1, aRx: .2 }, 'smile', { mouth: 'smile' }); orb(L.k, V(6, 3, 13.6), null, [11, -1.3, .06, 42], [9.5, -1.25, .05, 42]);
  FX2D.push(c => { c.save(); c.strokeStyle = '#ffd23f'; c.lineWidth = 8; const x0 = W * .22, x1 = W * .78, y0 = H * .16, y1 = H * .64, l = 70; for (const [x, y, dx, dy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) { c.beginPath(); c.moveTo(x, y + dy * l); c.lineTo(x, y); c.lineTo(x + dx * l, y); c.stroke(); } c.restore(); });
  badge('tag', 'GRETA', W / 2, H * .1, (L.lt - .05) * 4); badge('gold', '23 JAHRE', W / 2, H * .68, (L.lt - .3) * 4, 1, .8); }, [[0, 'scan', .7], [.3, 'ding_reveal', .6]]);
// 9 «Schon in einer Stunde»: el reloj de la torre de la iglesia; las agujas giran; «1 STUNDE»
shot(9.16, 'R', null, L => { strasse(L, 'dawn'); cm([46, 40, -60, 40, 58, -123, 40], [45, 44, -70, 40, 58, -123, 36], L.k); badge('gold', '1 STUNDE', W / 2, H * .64, (L.lt - .1) * 4); }, [[0, 'clock_tick', .8], [.4, 'bell', .5]]);
// 10 «suchen acht Milliarden Augen nach ihr.»: la calle llena de hombres que levantan la cabeza a la vez hacia la cámara (picado); 8.000.000.000 AUGEN
shot(9.98, 'Z', 'slow', L => { strasse(L, 'dawn'); hombres(L, 34, -26, 26, -11, 11, 7, 'look', V(0, 30, 0), { expr: 'sus', mouth: 'flat', jit: 0, full: true });
  cm([0, 34, 10, 0, 0, -1, 50], [0, 24, 7, 0, 1, -1, 48], L.k); counter('8.000.000.000', 1, H * .14); badge('tag', 'AUGEN', W / 2, H * .22, (L.lt - .2) * 4); }, [[0, 'crowd_murmur', .7]]);
// 11 «Und nicht jeder davon»: de noche: patrulla con linternas avanza por la calle hacia nosotros (conos de luz), coche con sirena detrás
shot(12.02, 'W', null, L => { strasse(L, 'night'); for (let i = 0; i < 3; i++) { const c = walk(WA[i], L, -14 - i * 3, -4 + i * 4, PI / 2, 1.8, i, { expr: 'angry' }); actuar(c, 0, [[0, { ...walkP(L.T, i), aRx: 1.4, aRe: .2 }]], { T: L.T }); attach(TORCH[i], c.aR.hand, [0, -.8, .4], [-.2 + Math.sin(L.T * 2 + i) * .3, 0, 0], .5); }
  show(CARS[0], -34, 0, 2, PI / 2); CARS[0].userData.set(L.T); cm([4, 4.6, 4, -18, 3.6, 0, 46], [2, 4.4, 3.4, -18, 3.6, 0, 44], L.k); }, [[0, 'siren_far', .6], [.2, 'footsteps_group', .6]]);
// 12 «will sie retten.»: primer plano de un hombre en la sombra con una sonrisa fría; luz roja
shot(12.90, 'F', 'punch', L => { strasse(L, 'night'); pose(NB[4], 6, SW, 15, PI, L, { headX: .1, aLx: .2 }, 'smug', { mouth: 'smirk', eyes: 'squint' }); TINT = 'rgba(120,0,10,.22)'; onFace(NB[4], 4.4, .1, 0, 40, L.k, 3.8); }, [[0, 'heartbeat', .7]]);
// 13 «Regel Nummer eins:»: REGEL 1 sobre Greta de pie en su cuarto, mirando el móvil
shot(13.76, 'I', 'slow', L => { zimmerS(L, 'dawn'); pose(greta, ...zi(2, 0, 6), .4, L, { aRx: 1.3, aRe: 1.5, aRz: -.1, headX: .3 }, 'worried'); phoneHand(greta); phoneNews(1);
  onBody(greta, 13, .15, .14, 46, L.k, 11, null, 2.4); badge('gold', 'REGEL 1', W / 2, H * .13, (L.lt - .05) * 4, 1, 1.1); }, [[0, 'stamp', .8]]);
// 14 «Dein Handy verrät dich.»: primer plano del móvil: mapa con su ubicación y onda roja «STANDORT GEFUNDEN»
shot(14.84, 'Z', null, L => { zimmerS(L, 'dawn'); pose(greta, ...zi(2, 0, 6), .4, L, { aRx: 1.45, aRe: 1.55, aRz: -.15, headX: .35 }, 'shock', { mouth: 'o' }); phoneHand(greta); phoneMap(L.k);
  POST.unshift(() => { const p = wpos(greta.aR.hand).add(V(0, .3, 0)); const h = hp(greta); const d = h.clone().sub(p).setY(0).normalize(); const c = p.clone().addScaledVector(d, -lerp(2.4, 1.9, L.k)).add(V(0, .7, 0)); cam([c.x, c.y, c.z], [p.x, p.y, p.z], 40); }); DOF = .5; badge('red', 'GEFUNDEN!', W / 2, H * .15, (L.lt - .4) * 4, 1, .8); }, [[0, 'radar_ping', .8], [.5, 'alarm_short', .6]]);
// 15 «Deshalb reißt Greta die SIM-Karte raus»: plano medio: abre el móvil y saca la SIM de un tirón con la otra mano
shot(16.16, 'S', null, L => { zimmerS(L, 'dawn'); const k = clamp(L.lt / 1.2); pose(greta, ...zi(2, 0, 6), .4, L, { aRx: 1.4, aRe: 1.5, aRz: -.15, aLx: 1.4, aLe: 1.5, aLz: .15 - k * .4, headX: .35 }, 'determined', { mouth: 'grimace' });
  phoneHand(greta); phoneMap(1); attach(SIM, greta.aL.hand, [0, -.6, .2], [0, 0, 0], .35); onFace(greta, 5.2, -.6, -.6, 42, L.k, 4.6); }, [[.2, 'click', .8], [.5, 'snap_out', .7]]);
// 16 «und knickt sie in zwei Hälften.»: la SIM se parte en dos; las mitades saltan
shot(17.78, 'C', 'punch', L => { zimmerS(L, 'dawn'); const k = clamp(L.lt / .3); pose(greta, ...zi(2, 0, 6), .4, L, { aRx: 1.5 + k * .1, aRe: 1.7, aRz: -.3 - k * .3, aLx: 1.5 + k * .1, aLe: 1.7, aLz: .3 + k * .3, headX: .35 }, 'angry', { mouth: 'grimace' });
  POST.unshift(() => { const h = wpos(greta.aL.hand).lerp(wpos(greta.aR.hand), .5).add(V(0, .4, 0)); show(SIM, h.x, h.y, h.z, 0, 1); const [a, b] = SIM.userData.halves; a.position.set(-.45 - k * .9, k * .5, 0); a.rotation.z = k * 1.2; b.position.set(.45 + k * .9, k * .4, 0); b.rotation.z = -k * 1.4; SIM.children[2].position.x = -.45 - k * .9;
    const hh = hp(greta), d = hh.clone().sub(h).setY(0).normalize(); const c = h.clone().addScaledVector(d, -lerp(4.4, 3.8, L.k)).add(V(0, .6, 0)); cam([c.x, c.y, c.z], [lerp(h.x, hh.x, .3), lerp(h.y, hh.y, .3), lerp(h.z, hh.z, .3)], 44); SIM.lookAt(camera.position); }); DOF = .3; badge('red', '2 HÄLFTEN', W / 2, H * .15, (L.lt - .3) * 4, 1, .8); }, [[0, 'crack', 1], [.3, 'tick_small', .5]]);
// 17 «Denn Kameras,»: cámara de vigilancia en una farola gira hacia la calle; LED rojo
shot(19.52, 'R', null, L => { strasse(L, 'night'); const cp = V(-10.4, 12.6, -13.2); show(CCTV, cp.x, cp.y, cp.z, lerp(-.5, .9, easeInOut(L.k)), 1); CCTV.rotation.x = .35;
  cm([cp.x + 5, cp.y - 2, cp.z + 8, cp.x, cp.y - .4, cp.z, 42], [cp.x + 4, cp.y - 1.6, cp.z + 6.5, cp.x, cp.y - .4, cp.z, 40], L.k); }, [[0, 'servo', .8], [.4, 'beep', .5]]);
// 18 «Standortdaten,»: vista cenital de la calle de noche: un anillo rojo de radar late alrededor de Greta
shot(20.42, 'Z', null, L => { strasse(L, 'night'); pose(greta, 0, 0, 0, 0, L, { headY: Math.sin(L.T * 3) * .5 }, 'worried'); RING.visible = true; RING.material.color.setHex(0xff2a3a); RING.position.set(0, .5, 0); RING.rotation.x = PI / 2; const q = (L.lt * 1.4) % 1; RING.scale.setScalar(2 + q * 16); RING.material.opacity = .9 * (1 - q);
  cm([0, 70, 6, 0, 0, 0, 44], [0, 58, 5, 0, 0, 0, 42], L.k); badge('red', 'STANDORT', W / 2, H * .16, (L.lt - .05) * 4, 1, .8); }, [[0, 'radar_ping', .8]]);
// 19 «soziale Netzwerke –»: pantalla gigante en la calle con publicaciones «#LETZTEFRAU»; hombres mirándola
shot(21.26, 'W', null, L => { strasse(L, 'night'); show(BIG, 6, 20, -16, 0); BIG.userData.scr.userData.draw('soc' + Math.floor(L.lt * 4), (c, w, h) => { c.fillStyle = '#0e1222'; c.fillRect(0, 0, w, h); const r = RNG(Math.floor(L.lt * 4) + 3);
    for (let i = 0; i < 6; i++) { const x = 20 + (i % 3) * 260, y = 20 + Math.floor(i / 3) * 210; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x, y, 240, 190, 16); c.fill(); c.fillStyle = ['#ff6a9a', '#3a8aff', '#ffb030'][i % 3]; c.beginPath(); c.arc(x + 34, y + 34, 20, 0, 7); c.fill(); c.fillStyle = '#111'; c.font = `700 28px ${FONT}`; c.textAlign = 'left'; c.fillText('#LETZTEFRAU', x + 64, y + 44); c.fillStyle = '#d8202a'; c.font = `700 24px ${FONT}`; c.fillText('♥ ' + (Math.floor(r() * 900) + 100) + 'K', x + 20, y + 160); c.fillStyle = '#ccc'; c.fillRect(x + 20, y + 70, 200, 60); } });
  hombres(L, 8, -6, 18, 2, 8, 11, 'look', V(6, 22, -16), { expr: 'shock', mouth: 'o' }); cm([6, 7, 11.5, 6, 15, -16, 52], [6, 7.5, 10, 6, 15, -16, 50], L.k); }, [[0, 'notif', .7], [.3, 'notif', .6], [.6, 'notif', .5]]);
// 20 «das alles ist ab jetzt ein einziges,»: plano aéreo nocturno de la ciudad; una red roja se teje
shot(22.37, 'F', null, L => { strasse(L, 'night'); cm([120, 120, 0, 0, 0, 0, 46], [100, 110, 0, 0, 0, 0, 44], L.k); netFX(L.k); }, [[0, 'digital_hum', .7]]);
// 21 «riesiges Jagdnetz.»: la red se cierra sobre una figura diminuta (Greta) en la calle; zoom lento cenital
shot(24.11, 'Z', 'slow', L => { strasse(L, 'night'); pose(greta, 0, 0, 0, .3, L, { aLx: .3, aRx: .3, headY: Math.sin(L.T * 3) * .5 }, 'worried'); cm([0, 80, 4, 0, 0, 0, 44], [0, 40, 3, 0, 0, 0, 42], L.k); netFX(1, W / 2, H * .42); badge('red', 'JAGDNETZ', W / 2, H * .15, (L.lt - .3) * 4); }, [[0, 'net_tighten', .7]]);
