// ---------- a: ayudas, atrezo de koenigin, gancho y casa (0 – 30,13 s) ----------
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function run(ch, L, x, z, ry, sp = 9, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 13 + i)) * .35, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...runP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); cara(ch, L.T + i, { expr: o.expr || 'shock', mouth: o.mouth || 'o' }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, 0, [[0, typeof p === 'string' ? p : { headY: Math.sin(L.T * .9 + ch.seed) * .12, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); FACES.push(ch); return ch; }
const WAVE = (T, i = 0) => ({ aRx: 2.7, aRz: .35 + Math.sin(T * 12 + i) * .35, aRe: .5, aLx: .2, headY: 0 });
const SHOUT = { aRx: 1.2, aRz: .5, aRe: 1.9, aLx: 1.2, aLz: .5, aLe: 1.9, lean: -.08, headX: -.18 };
const LAUGH = (T) => ({ lean: -.12 + Math.sin(T * 14) * .04, aLx: .9, aLz: .3, aLe: 1.6, aRx: 1.5, aRz: -.1, aRe: .1, headX: -.2 + Math.sin(T * 14) * .05 });
const POINT = { aRx: 1.6, aRz: .05, aRe: .1, aLx: .3 };
const FIST = T => ({ aRx: 2.9, aRz: .1, aRe: .2 + Math.abs(Math.sin(T * 9)) * .5, aLx: .3, lean: -.06 });
const BELLY = { aLx: .7, aRx: .7, aLz: -.35, aRz: -.35, aLe: 1.3, aRe: 1.3 };
const top = (t, k, kind = 'big', y = .13, sc = 1) => badge(kind, t, W / 2, H * y, k, 1, sc);
const castSh = g => { g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g; };
// la barriga se bambolea (patadas de los trillizos / al correr)
const wob = (ch, T, a = .05, f = 9) => { if (!ch.belly) return; const k = Math.sin(T * f); ch.belly.scale.set(1 + k * a, 1 - k * a * .8, 1 + k * a * .6); };
// alcance: busca la pose del brazo que lleva la mano a tgt (V) y devuelve la distancia que falta
function reach(ch, tgt, base = {}, side = 'R', e = .3) { const hand = side === 'R' ? ch.aR.hand : ch.aL.hand; let best = null;
  for (let ax = 0; ax <= 3.01; ax += .1) for (let az = -1; az <= 1.01; az += .1) { const p = { ...base, [`a${side}x`]: ax, [`a${side}z`]: az, [`a${side}e`]: e }; applyPose(ch, p); ch.root.updateMatrixWorld(true); const d = hand.getWorldPosition(V(0, 0, 0)).distanceTo(tgt); if (!best || d < best.d) best = { d, p }; }
  applyPose(ch, best.p); return best; }
const handW = (ch, side = 'R') => { ch.root.updateMatrixWorld(true); return (side === 'R' ? ch.aR.hand : ch.aL.hand).getWorldPosition(V(0, 0, 0)); };
// billetes que caen girando
const NOTET = [['#d8506a', '#f4b8c4', '10'], ['#4a7ad8', '#b8d0f4', '20'], ['#e8902a', '#f8d4a8', '50'], ['#2a9a5a', '#b8e8c8', '100']].map(([a, b, v]) => canvasTex(256, 128, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, b); g.addColorStop(.5, '#fbf6ea'); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = a; c.fillRect(0, 0, w, 14); c.fillRect(0, h - 14, w, 14); c.globalAlpha = .35; c.beginPath(); c.arc(w * .68, h / 2, 34, 0, 7); c.fill(); c.globalAlpha = 1;
  c.strokeStyle = a; c.lineWidth = 4; c.strokeRect(6, 6, w - 12, h - 12); c.fillStyle = a; c.font = `700 54px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(v, 18, h / 2 + 2); c.font = `700 30px ${FONT}`; c.fillText('€', 26 + v.length * 30, h / 2 - 14);
  c.textAlign = 'right'; c.font = `700 26px ${FONT}`; c.fillText('EURO', w - 18, h - 30); }));
const NOTES = Array.from({ length: 40 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .75), new THREE.MeshStandardMaterial({ map: NOTET[i % 4], side: THREE.DoubleSide, roughness: .8 })); m.castShadow = true; m.userData.noOutline = true; return P_(m); });
function notesRain(c, T0, T, n = 24, o = {}) { const t = T - T0; if (t < 0) return; const r0 = RNG(o.seed ?? 11), h = o.h ?? 9, sp = o.spread ?? 5;
  NOTES.forEach((m, i) => { if (i >= n) return; const r = () => r0(); const x0 = (r() - .5) * sp * 2, z0 = (r() - .5) * sp * 1.4, d = r() * .5, v = 2.2 + r() * 1.4; const tt = t - d; if (tt < 0) return;
    const y = Math.max(.05 + (o.y0 ?? 0), c.y + h - tt * v); m.visible = true; m.position.set(c.x + x0 + Math.sin(tt * 3 + i) * .8, y, c.z + z0 + Math.cos(tt * 2.6 + i) * .5);
    if (y <= .05 + (o.y0 ?? 0)) m.rotation.set(-PI / 2, 0, i); else m.rotation.set(Math.sin(tt * 4 + i) * 1.1 - .4, tt * 2.5 + i, Math.cos(tt * 3.4 + i) * .7); }); }
// billetes lanzados hacia arriba desde las manos (salen, giran y caen)
function notesThrow(c, T0, T, n = 20, o = {}) { const t = T - T0; if (t < 0) return; const g = 9;
  NOTES.forEach((m, i) => { if (i >= n) return; const r = RNG(i * 7 + (o.seed ?? 3)); const a = r() * PI * 2, sp = 1.5 + r() * 2.5, vy = 7 + r() * 4, d = r() * .25, tt = t - d; if (tt < 0) return;
    const drag = 1 - Math.exp(-tt * 1.6); const y = Math.max(.05, c.y + vy * drag / 1.6 - .5 * 2.4 * tt * tt); m.visible = true; m.position.set(c.x + Math.cos(a) * sp * drag, y, c.z + Math.sin(a) * sp * drag * .6); m.rotation.set(tt * 5 + i, tt * 3, tt * 4); }); }
// globo terráqueo (en la mano de la estatua)
const GLOBET = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#2a7ad8'; c.fillRect(0, 0, w, h); c.fillStyle = '#4ab84a'; const r = RNG(9); for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(r() * w, 20 + r() * 88, 14 + r() * 26, 10 + r() * 20, r() * 3, 0, 7); c.fill(); } c.fillStyle = '#f4f4f4'; c.fillRect(0, 0, w, 8); c.fillRect(0, h - 8, w, 8); });
const GLOBE = P_(sphere(1, new THREE.MeshStandardMaterial({ map: GLOBET, roughness: .4, metalness: .1 }), scene, 0, 0, 0, 32, 20));
// atrezo fijo de esta pieza
const ATRIL = P_(atril(scene)); const BANNER = P_(new THREE.Group()); { const b = banner('PRÄSIDENTIN', 22, 4); b.position.y = 0; BANNER.add(b); BANNER.userData.b = b; for (const s of [-1, 1]) cyl(.2, .2, 12, mat(0xe8b830, { metalness: .8, roughness: .2 }), 8, BANNER, s * 11.4, -4, -.1); }
const BANNER2 = P_(new THREE.Group()); { const b = banner('ELIAS FÜR PRÄSIDENT', 26, 4, '#7a1a3a'); BANNER2.add(b); for (const s of [-1, 1]) cyl(.2, .2, 12, mat(0xe8b830, { metalness: .8, roughness: .2 }), 8, BANNER2, s * 13.4, -4, -.1); }
const POLCAR = P_(new THREE.Group()); polizei(POLCAR); castSh(POLCAR);
const GOLDCAR = P_(new THREE.Group()); sportsCar(GOLDCAR); castSh(GOLDCAR);
const PORSCHE = P_(new THREE.Group()); sportsCar(PORSCHE); castSh(PORSCHE); PORSCHE.traverse(m => { if (m.isMesh && m.material.color && m.material.color.getHex() === 0xffc400) { m.material = m.material.clone(); m.material.color.setHex(0xc8ccd4); m.material.metalness = .8; m.material.roughness = .2; } });
{ const pl = textPlane(2.6, .6, 260, 60, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a1a1a'; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4); c.fillStyle = '#1a3aa8'; c.fillRect(2, 2, 26, h - 4); c.fillStyle = '#1a1a1a'; c.font = `700 40px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('KS-MAMA 1', w / 2 + 12, h / 2 + 2); }); pl.position.set(0, 1.3, -5.56); pl.rotation.y = PI; PORSCHE.add(pl); }
const PRAMS = [0x2a6ad8, 0xff6a9a, 0x2ab86a].map(c => P_(kinderwagen2(scene, c)));
const PAN = P_(pfanne(scene)); const MOP = P_(mopp(scene)); const TMX = P_(thermomix(scene, 1)); const ECHO = P_(ultraschall(scene, .9));
const KOFFER = P_(new THREE.Group()); box(1.8, 1.3, .5, mat(0x3a2414, { roughness: .4 }), .12, KOFFER, 0, -.9, 0); box(.7, .2, .2, mat(0xd9a531, { metalness: .8 }), .05, KOFFER, 0, -.15, 0);
const SPOON = P_(new THREE.Group()); cyl(.06, .06, 1.4, mat(0xd8dce4, { metalness: .9, roughness: .2 }), 6, SPOON, 0, .6, 0); sphere(.22, mat(0xd8dce4, { metalness: .9, roughness: .2 }), SPOON, 0, 1.35, 0, 10, 8);
const WHISTLE = P_(new THREE.Group()); box(.4, .25, .25, mat(0xd8dce4, { metalness: .9, roughness: .2 }), .08, WHISTLE, 0, 0, 0);
// frühstück: platos que aparecen
const FOOD = Array.from({ length: 7 }, (_, i) => { const g = P_(new THREE.Group()); cyl(1.2, 1.1, .12, mat(0xffffff, { roughness: .25 }), 22, g, 0, .06, 0);
  if (i === 0) { for (let k = 0; k < 5; k++) cyl(.85, .85, .2, mat(k % 2 ? 0xe8a850 : 0xc87a30, { roughness: .6 }), 18, g, 0, .25 + k * .2, 0); cyl(.5, .5, .1, mat(0xd8202a), 14, g, 0, 1.3, 0); }
  else if (i === 1) { for (const x of [-.4, .45]) { cyl(.5, .5, .08, mat(0xfafaf4), 16, g, x, .16, 0); sphere(.24, mat(0xffb820), g, x, .22, 0, 10, 8).scale.y = .5; } }
  else if (i === 2) { cyl(.4, .35, 1.3, mat(0xffa820, { roughness: .1, transparent: true, opacity: .9 }), 14, g, 0, .7, 0); }
  else if (i === 3) { for (let k = 0; k < 4; k++) { const c = box(.7, .45, .5, mat(0xe8b870, { roughness: .8 }), .15, g, (k % 2 - .5) * .8, .35, (k > 1 ? .3 : -.3)); } }
  else if (i === 4) { cyl(.45, .4, 1.1, mat(0xf8f8f4, { roughness: .2 }), 14, g, 0, .6, 0); }
  else if (i === 5) { for (let k = 0; k < 6; k++) sphere(.28, mat([0xd8202a, 0xffd23f, 0x6ab84a][k % 3], { roughness: .4 }), g, Math.cos(k) * .5, .35, Math.sin(k) * .5, 10, 8); }
  else { box(1.2, .8, .9, mat(0xf4d080, { roughness: .7 }), .3, g, 0, .5, 0); } return castSh(g); });
// tele del aula/cocina: pantalla dinámica
RS.push(() => { KU.CH.forEach(c => c.visible = true); KU.T.visible = true; KU.LMP.visible = true; });
const closeK = () => { KU.T.visible = false; KU.LMP.visible = false; KU.CH.forEach((c, i) => c.visible = i === 2); };
const noTable = () => { KU.T.visible = false; KU.CH.forEach(c => c.visible = false); };
const KX0 = KUX;   // atajo

// =============================== GANCHO ===============================
// 1 «In dieser Stadt»: la plaza de Kronstadt con la reina dorada gigante en el centro. La Präsidentin camina hacia nosotros,
// dos padres con barriga de embarazo y delantal le hacen una reverencia a cada lado; el pueblo alrededor. Golpe de zoom + acercamiento.
shot(0, 'C', 'hook', L => { stadt(L, 'day', 'koenigin'); put(QSTAT, 0, 8.6, 14, 0); actuar(QSTAT, 0, [[0, { aRx: 2.9, aRz: .15, aRe: .1, aLx: .3, aLz: .1 }]], { T: 0 });
  show(GLOBE, 0, 0, 0, L.T * .8, 3.2); GLOBE.position.copy(handW(QSTAT)).add(V(0, 2.8, 0));
  walk(praes, L, 0, 27, 0, 2.6, 0, { expr: 'smug', mouth: 'smile', pose: { aLx: .2 } }); FACES.push(praes);
  const bow = clamp(L.lt / .35); [[VAETER[0], -4.4, 31.5, .5], [VAETER[1], 4.4, 31.5, -.5]].forEach(([c, x, z, ry], i) => { pose(c, x, 0, z, ry, L, { lean: .55 * bow, headX: .4 * bow, aLx: .3, aRx: .3, crouch: .05 }, 'happy', { mouth: 'smile' }); wob(c, L.T + i); });
  crowdBox(L, -26, 26, 20, 28, 8, 3, { mode: i => ['cheer', 'clap', 'wave'][i % 3], face: V(0, 3, 50), list: [...DAMEN, ...EXS] }); crowdBox(L, -30, 30, -8, 6, 6, 4, { mode: 'walk', list: EXS.slice(6) });
  cm([0, 5.6, 60, 0, 11, 20, 54], [0, 5.4, 56, 0, 11, 20, 54], L.k, easeOut); SHC = V(0, 0, 28); },
  [[.02, 'zoom_fast', .7], [.05, 'bell_big', .5], [.1, 'crowd_run', .3], [.3, 'cloth', .5], [.4, 'cheer', .4]]);
// 2 «regieren Frauen die Welt»: la estatua dorada gira el globo en su mano; contrapicado girando alrededor; las mujeres aplauden abajo
shot(.84, 'W', null, L => { stadt(L, 'day', 'koenigin'); put(QSTAT, 0, 8.6, 14, 0); actuar(QSTAT, 0, [[0, { aRx: 2.9, aRz: .15, aRe: .1, aLx: .3, aLz: .1 }]], { T: 0 });
  show(GLOBE, 0, 0, 0, L.T * 3, 3.2); GLOBE.position.copy(handW(QSTAT)).add(V(0, 2.8, 0));
  crowdAt(L, 0, 14, 10, 9, 13, 5, { mode: i => i % 2 ? 'cheer' : 'clap', list: [...DAMEN, ...MAED], full: false, gap: .9 });
  orb(L.k, V(0, 21, 14), null, [52, .3, .12, 50], [46, -.2, .2, 50]); SHC = V(0, 0, 14); confetti(V(0, 0, 18), L.t0 + .3, L.T, 40, 18); },
  [[.1, 'choir', .5], [.2, 'sparkle', .6], [.5, 'cheer', .5], [.9, 'confetti', .5]]);
// 3 «Frauen sind Präsidentinnen»: la Präsidentin en el atril delante del palacio, golpea el atril con el puño; banner PRÄSIDENTIN; confeti y aplausos
shot(2.44, 'Z', 'punch', L => { stadt(L, 'day', 'praes'); show(ATRIL, 0, 0, -30);
  const hit = L.lt > .55 && L.lt < .75; pose(praes, 0, 0, -32.4, 0, L, hit ? { aRx: 1.3, aRe: .3, aLx: .9, aLe: .9, lean: .12 } : FIST(L.T), 'determined', { mouth: kitLips(L.T, spoken(L.t0 - 2, L.t0)) || 'open_smile' });
  crowdBox(L, -16, -6, -24, -16, 4, 6, { mode: i => i % 2 ? 'cheer' : 'clap', face: V(0, 3, -30), list: DAMEN }); crowdBox(L, 6, 16, -24, -16, 4, 7, { mode: i => i % 2 ? 'clap' : 'cheer', face: V(0, 3, -30), list: MAED });
  cm([0, 8.4, -17, 0, 6.4, -32, 42], [0, 8.2, -19.5, 0, 6.4, -32, 42], L.k); SHC = V(0, 0, -28); confetti(V(0, 0, -26), L.t0, L.T, 50, 16); },
  [[.05, 'applause', .5], [.62, 'table_bang', .8], [.7, 'cheer', .5], [.3, 'party_horn', .4]]);
// 4 «Polizistinnen»: dos policías delante del coche patrulla: una toca el silbato y para el tráfico con la mano, la otra saluda
shot(3.96, 'S', null, L => { stadt(L); show(POLCAR, 0, 0, 52, .5);
  pose(pol1, -2.2, 0, 60, .25, L, { aRx: 2.8, aRz: .15, aRe: .1, aLx: 1.3, aLe: 1.7, aLz: -.3 }, 'determined', { mouth: 'o' }); attach(WHISTLE, pol1.head, [0, .3, .82], [0, 0, 0], 1);
  pose(pol2, 2.4, 0, 60, -.25, L, { aRx: 2.4, aRz: -.6, aRe: 2.4, aLx: .2 }, 'smug', { mouth: 'smile' });
  crowdBox(L, -20, 20, 30, 40, 5, 8, { mode: 'walk', list: EXS.slice(2) }); cm([-3, 5.2, 76, 0, 4.4, 58, 46], [2, 4.8, 73, 0, 4.4, 58, 46], L.k); SHC = V(0, 0, 58); },
  [[.05, 'whistle', .7], [.2, 'siren', .25], [.5, 'click_set', .4]]);
// 5 «und Milliardärinnen»: la millonaria con vestido dorado delante de su deportivo dorado lanza billetes al aire; lluvia de billetes y monedas; caja registradora
shot(4.84, 'F', null, L => { stadt(L, 'day', 'koenigin'); show(GOLDCAR, 5.5, 0, 38, -.6);
  const t = L.lt; pose(milli, -1.2, 0, 44, .15, L, t < .15 ? { aLx: 1.2, aRx: 1.2, aLe: 1, aRe: 1 } : { aLx: 2.9, aRx: 2.9, aLz: .4, aRz: .4, aLe: .2, aRe: .2, headX: -.15 }, 'joy', { mouth: 'open_smile' });
  notesThrow(V(-1.2, 7, 44.5), L.t0 + .15, L.T, 30, { seed: 5 }); coinBurst(V(-1.2, 6.5, 44.5), L.t0 + .2, L.T, 12, 0, { vy: 12, spread: 5 });
  cm([0, 4.2, 59, -.6, 5.2, 42, 46], [.6, 3.8, 56, -.6, 5.4, 42, 46], L.k); SHC = V(0, 0, 42); top('€€€', (t - .1) * 4, 'gold', .14, 1.2); },
  [[.12, 'cash_reg', .9], [.18, 'money_rain', .7], [.25, 'coins', .6], [.6, 'laugh_old', .3]]);
// 6 «Männer bleiben zu Hause»: en la puerta de casa, el padre (barriga y delantal, bebé en brazos) dice adiós; ella se va con el maletín
shot(5.83, 'R', null, L => { strasseS(L); const v = VAETER[2], X = STX;
  pose(v, X - 22.6, 2.4, 0, PI / 2 - .25, L, { ...WAVE(L.T), aLx: 1.2, aLe: 1.6, aLz: -.2 }, 'happy', { mouth: 'open_smile' }); wob(v, L.T); const b = BABIES[0], ry = v.root.rotation.y; pose(b, 0, 0, 0, 0, L, { aLx: 2.6, aRx: 2.6 }, 'joy', { mouth: 'open_smile' }); b.root.position.set(v.root.position.x + Math.sin(ry) * 1.6 + Math.cos(ry) * .9, 2.4 + 3.0, v.root.position.z + Math.cos(ry) * 1.6 - Math.sin(ry) * .9); b.root.rotation.y = ry;
  walk(DAMEN[1], L, X - 15, 1.5, PI * .92, 2.4, 1, { expr: 'happy', mouth: 'smile', pose: { aRx: .15 } }); attach(KOFFER, DAMEN[1].aR.hand, [0, -.25, .1], [0, 0, 0], 1); FACES.push(DAMEN[1]);
  cm([X - 9.5, 7.4, 9.5, X - 21.4, 6.2, .6, 46], [X - 10.5, 7.2, 8.5, X - 21.4, 6.2, .6, 46], L.k); SHC = V(X - 20, 0, 0); },
  [[.05, 'door_open', .6], [.2, 'steps', .4], [.4, 'baby_gasp', .4], [.7, 'birds', .3]]);
// 7 «kochen»: el padre da la vuelta a la tortita en la sartén (sube girando y cae)
shot(7.02, 'C', 'punch', L => { kuecheS(L); const v = VAETER[3], X = KX0 - 12.6, t = L.lt;
  pose(v, X, 0, -6, PI / 2, L, { aRx: 1.25 + (t > .1 && t < .25 ? .35 : 0), aRe: .5, aLx: .4, headX: -.1 - (t > .15 ? .25 : 0) }, 'happy', { mouth: 'open_smile' }); wob(v, L.T);
  show(PAN, X + 2.4, 6.3, -6, PI / 2); const pc = PAN.userData.pc; const u = clamp((t - .12) / .36); pc.position.y = .2 + 4 * 2.6 * u * (1 - u); pc.rotation.z = u * PI * 2;
  cm([KX0 - .5, 10.4, -1.2, X + 1.6, 7.6, -6, 46], [KX0 - 1.5, 10.2, -1.8, X + 1.6, 7.6, -6, 46], L.k); },
  [[.02, 'pan_sizzle', .7], [.14, 'whoosh_up', .5], [.46, 'plate_slide', .4]]);
// 8 «putzen»: el padre friega el suelo con la fregona, deja el suelo brillando (destellos)
shot(7.52, 'W', null, L => { kuecheS(L); noTable(); const v = VAETER[1], sw = Math.sin(L.T * 9);
  pose(v, KX0 + 2 + sw * .5, 0, 5, .85 + sw * .1, L, { aRx: .9 + sw * .3, aLx: .9 - sw * .3, aRe: .8, aLe: .8, aRz: -.3, aLz: -.3, lean: .2 }, 'happy', { mouth: 'smile' }); wob(v, L.T);
  show(MOP, 0, 0, 0, 0); MOP.position.copy(handW(v)).add(V(0, -5.4, .6)); MOP.rotation.set(.25, 0, sw * .3);
  for (let i = 0; i < 4; i++) badge3('q', '✦', V(KX0 + 3 + (i - 1.5) * 2.2, .6, 7 + (i % 2)), (L.lt - i * .1) * 4, .35);
  cm([KX0 + 12, 9, 12.5, KX0 + 2.6, 4.4, 5, 48], [KX0 + 11, 8.8, 13, KX0 + 2.6, 4.4, 5, 48], L.k); },
  [[.02, 'water_slosh', .5], [.2, 'brush', .6], [.4, 'sparkle', .6]]);
// 9 «und ziehen die Kinder groß»: en la plaza, tres padres con cochecitos; el del centro lanza a su bebé al aire y lo recoge; los bebés ríen
shot(8.02, 'Z', null, L => { stadt(L); const t = L.lt;
  [[VAETER[0], -7, 44, .3, 0], [VAETER[2], 7, 44, -.3, 2]].forEach(([v, x, z, ry, pi]) => { walk(v, L, x, z, ry + PI * 0, 1.2, pi, { expr: 'happy', mouth: 'smile', pose: { aLx: 1.2, aRx: 1.2, aLe: .5, aRe: .5 } }); FACES.push(v); wob(v, L.T + pi);
    const pr = PRAMS[pi]; show(pr, 0, 0, 0, ry - PI / 2); pr.position.copy(v.root.position).add(V(Math.sin(ry) * 4.2, 0, Math.cos(ry) * 4.2)); });
  const v = VAETER[3]; const up = clamp((t - .15) / .7), yb = 4 * 3 * up * (1 - up); pose(v, 0, 0, 48, 0, L, { aLx: 2.6 - (up > 0 && up < 1 ? .3 : 0), aRx: 2.6 - (up > 0 && up < 1 ? .3 : 0), aLz: .1, aRz: .1, aLe: .3, aRe: .3, headX: -.25 }, 'joy', { mouth: 'open_smile' }); wob(v, L.T);
  const b = BABIES[1]; pose(b, 0, 0, 0, 0, L, { aLx: 2.8, aRx: 2.8, aLz: .5, aRz: .5, lLx: .4, rLx: -.4 }, 'joy', { mouth: 'open_smile', eyes: 'happy' }); b.root.position.set(0, 7.4 + yb, 48.6); b.root.rotation.x = Math.sin(up * PI) * .4;
  crowdBox(L, -24, 24, 22, 30, 6, 9, { mode: 'walk', list: EXS }); cm([0, 4.6, 66, 0, 7.4, 46, 50], [0, 4.4, 64, 0, 7.4, 46, 50], L.k); SHC = V(0, 0, 46); },
  [[.05, 'wheels', .4], [.16, 'whoosh_up', .5], [.3, 'kids_laugh', .5], [.85, 'hug', .4]]);
// 10 «Und ja: Hier werden»: los cuatro padres embarazados caminan hacia la cámara, orgullosos, acariciándose la barriga
shot(9.2, 'I', null, L => { stadt(L, 'day', 'koenigin'); VAETER.slice(0, 3).forEach((v, i) => { walk(v, L, (i - 1) * 3.6, 36 + (i === 1 ? 1.2 : 0), 0, 2.2, i, { expr: 'happy', mouth: 'smile', pose: { ...BELLY, aRx: .7 + Math.sin(L.T * 6 + i) * .15 } }); FACES.push(v); wob(v, L.T + i, .04); });
  crowdBox(L, -26, 26, 8, 18, 6, 11, { mode: 'look', list: DAMEN, expr: 'happy' }); cm([0, 5.6, 58, 0, 4.8, 37, 50], [0, 5.4, 55, 0, 4.8, 37, 50], L.k, easeOut); SHC = V(0, 0, 38); },
  [[.05, 'steps', .5], [.4, 'hmm', .3], [.8, 'heartbeat', .4]]);
// 11 «Männer schwanger»: primer plano de un padre que se acaricia la barriga; la barriga da una patada (bote) y le salen corazones
shot(10.36, 'C', 'punch', L => { stadt(L); const v = VAETER[0]; pose(v, 0, 0, 40, 0, L, { ...BELLY, aRx: .6 + Math.sin(L.T * 5) * .12, headX: .15 }, 'joy', { mouth: 'open_smile', eyes: 'happy' });
  const kick = Math.max(0, Math.sin((L.lt - .35) * 14)) * (L.lt > .35 && L.lt < .6 ? 1 : 0); v.belly.scale.set(1 + kick * .1, 1 + kick * .06, 1 + kick * .16);
  for (let i = 0; i < 3; i++) badge3('heart', '', hp(v).add(V((i - 1) * 1.6, 2 + i * .5, 0)), (L.lt - .3 - i * .12) * 4, .45);
  onBody(v, 11, 0, .05, 40, L.k, 9.5, null, 2.8); SHC = V(0, 0, 40); },
  [[.05, 'heartbeat', .6], [.38, 'boing_metal', .5], [.5, 'aah', .4]]);
// 12 «Nicht Frauen»: una mujer con su helado se ríe y niega con el dedo, se da palmaditas en la tripa plana
shot(11.22, 'S', null, L => { stadt(L); const d = DAMEN[3], t = L.lt;
  pose(d, 0, 0, 42, 0, L, { aRx: 1.9, aRz: -.25, aRe: 1.5 + Math.sin(L.T * 16) * .2, aLx: .6, aLz: -.3, aLe: 1.2, headY: Math.sin(L.T * 10) * .25 }, 'happy', { mouth: 'grin' });
  crowdBox(L, -18, 18, 20, 30, 5, 12, { mode: 'walk', list: EXS.slice(3) }); onBody(d, 12, .15, .06, 42, L.k, 10.5, -.1, 3); SHC = V(0, 0, 42); },
  [[.05, 'laugh_old', .3], [.3, 'tick', .5], [.5, 'tick', .5]]);
// 13 «Mein Vater war sogar schwanger»: Papa en la cocina con una barriga enorme, las dos manos encima; la barriga se mueve; acercamiento lento
shot(12.04, 'W', 'slow', L => { kuecheS(L); noTable(); pose(papa, KX0, 0, 4, 0, L, { ...BELLY, aRx: .62 + Math.sin(L.T * 4) * .1 }, 'happy', { mouth: 'smile' }); wob(papa, L.T, .05, 6);
  onBody(papa, 14, .2, .08, 44, L.k, 11, .05, 3); },
  [[.1, 'heartbeat', .5]]);
// 14 «Mit Drillingen»: el monitor de la ecografía: tres bebés; Papa al lado señala con la boca abierta; «3»
shot(13.36, 'F', 'punch', L => { kuecheS(L); noTable(); show(ECHO, KX0 + 2.0, 0, -1.8, -.2, .72); pose(papa, KX0 - 1.9, 0, -1, .35, L, { aRx: 1.5, aRz: -.4, aRe: .1, aLx: .7, aLz: -.3, aLe: 1.3 }, 'shock', { mouth: 'open_smile' }); wob(papa, L.T, .06, 12);
  for (let i = 0; i < 3; i++) badge3('gold', String(i + 1), V(KX0 + 2.0 + (i - 1) * 1.2, 9.6, -1.4), (L.lt - .1 - i * .15) * 5, .6);
  cm([KX0, 7, 13.4, KX0, 5.4, -1.2, 50], [KX0, 7, 12.6, KX0, 5.4, -1.2, 50], L.k); },
  [[.1, 'pling', .6], [.25, 'pling', .6], [.4, 'pling', .7], [.5, 'baby_gasp', .4]]);
// convertible: el Porsche sin techo ni cristal (para ver a Mama al volante)
PORSCHE.traverse(m => { if (m.isMesh && Math.abs(m.position.z + .8) < .05 && m.position.y > 2.5) m.visible = false; });
// a la mesa: yo me siento al fondo (z = -5.6, de cara a la cámara); Papa de pie a mi lado
const ICHSIT = (L, pz = {}, ry = 0) => { sit(ich, KX0 - 3.4, 2.9, -5.6, ry, L, pz); FACES.push(ich); };
const FOODON = (n = 6) => FOOD.forEach((f, i) => { if (i < n) show(f, KX0 + [.4, -1.2, 2.6, 4.4, 5.6, -5.8][i], 4.75, [-1.2, 2.2, 1.2, -1.6, 1.8, 2.4][i], 0, 1.1); });
// 15 «Jeden Morgen fuhr meine Mutter»: en la puerta de casa, Mama (traje burdeos, maletín) le da un beso a Papa y se va escalones abajo; los dos de tres cuartos
shot(14.18, 'G', null, L => { strasseS(L, 'dawn'); const X = STX, t = L.lt;
  pose(papa, X - 22.6, 2.4, -1.5, PI / 2 - .75, L, t < .5 ? { aLx: .9, aRx: .9, aLe: 1.2, aRe: 1.2, aLz: -.2, aRz: -.2, lean: .1 } : WAVE(L.T), 'happy', { mouth: t < .5 ? 'o' : 'open_smile', eyes: t < .5 ? 'closed' : undefined }); wob(papa, L.T);
  const k = clamp((t - .5) / .5); put(mama, X - 20.4 + k * 2.2, 2.4 - k * 1.6, 1.3 + k * 1.4, t < .5 ? PI / 2 + .75 : PI / 2 - .1); 
  actuar(mama, 0, [[0, t < .5 ? { lean: .22, headX: .1, aRx: .2 } : { ...walkP(L.T, 3), aRx: .2 }]], { T: L.T }); cara(mama, L.T, { expr: 'happy', mouth: t < .5 ? 'o' : 'smile', eyes: t < .5 ? 'closed' : undefined }); FACES.push(mama);
  attach(KOFFER, mama.aR.hand, [0, -.25, .1], [0, 0, 0], 1); if (t > .2 && t < .6) badge3('heart', '', V(X - 21.4, 9, 0), (t - .2) * 5, .5);
  cm([X - 7.5, 6.8, .4, X - 21.2, 5.6, .2, 44], [X - 8.5, 6.6, .6, X - 21.2, 5.6, .2, 44], L.k); SHC = V(X - 20, 0, 0); },
  [[.25, 'hug', .5], [.55, 'steps', .5], [.8, 'birds', .3]]);
// 16 «mit ihrem Porsche ins Büro»: el Porsche plateado descapotable arranca y pasa; Mama al volante saluda; polvo
shot(15.28, 'W', null, L => { strasseS(L, 'dawn'); const X = STX, t = L.lt, z = -6 + 26 * t * t; show(PORSCHE, X + 4, 0, z, 0);
  sit(mama, X + 4 - 1.1, 1.9, z - .4, 0, L, { aRx: 1.1, aRe: 1, aLx: 2.6, aLz: .3 + Math.sin(L.T * 12) * .3, aLe: .4 }); cara(mama, L.T, { expr: 'joy', mouth: 'open_smile' }); FACES.push(mama);
  dust(V(X + 4, 0, z - 6), L.t0, L.T, 10, 1); cm([X - 8, 5.2, 16, X + 3, 3.2, z, 46], [X - 8.5, 5, 17, X + 3, 3.2, z, 46], L.k); SHC = V(X + 4, 0, z); },
  [[.02, 'ignite', .6], [.15, 'car', .8], [.6, 'car_pass', .6]]);
// 17 «während Papa mit dem Thermomix»: Papa (tres cuartos) pulsa el botón de la Thermomix; la pantalla pasa a START; la máquina vibra
shot(16.63, 'I', null, L => { kuecheS(L); noTable(); const t = L.lt, TX = KX0 - 13.4; show(TMX, TX, 6.4, -2, PI / 2 + .3, 1.1);
  TMX.userData.scr.userData.draw((c, w, h) => { c.fillStyle = '#0a2a1a'; c.fillRect(0, 0, w, h); c.fillStyle = '#5aff9a'; c.font = `700 52px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t > .4 ? 'START' : '10:00', w / 2, h / 2 + 2); });
  TMX.position.y = 6.4 + (t > .45 ? Math.sin(L.T * 60) * .03 : 0); put(papa, KX0 - 11.4, 0, -3.8, .95); FACES.push(papa);
  const btn = TMX.localToWorld(V(.6, .66, 2.0)); if (t < .45) { reach(papa, btn.clone().add(V(0, .15, 0)), { aRx: .3, headX: .25, headY: .5, lean: .08 }, 'L', .4); } else actuar(papa, 0, [[0, { aLx: .3, aRx: 2.6, aRz: .3, aRe: .3 }]], { T: L.T });
  cara(papa, L.T, { expr: 'happy', mouth: t < .45 ? 'flat' : 'open_smile' }); wob(papa, L.T);
  cm([KX0 - 1.6, 8.4, 7.4, KX0 - 12, 6.4, -3, 50], [KX0 - 2.4, 8.2, 6.6, KX0 - 12, 6.4, -3, 50], L.k); },
  [[.4, 'button', .7], [.48, 'machine_hum', .6], [.6, 'power_on', .4]]);
// 18 «in zehn Minuten»: la pantalla de la Thermomix cuenta atrás a toda velocidad 10:00 → 0:00, vapor; «10 MIN»
shot(17.81, 'Z', 'punch', L => { kuecheS(L); const X = KX0 - 12.6, t = L.lt; show(TMX, X, 6.4, -4, PI / 2, 1.1); const s = Math.max(0, Math.round(600 * (1 - t)));
  TMX.userData.scr.userData.draw((c, w, h) => { c.fillStyle = '#0a2a1a'; c.fillRect(0, 0, w, h); c.fillStyle = '#5aff9a'; c.font = `700 56px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, w / 2, h / 2 + 2); });
  TMX.position.y = 6.4 + Math.sin(L.T * 60) * .04; for (let i = 0; i < 8; i++) { const d = DUST[i], k = (L.T * .9 + i / 8) % 1; d.visible = true; d.position.set(X + Math.sin(i * 2) * .5, 11.2 + k * 4, -4 + Math.cos(i * 3) * .5); d.scale.setScalar(.6 + k * 1.2); d.material.opacity = .45 * (1 - k); }
  cm([X + 7.4, 9.4, -2.2, X + .5, 8.4, -4, 40], [X + 6.2, 9.2, -2.6, X + .5, 8.4, -4, 40], L.k); top('10 MIN', (t - .05) * 4, 'cyan', .17, 1); },
  [[.02, 'counter_fast', .7], [.3, 'steam', .5], [.6, 'clock_tick', .5]]);
// 19 «Frühstück für uns alle zauberte»: la mesa se llena por arte de magia (tortitas, huevos, zumo, cruasanes, leche, fruta, bizcocho); Papa la presenta abriendo los brazos
shot(18.51, 'F', null, L => { kuecheS(L); KU.LMP.visible = false; KU.CH.slice(0, 2).forEach(c => c.visible = false); const t = L.lt;
  const SP = [[-4.4, -1.6], [-1.6, 1.6], [1.2, -1.8], [3.8, 1.4], [5.4, -1.2], [-5.2, 1.6], [0, -.2]];
  FOOD.forEach((f, i) => { const k = clamp((t - i * .14) * 6); if (k <= 0) return; show(f, KX0 + SP[i][0], 4.75, SP[i][1], 0, spring(k) * 1.2); if (k < 1) badge3('q', '✦', V(KX0 + SP[i][0], 6.5, SP[i][1]), k * 3, .4); });
  pose(papa, KX0 + .6, 0, -8.2, 0, L, { aLx: 1.5, aRx: 1.5, aLz: .7, aRz: .7, aLe: .2, aRe: .2 }, 'joy', { mouth: 'open_smile' }); wob(papa, L.T);
  cm([KX0, 13.4, 11.8, KX0, 5.4, -3, 48], [KX0, 13, 11.2, KX0, 5.4, -3, 48], L.k); },
  [[.02, 'magic_hit', .5], [.1, 'pop', .5], [.24, 'pop', .5], [.38, 'pop', .5], [.52, 'pop', .5], [.66, 'pop', .5], [.8, 'pop', .5], [.94, 'sparkle', .5]]);
// 20 «Eines Tages fragte ich ihn»: yo, sentado al fondo de la mesa, levanto la mano para preguntar; Papa a mi lado me sirve zumo
shot(20.11, 'S', null, L => { kuecheS(L); KU.LMP.visible = false; KU.CH.slice(0, 2).forEach(c => c.visible = false); FOODON(); ICHSIT(L, { aRx: 2.3, aRz: .1, aRe: .5, aLx: 1.3, aLe: 1.2 }, .25); cara(ich, L.T, { expr: 'confused', mouth: 'flat' });
  pose(papa, KX0 + .6, 0, -7.4, -.35, L, { aRx: 1.3, aRe: .9, aLx: .5, headY: .5 }, 'warm', { mouth: 'smile' }); wob(papa, L.T);
  cm([KX0 - 1.4, 10.6, 5.6, KX0 - 1.4, 6.2, -6.4, 46], [KX0 - 1.6, 10.4, 4.8, KX0 - 1.4, 6.2, -6.4, 46], L.k); },
  [[.1, 'chair_roll', .4], [.4, 'pour', .5], [.8, 'cloth', .4]]);
// 21 «„Papa, warum darf ein Mann eigentlich»: yo de frente hablando, con un «?» que salta
shot(21.46, 'C', 'punch', L => { kuecheS(L); closeK(); ICHSIT(L, { aRx: 1.4, aRz: -.1, aRe: 1.2 + Math.sin(L.T * 7) * .2, aLx: 1.1, aLe: 1.3 }, 0); talk(ich, L.T, L.t0, L.t1, 'confused');
  badge3('q', '?', hp(ich).add(V(1.6, 2.2, 0)), (L.lt - .2) * 4, .8); onFace(ich, 6.2, .1, .6, 40, L.k, 5.4); },
  [[.2, 'pop', .5], [.6, 'hmm', .3]]);
// 22 «nicht Präsident werden?»: yo de pie en la silla, la cuchara de micrófono, «doy un discurso»; Papa se lleva las manos a la cara
shot(23.05, 'W', null, L => { kuecheS(L); closeK();
  pose(ich, KX0 - 3.4, 2.9, -5.6, .15, L, { ...FIST(L.T), aLx: 1.6, aLe: 1.6, aLz: -.3 }, 'joy', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'open_smile' }); attach(SPOON, ich.aL.hand, [0, -.25, .2], [-.8, 0, 0], .9);
  pose(papa, KX0 - .2, 0, -5.4, -.5, L, { aLx: 2.3, aRx: 2.3, aLz: -.3, aRz: -.3, aLe: 2.2, aRe: 2.2, headX: .1 }, 'shock', { mouth: 'grimace' }); wob(papa, L.T, .07, 14);
  cm([KX0 - 1.8, 8.8, 8, KX0 - 1.8, 7.4, -5.6, 48], [KX0 - 2, 8.6, 7.2, KX0 - 1.8, 7.4, -5.6, 48], L.k); },
  [[.05, 'chair_roll', .5], [.2, 'cheer', .25], [.6, 'gasp', .5]]);
// 23 «Sofort hielt er mir den Mund zu»: Papa me tapa la boca con la mano (golpe de zoom); los dos de tres cuartos
shot(24.2, 'C', 'punch', L => { kuecheS(L); closeK(); ICHSIT(L, { aLx: .6, aRx: .6, lean: -.1 }, .35); cara(ich, L.T, { expr: 'shock', eyes: 'wide', mouth: 'flat' });
  put(papa, KX0 - 1.1, 0, -4.9, -1.3); const m = ich.head.localToWorld(V(0, .4, .9)); reach(papa, m, { lean: .12, aLx: .5, aLe: 1.1, headY: -.2 }, 'R', .2); const d = m.clone().sub(handW(papa)); d.y = 0; if (d.length() > 1.2) d.setLength(1.2); papa.root.position.add(d);
  cara(papa, L.T, { expr: 'worried', mouth: 'grimace' }); FACES.push(papa); wob(papa, L.T);
  cm([KX0 - .6, 7.6, 6.4, KX0 - 2.4, 5.8, -5.4, 44], [KX0 - .8, 7.4, 5.6, KX0 - 2.4, 5.8, -5.4, 44], L.k); },
  [[.02, 'slap', .7], [.1, 'gasp', .4]]);
// 24 «„Elias.»: Papa de cerca, serio, susurra mirando de reojo a la ventana
shot(25.48, 'R', null, L => { kuecheS(L); noTable(); pose(papa, KX0 - .5, 0, -2, -.2, L, { lean: .2, headX: .2, headY: Math.sin(L.T * 2) * .15, aRx: .9, aRe: 1.3 }, 'worried', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'flat', eyes: L.lt > .4 ? 'side_l' : 'worried' }); wob(papa, L.T);
  onFace(papa, 6.4, -.2, -.8, 40, L.k, 5.6); sweat(papa, L.T, 2); },
  [[.02, 'whisper', .5]]);
// 25 «Stell diese Frage nie wieder.»: Papa con el dedo en los labios («psst»), gotas de sudor; yo asiento con miedo
shot(26.31, 'Z', null, L => { kuecheS(L); closeK(); ICHSIT(L, { aLx: .6, aRx: .6, headX: Math.sin(L.T * 12) * .15 }, .35); cara(ich, L.T, { expr: 'worried', mouth: 'flat' });
  pose(papa, KX0 + .4, 0, -6.4, -.55, L, { aRx: 2.25, aRz: -.75, aRe: 2.4, aLx: .5, lean: .15 }, 'worried', { mouth: 'o' }); wob(papa, L.T); sweat(papa, L.T, 2);
  cm([KX0 - 1.4, 7.8, 7.6, KX0 - 1.4, 5.8, -6, 46], [KX0 - 1.6, 7.6, 6.8, KX0 - 1.4, 5.8, -6, 46], L.k); },
  [[.1, 'whisper', .5], [.6, 'shiver', .4]]);
// 26 «Schon gar nicht draußen.»: fuera, la policía pasa por delante de casa y mira la ventana con sospecha
shot(27.87, 'S', null, L => { strasseS(L); const X = STX; walk(pol1, L, X - 13.2, -4, 0, 2.2, 1, { expr: 'sus', mouth: 'flat', pose: { headY: .7, aRx: .2 } }); FACES.push(pol1);
  crowdBox(L, X - 2, X + 8, -14, 6, 3, 14, { mode: 'walk', list: EXS.slice(8) }); onBody(pol1, 13, 1.0, .08, 44, L.k, 11.5, .85); SHC = V(X - 14, 0, 0); },
  [[.05, 'steps', .5], [.4, 'creepy_ting', .4]]);
// 27 «Ich verstand nicht, warum.»: yo, confundido, con signos de interrogación; acercamiento lento
shot(29.0, 'B', 'slow', L => { kuecheS(L); closeK(); ICHSIT(L, { aRx: 2.0, aRz: -.3, aRe: 2.2, headX: .1, headY: Math.sin(L.T * 1.4) * .2 }, 0); cara(ich, L.T, { expr: 'confused', mouth: 'flat' });
  for (let i = 0; i < 3; i++) badge3('q', '?', hp(ich).add(V((i - 1) * 1.8, 2.2 + (i % 2) * .6, 0)), (L.lt - i * .2) * 3, .55 + i * .1); onFace(ich, 7, .2, .4, 40, L.k, 5.8); },
  [[.1, 'hmm', .4]]);
