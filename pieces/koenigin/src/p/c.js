// ---------- c: el palacio — elección, la reina, el «no», los guardias, Papa y la Polaroid (59,45 – 88,84 s) ----------
// filas de chicos a los dos lados de la alfombra: 3 columnas × 6 filas por lado; yo ocupo el hueco (-7.5, -30)
const SLOTS = []; for (const sd of [-1, 1]) for (let col = 0; col < 3; col++) for (let row = 0; row < 6; row++) SLOTS.push([sd * (7.5 + col * 3.6), -58 + row * 8 + (col % 2) * 1.2, sd]);
const ICHSLOT = [-7.5, -34];
// o.mode: 'stand' | 'gasp' | 'bow' | 'look' (miran a o.at) ; o.skip: lista de personajes que no se colocan (los uso en el plano)
function reihen(L, o = {}) { let n = 0; const used = new Set(o.skip || []); const mode = o.mode || 'stand';
  for (const [x, z, sd] of SLOTS) { if (Math.abs(x - ICHSLOT[0]) < .1 && Math.abs(z - ICHSLOT[1]) < 1.5) continue; let c = JUNGS[n++]; while (c && used.has(c)) c = JUNGS[n++]; if (!c) break; if (o.maxZ != null && z > o.maxZ) continue;
    const ry = -sd * (PI / 2 - (o.turn ?? .6)); const T = L.T + n * .37;
    if (mode === 'gasp') pose(c, TSX + x, 0, z, ry, L, { aLx: 2.2, aRx: 2.2, aLz: -.3, aRz: -.3, aLe: 2.3, aRe: 2.3, lean: -.06 }, 'shock', { mouth: 'o', eyes: 'wide' });
    else if (mode === 'bow') pose(c, TSX + x, 0, z, ry, L, { lean: .45, headX: .3, aLx: .3, aRx: .3 }, 'worried', { mouth: 'flat' });
    else if (mode === 'look') { const a = o.at || V(TSX, 0, -80); put(c, TSX + x, 0, z, ry); c.root.rotation.y = lerp(ry, Math.atan2(a.x - c.root.position.x, a.z - c.root.position.z), .5); actuar(c, 0, [[0, { aLx: .3, aRx: .3, headX: .05 }]], { T }); cara(c, T, { expr: o.expr || 'worried', mouth: o.mouth || 'flat' }); }
    else pose(c, TSX + x, 0, z, ry, L, { aLx: .25, aRx: .25, headY: Math.sin(T * .8) * .15 }, o.expr || 'neutral', { mouth: 'flat' }); } }
// guardias quietos: a los lados del estrado y a lo largo de las paredes
function wachenStand(L, n = 20, o = {}) { WACHEN.slice(0, n).forEach((w, i) => { const sd = i % 2 ? 1 : -1, k = i >> 1; const x = k < 3 ? sd * (6 + k * 3.2) : sd * 19.5, z = k < 3 ? -76 : -62 + (k - 3) * 12; const y = 0;
  pose(w, TSX + x, y, z, k < 3 ? 0 : -sd * PI / 2, L, { aRx: .35, aRe: .2, aLx: .1, headY: 0 }, 'neutral', { mouth: 'flat' }); }); }
function queenSit(L, ex = {}) { sit(queen, TSX, 3 + 3.6 * .9, -86.2, 0, L, { aRx: .9, aRe: .9, aLx: .7, aLe: .9, ...ex }); FACES.push(queen); }
// marco de Polaroid sobre la imagen (mundo de la foto)
function polaFrame(c) { c.save(); c.fillStyle = '#fbfaf4'; const m = W * .07, b = H * .16; c.fillRect(0, 0, W, m); c.fillRect(0, 0, m, H); c.fillRect(W - m, 0, m, H); c.fillRect(0, H - b, W, b);
  c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 6; c.strokeRect(m, m, W - 2 * m, H - m - b); c.fillStyle = '#4a4a5a'; c.font = `700 ${H * .03}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('König Elias I. — 1925', W / 2, H - b * .5); c.restore(); }
const POLA = P_(polaroid(scene, 1));
RS.push(() => { TS.DOORS.forEach(d => d.rotation.y = 0); });

// 53 «Am nächsten Morgen»: el palacio por la mañana; los chicos con traje suben la escalinata; pantalla «EHEFRAU-ZUTEILUNG 9:00»
shot(59.45, 'Z', 'punch', L => { stadt(L, 'dawn', 'zuteilung'); JUNGS.slice(0, 10).forEach((c, i) => { walk(c, L, (i % 5 - 2) * 3.4 - 2, -24 + Math.floor(i / 5) * 5, PI + .5, 2.2, i, { expr: 'worried', mouth: 'flat' }); });
  cm([17, 7, -26, -2, 9, -44, 50], [15, 6.8, -25, -2, 9, -44, 50], L.k); SHC = V(0, 0, -30); },
  [[.02, 'bell_big', .5], [.1, 'rooster', .3], [.3, 'steps', .5]]);
// 54 «standen fünfhundert Jungs»: la sala del trono desde arriba de las puertas: filas y filas de chicos a los lados de la alfombra; «500»
shot(60.21, 'W', null, L => { saal(L, { z: -30 }); reihen(L); put(ich, TSX + ICHSLOT[0], 0, ICHSLOT[1], PI / 2 - .6); cara(ich, L.T, { expr: 'worried', mouth: 'flat' }); queenSit(L); wachenStand(L);
  cm([TSX, 20, 34, TSX, 4, -40, 52], [TSX, 18, 30, TSX, 4, -40, 52], L.k); top('500', (L.lt - .15) * 4, 'gold', .16, 1.3); },
  [[.05, 'murmur', .5], [.2, 'pling', .5], [.6, 'steps_heavy', .3]]);
// 55 «im Königspalast»: grúa: desde las arañas de luz bajamos hacia el trono con la reina sentada; columnas y estandartes
shot(61.49, 'S', null, L => { saal(L, { z: -70 }); reihen(L, { mode: 'look' }); queenSit(L); cara(queen, L.T, { expr: 'smug', mouth: 'smile' }); wachenStand(L);
  cm([TSX + 6, 30, -36, TSX, 22, -86, 50], [TSX + 2, 16, -52, TSX, 8, -86, 46], L.k); },
  [[.05, 'choir', .5], [.4, 'whoosh_down', .4]]);
// 56 «Eine Frau nach der anderen»: una dama camina por la alfombra, se para delante de un chico y le coge la mano
shot(62.55, 'R', null, L => { saal(L, { z: -40 }); const d = DAMEN[0], j = JUNGS[2], t = L.lt; reihen(L, { skip: [j] });
  const k = clamp(t / .5); put(d, TSX - 2.4 - k * 1.8, 0, -31 - k * 10, k < 1 ? PI + .15 : -PI / 2 + .55); actuar(d, 0, [[0, k < 1 ? walkP(L.T, 1) : { aLx: 1.2, aLz: -.3, aRx: .3 }]], { T: L.T }); cara(d, L.T, { expr: 'smug', mouth: 'smile' }); FACES.push(d);
  pose(j, TSX - 7.5, 0, -42.8, PI / 2 - .6, L, k < 1 ? { aLx: .2, aRx: .2 } : { aRx: 1.2, aRz: -.2 }, k < 1 ? 'worried' : 'shock', { mouth: 'o' });
  walk(DAMEN[2], L, TSX + 2.2, -6, PI, 2, 2, { expr: 'sus', mouth: 'smile', pose: { headY: .6 } });
  cm([TSX + 3.6, 7.2, -27, TSX - 5.4, 5, -41.5, 46], [TSX + 3, 7, -28.5, TSX - 5.4, 5, -41.5, 46], L.k); },
  [[.05, 'steps', .5], [.55, 'cloth', .5]]);
// 57 «wählte ihren Mann»: otra dama señala «¡DICH!» y el chico sale de la fila; corazón
shot(63.69, 'Z', null, L => { saal(L, { z: -40 }); const d = DAMEN[5], j = JUNGS[20], t = L.lt; reihen(L, { skip: [j] });
  pose(d, TSX + 2, 0, -36, -1.0, L, POINT, 'joy', { mouth: 'open_smile' }); const k = clamp((t - .3) * 2.5);
  walk(j, L, TSX + 7.5 - k * 3, -38 + k * 1, -PI / 2 + .6, 0, 4, { expr: 'shock', mouth: 'o' }); FACES.push(j); badge3('heart', '', hp(d).add(V(0, 2.6, 0)), (t - .15) * 4, .6); bubble(d, 'DICH!', (t - .1) * 4);
  cm([TSX - 2, 7.6, -22, TSX + 4.4, 5, -37, 46], [TSX - 1, 7.4, -24, TSX + 4.4, 5, -37, 46], L.k); },
  [[.1, 'shout_m', .3], [.3, 'pling', .5], [.5, 'steps', .4]]);
// 58 «Als ich dran war»: yo en la fila, tragando saliva, gotas de sudor; una dama pasa delante mirándome
shot(64.75, 'S', null, L => { saal(L, { z: -40 }); reihen(L, { maxZ: -30 }); pose(ich, TSX + ICHSLOT[0], 0, ICHSLOT[1], PI / 2 - .6, L, { aLx: .3, aRx: .3, headX: Math.sin(L.T * 8) * .05 }, 'worried', { mouth: 'grimace' }); sweat(ich, L.T, 2);
  onBody(ich, 12, -.1, .1, 44, L.k, 10.5, -.05, 3); },
  [[.1, 'gulp_nervous', .6], [.5, 'heartbeat', .5]]);
// 59 «wurde es plötzlich totenstill»: toda la sala se queda quieta mirando al trono; acercamiento lento por la alfombra
shot(65.81, 'B', 'slow', L => { saal(L, { z: -60 }); reihen(L, { mode: 'look', expr: 'worried', at: V(TSX, 0, -86) }); put(ich, TSX + ICHSLOT[0], 0, ICHSLOT[1], PI / 2 - .2); cara(ich, L.T, { expr: 'worried', mouth: 'flat' }); queenSit(L, { headY: -.3 }); cara(queen, L.T, { expr: 'smug', mouth: 'smile' }); wachenStand(L);
  cm([TSX, 9, -4, TSX, 7, -86, 44], [TSX, 8.4, -20, TSX, 7, -86, 44], L.k); },
  [[.05, 'silence_tick', .5], [.6, 'heartbeat', .5]]);
// 60 «Die Königin selbst»: la reina se levanta del trono; la corona brilla
shot(67.47, 'F', 'punch', L => { saal(L, { z: -80 }); wachenStand(L); const k = easeInOut(clamp(L.lt / .5)); const seatY = sitY(queen, 3 + 3.6 * .9);
  put(queen, TSX, lerp(seatY, 3, k), -86.2 + k * 2.6, 0); actuar(queen, 0, [[0, { lLx: 1.5 * (1 - k), rLx: 1.5 * (1 - k), lRx: 1.5 * (1 - k), lLk: 1.5 * (1 - k), lRk: 1.5 * (1 - k), aRx: 1.2, aRe: .4, aLx: .4, headX: -.1 }]], { T: L.T, weight: false }); queen.blob.visible = k > .9; cara(queen, L.T, { expr: 'smug', mouth: 'smile' }); FACES.push(queen);
  for (let i = 0; i < 4; i++) badge3('q', '✦', hp(queen).add(V((i - 1.5) * .9, 1.9 + (i % 2) * .4, .5)), (L.lt - i * .08) * 4, .35);
  onBody(queen, 13, 0, .12, 44, L.k, 11.5, 0, 3); },
  [[.05, 'cloth', .6], [.2, 'sparkle', .6], [.4, 'choir', .4]]);
// 61 «kam direkt auf mich zu»: la reina baja por la alfombra hacia la cámara (mis ojos), los guardias detrás; los chicos hacen reverencia
shot(68.27, 'W', null, L => { saal(L, { z: -50 }); reihen(L, { mode: 'bow' }); const z = -70 + L.lt * 8; walk(queen, L, TSX, z, 0, 0, 0, { expr: 'smug', mouth: 'smile', pose: { aRx: .9, aRe: .5 } }); FACES.push(queen);
  WACHEN.slice(0, 4).forEach((w, i) => walk(w, L, TSX + (i % 2 ? 4 : -4), z - 5 - (i >> 1) * 4, 0, 0, i, { expr: 'determined', mouth: 'flat', pose: { aRx: .35, aRe: .2 } }));
  cm([TSX, 6.8, z + 14, TSX, 5.4, z - 2, 46], [TSX, 6.6, z + 12.4, TSX, 5.4, z - 2, 46], L.k); },
  [[.05, 'steps_heavy', .6], [.3, 'cloth', .4], [.6, 'murmur', .3]]);
// 62 «„Ich nehme Elias."»: la reina de cerca me señala con el cetro, sonrisa de suficiencia; corazones
shot(69.74, 'C', 'punch', L => { saal(L, { z: -40 }); pose(queen, TSX - 2.2, 0, -34, -1.25, L, { aRx: 1.5, aRz: .1, aRe: .1, aLx: .5, aLe: 1.2, aLz: -.3 }, 'smug', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'smile' });
  for (let i = 0; i < 2; i++) badge3('heart', '', hp(queen).add(V(-1 + i * 2, 2.4 + i * .4, 0)), (L.lt - .3 - i * .15) * 4, .5);
  onFace(queen, 7.2, .2, .8, 40, L.k, 6.2); },
  [[.05, 'impact_soft', .5], [.4, 'pling', .5]]);
// 63 «Alle hielten die Luft an.»: todos se llevan las manos a la boca; plano general
shot(70.98, 'G', null, L => { saal(L, { z: -40 }); reihen(L, { mode: 'gasp', turn: .9 }); DAMEN.slice(0, 4).forEach((d, i) => pose(d, TSX + (i - 1.5) * 3.2, 0, -48 - (i % 2) * 2, 0, L, { aLx: 2.2, aRx: 2.2, aLz: -.3, aRz: -.3, aLe: 2.3, aRe: 2.3 }, 'shock', { mouth: 'o' }));
  pose(queen, TSX + 1.8, 0, -36, -1.1, L, { aRx: .9, aRe: .5 }, 'smug', { mouth: 'smile' }); put(ich, TSX - 2.4, 0, -34, 1.2); cara(ich, L.T, { expr: 'worried', mouth: 'flat' });
  cm([TSX, 9.4, -16, TSX, 4.6, -42, 52], [TSX, 9, -18, TSX, 4.6, -42, 52], L.k); },
  [[.02, 'gasp', .7], [.2, 'gasp_f', .5], [.5, 'silence_tick', .4]]);
// 64 «Ich sah ihr in die Augen und sagte:»: la reina y yo frente a frente (los dos de tres cuartos); yo, serio y decidido
shot(72.2, 'S', null, L => { saal(L, { z: -40 }); pose(queen, TSX + 2.3, 0, -34.8, -.9, L, { aRx: .9, aRe: .5, aLx: .3 }, 'smug', { mouth: 'smile' }); pose(ich, TSX - 2.3, 0, -34, .9, L, { aLx: .3, aRx: .3, headX: -.12 }, 'determined', { mouth: 'flat' });
  reihen(L, { mode: 'look', maxZ: -38, at: V(TSX, 0, -34) }); cm([TSX, 6.6, -20.5, TSX, 5.2, -34.4, 44], [TSX - .5, 6.4, -21.8, TSX, 5.2, -34.4, 44], L.k); },
  [[.1, 'tension_str', .5]]);
// 65 «„Ich will Sie nicht heiraten."»: yo de cerca, firme, niego con la cabeza y me cruzo de brazos; golpe de zoom
shot(73.84, 'C', 'punch', L => { saal(L, { z: -40 }); pose(ich, TSX - 2.3, 0, -34, .6, L, { aLx: 1.3, aRx: 1.3, aLz: -.5, aRz: -.5, aLe: 2.0, aRe: 2.0, headY: Math.sin(L.T * 10) * .3 }, 'determined', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'flat' });
  onFace(ich, 6.4, .1, -.5, 40, L.k, 5.4); badge('red', 'NEIN!', W / 2, H * .14, (L.lt - .55) * 4, 1, 1.1); },
  [[.05, 'impact', .6], [.6, 'stamp', .6]]);
// 66 «Sofort umzingelten mich»: los guardias entran corriendo desde los lados con las lanzas
shot(75.23, 'R', null, L => { saal(L, { z: -40 }); put(ich, TSX, 0, -34, 0); actuar(ich, 0, [[0, { aLx: .6, aRx: .6, aLz: .4, aRz: .4, headY: Math.sin(L.T * 6) * .5 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'o' }); FACES.push(ich);
  WACHEN.slice(0, 10).forEach((w, i) => { const a = (i / 10) * PI * 2, r = lerp(16, 6.5, easeOut(clamp(L.lt * 1.3))); put(w, TSX + Math.sin(a) * r, Math.abs(Math.sin(L.T * 13 + i)) * .3, -34 + Math.cos(a) * r, a + PI); actuar(w, 0, [[0, { ...runP(L.T, i), aRx: 1.5, aRe: .3 }]], { T: L.T }); cara(w, L.T, { expr: 'angry', mouth: 'o' }); });
  cm([TSX + 2, 17, -14, TSX, 3, -34, 50], [TSX + 1, 18, -16, TSX, 3, -34, 50], L.k); },
  [[.02, 'crowd_run', .7], [.2, 'chain_rattle', .4], [.5, 'metal_hit', .4]]);
// 67 «zwanzig Wachen.»: plano cenital girando: un anillo de 20 guardias con las lanzas apuntándome; «20»
shot(76.39, 'Z', 'punch', L => { saal(L, { z: -34 }); put(ich, TSX, 0, -34, 0); actuar(ich, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .3, aRz: .3, aLe: .4, aRe: .4, headX: -.4 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'o' }); FACES.push(ich);
  WACHEN.forEach((w, i) => { const a = (i / 20) * PI * 2, r = 7.2; pose(w, TSX + Math.sin(a) * r, 0, -34 + Math.cos(a) * r, a + PI, L, { aRx: 1.55, aRe: .1, aLx: 1.2, aLe: .6, lean: .12 }, 'angry', { mouth: 'flat' }); w.speer.rotation.x = PI / 2 + .1; });
  const a = L.T * .5; cam([TSX + Math.sin(a) * 4, 26, -34 + Math.cos(a) * 4], [TSX, 0, -34], 50); camera.up.set(0, 1, 0); top('20', (L.lt - .1) * 4, 'red', .14, 1.4); },
  [[.02, 'metal_hit', .6], [.1, 'slam', .5], [.3, 'tension_str', .4]]);
// 68 «Denn noch nie hatte jemand»: la reina, furiosa, aprieta el cetro; tiembla de rabia
shot(77.28, 'C', null, L => { saal(L, { z: -40 }); pose(queen, TSX, 0, -38, 0, L, { aRx: .9 + Math.sin(L.T * 30) * .05, aRe: 1.2, aLx: .6, aLe: 1.6, aLz: -.3, headX: .1 + Math.sin(L.T * 40) * .02 }, 'angry', { mouth: 'grimace' }); TINT = 'rgba(200,0,0,.06)';
  onFace(queen, 7, .2, 0, 40, L.k, 6.2); SHAKE = .3; },
  [[.05, 'growl', .4], [.3, 'tension_str', .5]]);
// 69 «die Königin abgewiesen.»: dos damas cuchichean escandalizadas; un chico se tapa la boca
shot(78.46, 'W', null, L => { saal(L, { z: -40 }); pose(DAMEN[1], TSX - 2, 0, -44, .7, L, { aRx: 2.2, aRz: -.3, aRe: 2.4, lean: .12, headY: .4 }, 'shock', { mouth: 'o' }); pose(DAMEN[3], TSX + 2, 0, -44, -.7, L, { aLx: 2.2, aLz: -.3, aLe: 2.3, aRx: 2.2, aRz: -.3, aRe: 2.3 }, 'shock', { mouth: 'grimace', eyes: 'wide' });
  reihen(L, { mode: 'gasp', maxZ: -42 }); cm([TSX, 7, -31, TSX, 5.2, -44, 44], [TSX + .8, 6.8, -32.5, TSX, 5.2, -44, 44], L.k); },
  [[.05, 'whisper', .5], [.4, 'gasp_f', .4]]);
// 70 «Plötzlich stürmte»: las puertas del palacio se abren de golpe; polvo y luz de la calle
shot(79.77, 'F', 'punch', L => { saal(L, { z: 30 }); const k = easeOut(clamp(L.lt / .3)); TS.DOORS.forEach((d, i) => d.rotation.y = (i ? 1 : -1) * k * 1.6);
  dust(V(TSX, 0, 44), L.t0 + .05, L.T, 20, 1.6); reihen(L, { mode: 'look', at: V(TSX, 0, 46) });
  cm([TSX, 8, 12, TSX, 9, 46, 50], [TSX, 7.8, 14, TSX, 9, 46, 50], L.k); },
  [[.02, 'door_crash', .9], [.1, 'boom', .5], [.3, 'rubble', .4]]);
// 71 «mein Vater in den Palast»: Papa entra corriendo por la alfombra hacia la cámara, delantal al viento
shot(80.65, 'S', null, L => { saal(L, { z: 20 }); TS.DOORS.forEach((d, i) => d.rotation.y = (i ? 1 : -1) * 1.6); const z = 40 - L.lt * 9; run(papa, L, TSX, z, PI, 0, 0, { expr: 'determined', mouth: 'open_smile' }); FACES.push(papa); wob(papa, L.T, .09, 13);
  reihen(L, { mode: 'look', at: V(TSX, 0, z) }); cm([TSX + 1, 6.8, z - 15, TSX, 5.2, z, 46], [TSX + .5, 6.6, z - 13.5, TSX, 5.2, z, 46], L.k); },
  [[.02, 'run_cobble', .6], [.3, 'shout_m', .3]]);
// 72 «Mit Drillingsbauch.»: Papa de cerca corriendo, la barriga rebota (boing)
shot(81.95, 'C', 'punch', L => { saal(L, { z: 20 }); const z = 30 - L.lt * 6; run(papa, L, TSX, z, PI, 0, 0, { expr: 'determined', mouth: 'grimace' }); FACES.push(papa); const b = Math.sin(L.T * 13); papa.belly.scale.set(1 + b * .12, 1 - b * .1, 1 + b * .08);
  onBody(papa, 11, 0, .05, 44, L.k, 9.6, null, 2.6); },
  [[.05, 'boing_metal', .6], [.4, 'boing_metal', .5], [.7, 'steps_run', .4]]);
// 73 «Er warf mir ein uraltes»: Papa lanza la Polaroid con todas sus fuerzas
shot(83.0, 'W', null, L => { saal(L, { z: -20 }); const t = L.lt; pose(papa, TSX, 0, -22, PI, L, t < .45 ? { aRx: 3.0, aRz: .3, aRe: 1.4, lean: -.12, aLx: .8 } : { aRx: 1.2, aRz: -.2, aRe: .1, lean: .2, aLx: .6 }, 'determined', { mouth: t < .45 ? 'grimace' : 'open_smile' }); wob(papa, L.T, .06, 12);
  if (t < .45) { show(POLA, 0, 0, 0, 0, .9); POLA.position.copy(handW(papa)); } else { const u = (t - .45) * 1.6; show(POLA, TSX, 7 + u * 2, -22 - u * 8, u * 14, .9); POLA.rotation.x = u * 9; }
  onBody(papa, 12, .55, .12, 44, L.k, 10.6, .45, 3); },
  [[.4, 'throw', .7], [.5, 'whoosh', .6]]);
// 74 «Polaroid zu.»: la Polaroid vuela girando por el aire y la atrapo con las dos manos
shot(84.14, 'R', null, L => { saal(L, { z: -34 }); const t = L.lt, k = clamp(t / .6); pose(ich, TSX, 0, -34, 0, L, k < 1 ? { aLx: 2.6, aRx: 2.6, aLz: .2, aRz: .2, aLe: .3, aRe: .3, headX: -.3 } : { aLx: 1.5, aRx: 1.5, aLe: .5, aRe: .5, aLz: -.3, aRz: -.3 }, k < 1 ? 'shock' : 'happy', { mouth: 'o' });
  const h = handW(ich).lerp(handW(ich, 'L'), .5); show(POLA, 0, 0, 0, 0, .9); POLA.position.copy(V(TSX - 7, 4.5, -30).lerp(h.add(V(0, -.7, .7)), easeOut(k))); POLA.rotation.set(k < 1 ? t * 16 : 0, k < 1 ? t * 9 : 0, 0);
  onBody(ich, 12, .45, .14, 46, L.k, 10.6, .4, 3.4); },
  [[.05, 'whoosh_soft', .6], [.6, 'clack', .6], [.65, 'paper', .5]]);
// 75 «Die Farben waren noch perfekt.»: la Polaroid de cerca en mis manos: colores vivos; destellos
shot(85.04, 'I', null, L => { saal(L, { z: -34 }); pose(ich, TSX, 0, -34, 0, L, { aLx: 1.5, aRx: 1.5, aLe: .5, aRe: .5, aLz: -.3, aRz: -.3, headX: .25 }, 'shock', { mouth: 'o' });
  const h = handW(ich).lerp(handW(ich, 'L'), .5); show(POLA, 0, 0, 0, 0, 1.2); POLA.position.copy(h.add(V(0, .9, .55))); POLA.rotation.x = -.1;
  for (let i = 0; i < 5; i++) badge3('q', '✦', POLA.position.clone().add(V(Math.sin(i * 2.1) * 1.4, Math.cos(i * 1.7) * 1.6, .3)), (L.lt - i * .1) * 4, .3);
  const c = POLA.position; cm([c.x, c.y + .6, c.z + 5.6, c.x, c.y + .1, c.z, 40], [c.x, c.y + .4, c.z + 4.6, c.x, c.y + .1, c.z, 40], L.k); },
  [[.05, 'sparkle', .6], [.4, 'film_roll', .4]]);
// 76 «Darauf: ein Mann.»: el mundo de la foto (marco de Polaroid): un hombre con corona, de cerca
shot(86.53, 'F', 'punch', L => { saal(L, { z: -86 }); sit(uropa, TSX, 3 + 3.6 * .9, -86.2, 0, L, { aRx: .9, aRe: .9, aLx: .7, aLe: .9 }); cara(uropa, L.T * .2, { expr: 'smug', mouth: 'smile', noBlink: true }); FACES.push(uropa); WACHEN.forEach(w => w.root.visible = false);
  onFace(uropa, 7.4, .2, 0, 40, L.k, 6.6); grade.uniforms.warm.value = 1.1; FX2D.push(polaFrame); },
  [[.02, 'film_roll', .6], [.2, 'click_set', .5]]);
// 77 «Auf dem Königsthron.»: la foto más abierta: el rey en el trono; acercamiento lento
shot(87.43, 'S', 'slow', L => { saal(L, { z: -86 }); sit(uropa, TSX, 3 + 3.6 * .9, -86.2, 0, L, { aRx: .9, aRe: .9, aLx: .7, aLe: .9 }); cara(uropa, L.T * .2, { expr: 'smug', mouth: 'smile', noBlink: true }); FACES.push(uropa);
  cm([TSX, 10, -58, TSX, 9, -86, 44], [TSX, 9.6, -64, TSX, 8.6, -86, 44], L.k); grade.uniforms.warm.value = 1.1; FX2D.push(polaFrame); },
  [[.05, 'choir', .5]]);
