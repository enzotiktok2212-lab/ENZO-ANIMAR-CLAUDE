// ---------- b: el espadachín, Jonas, el sueño, las noches, el Steinbruch (36,30 – 80,42 s) ----------
const traum = () => { gold(); grade.uniforms.sepia.value = .12; grade.uniforms.vig.value = .5; TINT = 'rgba(255,190,230,.12)'; };
const WY = () => MA.WH + .25;
// el espadachín (yo): en guardia con las dos espadas
function yo(L, x, y, z, ry, pose = null, o = {}) { const c = put(ich, x, y, z, ry); act(c, L, [[0, pose || GUARD]]); espadas(c, o.sw ?? 'up'); cara(c, L.T, { expr: o.expr ?? 'determined', mouth: o.mouth ?? 'flat' }); return c; }
function jon(L, x, y, z, ry, pose = null, o = {}) { const c = put(jonas, x, y, z, ry); act(c, L, [[0, pose || 'idle']]); if (o.sw) jonasSchwert(c, o.sw); cara(c, L.T, { expr: o.expr ?? 'happy', mouth: o.mouth ?? 'grin' }); return c; }

// 1 «Und ich?»: golpe de zoom a mi cara en lo alto de la muralla; giro la cabeza hacia la cámara
shot(36.30, 'Z', 'punch', L => { lager_(); gold(); const [x, z] = MW(-8, -22.6); const k = easeOut(kk(L, 0, .4)); const c = yo(L, x, WY(), z, 0, { ...GUARD(L.T), headY: lerp(.8, 0, k) }, { sw: 'low' });
  onFace(c, 3.4, .1, .4, 40, L.k, 3); },
  [[0, 'whoosh_up', .6], [.15, 'determined_hit', .8]]);
// 2 «Ich bin der beste»: corto un muñeco de paja de un tajo; vuela por los aires
shot(36.91, 'C', 'punch', L => { lager_(); const [x, z] = MW(-4, 4); const k = easeOut(kk(L, .1, .3)); const c = yo(L, x, 0, z + 3.4, PI, CUT(k)); cara(c, L.T, { expr: 'angry', mouth: at(L, .2) ? 'grimace' : 'flat' });
  const f = kk(L, .3, 1); show(PUPPE, x + f * 2, f * 7 - f * f * 5, z - f * 3, f * 6); PUPPE.rotation.z = f * 5; spray(FUR_, 20, V(x, 3.6, z), L.lt, { t0: .3, v: 5, up: 6 }); slash(0, V(x, 3.8, z + 1), 6, .7, .25, L.lt);
  cam([x + 8, 4.4, z + lerp(5, 4, L.k)], [x, 3.4, z + 1.6], 50); },
  [[.22, 'swipe', .8], [.3, 'cortar', 1], [.35, 'thud', .6]]);
// 3 «Schwertkämpfer»: los soldados aplauden; yo con las espadas cruzadas (NR. 1)
shot(37.79, 'S', null, L => { lager_(); const [x, z] = MW(0, 6); const c = yo(L, x, 0, z, 0, { aRx: 1.5, aRz: .6, aRe: .9, aLx: 1.5, aLz: -.6, aLe: .9, headX: -.1 }); cara(c, L.T, { expr: 'smug', mouth: 'smile' });
  [EX[1], EX[3], EX[5], EX[8], EX[10]].forEach((s, i) => soldat(s, L, x - 8 + i * 4, z - 5 - (i % 2) * 2, 0, i, 'clap'));
  NB('NR. 1', L, .1, 'gold', .2, 1); const e = easeInOut(L.k); cam([x + lerp(-3, 2, e), 3.2, z + 9], [x, 4, z], 52); },
  [[0, 'crowd_cheer_small', .7], [.1, 'clap', .5]]);
// 4 «hinter der Mauer»: plano grande: yo en lo alto de la muralla al atardecer, la cámara sube
shot(38.53, 'W', null, L => { lager_(); gold(); const [x, z] = MW(-8, -22.6); yo(L, x, WY(), z, 0, { aRx: 2.8, aRz: .2, aLx: .3 }, { sw: 'up' });
  const e = easeInOut(L.k); cam([x + lerp(12, 8, e), MA.WH + lerp(-2, 4, e), z + 16], [x, MA.WH + 3, z], 50); },
  [[0, 'wind', .6], [.3, 'flag_flutter', .5]]);
// 5 «Zwei Schwerter»: saco las dos espadas de la espalda (2)
shot(39.45, 'F', null, L => { lager_(); const [x, z] = MW(4, 8); const k = easeOut(kk(L, .05, .35)); const c = yo(L, x, 0, z, 0, k < .5 ? { aRx: 3, aLx: 3, aRe: 1.6, aLe: 1.6 } : GUARD(L.T), { sw: k < .5 ? 'back' : 'up' });
  NB('2', L, .3, 'num', .2, 1.3); const e = easeOut(L.k); cam([x + lerp(1.5, .8, e), 3.6, z + lerp(6, 5, e)], [x, 3.6, z], 50); },
  [[.1, 'whoosh', .7], [.3, 'metal_hit', .7], [.32, 'metal_hit', .5]]);
// 6 «ein Kampfstil»: giro con las dos espadas: dos arcos de luz
shot(40.41, 'R', null, L => { lager_(); const [x, z] = MW(4, 8); const c = yo(L, x, 0, z, L.lt * 11, { ...GUARD(L.T), aRz: -1.2, aLz: 1.2, aRx: .4, aLx: .4 }); cara(c, L.T, { expr: 'angry', mouth: 'grimace' });
  slash(0, V(x, 3.6, z), 6, .2, .1, L.lt, 0xbfefff); slash(1, V(x, 3.6, z), 6, 2.4, .4, L.lt, 0xbfefff); dust(V(x, 0, z), L.t0, L.T, 10, .7);
  orb(L.k, V(x, 3.4, z), null, [9, .6, .1, 52], [9, -.3, .16, 52]); },
  [[.1, 'whoosh', .8], [.4, 'whoosh', .8]]);
// 7 «den sonst niemand kennt»: dos soldados intentan copiarlo y se enredan (?)
shot(41.17, 'I', null, L => { lager_(); const [x, z] = MW(-14, 4); [EX[3], EX[8]].forEach((s, i) => { const c = put(s, x + (i ? 2.4 : -2.4), 0, z, i ? -.4 : .4); act(c, L, [[0, { aRx: 2.4, aRz: i ? .8 : -.8, aLx: 2.2, aLz: i ? -1.2 : 1.2, twist: Math.sin(L.T * 5 + i) * .5, lean: .1 }]]); attach(SWX[i], c.aR.hand, [0, -.5, .15], [-PI / 2 + .35, 0, 0], .9); cara(c, L.T, { expr: 'worried', mouth: 'wavy' });
    badge3('q', '?', hp(c).add(V(0, 2.6, 0)), kk(L, .2 + i * .2, .45 + i * .2)); });
  const e = easeInOut(L.k); cam([x + lerp(-1, 1, e), 4.2, z + 9], [x, 3.6, z], 50); },
  [[.2, 'question', .6], [.5, 'hmm', .5]]);
// 8 «und ich weiche allem aus»: me lanzan manzanas y las esquivo todas
shot(42.45, 'B', null, L => { lager_(); const [x, z] = MW(0, 4); const ph = [.1, .45, .8], d = ph.findIndex(p => L.lt < p + .25 && L.lt > p - .15);
  const c = yo(L, x, 0, z, PI / 2, { ...GUARD(L.T), lean: d === 0 ? -.5 : d === 1 ? .5 : d === 2 ? -.4 : .08, crouch: d === 1 ? .5 : .12, twist: d === 2 ? .7 : 0 }); cara(c, L.T, { expr: 'smug', mouth: 'smile' });
  ph.forEach((p, i) => { const f = (L.lt - p + .3) / .6; if (f < 0 || f > 1) return; show(APFEL[i], x + 11 - f * 22, [4.6, 2.6, 4.2][i], z + (i - 1) * .3, 0); APFEL[i].rotation.set(f * 9, f * 5, 0); });
  [EX[5], EX[9]].forEach((s, i) => { const t = put(s, x + 12, 0, z - 2 + i * 4, -PI / 2); act(t, L, [[0, { aRx: 2.6 - Math.max(0, Math.sin(L.T * 8 + i)) * 1.8, aRe: .3 }]]); cara(t, L.T, { expr: 'angry', mouth: 'grimace' }); });
  cam([x + 3, 4.2, z + 11], [x + 2, 3.4, z], 52); },
  [[.05, 'whoosh_ball', .7], [.4, 'whoosh_ball', .7], [.75, 'whoosh_ball', .7]]);
// 9 «was auf mich zukommt»: cámara lenta: me echo hacia atrás y la manzana pasa rozando
shot(43.63, 'G', 'slow', L => { lager_(); const [x, z] = MW(0, 4); const c = yo(L, x, 0, z, PI / 2, { ...GUARD(L.T), lean: -.75, crouch: .35, lLx: .6, lRx: -.6, lLk: .7, headX: .3 }); cara(c, L.T, { expr: 'smug', mouth: 'smile' });
  show(APFEL[0], x + 3 - L.k * 6, 5.2, z, 0); APFEL[0].rotation.set(L.k * 3, L.k * 2, 0);
  orb(L.k, V(x, 3.6, z), null, [8, .9, .05, 48], [7, 2.0, .08, 46]); },
  [[0, 'slowmo', .6], [.3, 'whoosh_soft', .6]]);
// 10 «Ich habe noch nie ein Duell»: duelo: choque de espadas, a mi rival se le escapa la suya
shot(44.66, 'P', 'punch', L => { lager_(); const [x, z] = MW(20, 4); const k = easeOut(kk(L, .15, .35)); const c = yo(L, x - 2, 0, z, PI / 2, CUT(k));
  const r = put(EX[10], x + 2.6, 0, z, -PI / 2); act(r, L, [[0, at(L, .35) ? 'recoil' : { aRx: 2.5, aRe: .3, lean: .1 }]]); cara(r, L.T, { expr: at(L, .35) ? 'shock' : 'angry', mouth: at(L, .35) ? 'o' : 'grimace' });
  if (!at(L, .35)) attach(SWX[1], r.aR.hand, [0, -.5, .15], [-PI / 2 + .35, 0, 0], .9); else { const f = L.lt - .35; show(SWX[1], x + 3 + f * 5, 4 + f * 10 - f * f * 12, z - f * 2, 0); SWX[1].rotation.set(0, 0, f * 14); }
  slash(0, V(x, 4.2, z), 4, .5, .33, L.lt, 0xffe080); FUNK.arc(0, 18, V(x, 4.4, z), V(x + 1, 3, z + 1), (L.lt - .33) * 2.2, { h: 2, w: 3, size: .5 });
  cam([x + 1, 4.4, z + lerp(8, 7, L.k)], [x + .2, 3.8, z], 50); },
  [[.3, 'golpe_metal', 1], [.34, 'sparks', .6], [.4, 'whoosh', .5]]);
// 11 «verloren»: 312 : 0 — los rivales sentados en el suelo frotándose la cabeza, yo en medio
shot(45.84, 'Z', null, L => { lager_(); const [x, z] = MW(20, 4); const c = yo(L, x, 0, z, 0, { aRx: .4, aLx: .4, aRz: .3, aLz: -.3 }, { sw: 'low', expr: 'smug', mouth: 'smile' });
  [EX[10], EX[2], EX[6], EX[11]].forEach((s, i) => { const a = -1.3 + i * .85; const o = sit(s, x + Math.sin(a) * 5, .1, z + Math.cos(a) * 3.6 - 1, a + PI, L, { aRx: 2.6, aRe: 1.8, headX: .3 }); cara(o, L.T, { expr: 'cry', mouth: 'wavy' }); });
  NB('312 : 0', L, .1, 'num', .2, 1.1); const e = easeOut(L.k); cam([x, lerp(7, 6, e), z + lerp(12, 10, e)], [x, 3.4, z], 52); },
  [[0, 'crowd_ohh', .6], [.15, 'ding', .6]]);
// 12 «und kein einziges Tier»: fuera de la muralla, un lobo se lanza y me aparto de un salto
shot(46.62, 'W', null, L => { lager_(); gold(); const [x, z] = MW(0, -40); const k = easeInOut(kk(L, .1, .6)); const c = yo(L, x - k * 2.6, 0, z, PI / 2, { ...GUARD(L.T), lean: -.2, crouch: .3 });
  const w = put(WOLF[2], x + 7 - k * 9, Math.sin(k * PI) * 2.2, z + .6, -PI / 2); act(w, L, [[0, { ...PROWL(L.T, 1), aLx: 2.4, aRx: 2.4, lean: .6 }]]); cara(w, L.T, { expr: 'angry', mouth: 'grimace' }); w.jaw(.8);
  cam([x + 1, 4.2, z - 12], [x, 3.4, z], 52); },
  [[.05, 'growl', .9], [.2, 'whoosh', .7], [.5, 'land', .6]]);
// 13 «hat jemals auch nur»: la garra pasa rozando por encima de mi cabeza (me agacho)
shot(47.77, 'S', null, L => { lager_(); gold(); const [x, z] = MW(0, -40); const k = kk(L, .15, .55); const c = yo(L, x, 0, z, PI / 2, { ...GUARD(L.T), crouch: .7, lean: .4, headX: .2 }); cara(c, L.T, { expr: 'smug', mouth: 'smile' });
  const w = put(WOLF[2], x + 4.2, 0, z - .4, -PI / 2); act(w, L, [[0, { ...PROWL(L.T, 1), aRx: lerp(2.8, .4, k), aRz: lerp(-.4, .6, k), lean: .5 }]]); cara(w, L.T, { expr: 'angry', mouth: 'grimace' });
  slash(0, V(x + 1.6, 5, z), 5, 2.6, .3, L.lt, 0xff6060); cam([x - 4, 3.2, z - 7], [x + 1.6, 3.8, z], 48); },
  [[.28, 'whoosh_dark', .8], [.3, 'growl_low', .6]]);
// 14 «ein Haar von mir berührt»: primer plano de mi pelo plateado intacto (0 HAARE)
shot(49.02, 'C', 'punch', L => { lager_(); gold(); const [x, z] = MW(0, -40); const c = yo(L, x, 0, z, PI + .3, null, { sw: 'low', expr: 'smug', mouth: 'smile' });
  NB('0 HAARE', L, .1, 'num', .2, 1); onFace(c, 3.2, .5, .3, 40, L.k, 2.7); },
  [[0, 'sparkle', .6], [.1, 'ding_soft', .5]]);
// 15 «Die Leute schauen zu mir auf»: la gente del campamento me mira desde abajo; yo en lo alto de la muralla
shot(50.17, 'R', null, L => { lager_(); gold(); const [x, z] = MW(-8, -22.6); yo(L, x, WY(), z, 0, { aRx: 2.8, aLx: .3 }, { sw: 'up' });
  [EX[0], EX[4], KIDS[1], EX[7], EX[11], KIDS[2]].forEach((s, i) => { const c = put(s, x - 6 + i * 2.4, 0, -12 - (i % 2) * 2.4, PI); act(c, L, [[0, { headX: -.45, aRx: i % 2 ? 2.8 : .2, aRz: .2 }]]); cara(c, L.T, { expr: 'joy', mouth: 'open_smile' }); });
  const e = easeInOut(L.k); cam([x + 3, lerp(2.4, 3.6, e), -2], [x, MA.WH + 2, z], 56); },
  [[0, 'crowd_ohh', .6], [.4, 'cheer_kids', .4]]);
// 16 «Manche bieten mir sogar»: un hombre rico se acerca con un saco de dinero
shot(51.47, 'I', null, L => { lager_(); const [x, z] = MW(-20, 2); const c = yo(L, x - 2.4, 0, z, PI / 2, CROSS, { sw: 'back', expr: 'sus' });
  const r = put(EX[9], x + 3 - kk(L, 0, .6) * 1.6, 0, z, -PI / 2); act(r, L, [[0, walkP(L.T, 2)], [.6, { aRx: 1.3, aLx: 1.3, aRe: .4, aLe: .4 }]]); cara(r, L.T, { expr: 'happy', mouth: 'grin' }); attach(SACK, r.aR.hand, [.4, -1.6, .6], [0, 0, 0], .7);
  cam([x - 4.4, 4.8, z + 5.4], [x + 1.2, 3.6, z], 50); },
  [[0, 'steps', .5], [.6, 'coins', .7]]);
// 17 «fünfzigtausend Euro»: lluvia de billetes (50.000 €)
shot(52.62, 'B', 'punch', L => { lager_(); const [x, z] = MW(-20, 2); const r = put(EX[9], x + 1.4, 0, z, -PI / 2); act(r, L, [[0, { aRx: 2.6, aLx: 2.6, aRz: .4, aLz: -.4 }]]); cara(r, L.T, { expr: 'joy', mouth: 'open_smile' });
  const c = yo(L, x - 2.4, 0, z, PI / 2, CROSS, { sw: 'back', expr: 'shock', mouth: 'o' });
  BILLS.forEach((b, i) => { const r_ = RNG(i * 7 + 1); const t = (L.lt * .9 + r_()) % 1; show(b, x - 4 + r_() * 8, 10 - t * 10, z - 2 + r_() * 4, 0); b.rotation.set(t * 6 + i, t * 4, i); });
  NB('50.000 €', L, .1, 'gold', .2, 1.15); const e = easeOut(L.k); cam([x - .5, 4.4, z + lerp(10, 8.5, e)], [x - .5, 4, z], 52); },
  [[0, 'money_rain', .8], [.1, 'cash_reg', .7]]);
// 18 «damit ich ihnen»: varios se arrodillan y suplican con las manos juntas
shot(54.02, 'F', null, L => { lager_(); const [x, z] = MW(-20, 2); [EX[9], EX[4], EX[12]].forEach((s, i) => { const c = put(s, x + 1 + i * 2.4, -.9, z - 1 + i * 1.2, -PI / 2 - .3); act(c, L, [[0, { aRx: 1.6 + Math.sin(L.T * 9 + i) * .15, aLx: 1.6 + Math.sin(L.T * 9 + i) * .15, aRz: -.45, aLz: .45, aRe: .7, aLe: .7, lLx: 1.4, lRx: 1.4, lLk: 1.6, lRk: 1.6, headX: -.2 }]]); cara(c, L.T, { expr: 'worried', mouth: 'wavy' }); });
  const e = easeInOut(L.k); cam([x - 3, lerp(3.2, 4, e), z + 8], [x + 3, 2.8, z], 52); },
  [[0, 'cloth', .5], [.2, 'whimper', .5]]);
// 19 «meinen Stil beibringe»: niego con la cabeza, brazos cruzados
shot(54.68, 'S', null, L => { lager_(); const [x, z] = MW(-20, 2); const c = yo(L, x - 2.4, 0, z, PI / 2 + .5, { ...CROSS, headY: Math.sin(L.T * 9) * .35 }, { sw: 'back', expr: 'sus', mouth: 'flat' });
  onFace(c, 4.4, -.2, -.2, 42, L.k, 3.8); },
  [[.1, 'hmph', .6]]);
// 20 «Aber ich nehme immer nur»: levanto un dedo (1)
shot(55.65, 'Z', 'punch', L => { lager_(); const [x, z] = MW(6, 10); const c = yo(L, x, 0, z, 0, { aRx: 2.3, aRe: .9, aRz: .1, aLx: .2, headX: -.05 }, { sw: 'back', expr: 'determined', mouth: 'flat' });
  NB('1', L, .1, 'num', .2, 1.4); onFace(c, 5.4, -.6, .3, 46, L.k, 4.6); },
  [[0, 'determined_hit', .7]]);
// 21 «einen Schüler»: una fila de aspirantes… señalo al último (1 SCHÜLER)
shot(56.66, 'W', null, L => { lager_(); const [x, z] = MW(6, 10); const c = yo(L, x - 6, 0, z, PI / 2, 'point', { sw: 'back', expr: 'determined' });
  [EX[1], EX[3], EX[6], EX[8]].forEach((s, i) => { const o = put(s, x - 2 + i * 2.6, 0, z, -PI / 2); act(o, L, [[0, { headX: -.05, aLx: .1 }], [.3, 'slump']]); cara(o, L.T, { expr: at(L, .3) ? 'sad' : 'happy', mouth: 'flat' }); });
  NB('1 SCHÜLER', L, .1, 'gold', .2, .95); const e = easeInOut(L.k); cam([x + lerp(-6, -1, e), 4.6, z + 10], [x + lerp(-2, 3, e), 3.6, z], 50); },
  [[0, 'steps', .5], [.3, 'sigh', .5]]);
// 22 «Gerade heißt er Jonas»: zoom lento a Jonas con la espada al hombro (JONAS)
shot(57.66, 'G', 'slow', L => { lager_(); gold(); const [x, z] = MW(14, 10); const c = jon(L, x, 0, z, -.3, { aRx: 2.6, aRz: .3, aRe: 1.9, aLx: .1, aLz: -.1, headX: .05 }, { expr: 'happy', mouth: 'grin' });
  attach(SW[2], c.aR.hand, [0, -.5, .15], [PI + .2, 0, 0], 1); tag(c, 'JONAS', kk(L, .6, .9), 2.8); onFace(c, 7, -1.2, .2, 48, easeInOut(L.k), 4.2); },
  [[.6, 'pop', .6]]);
// 23 «Er kämpft gut»: Jonas parte un muñeco de paja
shot(59.15, 'C', 'punch', L => { lager_(); const [x, z] = MW(14, 10); const k = easeOut(kk(L, .1, .3)); const c = jon(L, x, 0, z, PI, { ...CUT(k), aLx: .4, aLz: .2 }, { sw: 'up', expr: 'determined', mouth: 'grimace' });
  const f = kk(L, .3, 1); show(PUPPE, x - f * 1.5, f * 5 - f * f * 4, z - 3.2 - f * 2, PI); PUPPE.rotation.x = -f * 4; spray(FUR_, 18, V(x, 3.4, z - 3), L.lt, { t0: .28 }); slash(0, V(x, 3.8, z - 2.4), 5, -.6, .25, L.lt);
  cam([x - 7, 4.2, z - 3], [x, 3.4, z - 1.6], 50); },
  [[.2, 'swipe', .7], [.28, 'cortar', 1], [.4, 'thud', .5]]);
// 24 «das muss ich zugeben»: yo, brazos cruzados, asiento a regañadientes; Jonas entrena detrás
shot(60.21, 'P', null, L => { lager_(); const [x, z] = MW(14, 10); const c = yo(L, x - 3, 0, z + 7, PI + .5, { ...CROSS, headX: Math.max(0, Math.sin(L.T * 7)) * .25 }, { sw: 'back', expr: 'sus', mouth: 'flat' });
  const j = jon(L, x, 0, z, PI + .3, { ...CUT((L.T * 1.4) % 1) }, { sw: 'up', expr: 'determined' });
  cam([x - 6, 4.6, z + 12], [x - 2.4, 3.6, z + 4.6], 50); },
  [[0, 'hmm_m', .6], [.3, 'swipe', .4]]);
// 25 «Aber eine Sache an ihm»: primer plano: me tiembla un ojo
shot(61.25, 'R', null, L => { lager_(); const [x, z] = MW(14, 10); const c = yo(L, x - 3, 0, z + 7, PI + .5, CROSS, { sw: 'back', expr: 'angry', mouth: 'grimace' }); cara(c, L.T, { expr: 'angry', mouth: 'grimace', eyes: Math.sin(L.T * 30) > .3 ? 'closed' : undefined });
  onFace(c, 3.6, .1, -.3, 40, L.k, 3.2); },
  [[.1, 'twitch', .7]]);
// 26 «halte ich nicht aus»: me llevo la mano a la cara; detrás Jonas abraza a una oveja de peluche hecha de paja
shot(62.35, 'I', null, L => { lager_(); const [x, z] = MW(14, 10); const c = yo(L, x - 3, 0, z + 7, PI + .5, 'facepalm', { sw: 'back', expr: 'angry', mouth: 'grimace' });
  const j = jon(L, x + 1, 0, z + 1, PI - .4, { aLx: 1.5, aRx: 1.5, aLz: -.6, aRz: .6, aLe: 1.1, aRe: 1.1, headY: Math.sin(L.T * 3) * .2 }, { expr: 'joy', mouth: 'open_smile' }); show(PUPPE, x + 1.2, 0, z + 2.4, PI);
  badge3('heart', '', hp(j).add(V(0, 2.4, 0)), kk(L, .3, .6), .5); cam([x - 6.5, 4.4, z + 14], [x - 1.6, 3.6, z + 4], 50); },
  [[0, 'sigh_deep', .6], [.3, 'hug', .5]]);
// 27 «Er hat diesen dummen Traum»: de noche junto a la hoguera: Jonas mira las estrellas, soñando
shot(63.56, 'F', null, L => { nachtLager_(); const [x, z] = MW(-10, 18); fire(0, 26, V(x, .3, z), L.T, 1.1); const j = sit(jonas, x + 3.2, .1, z, -PI / 2 + .3, L, { headX: -.4, aRx: .4, aLx: .4 }); cara(j, L.T, { expr: 'happy', mouth: 'smile' });
  const c = sit(ich, x - 3.2, .1, z + .6, PI / 2 - .3, L, CROSS); cara(c, L.T, { expr: 'sus', mouth: 'flat' }); espadas(c, 'back');
  for (let i = 0; i < 3; i++) badge3('heart', '', hp(j).add(V(Math.sin(i * 2) * .8, 2.2 + ((L.lt * .7 + i / 3) % 1) * 2.4, 0)), 1, .3);
  const e = easeInOut(L.k); cam([x + lerp(-1, 1, e), 4.2, z + 10], [x, 3, z], 50); },
  [[0, 'fire_crackle', .7], [.2, 'crickets', .5], [.5, 'dream', .5]]);
// 28 «dass Menschen und Tiere»: EL SUEÑO (dorado): un hombre y un lobo se dan la mano en la plaza
shot(64.94, 'B', null, L => { traum(); use('D'); const m = put(EX[3], -1.6, 0, 0, PI / 2); const w = put(WOLF[3], 1.6, 0, 0, -PI / 2); const s = Math.sin(L.T * 14) * .12;
  act(m, L, [[0, { aRx: 1.5 + s, aRe: .2, aRz: -.15 }]]); act(w, L, [[0, { aRx: 1.5 + s, aRe: .2, aRz: -.15 }]]); cara(m, L.T, { expr: 'happy', mouth: 'open_smile' }); cara(w, L.T, { expr: 'happy', mouth: 'smile' });
  badge3('heart', '', V(0, 7.6, 0), kk(L, .2, .5), .5); const e = easeInOut(L.k); cam([lerp(-2, 2, e), 4.4, 8], [0, 3.8, 0], 50); },
  [[0, 'dream', .6], [.2, 'handshake', .6]]);
// 29 «eines Tages wieder»: el sueño: niños montados en un rinoceronte que pasea
shot(65.90, 'S', null, L => { traum(); use('D'); const x = -10 + L.lt * 3; const r = put(RHINO[0], x, 0, 0, PI / 2); act(r, L, [[0, walkP(L.T, 1)]]); cara(r, L.T, { expr: 'happy', mouth: 'smile' });
  [KIDS[0], KIDS[2]].forEach((k_, i) => { const c = put(k_, x - .6 - i * 1.6, 5.6, 0, PI / 2); act(c, L, [[0, { aRx: 2.8, aLx: 2.8, aRz: .3, aLz: -.3, lLx: 1.4, lRx: 1.4, lLz: .4, lRz: -.4 }]]); laughF(c, L.T + i); });
  cam([x + 4, 6, 11], [x, 5.4, 0], 50); },
  [[0, 'kids_laugh', .6], [.3, 'heavy_step', .5]]);
// 30 «zusammenleben»: el sueño: humanos y animales comen juntos en una mesa larga
shot(66.58, 'Z', null, L => { traum(); use('D'); const M_ = [EX[5], BAER[0], EX[7], SCHAF[1], KIDS[3], BIBER[0]];
  M_.forEach((c, i) => { const o = sit(c, -5 + (i % 3) * 5, 1.3, i < 3 ? -3 : 3, i < 3 ? 0 : PI, L, { aRx: 1.2 + Math.max(0, Math.sin(L.T * 6 + i)) * .6, aRe: 1.2, aLx: .9, aLe: .6 }); laughF(o, L.T + i); });
  show(HSTAND, 0, 0, 0, 0); HK.forEach((h, i) => show(h, -4 + i * 4, 2.6, 0, 0));
  const e = easeInOut(L.k); orb(e, V(0, 3, 0), null, [15, -.6, .35, 50], [14, .4, .32, 50]); },
  [[0, 'picnic_laugh', .6], [.3, 'cutlery', .5]]);
// 31 «Glücklich bis ans Ende»: Jonas en medio, del brazo de un niño y de una oveja; la burbuja del sueño explota
shot(67.78, 'P', null, L => { traum(); use('D'); const j = jon(L, 0, Math.abs(Math.sin(L.T * 6)) * .3, 0, 0, { aLz: .9, aRz: -.9, aLx: .3, aRx: .3 }, { expr: 'joy', mouth: 'open_smile' });
  [SCHAF[0], KIDS[1]].forEach((c, i) => { const o = put(c, i ? 2.4 : -2.4, Math.abs(Math.sin(L.T * 6 + 1)) * .3, 0, 0); act(o, L, [[0, { aLz: i ? .9 : .2, aRz: i ? -.2 : -.9, aLx: .3, aRx: .3 }]]); laughF(o, L.T); });
  for (let i = 0; i < 4; i++) badge3('heart', '', V(-3 + i * 2, 7 + ((L.lt + i / 4) % 1) * 3, 0), 1, .38);
  NB('GLÜCKLICH', L, .1, 'gold', .2, .9); const e = easeOut(L.k); cam([0, 4.4, lerp(11, 9, e)], [0, 4, 0], 50); FX2D.push(c => { const f = kk(L, 1.25, 1.54); if (f <= 0) return; c.fillStyle = `rgba(255,255,255,${Math.sin(f * PI) * .9})`; c.fillRect(0, 0, W, H); }); },
  [[0, 'laugh_family', .5], [.2, 'sparkle', .5], [1.25, 'pop_big', .8]]);
// 32 «Dann verschwand Jonas»: de noche: la esterilla de Jonas está vacía; me despierto y miro
shot(69.32, 'G', null, L => { nachtLager_(); const [x, z] = MW(-24, 14); show(ROLL[0], x, 0, z, 0); show(ROLL[1], x + 3.2, 0, z, 0); const c = put(ich, x + 3.2, 0, z + .6, 0); c.root.rotation.x = -PI / 2 + kk(L, .1, .6) * 1.1; c.root.position.y = .6;
  act(c, L, [[0, { headY: -.7, aRx: .3, aLx: .3 }]]); cara(c, L.T, { expr: 'sus', mouth: 'flat' }); badge3('q', '?', V(x, 2.8, z), kk(L, .4, .7));
  const e = easeInOut(L.k); cam([x + 1.6, lerp(7, 6, e), z + 6.4], [x + 1.4, .8, z], 50); },
  [[0, 'crickets', .6], [.3, 'blanket', .5], [.5, 'question', .5]]);
// 33 «jede Nacht»: Jonas sube a escondidas por la escalera de la muralla, a la luz de la luna
shot(70.26, 'C', null, L => { nachtLager_(); const [x, z] = MW(24, -19.4); const y = 3 + L.lt * 4; const c = put(jonas, x, y, z + 1.2 - y * .12, PI); const s = Math.sin(L.T * 10);
  act(c, L, [[0, { aRx: 2.8 + s * .2, aLx: 2.8 - s * .2, lLx: .9 + s * .5, lRx: .9 - s * .5, lLk: .9, lRk: .9 }]]); cara(c, L.T, { expr: 'happy', mouth: 'smile' });
  badge('cyan', 'JEDE NACHT', W / 2, H * .2, L.lt / .3, 1, .75); cam([x + 8, y + 1, z + 10], [x, y + 2, z], 50); },
  [[0, 'ladder_steps', .7], [.3, 'wood_creak', .4]]);
// 34 «Immer wenn ich ihn fragte, wohin er geht»: de día le pregunto; él se encoge de hombros (?)
shot(71.12, 'W', null, L => { lager_(); const [x, z] = MW(-4, 12); const c = yo(L, x - 2, 0, z, PI / 2, { aRx: 1.2, aRe: .8, aRz: .1, headX: .05 }, { sw: 'back', expr: 'sus' }); talk(c, L.T, 71.12, 72.42, 'sus');
  const j = jon(L, x + 2, 0, z, -PI / 2, at(L, .9) ? 'shrug' : 'idle', { expr: 'happy', mouth: 'smile' });
  badge3('q', '?', hp(c).add(V(0, 2.6, 0)), kk(L, .3, .6)); const e = easeInOut(L.k); cam([x + lerp(-1, 1, e), 4.4, z + 9], [x, 3.8, z], 50); },
  [[0, 'hmm_m', .6], [.9, 'cloth', .5]]);
// 35 «grinste er nur»: primer plano: Jonas sonríe de oreja a oreja
shot(72.66, 'R', 'punch', L => { lager_(); const [x, z] = MW(-4, 12); const j = jon(L, x + 2, 0, z, -PI / 2 + .3, { headZ: .15 }, { expr: 'joy', mouth: 'grin' }); onFace(j, 3.6, .1, .2, 40, L.k, 3.2); },
  [[0, 'chuckle_m', .6]]);
// 36 «wie ein Idiot»: Jonas con la cabeza ladeada, sonrisa tonta (IDIOT)
shot(73.54, 'F', null, L => { lager_(); const [x, z] = MW(-4, 12); const j = jon(L, x + 2, 0, z, -PI / 2 - .3, { headZ: -.35 + Math.sin(L.T * 4) * .1, aLz: .4, aRz: -.4 }, { expr: 'joy', mouth: 'open_smile' });
  NB('IDIOT', L, .1, 'red', .2, 1); const e = easeInOut(L.k); cam([x + lerp(4, 3, e), 2.6, z + 5], [x + 2, 4.2, z], 50); },
  [[0, 'boing', .5], [.2, 'laugh_m', .4]]);
// 37 «und sagte: Eines Tages»: Jonas, mano en el pecho, mira hacia la muralla al atardecer
shot(74.34, 'I', null, L => { lager_(); gold(); const [x, z] = MW(-4, 12); const j = jon(L, x + 2, 0, z, PI - .3, { aLx: 1.6, aLz: -.9, aLe: 1.6, headX: -.2 }, { expr: 'happy', mouth: 'smile' }); talk(j, L.T, 74.87, 75.51, 'happy');
  onFace(j, 4.4, -.2, -.3, 44, L.k, 3.8); },
  [[0, 'wind_soft', .5], [.2, 'story_hum', .4]]);
// 38 «habe ich eine Familie»: FAMILIE: corazones; Jonas sonríe mirando la luna que sale tras la muralla
shot(75.51, 'B', 'slow', L => { lager_(); gold(); const [x, z] = MW(-4, 12); const j = jon(L, x + 2, 0, z, PI, { aLx: 1.6, aLz: -.9, aLe: 1.6, headX: -.3 }, { expr: 'joy', mouth: 'smile' }); talk(j, L.T, 75.51, 76.5, 'happy');
  for (let i = 0; i < 3; i++) badge3('heart', '', hp(j).add(V(-1 + i, 2.4 + ((L.lt + i / 3) % 1) * 2, 0)), 1, .4);
  NB('FAMILIE', L, .2, 'heart', .2, .95); const e = easeInOut(L.k); cam([x + 2, lerp(3, 4, e), z + lerp(7, 5.5, e)], [x + 2, lerp(5, 4.4, e), z - 6], 50); },
  [[0, 'hearts', .6], [.3, 'sparkle', .4]]);
// 39 «Also folgte ich ihm eines Nachts»: de noche, me asomo tras una tienda: Jonas se escabulle
shot(76.55, 'P', null, L => { nachtLager_(); const [x, z] = MW(34, 14); const c = put(ich, x - 3.6, 0, z + 3, PI - .6); act(c, L, [[0, { ...GEST.sneak, lean: .3, headY: .3 }]]); cara(c, L.T, { expr: 'sus', mouth: 'flat' }); espadas(c, 'back');
  const j = put(jonas, x + 2 + L.lt * 2.4, 0, z - 6, PI / 2 + .3); act(j, L, [[0, { ...walkP(L.T, 1), ...GEST.sneak }]]); cara(j, L.T, { expr: 'happy', mouth: 'smile' });
  cam([x - 6.4, 4.6, z + 8], [x, 3, z - 4], 50); },
  [[0, 'sneak_steps', .6], [.2, 'crickets', .4]]);
// 40 «eines Nachts»: le sigo de puntillas, con el sombrero bajo, por el camino a la luz de la luna
shot(77.50, 'S', null, L => { nachtLager_(); const [x, z] = MW(30, 0); const c = put(ich, x + L.lt * 3, 0, z, PI / 2); act(c, L, [[0, { ...walkP(L.T * .8, 0), ...GEST.sneak }]]); cara(c, L.T, { expr: 'sus', mouth: 'flat' }); espadas(c, 'back');
  const e = easeInOut(L.k); cam([x + L.lt * 3 + lerp(4, 2, e), 3.2, z + 7], [x + L.lt * 3, 3.4, z], 48); },
  [[0, 'tiptoe', .6]]);
// 41 «über die Mauer»: los dos saltan al otro lado de la muralla, bajo la luna (vista desde fuera)
shot(78.28, 'G', null, L => { nachtLager_(); const [x, z] = MW(24, -24); const f = kk(L, 0, .7); const j = put(jonas, x + 3, lerp(MA.WH + .5, 0, f * f), lerp(z - 1, z - 7, f), PI); act(j, L, [[0, { aRx: 2.8, aLx: 2.8, lLx: .6, lRx: -.4 }]]); cara(j, L.T, { expr: 'joy', mouth: 'open_smile' });
  const c = put(ich, x, WY(), z - 1.4, PI); act(c, L, [[0, { ...GEST.sneak, crouch: .5 }]]); cara(c, L.T, { expr: 'sus', mouth: 'flat' }); espadas(c, 'back');
  cam([x + 6, 6, z - 30], [x + 1.6, MA.WH * .55, z], 54); },
  [[0, 'whoosh_down', .6], [.65, 'land', .7]]);
// 42 «bis zum alten Steinbruch»: el viejo Steinbruch a la luz de la luna: la grúa oxidada; nosotros dos pequeños
shot(79.20, 'W', 'slow', L => { bruch_(); const [x, z] = SBW(0, 20); const j = put(jonas, x + 2 + L.lt * 2, 0, z, PI); act(j, L, [[0, walkP(L.T, 1)]]); const c = put(ich, x - 3, 0, z + 6, PI); act(c, L, [[0, GEST.sneak]]); espadas(c, 'back');
  NB('STEINBRUCH', L, .3, 'cyan', .2, .85); const e = easeInOut(L.k); cam([x + lerp(-4, -2, e), lerp(14, 11, e), z + lerp(24, 20, e)], [x + 6, 9, z - 30], 52); },
  [[0, 'wind_night', .6], [.3, 'owl', .5]]);
