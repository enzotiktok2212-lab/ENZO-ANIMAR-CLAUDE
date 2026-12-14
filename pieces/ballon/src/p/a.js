// ---------- a: gancho y la regla de los globos (0 – 27,5 s) ----------
// ayudas de escenario
function stadt(L, o = {}) { use('MP'); if (o.dusk) { setEnv('eve', .42); dusk(); } else { setEnv('day', .42); day(); sun.color.setRGB(1, .9, .76); } setLights(o.dusk ? .9 : 0); }
function feld(L, o = {}) { use('KM'); setEnv('day', .42); day(); setLights(.5); }
function kueche(L, o = {}) { use('KU'); setEnv('room', .5); inside(o.h ?? 1.05, o.fill ?? 50); CEIL = 15.6; if (o.dim) { renderer.toneMappingExposure = .86; TINT = 'rgba(20,20,50,.12)'; } }
function zimmer(L, o = {}) { use('ZP'); setEnv('room', .5); CEIL = 15.6; if (o.night) { inside(.6, 7); renderer.toneMappingExposure = .82; TINT = 'rgba(12,16,64,.30)'; FILL.color.setRGB(.62, .7, 1); } else inside(); }
function flurS(L, o = {}) { use('FL'); setEnv('room', .5); inside(); CEIL = 15.6; }
function haus(L, o = {}) { use('PH'); if (o.night) { setEnv('night', .32); night(34); setLights(1.6); TINT = 'rgba(10,14,60,.18)'; } else { setEnv('day', .42); day(); } }
// carrusel: silla i con el personaje sentado mirando en el sentido de la marcha
function rider(c, i, L, pose = {}) { const S = KM.SEATS[i]; attach(c.root, S.seat, [0, sitY(c, .2), .1]); actuar(c, 0, [[0, sitPose({ aLx: 1.0, aRx: 1.0, aLz: .25, aRz: .25, aLe: 1.6, aRe: 1.6, ...pose })]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
// estrellas fugaces (2D) en la parte alta del cuadro
function sterne(T, n = 3, seed = 1, y0 = .05, y1 = .4) { FX2D.push(c => { c.save(); for (let i = 0; i < n; i++) { const r = RNG(seed * 31 + i * 7); const per = 1.1 + r() * .9, ph = ((T + r() * per) % per) / per; if (ph > .55) continue; const k = ph / .55;
  const x0 = W * (.15 + r() * .9), y = H * (y0 + r() * (y1 - y0)), dx = -W * .55, dy = H * .18; const x = x0 + dx * k, yy = y + dy * k; const g = c.createLinearGradient(x, yy, x - dx * .25, yy - dy * .25); g.addColorStop(0, `rgba(255,255,240,${.95 * Math.sin(k * PI)})`); g.addColorStop(1, 'rgba(255,255,240,0)');
  c.strokeStyle = g; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, yy); c.lineTo(x - dx * .25, yy - dy * .25); c.stroke(); c.fillStyle = `rgba(255,255,255,${Math.sin(k * PI)})`; c.beginPath(); c.arc(x, yy, 7, 0, 7); c.fill(); } c.restore(); }); }
// corazón que late (2D) sobre un punto 3D
function herz(p3, T, k = 1) { FX2D.push(c => { const [x, y, z] = proj(p3); if (z >= 1) return; const b = 1 + Math.max(0, Math.sin(T * 9)) ** 6 * .25; c.save(); c.translate(x, y); c.scale(b * k * 1.5, b * k * 1.5); c.fillStyle = '#ff3a5a'; c.strokeStyle = '#4a0010'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 40); c.bezierCurveTo(-90, -20, -50, -90, 0, -40); c.bezierCurveTo(50, -90, 90, -20, 0, 40); c.fill(); c.stroke(); c.restore(); }); }
const PT = (x, y, z) => V(x, y, z);

// 1 «In dieser Stadt gilt:» golpe de zoom sobre la plaza: todo el mundo pasea con su globo; Paul en el centro
shot(0, 'W', null, L => { stadt(L); walk(paul, L, 0, 14, 0, 2.4, 0, 'happy');
  crowdAt(L, 0, 10, 18, 6, 24, 3, { mode: i => i % 4 === 3 ? 'talk' : 'walk', full: true });
  cm([0, 11, 32, 0, 8, 17, 52], [0, 9.6, 27, 0, 7.6, 17.5, 52], L.k, easeOut); sh(V(0, 0, 10), 50); }, [[0, 'crowd', .5], [.3, 'pop', .4]]);
// 2 «Wenn dein Ballon jemals wegfliegt,» la cuerda se le escapa de la mano a un señor
shot(1.2, 'F', null, L => { stadt(L); const c = EX[3]; put(c, 6, 0, 16, -.2); const k = clamp((L.lt - .15) / .6);
  actuar(c, L.lt, [[0, { aLx: .4, aLz: .2 }], [.35, { aLx: 2.4, aLz: .3, aLe: .1, headX: -.4, lean: -.1 }]], { T: L.T }); cara(c, L.T, { expr: L.lt > .3 ? 'shock' : 'happy', mouth: L.lt > .3 ? 'o' : 'smile' });
  const h0 = PT(6.6, 3, 16); const p = h0.clone().add(V(Math.sin(L.T * 3) * .4, 6 + k * k * 16, -k * 3)); loseBal(c, L.T, p, k); crowdAt(L, 6, 10, 6, 7, 16, 5, { mode: 'walk' });
  cm([8, 7, 34, 6, 9, 16, 46], [8, 8, 32, 6, 13, 14, 46], L.k); sh(V(6, 0, 16), 30); }, [[.25, 'whoosh_up', .6], [.3, 'gasp', .5]]);
// 3 «stirbst du.» el globo ya es un punto en el cielo; el señor cae al suelo; la gente se tapa la boca
shot(wt('stirbst') - .03, 'C', 'punch', L => { stadt(L); const c = EX[3]; const k = clamp(L.lt / .35); put(c, 6, 0, 16, -.2); c.root.rotation.order = 'YXZ'; c.root.rotation.x = -k * 1.45; c.root.position.z -= k * 1.2;
  actuar(c, 0, [[0, { aLx: .4 + k, aRx: .4 + k, aLz: .8, aRz: .8, headX: -.2 }]], { T: L.T, weight: false }); cara(c, L.T, { eyes: 'closed', mouth: 'o', noBlink: true }); noBal(c);
  crowdAt(L, 6, 14, 7, 6, 12, 7, { mode: 'shock', face: V(6, 2, 16) });
  cm([12, 10, 30, 6, 2, 14, 48], [11, 9, 27, 6, 2, 14, 48], L.k); sh(V(6, 0, 16), 30); }, [[.05, 'thud', .7], [.1, 'gasp', .5]]);
// 4 «Denn jeder hier wird mit einem Ballon …» el bebé en su cochecito, con un globito diminuto en la muñeca; mamá sonríe
shot(wt('Denn', 1, 3) - .02, 'Z', null, L => { stadt(L); show(WAGEN, -6, 0, 18, .4); put(baby, -6, 2.6, 17.4, .4); baby.blob.visible = false; actuar(baby, 0, [[0, sitPose({ aLx: 1.6 + Math.sin(L.T * 6) * .3, aLz: .3, aRx: 1.2 })]], { T: L.T, weight: false }); grin(baby, L.T);
  put(mama, -6.5, 0, 22.4, .3 + PI); actuar(mama, 0, [[0, { aLx: 1.1, aRx: 1.1, aLe: .6, aRe: .6, lean: .1 }]], { T: L.T }); cara(mama, L.T, { expr: 'happy' }); bal(baby, L.T, { len: 2.6 });
  crowdAt(L, -6, 10, 6, 9, 18, 9, { mode: 'walk' });
  orb(L.k, V(-6, 4.6, 18), null, [17, .6, .18, 44], [13, .45, .2, 44]); sh(V(-6, 0, 18), 30); }, [[.1, 'baby_laugh', .5], [.4, 'pop', .3]]);
// 5 «… am Handgelenk geboren.» primer plano de la muñequita con el lazo de la cuerda
shot(wt('am', 1, 4) - .02, 'S', null, L => { stadt(L); show(WAGEN, -6, 0, 18, .4); put(baby, -6, 2.6, 17.4, .4); baby.blob.visible = false; actuar(baby, 0, [[0, sitPose({ aLx: 1.9 + Math.sin(L.T * 5) * .25, aLz: .35, aRx: 1.0 })]], { T: L.T, weight: false }); grin(baby, L.T); bal(baby, L.T, { len: 2.4 });
  POST.push(() => { const h = handP(baby, 'L'); cam([h.x + 2.4, h.y + 1.4, h.z + 3.2], [h.x, h.y + .9, h.z], 40 + L.k * -4); }); sh(V(-6, 0, 18), 20); }, [[.1, 'tie', .5], [.5, 'baby_laugh', .3]]);
// 6 «In ihm steckt dein Leben.» el globo late como un corazón
shot(wt('In', 1, 5.5) - .02, 'I', null, L => { stadt(L); walk(paul, L, 2, 14, 0, .8, 0, 'happy'); const b = PT(2, 10, 14);
  POST.push(() => { const p = balPlace(paul, L.T, {}); const pl = 1 + Math.max(0, Math.sin(L.T * 9)) ** 6 * .08; paul.bal.scale.multiplyScalar(pl); herz(p.clone().add(V(0, 2.2 * paul.bsize, 0)), L.T, .9); });
  orb(L.k, V(2, 10, 15), null, [16, .3, .05, 46], [12, .25, .02, 46]); sh(V(2, 0, 14), 30); }, [[0, 'heartbeat', .7], [.5, 'heartbeat', .6]]);
// 7 «Er wächst mit dir mit.» fila: bebé, niño, adulto, abuelo — globos cada vez más grandes (travelling lateral)
shot(wt('Er', 1, 6.9) - .02, 'W', null, L => { stadt(L); show(WAGEN, -12, 0, 10, 0); put(baby, -12, 2.6, 9.4, 0); baby.blob.visible = false; actuar(baby, 0, [[0, sitPose({ aLx: 1.6, aRx: 1.2 })]], { T: L.T, weight: false }); grin(baby, L.T); bal(baby, L.T, { len: 2.4 });
  put(EX[12], -4, 0, 10, 0); cara(EX[12], L.T, { expr: 'happy' }); EX[12].root.scale.setScalar(.75); put(papa, 4, 0, 10, 0); cara(papa, L.T, { expr: 'happy' }); put(opa, 12, 0, 10, 0); cara(opa, L.T, { expr: 'happy' });
  for (const [c, i] of [[EX[12], 1], [papa, 2], [opa, 3]]) actuar(c, 0, [[0, { aRx: .2 + Math.sin(L.T * 2 + i) * .1, headY: Math.sin(L.T + i) * .2 }]], { T: L.T });
  EX[12].bsize = 1.3; papa.bsize = 2.1; bal(EX[12], L.T, { len: 5 }); POST.push(() => { EX[12].bsize = 1.6; });
  cm([-14, 9, 40, -10, 9, 10, 52], [8, 11, 42, 10, 11, 10, 52], L.k); sh(V(0, 0, 10), 40); }, [[.1, 'inflate', .5], [.6, 'inflate', .6]]);
// 8 «Und mit zwölf stößt deiner schon an jede Zimmerdecke.» Paul en su cuarto: su globo aplastado contra el techo; «12»
shot(wt('Und', 1, 7.9) - .02, 'Z', null, L => { zimmer(L); put(paul, ZPX + 4, 0, -2, -.3); actuar(paul, L.lt, [[0, { aLx: .6, aLz: .3, headX: -.4 }], [.6, { aLx: 1.0, aLz: .3, headX: -.5, aRx: 2.4, aRz: .2 }]], { T: L.T }); cara(paul, L.T, { expr: 'smug', eyes: 'up' });
  bal(paul, L.T, { len: 14 }); badge('num', '12', W * .5, H * .17, (L.lt - .25) / .2, 1, 1.3);
  cm([ZPX + 5.6, 5.6, 10.6, ZPX + 4, 8.4, -2, 62], [ZPX + 5.4, 5.6, 9.8, ZPX + 4, 8.6, -2, 62], L.k); }, [[.3, 'squeak', .6], [.5, 'pop', .4]]);
// 9 «Und das Schlimmste, was dir passieren kann,» dos chicos se cruzan en la plaza; las cuerdas pasan demasiado cerca (zoom lento)
shot(wt('Und', 1, 9.9) - .02, 'R', 'slow', L => { stadt(L); walk(EX[7], L, -8, 14, PI / 2, 2.2, 1, 'neutral'); walk(EX[9], L, 8, 12, -PI / 2, 2.2, 2, 'neutral');
  crowdAt(L, 0, 4, 6, 10, 18, 11, { mode: 'walk' });
  orb(L.k, V(0, 6, 13), null, [26, 0, .12, 46], [20, 0, .1, 46]); sh(V(0, 0, 13), 30); }, [[.2, 'steps', .5]]);
// 10 «ist ein Knoten.» primer plano del nudo (golpe de zoom)
shot(wt('ist', 1, 11) - .02, 'C', 'punch', L => { stadt(L); put(EX[7], -2, 0, 13, .9); put(EX[9], 2.2, 0, 13, -.9); cara(EX[7], L.T, { expr: 'shock' }); cara(EX[9], L.T, { expr: 'shock' }); actuar(EX[7], 0, [[0, { aLx: .7, aLz: .2 }]], { T: L.T }); actuar(EX[9], 0, [[0, { aRx: .7, aRz: .2 }]], { T: L.T });
  const kp = PT(0, 4.6, 13.6); paar(EX[7], EX[9], L.T, { kp, k: 1, ks: 1.2, knot: KNOT2, sa: 'L', sb: 'R' });
  cm([0, 5.6, 21, 0, 4.6, 13.6, 30], [0, 5.4, 19, 0, 4.7, 13.6, 30], L.k); sh(V(0, 0, 13), 20); }, [[0, 'rope_tight', .7]]);
// 11 «Denn wenn sich deine Schnur mit der Schnur von jemand anderem» dos señores chocan y las cuerdas se enredan girando
shot(wt('Denn', 1, 12) - .02, 'S', null, L => { stadt(L); const a = EX[14], b = EX[17]; const k = clamp(L.lt / .8);
  put(a, -3.4 + k * 1.2, 0, 12, .4 + Math.sin(L.T * 6) * .1); put(b, 3.4 - k * 1.2, 0, 12, -.4 - Math.sin(L.T * 6) * .1); actuar(a, 0, [[0, GEST.recoil]], { T: L.T }); actuar(b, 0, [[0, GEST.shock]], { T: L.T }); cara(a, L.T, { expr: 'shock' }); cara(b, L.T, { expr: 'angry' });
  paar(a, b, L.T, { k: .4 + k * .6, ks: .9, knot: KNOT2, kh: 2.6 + Math.sin(L.T * 8) * .3 }); crowdAt(L, 0, 4, 5, 10, 18, 13, { mode: 'walk' });
  orb(L.k, V(0, 7, 12), null, [24, -.4, .1, 46], [21, .2, .1, 46]); sh(V(0, 0, 12), 30); }, [[.1, 'bump', .6], [.4, 'rope_twist', .6]]);
// 12 «so fest verknotet, dass sie nicht mehr aufgeht,» tiran cada uno hacia su lado: el nudo no cede
shot(wt('so', 1, 14) - .02, 'W', null, L => { stadt(L); const a = EX[14], b = EX[17]; const j = Math.max(0, Math.sin(L.T * 7)) * .5;
  put(a, -3.2 - j, 0, 12, -PI / 2 + .3); put(b, 3.2 + j, 0, 12, PI / 2 - .3); actuar(a, 0, [[0, { aLx: 1.2, aLz: -.6, lean: .35, lLx: .5, lRx: -.3, crouch: .2 }]], { T: L.T }); actuar(b, 0, [[0, { aRx: 1.2, aRz: -.6, lean: .35, lLx: .5, lRx: -.3, crouch: .2 }]], { T: L.T });
  cara(a, L.T, { expr: 'angry', mouth: 'grimace' }); cara(b, L.T, { expr: 'angry', mouth: 'grimace' }); sweat(a, L.T); paar(a, b, L.T, { k: 1, knot: KNOT2, kh: 1.2, sagA: .02, sagB: .02, sa: 'R', sb: 'L' });
  orb(L.k, V(0, 6, 12), null, [22, .05, .1, 46], [19, -.05, .1, 46]); sh(V(0, 0, 12), 30); }, [[.1, 'strain', .6], [.6, 'rope_tight', .6]]);
// 13 «hängt ihr für immer zusammen.» los dos andan juntos a la fuerza, globos chocando
shot(wt('hängt', 1, 16) - .02, 'I', null, L => { stadt(L); const a = EX[14], b = EX[17]; walk(a, L, -1.5, 10, 0, 1.8, 0, 'sad'); walk(b, L, 1.5, 10, 0, 1.8, 2, 'angry'); actuar(a, 0, [[0, { ...walkP(L.T, 0), aLx: .4, aLz: .2 }]], { T: L.T }); actuar(b, 0, [[0, { ...walkP(L.T, 2), aRx: .4, aRz: .2 }]], { T: L.T });
  paar(a, b, L.T, { k: 1, knot: KNOT2 }); crowdAt(L, 0, 0, 6, 12, 20, 15, { mode: 'point', face: V(0, 3, 12) });
  orb(L.k, V(0, 7, 12 + L.lt * 1.8), null, [24, .4, .14, 46], [21, .3, .12, 46]); sh(V(0, 0, 12), 30); }, [[.1, 'squeak', .6], [.5, 'crowd_laugh', .3]]);
// 14 «Und es gibt nur einen Ausweg:» en el Rathaus: un funcionario abre una caja con unas tijeras (zoom lento)
shot(wt('Und', 1, 17.7) - .02, 'F', 'slow', L => { stadt(L); const a = EX[14], b = EX[17]; put(a, -3, 0, -56, .2); put(b, 3, 0, -56, -.2); cara(a, L.T, { expr: 'worried' }); cara(b, L.T, { expr: 'worried' }); paar(a, b, L.T, { k: 1, knot: KNOT2 });
  put(papa, 0, 0, -61, 0); actuar(papa, 0, [[0, GEST.hold]], { T: L.T }); cara(papa, L.T, { expr: 'sus' }); POST.push(() => { const h = handP(papa, 'R'); show(SCHERE, h.x + 1, h.y + .4, h.z + 1, 0, 1.2); SCHERE.rotation.z = -.4; SCHERE.open(.3 + Math.sin(L.T * 3) * .2); });
  orb(L.k, V(0, 6, -58), null, [26, 0, .15, 46], [18, 0, .12, 46]); sh(V(0, 0, -58), 30); }, [[.1, 'drone_low', .4]]);
// 15 «Eine Schnur wird abgeschnitten.» ¡chas! la tijera corta una cuerda
shot(wt('Eine', 1, 19) - .02, 'C', 'punch', L => { stadt(L); const kp = PT(0, 5, -55); const k = clamp((L.lt - .35) / .15);
  POST.push(() => { show(SCHERE, kp.x + .2, kp.y - 1.6, kp.z + .4, 0, 1.6); SCHERE.open(1 - k); }); const s = SEG[2]; s.visible = true; s.set(kp.clone().add(V(-3, -4, 0)), kp.clone().add(V(0, 0, 0)), .2, 0); const s2 = SEG[3]; s2.visible = true; s2.set(kp.clone().add(V(0, 0, 0)), kp.clone().add(V(0, 5 + k * 3, 0)), .1, Math.sin(L.T * 9) * k);
  cm([2.4, 6.4, -44, 0, 5.6, -55, 40], [2.2, 6.4, -45, 0, 5.6, -55, 40], L.k); sh(V(0, 0, -55), 20); }, [[.35, 'snip', 1], [.5, 'whoosh_up', .4]]);
// 16 «Das ist das einzige Mal, dass eine Schere erlaubt ist.» cartel «SCHEREN VERBOTEN» en la plaza; luego «ERLAUBT» sobre el nudo
shot(wt('Das', 1, 20.2) - .02, 'R', null, L => { stadt(L); show(VERBOT, 4, 0, 20, -.3); crowdAt(L, 4, 14, 6, 8, 16, 17, { mode: 'walk' });
  badge('green', 'NUR BEIM KNOTEN', W * .5, H * .2, (L.lt - 1.3) / .2, 1, .8);
  orb(L.k, V(4, 8.2, 20), null, [16, -.35, .05, 46], [12, -.2, .05, 46]); sh(V(4, 0, 20), 30); }, [[.2, 'click_set', .5], [1.4, 'ding', .6]]);
// 17 «Jeder kennt so einen Menschen, der einem immer viel zu nah kommt.» un tipo se pega a todo el mundo; los demás se apartan
shot(wt('Jeder', 1, 22.5) - .02, 'W', null, L => { stadt(L); const c = EX[20]; const x = -6 + L.lt * 3.2; put(c, x, 0, 14, PI / 2); actuar(c, 0, [[0, { ...walkP(L.T, 4), lean: .3, headX: -.1 }]], { T: L.T }); grin(c, L.T);
  [[EX[21], -2], [EX[22], 2], [EX[23], 6]].forEach(([v, x0], i) => { const d = Math.max(0, 1 - Math.abs(x - x0) / 3); put(v, x0 + d * .6, 0, 14 + .9 + d * .6, -PI / 2 + .4); actuar(v, 0, [[0, { ...GEST.recoil, lean: -.28 * d }]], { T: L.T }); cara(v, L.T, { expr: d > .3 ? 'shock' : 'sus' }); });
  orb(L.k, V(0, 6, 14), null, [26, .1, .1, 46], [23, -.1, .1, 46]); sh(V(0, 0, 14), 30); }, [[.3, 'steps', .5], [1.2, 'boing', .5]]);
// 18 «Genau deshalb ließ ich nie jemanden an mich ran.» Paul se aparta de un grupo, brazos cruzados, solo con su globo
shot(wt('Genau', 1, 25) - .02, 'Z', null, L => { stadt(L); const k = easeOut(clamp(L.lt / .8)); put(paul, 2 + k * 3, 0, 14, -.4); actuar(paul, 0, [[0, GEST.cross]], { T: L.T }); cara(paul, L.T, { expr: 'determined' });
  crowdAt(L, -6, 12, 5, 2, 6, 19, { mode: 'talk', face: V(-6, 2, 20) });
  orb(L.k, V(3.5, 6.5, 14), null, [20, .2, .1, 46], [17, .3, .1, 46]); sh(V(0, 0, 14), 30); }, [[.1, 'step_back', .5]]);
