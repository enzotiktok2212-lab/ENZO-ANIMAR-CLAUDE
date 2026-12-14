// ---------- a: gancho, la regla, el Pastor y la fiesta (0 – 40,6 s) ----------
// ayudas propias de «hirte»
const KID = EX[29];                       // el niño anónimo del cumpleaños (sin alas)
const RIM = 3.75;                         // altura de los pies sobre el brocal
const WP = w => w === 'g' ? V(GWX, 0, WZ) : V(BWX, 0, WZ);
const kidS = c => { c.root.scale.setScalar(.78); return c; };
// de pie en el brocal del pozo w, en el ángulo a (0 = lado +z, hacia el público), mirando al agua
function amRand(c, w, a, L, pose = {}, expr = 'worried') { const p = WP(w); put(c, p.x + Math.sin(a) * 4.5, RIM, p.z + Math.cos(a) * 4.5, a + PI); c.blob.visible = false; actuar(c, L.lt, [[0, pose]], { T: L.T }); cara(c, L.T, { expr }); return c; }
// salta del brocal al pozo (desaparece dentro); t0 en tiempo local
function sprungRein(c, w, a, L, t0, o = {}) { const p = WP(w), x0 = p.x + Math.sin(a) * 4.5, z0 = p.z + Math.cos(a) * 4.5, t = L.lt - t0;
  put(c, x0, RIM, z0, a + PI); c.blob.visible = false; if (o.kid) kidS(c);
  if (t < 0) { actuar(c, L.lt, [[0, o.pre || { aLx: .3, aRx: .3, headX: .3 }]], { T: L.T }); cara(c, L.T, { expr: o.expr0 || 'worried' }); return -1; }
  if (t < .16) { const k = t / .16; actuar(c, 0, [[0, { crouch: .5 * k, aLx: -.6 * k, aRx: -.6 * k, lean: .25 * k, lLx: .5 * k, lRx: .5 * k, lLk: k, lRk: k }]], { T: L.T, weight: false }); cara(c, L.T, { expr: o.expr || 'scared' }); return 0; }
  const k = t - .16, f = Math.min(1, k / .42), y = RIM + 5.5 * k - 16 * k * k;
  c.root.position.set(lerp(x0, p.x, f), y, lerp(z0, p.z, f)); actuar(c, 0, [[0, { aLx: 2.9, aRx: 2.9, aLz: .2, aRz: .2, lean: Math.min(.9, k * 2), lLx: -.3, lRx: -.1, headX: .3 }]], { T: L.T, weight: false }); cara(c, L.T, { expr: o.expr || 'scared', eyes: 'closed' });
  if (y < -1) c.root.visible = false; return k; }
// sale disparado del pozo dorado con alas; t0 en tiempo local
function rausFlug(c, L, t0, o = {}) { const p = WP('g'), t = Math.max(0, L.lt - t0); const y = (o.y0 ?? -2) + t * (o.v ?? 18) - t * t * (o.drag ?? 3);
  fly(c, L, p.x + (o.dx ?? 0) * t, y, p.z + (o.dz ?? 0) * t, o.ry ?? 0, { amp: 1.4, speed: 13, pose: { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5, lLx: -.3, lRx: .2, lLk: .3, lRk: .5, headX: -.3 } }); if (o.kid) kidS(c);
  cara(c, L.T, { expr: o.expr || 'joy' }); return y; }
// el chico en la mano derecha del Pastor (llamar después de platz)
function enMano(c, L, o = {}) { const h = handR(); put(c, h.x + (o.dx ?? 0), h.y - (o.dy ?? 6.4), h.z + (o.dz ?? 1.2), o.ry ?? 0); c.blob.visible = false; if (o.kid) kidS(c);
  actuar(c, 0, [[0, o.pose || { aLx: .6, aRx: .6, aLz: .5, aRz: .5, aLe: .8, aRe: .8, lLx: .25, lRx: -.1, lLk: .3, lRk: .1 }]], { T: L.T, weight: false }); cara(c, L.T, { expr: o.expr || 'scared' }); return c; }
// los adultos visibles (no el niño, no Mats) llevan alas plegadas y la pluma
const alasOn = () => POST.push(() => WINGED.forEach(c => { if (c.root.visible && c !== KID && !c.wing.root.visible) winged(c, 1); }));
// pluma de la muñeca de c (posición del mundo)
const federP = c => { c.root.updateMatrixWorld(true); return c.feder.getWorldPosition(V(0, 0, 0)); };
// silbato de hueso suelto (para el chico viejo y Mats) con plumas negras colgando de hilos
const PFEIFE = P_(new THREE.Group()); { const bone = mat(0xf0e6cc, { roughness: .5 }); const b = cyl(.14, .18, 1.9, bone, 10, PFEIFE, 0, 0, 0); b.rotation.z = PI / 2; for (const s of [-1, 1]) sphere(.22, bone, PFEIFE, s * 1, 0, 0, 10, 8); for (let k = 0; k < 4; k++) sphere(.05, mat(0x1a1008), PFEIFE, -.5 + k * .3, .15, 0, 6, 4);
  const fm = mat(0x0c0c10, { roughness: .5 }); for (let k = 0; k < 26; k++) { const x = -.9 + k / 25 * 1.8, l = .4 + (k * 7 % 5) * .18; cyl(.01, .01, l, mat(0x2a2a2a), 3, PFEIFE, x, -l / 2, 0); const f = new THREE.Mesh(new THREE.ConeGeometry(.1, .7, 4), fm); f.scale.z = .3; f.position.set(x, -l - .3, (k % 3 - 1) * .08); f.rotation.set(PI, k, (k % 2 - .5) * .3); PFEIFE.add(f); } }
const pfeifeIn = (c, side = 'R', s = 1) => POST.push(() => { c.root.updateMatrixWorld(true); const p = wpos((side === 'R' ? c.aR : c.aL).hand); show(PFEIFE, p.x, p.y - .2 * s, p.z + .3, c.root.rotation.y, s); });
// tarta con el «12» en un punto
const torteAt = (x, y, z, ry = 0, s = 1) => show(TORTE, x, y, z, ry, s);
// mesa de fiesta con tarta y globos (plaza)
function fiesta(L, x = -14, z = 24) { show(TABLE, x, 0, z, .3); torteAt(x, 3.2, z, .3, .8); BALL.forEach((b, i) => { show(b, x - 6 + i * 3, 0, z - 3 + (i % 2) * 6); b.userData.upd?.(L.T); }); }

// 1 «In dieser Stadt musst du»: golpe de zoom sobre la plaza: el Pastor gigante sostiene a un niño sobre los dos pozos; la gente mira
shot(0, 'Z', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'hold', { headX: .45 }) }); enMano(KID, L, { kid: 1, pose: { aLx: .4, aRx: .4, aLz: .9, aRz: .9, lLx: .5, lRx: -.3, lLk: .6 } }); fiesta(L);
  crowdAt(L, 0, 30, 16, 6, 20, 1, { mode: i => i % 3 ? 'point' : 'shock', face: V(0, 28, -6), full: true }); alasOn();
  cm([-4, 14, 54, 2, 27, 0, 54], [-3, 14, 46, 2, 27, 0, 54], L.k, easeOut); sh(V(0, 0, 4), 60); }, [[0, 'whoosh_up', .6], [.2, 'gasp', .4], [.5, 'leaves', .5]]);
// 2 «an deinem zwölften Geburtstag»: el niño ante su tarta con un «12» enorme de velas; detrás los globos
shot(1.24, 'F', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'look') }); put(KID, -12, 0, 28.5, -2.6); kidS(KID); actuar(KID, L.lt, [[0, 'hold']], { T: L.T }); cara(KID, L.T, { expr: 'happy' });
  fiesta(L);
  badge3('gold', '12', V(-14, 9, 24), clamp(L.lt / .3), 1.3); orbit(V(-13, 4.6, 26), lerp(19, 16, L.k), -.8 + L.k * .2, .14, 44); sh(V(-14, 0, 24), 20); }, [[0, 'party_horn', .5], [.15, 'pop', .5], [.5, 'kids_laugh', .35]]);
// 3 «in einen von zwei Brunnen springen.»: grúa alta sobre los dos pozos (dorado brilla, negro con niebla); el niño entre los dos
shot(2.56, 'R', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'look', { headX: .5 }) }); put(KID, 0, 0, 9, PI); kidS(KID); actuar(KID, L.lt, [[0, { headY: Math.sin(L.T * 3) * .7 }]], { T: L.T }); cara(KID, L.T, { expr: 'worried' });
  badge3('num', '2', V(0, 12, 8), clamp((L.lt - .3) / .3)); orb(L.k, V(0, 3, 8), null, [52, 1.25, .62, 46], [46, 1.35, .82, 46]); sh(V(0, 0, 8), 34); }, [[0, 'wind', .45], [.3, 'drip', .35], [.6, 'hum_glow', .4]]);
// 3b «Brunnen springen.»: a ras de suelo, en la línea de los dos pozos: delante el dorado (luz), detrás el negro (oscuridad)
shot(3.40, 'F', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'look', { headX: .5 }) }); notes(V(GWX, 5, WZ), L.T, 3, .7); cm([GWX - 22, 5, WZ + 3, BWX, 3, WZ, 46], [GWX - 19, 5.5, WZ + 4, BWX, 3, WZ, 46], L.k); sh(V(0, 0, WZ), 40); }, [[0, 'hum_glow', .4], [.3, 'wind', .35]]);
// 4 «Aus dem goldenen Brunnen fliegst»: un niño salta al dorado (lleno de luz)
shot(4.18, 'W', null, L => { platz(L, { dusk: 1, fest: 1 }); sprungRein(KID, 'g', .4, L, .35, { kid: 1, expr0: 'happy' }); notes(V(GWX, 6, WZ), L.T, 5, .8);
  orbit(V(GWX, 4.4, WZ), lerp(19, 16, L.k), .55, .3, 46); sh(V(GWX, 0, WZ), 24); }, [[.35, 'jump', .5], [.75, 'splash', .55], [.8, 'magic_hit', .4]]);
// 5 «du mit Flügeln wieder heraus.»: sale disparado con dos alas enormes; anillos de luz dorada; la gente vitorea abajo
shot(5.44, 'C', 'punch', L => { platz(L, { dusk: 1, fest: 1 }); rausFlug(KID, L, 0, { kid: 1, v: 14 }); rings(V(GWX, 6, WZ), clamp(L.lt / .6), '255,214,90'); crowdAt(L, GWX, WZ, 8, 9, 14, 3, { mode: 'cheer', face: V(GWX, 14, WZ), gap: 2.2 }); alasOn();
  orbit(V(GWX, 8 + L.lt * 6, WZ), 28, -.3, -.2, 50); sh(V(GWX, 0, WZ), 30); }, [[0, 'whoosh_magic', .6], [.2, 'feathers', .5], [.5, 'cheer', .45]]);
// 6 «Was im schwarzen Brunnen ist,»: el pozo negro, niebla fría y la hiedra; nadie cerca
shot(6.75, 'S', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'look', { headY: -.3 }) }); orbit(V(BWX, 3.4, WZ), lerp(18, 14, L.k), -.5 + L.k * .25, .3, 44); sh(V(BWX, 0, WZ), 24); }, [[0, 'wind', .5], [.4, 'creepy_ting', .4]]);
// 7 «weiß niemand. Denn wer hineinspringt,»: zoom lento al agujero negro sin fondo, una niña salta dentro
shot(7.93, 'I', 'slow', L => { platz(L, { dusk: 1, fest: 1 }); sprungRein(EX[2], 'b', .3, L, .6, { kid: 1, expr0: 'worried' }); DARK = .1 * L.k;
  orbit(V(BWX, 1.5, WZ), lerp(16, 10, easeIn(L.k)), .2, .95, 46); sh(V(BWX, 0, WZ), 20); }, [[.6, 'jump_small', .45], [1.2, 'whoosh_down', .5]]);
// 8 «wird nie wieder gesehen. Deshalb»: el brocal vacío; solo queda un globo que se escapa; la madre llora de rodillas
shot(9.66, 'W', null, L => { platz(L, { dusk: 1 }); put(EX[4], BWX - 2, 0, WZ + 6.5, PI + .3); actuar(EX[4], L.lt, [[0, 'cower']], { T: L.T }); cara(EX[4], L.T, { expr: 'cry' }); tears(EX[4], L.T); alasOn();
  show(BALL[0], BWX, 4 + L.lt * 3, WZ, 0, .7); BALL[0].userData.upd?.(L.T); orbit(V(BWX - 2, 3, WZ + 6.5), lerp(13, 15, L.k), .1, .14, 44); sh(V(BWX, 0, WZ), 24); }, [[0, 'sob', .4], [.5, 'wind', .35]]);
// 9 «springt jedes Kind in den goldenen.»: fila de niños; uno tras otro saltan al dorado
shot(10.87, 'Z', null, L => { platz(L, { dusk: 1, fest: 1 }); [EX[20], EX[21], EX[22]].forEach((c, i) => sprungRein(c, 'g', .2 + i * .9, L, .15 + i * .45, { kid: 1, expr0: 'happy', expr: 'happy' }));
  notes(V(GWX, 5, WZ), L.T, 4, .7); orbit(V(GWX, 3.5, WZ), lerp(24, 21, L.k), .9, .22, 46); sh(V(GWX, 0, WZ), 26); }, [[.15, 'jump', .4], [.6, 'jump', .4], [1.05, 'jump', .4], [.5, 'splash', .4], [1.0, 'splash', .4]]);
// 10 «Und jedes Kind kommt mit Flügeln»: desde abajo, tres niños con alas salen volando a la vez del pozo
shot(12.39, 'F', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'laugh') }); [EX[20], EX[21], EX[22]].forEach((c, i) => rausFlug(c, L, i * .2, { kid: 1, v: 12, dx: (i - 1) * 3, ry: (i - 1) * .6 }));
  orbit(V(GWX, 12 + L.lt * 3, WZ), 22, .2 + L.k * .4, -.42, 52); sh(V(GWX, 0, WZ), 30); }, [[0, 'whoosh_up', .5], [.2, 'feathers', .5], [.6, 'kids_laugh', .35]]);
// 11 «zurück und mit einer schwarzen»: un niño con alas aterriza junto al pozo y las pliega
shot(13.73, 'R', null, L => { platz(L, { dusk: 1, fest: 1 }); const k = clamp(L.lt / .7), c = EX[21]; fly(c, L, GWX + 7, lerp(9, 0, easeOut(k)), WZ + 8, -.4, { amp: 1.2 * (1 - k) + .1, fold: k, bob: 0 }); kidS(c); if (k >= 1) { actuar(c, L.lt, [[0, { aLx: .7, aLe: 1.2 }]], { T: L.T }); c.blob.visible = true; } cara(c, L.T, { expr: 'smile' });
  orbit(V(GWX + 7, 3, WZ + 8), lerp(15, 12, L.k), -.6, .1, 44); sh(V(GWX + 7, 0, WZ + 8), 16); }, [[0, 'feathers', .4], [.65, 'land', .55]]);
// 12 «Feder am Handgelenk. Früher»: golpe de zoom a la muñeca: una pluma negra brillante
shot(14.96, 'C', 'punch', L => { platz(L, { dusk: 1, fest: 1 }); const c = EX[21]; put(c, GWX + 7, 0, WZ + 8, -.4); kidS(c); winged(c, 1); actuar(c, L.lt, [[0, { aLx: 1.35, aLz: .1, aLe: .5, headX: .45, headY: .3 }]], { T: L.T }); cara(c, L.T, { expr: 'smile' });
  const f = federP(c); orbit(f, lerp(8, 6, L.k), -.4 - 1.1, .35, 40); sh(f, 10); }, [[0, 'creepy_ting', .45], [.2, 'feathers', .3]]);
// 13 «dachte ich, die Feder wäre»: Mats en su cuarto, tumbado en la cama, sueña con alas (piensa)
shot(16.28, 'S', null, L => { drinnen('ZM', L); put(ich, ZMX - 8, 3.2, -6, 0); ich.root.rotation.x = -PI / 2 + .25; ich.root.position.set(ZMX - 8, 4.2, -3); actuar(ich, L.lt, [[0, { aLx: 2.6, aLz: .4, aLe: 1.8, aRx: 2.6, aRz: .4, aRe: 1.8 }]], { T: L.T, weight: false }); ich.blob.visible = false; cara(ich, L.T, { expr: 'happy', eyes: 'up' });
  badge3('q', '?', V(ZMX - 8, 9, -6), clamp((L.lt - .3) / .3), .8); cm([ZMX - 1, 11, 6, ZMX - 8, 4.5, -5, 48], [ZMX - 2, 12, 4, ZMX - 8, 4.5, -5, 48], L.k); sh(V(ZMX - 8, 0, -4), 16); }, [[0, 'sigh', .35], [.3, 'pop', .3]]);
// 14 «ein Geschenk. Ich heiße Mats.»: Mats delante de su casa saluda; un regalo con lazo se abre: dentro, una pluma negra
shot(17.53, 'W', null, L => { use('MH'); setEnv('day', .42); day(); put(ich, MHX, 0, 6, 0); actuar(ich, L.lt, [[0, 'idle'], [.6, 'wave', { dur: .3 }]], { T: L.T }); cara(ich, L.T, { expr: L.lt > .6 ? 'happy' : 'smile' });
  badge3('tag', 'MATS', V(MHX, 8, 6), clamp((L.lt - .7) / .25)); orbit(V(MHX, 3.6, 6), lerp(15, 13, L.k), .25, .1, 44); sh(V(MHX, 0, 4), 20); }, [[0, 'birds', .35], [.7, 'pop', .4]]);
// 15 «Ich bin elf, und in genau»: Mats en su cuarto ante el calendario; un «11» salta
shot(19.09, 'I', null, L => { drinnen('ZM', L); put(ich, ZMX + 4, 0, -2, -2.4); actuar(ich, L.lt, [[0, { aRx: 1.4, aRz: -.1, aRe: .3, headX: -.1 }]], { T: L.T }); cara(ich, L.T, { expr: 'talk', mouth: kitLips(L.T, spoken(L.t0, L.t1)) });
  badge3('num', '11', V(ZMX + 4, 8.5, -2), clamp((L.lt - .2) / .3), 1.2); orbit(V(ZMX + 4, 4, -2), lerp(12, 10, L.k), -2.4 + .3, .1, 44); sh(V(ZMX + 4, 0, -2), 16); }, [[.2, 'pop', .45], [0, 'clock_tick', .35]]);
// 16 «sieben Tagen muss ich springen.»: noche en el cuarto: Mats mira por la ventana; «7 TAGE» rojo
shot(20.25, 'Z', null, L => { drinnen('ZM', L, { night: 1 }); put(ich, ZMX - 2, 0, -8.5, PI - .2); actuar(ich, L.lt, [[0, 'hug_self']], { T: L.T, extra: shiver(L.T, .6) }); cara(ich, L.T, { expr: 'worried' });
  badge('red', '7 TAGE', W / 2, H * .3, clamp((L.lt - .15) / .3)); cm([ZMX + 4, 6, 4, ZMX - 2, 5, -8, 44], [ZMX + 3, 6.5, 1, ZMX - 2, 5, -8, 44], L.k); sh(V(ZMX - 2, 0, -6), 16); }, [[0, 'clock_tick', .45], [.2, 'heartbeat', .5]]);
// 17 «Zwischen den beiden Brunnen steht»: grúa: entre los dos pozos suben unas piernas gigantes de paja
shot(21.60, 'W', null, L => { platz(L, { dusk: 1 }); cm([0, 2, 26, 0, 5, -6, 50], [0, 6, 24, 0, 18, -8, 50], L.k); sh(V(0, 0, 0), 40); }, [[0, 'drone', .45], [.3, 'wood_creak', .4]]);
// 18 «der Hirte. Eine riesige Vogelscheuche,»: zoom lento hasta la cara del Pastor; los nidos-ojos brillan; un cuervo grazna
shot(22.78, 'F', 'slow', L => { platz(L, { dusk: 1, pose: hirtP(L.T, 'look', { headX: .35, glow: 3 + L.k * 3 }) }); const h = HEADP(); orbit(h, lerp(46, 22, easeIn(L.k)), .1, -.05, 46); sh(V(0, 30, -8), 40); }, [[0, 'wind', .5], [.6, 'creepy_ting', .4]]);
// 19 «mitten auf unserem Marktplatz.»: vista aérea: plaza, puestos, el Pastor en medio, la gente diminuta
shot(24.52, 'R', null, L => { platz(L, { dusk: 1, pose: hirtP(L.T, 'idle') }); crowdAt(L, 0, 26, 14, 8, 30, 5, { mode: i => i % 2 ? 'walk' : 'talk', full: true }); alasOn();
  orb(L.k, V(0, 14, 0), null, [80, .9, .5, 50], [78, .6, .55, 50]); sh(V(0, 0, 0), 70); }, [[0, 'city_amb', .45], [.4, 'bells', .3]]);
// 20 «Er trägt einen Hirtenstab»: el cayado: la cámara sube por la vara hasta el gancho
shot(25.74, 'S', null, L => { platz(L, { dusk: 1, pose: hirtP(L.T, 'idle') }); HI.root.updateMatrixWorld(true); const c = wpos(HI.crook); cm([c.x + 14, c.y - 10, c.z + 12, c.x, c.y - 8, c.z, 44], [c.x + 12, c.y + 16, c.z + 12, c.x + 2, c.y + 20, c.z, 44], L.k); sh(c, 30); }, [[0, 'wood_creak', .5], [.3, 'whoosh_up', .35]]);
// 21 «und eine Pfeife aus Knochen.»: el silbato de hueso colgado al pecho, se balancea
shot(26.96, 'C', null, L => { platz(L, { dusk: 1, pose: hirtP(L.T, 'idle') }); const w = wpos(HI.whistle); orbit(w, lerp(9, 7.5, L.k), .2 - L.k * .2, .1, 40); sh(w, 14); }, [[0, 'tick_hollow', .45], [.4, 'creak', .4]]);
// 22 «Statt Augen hat er zwei Krähennester,»: golpe a la cara: dos nidos de ramitas en lugar de ojos; el cuervo del sombrero
shot(28.25, 'W', 'punch', L => { platz(L, { dusk: 1, pose: hirtP(L.T, 'look', { headX: .2 }) }); const h = HEADP(); orbit(h.clone().add(V(0, 1.5, 0)), lerp(34, 29, L.k), -.25, .05, 42); sh(h, 20); }, [[0, 'owl', .3], [.3, 'leaves', .45]]);
// 23 «und in jedem glänzt etwas.»: muy cerca de un nido: en el fondo negro, un punto pálido que brilla
shot(29.71, 'I', null, L => { platz(L, { dusk: 1, pose: hirtP(L.T, 'look', { headX: .2, glow: 6 + Math.sin(L.T * 8) * 2 }) }); const n = nestPos(1); HI.root.updateMatrixWorld(true); const f = V(0, 0, 1).applyQuaternion(HI.head.getWorldQuaternion(new THREE.Quaternion()));
  cam([n.x + f.x * lerp(11, 7, L.k), n.y + f.y * 11 + .5, n.z + f.z * lerp(11, 7, L.k)], [n.x, n.y, n.z], 40); sh(n, 10); }, [[0, 'creepy_ting', .5], [.3, 'hum_glow', .4]]);
// 24 «Manchmal glaube ich, dass es mich»: Mats diminuto a los pies del Pastor mira hacia arriba (contrapicado detrás de él)
shot(31.25, 'Z', null, L => { platz(L, { dusk: 1, pose: hirtP(L.T, 'look', { headX: .6 }) }); put(ich, 0, 0, 12, PI); actuar(ich, L.lt, [[0, { headX: -.5 }]], { T: L.T }); cara(ich, L.T, { expr: 'lookup' });
  cm([3, 1.5, 22, 0, 20, -8, 52], [2.5, 1.8, 20, 0, 24, -8, 52], L.k); sh(V(0, 0, 6), 40); }, [[0, 'wind', .45], [.4, 'heartbeat', .45]]);
// 25 «anschaut. An deinem Geburtstag»: la cabeza baja de golpe hacia la cámara (Mats), los ojos se encienden
shot(32.45, 'C', 'punch', L => { const k = easeOut(clamp(L.lt / .35)); platz(L, { dusk: 1, pose: hirtP(L.T, 'look', { headX: lerp(.2, .75, k), headZ: .25 * k, glow: 3 + k * 5 }) }); const h = HEADP(); cam([0, 6, 16], [h.x, h.y - 2, h.z], 46); sh(V(0, 30, -8), 40); }, [[0, 'wood_creak', .6], [.1, 'braam_short', .5]]);
// 26 «kommt die ganze Stadt zum Zuschauen.»: la gente llega a la plaza adornada, guirnaldas de luces
shot(33.97, 'S', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'idle') }); crowdAt(L, 0, 40, 22, 4, 26, 7, { mode: 'walk', ry: PI, jit: .3, full: true, speed: 3, expr: 'happy' }); alasOn();
  cm([-16, 12, 54, 0, 10, 8, 50], [-11, 11, 50, 0, 10, 8, 50], L.k); sh(V(0, 0, 30), 50); }, [[0, 'crowd_run', .3], [.2, 'city_amb', .4], [.6, 'kids_laugh', .3]]);
// 27 «Es gibt Torte, Luftballons»: la mesa: tarta de tres pisos con «12» y globos de colores que tiran del hilo
shot(35.48, 'F', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'idle') }); fiesta(L); orb(L.k, V(-14, 5, 24), null, [13, .9, .2, 44], [11, 1.4, .15, 44]); sh(V(-14, 0, 24), 18); }, [[0, 'party_horn', .45], [.5, 'pop', .4]]);
// 28 «und eine Blaskapelle. Die»: tres músicos con tuba y trompetas tocan; notas en el aire
shot(36.72, 'R', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'idle') }); const B = [EX[5], EX[6], EX[7]]; B.forEach((c, i) => { put(c, 8 + i * 4.4, 0, 42 + i * .6, PI + .2 - i * .15); actuar(c, L.lt, [[0, { aLx: 1.6, aRx: 1.6, aLe: 1.6, aRe: 1.6, aLz: -.3, aRz: -.3, headX: -.1 + Math.sin(L.T * 6 + i) * .05 }]], { T: L.T }); cara(c, L.T, { expr: 'happy', eyes: 'closed', mouth: 'o' }); });
  alasOn(); POST.push(() => { const p0 = wpos(B[0].aR.hand); show(TUBA, p0.x, p0.y + .2, p0.z - .6, PI + .2, 1); [1, 2].forEach(i => { const p = wpos(B[i].aR.hand); show(TROMP[i - 1], p.x, p.y + .5, p.z - .6, PI + .2 - i * .15, 1); TROMP[i - 1].rotation.x = -.3; }); });
  notes(V(12, 7, 42), L.T, 6, .9); orb(L.k, V(12.4, 4, 41), null, [15, PI - .35, .1, 44], [13, PI + .05, .12, 44]); sh(V(12, 0, 42), 20); }, [[0, 'party_horn', .4], [.3, 'drum', .3], [.2, 'cheer', .25]]);
// 29 «Erwachsenen umarmen dich und»: dos adultos con alas plegadas abrazan al niño del cumpleaños
shot(37.98, 'W', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'idle') }); put(KID, -4, 0, 30, 0); kidS(KID); actuar(KID, L.lt, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.4, aRz: -.4, aLe: .6, aRe: .6 }]], { T: L.T }); cara(KID, L.T, { expr: 'happy' });
  put(EX[8], -5.8, 0, 31.6, 2.3); put(EX[9], -2.2, 0, 31.6, -2.3); for (const c of [EX[8], EX[9]]) { actuar(c, L.lt, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.5, aRz: -.5, aLe: 1.2, aRe: 1.2, lean: .25, crouch: .15 }]], { T: L.T }); cara(c, L.T, { expr: 'love', eyes: 'happy' }); } alasOn();
  badge3('heart', '', V(-4, 7.5, 31), clamp((L.lt - .2) / .3), .6); orbit(V(-4, 3.2, 31), lerp(11, 9.5, L.k), .1, .12, 44); sh(V(-4, 0, 31), 16); }, [[0, 'hug', .55], [.3, 'cloth', .35]]);
// 30 «sagen, es ist der schönste Tag»: una vecina con alas habla al niño con una sonrisa enorme: «Der schönste Tag!»
shot(39.28, 'I', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'idle') }); put(EX[10], -8, 0, 22, .5); actuar(EX[10], L.lt, [[0, { aRx: 1.1, aRz: .3, aRe: .6, aLx: .4, lean: .15, headX: .15 }]], { T: L.T }); talk(EX[10], L.T, L.t0, L.t1, 'happy'); alasOn();
  put(KID, -11, 0, 25, 2.6); kidS(KID); cara(KID, L.T, { expr: 'smile' }); bubble(EX[10], 'Der schönste Tag!', clamp((L.lt - .2) / .3));
  onFace(EX[10], 4.6, 0, .45, 40, L.k); sh(V(-8, 0, 22), 14); }, [[0, 'kids_laugh', .3], [.25, 'pop', .35]]);
