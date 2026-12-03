// ---------- ayudas de esta pieza (uhrmann) ----------
const UNS = V(0, 0, -11.2), ALB = V(-11, 0, -11.2), LAT = V(9.6, 0, 6.4);   // nuestra puerta, la de Frau Albers, la Laterne del Uhrmann
const DOOR_U = () => ST.HS.unser.userData.door, DOOR_A = () => ST.HS.albers.userData.door;
const strasse_ = (n = false, env) => { if (n) night(); else day(env); use('ST'); };
const NB = (txt, L, t0 = 0, kind = 'num', y = .3, sc = 1) => { if (L.lt >= t0) badge(kind, txt, W / 2, H * y, (L.lt - t0) / .35, 1, sc); };
const lips = (L, a, b, def = 'flat') => kitLips(L.T, spoken(a, b)) || def;
const yell = L => Math.sin(L.T * 30) > -.3 ? 'talk_wide' : 'o';
const at = (L, t) => L.lt >= t;                          // ¿ya pasó t (local)?
const kk = (L, a, b) => clamp((L.lt - a) / (b - a));     // 0→1 entre a y b (local)
// pose con claves en tiempo local: act(c, L, [[0, pose], [t, pose2]])
const act = (c, L, keys, o = {}) => actuar(c, L.lt, keys, { T: L.T, ...o });
// cara del Uhrmann: siempre sonríe (ojos entornados); o.twitch hace que la sonrisa tiemble
function uhrFace(L, o = {}) { const tw = o.twitch && Math.sin(L.T * 31) > .2; cara(uhr, L.T, { eyes: o.eyes ?? (tw ? 'wide' : 'squint'), mouth: o.mouth ?? (tw ? 'grimace' : 'grin'), noBlink: true }); }
// la Taschenuhr en la mano derecha del Uhrmann (abierta k 0→1); spin: agujas giran
function uhrInHand(L, open = 0, o = {}) { const u = attach(UHR, uhr.aR.hand, [0, -.75, .35], [o.rx ?? -.2, PI + (o.ry ?? 0), 0], o.s ?? .9); u.userData.lid.rotation.y = -open * 2.2;
  const sp = o.spin ?? 1; u.userData.face.userData.M.rotation.z = -L.T * .6 * sp; u.userData.face.userData.H.rotation.z = -L.T * .05 * sp - 1.2; return u; }
// Taschenuhr suelta (primer plano)
function uhrAt(L, p, open = 0, o = {}) { const u = show(UHR, p.x, p.y, p.z, o.ry ?? 0, o.s ?? 1); u.rotation.x = o.rx ?? 0; u.rotation.z = o.rz ?? Math.sin(L.T * 2.2) * .15; u.userData.lid.rotation.y = -open * 2.2;
  const sp = o.spin ?? 1; u.userData.face.userData.M.rotation.z = -L.T * .6 * sp; u.userData.face.userData.H.rotation.z = -L.T * .05 * sp - 1.2; return u; }
// Socke
function socke(L, x, y, z, ry = 0, o = {}) { const c = show(o.c ?? SOCKE, x, y, z, ry, o.s ?? .55); const u = c.userData; u.head.rotation.set(Math.sin(L.T * 1.3) * .1 + (o.headX ?? 0), Math.sin(L.T * .8) * .25, 0); u.tail.forEach((t, i) => { t.rotation.x = .25 + Math.sin(L.T * 3 - i * .6) * .18; t.rotation.y = Math.sin(L.T * 2 - i * .5) * .25; });
  if (o.purr) { const p = Math.sin(L.T * 40) * .012; u.body.scale.set(1 + p, 1 + p, 1); } return c; }
// relojes de las torres: hh:mm
function setClock(cl, hh, mm) { cl.userData.H.rotation.z = -((hh % 12) + mm / 60) / 12 * PI * 2; cl.userData.M.rotation.z = -mm / 60 * PI * 2; }
// alguien abre su puerta (k 0→1) — d: pivote de la puerta (abre hacia dentro)
const openDoor = (d, k) => { d.rotation.y = lerp(0, 1.9, easeOut(clamp(k))); };
// chispas doradas de una persona a la Taschenuhr (los años) o de la uhr a la calle
const funkArc = (L, a, b, t0, n = 30, o = {}) => FUNK.arc(o.i0 ?? 0, n, a, b, L.lt - t0, o);
// envejecer en el instante t (local): poof + pelo blanco
function klick(c, L, t, o = {}) { const on = at(L, t); alt(c, o.back ? !on : on); if (L.lt > t - .05 && L.lt < t + .8) burstAt(scene, 'poof', L.lt - t, hp(c).add(V(0, 1.2 * (c.spec.scale || 1), .5)).toArray(), { size: 1.6 * (c.spec.scale || 1) }); }
// la cifra en mano (zettel)
const zettelIn = (c, o = {}) => attach(ZETTEL, c.aR.hand, [0, -.9, .5], [o.rx ?? -1.2, o.ry ?? 0, o.rz ?? 0], o.s ?? 1);
// pregunta de ich (bocadillo) y respuesta del Uhrmann
const frage = (L, txt, t0 = 0, c = ich, dy = 2.0) => { if (at(L, t0)) bubble(c, txt, (L.lt - t0) * 3, dy); };
