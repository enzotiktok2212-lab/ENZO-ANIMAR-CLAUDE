// ---------- ayudas de la pieza ----------
const PIs = PI;
const sgp = (x, y, z) => V(SGX + x, y, z), fbp = (x, y, z) => V(FBX + x, y, z), sep = (x, y, z) => V(SEX + x, y, z), stp = (x, y, z) => V(STX + x, y, z);
const JLP = () => sgp(-2.6, 2.65 + 2.9, -4), JRP = () => sgp(2.6, 2.65 + 2.9, -4);   // boca de los tarros
function sgSet(jl = .15, jr = .4, o = {}) { use('SG'); SG.tb.visible = true; SG.gate.visible = true; SG.gate.position.y = 0; SG.JL.set(jl); SG.JR.set(jr); if (o.night) night(); sh(V(SGX, 0, -2), o.sh ?? 34); }
function fbSet(o = {}) { use('FB'); if (o.dusk) dusk(); if (o.night) night(); sh(o.c ?? V(FBX, 0, 0), o.sh ?? 40); }
function stSet(o = {}) { use('ST'); if (o.night) night(); if (o.dusk) dusk(); sh(o.c ?? V(STX, 0, 0), o.sh ?? 40); }
function seSet(o = {}) { use('SE'); if (o.night ?? true) night(); sh(o.c ?? V(SEX, 0, 4), o.sh ?? 30); }
// niño genérico haciendo algo (modos de crowdGuy + propios)
function kid(c, x, z, L, i, mode = 'idle', o = {}) { crowdGuy(c, x, z, L, i, { mode, ...o }); return c; }
// cola de niños hacia +z desde la mesa (mirando a -z)
function queue(L, n, z0 = 1.2, from = 0, o = {}) { const out = []; for (let i = 0; i < n; i++) { const c = (o.list || KIDS)[(from + i) % (o.list || KIDS).length]; if (c.root.visible) continue; const x = SGX + (o.x ?? 0) + Math.sin(i * 1.7 + from) * .45, z = z0 + i * (o.gap ?? 2.6);
  crowdGuy(c, x, z, L, i + from, { mode: o.mode ?? 'idle', ry: PI + Math.sin(i * 2.1) * .18 + (o.turn ?? 0), expr: o.expr }); out.push(c); } return out; }
// piedra que cae de a → b entre t0 y t0+d (tiempo local), con un poco de arco; vuelve el progreso 0..1
function fallStone(k, a, b, L, t0, d = .45) { const s = STEINE[k]; const q = clamp((L.lt - t0) / d); if (L.lt < t0) { s.visible = true; s.position.copy(a); return 0; } s.visible = q < 1; const e = q * q; s.position.set(lerp(a.x, b.x, q), lerp(a.y, b.y, e) + Math.sin(q * PI) * .6, lerp(a.z, b.z, q)); s.rotation.set(L.T * 9, L.T * 7, 0); return q; }
const handW = (c, side = 'R') => { c.root.updateMatrixWorld(true); return (side === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)).add(V(0, -.35, 0)); };
// niño en la mesa echando su piedra: llega, levanta el brazo, suelta en t0
function voter(c, jar, L, i, t0 = .35, o = {}) { const jx = jar === 'L' ? -2.6 : 2.6; put(c, SGX + jx + (o.dx ?? .3), 0, -1.0, PI + (o.ry ?? 0)); const up = clamp((L.lt - t0 + .35) / .3);
  actuar(c, 0, [[0, { aRx: lerp(.3, 2.5, easeOut(up)), aRz: .15, aRe: lerp(.4, .2, up), aLx: .2, headX: -.25, lean: .05 }]], { T: L.T }); cara(c, L.T + i, { expr: o.expr ?? 'happy', mouth: 'smile' });
  POST.push(() => { const h = handW(c); const q = fallStone(i % STEINE.length, h, (jar === 'L' ? JLP() : JRP()).add(V(0, -1.6, 0)), L, t0, .4); }); return c; }
// nadador: cabeza fuera del agua, brazos remando
function swimmer(c, x, z, L, i, o = {}) { const s = c.spec.scale || 1; put(c, x, -.45 - 3.15 * s + Math.sin(L.T * 3 + i) * .12, z, o.ry ?? (i * 1.3)); const p = Math.sin(L.T * 5 + i);
  actuar(c, 0, [[0, { aLx: 1.2 + p * .6, aRx: 1.2 - p * .6, aLz: .5, aRz: .5, aLe: .6, aRe: .6, headX: -.1 }]], { T: L.T }); c.blob.visible = false; o.face ? o.face(c) : (i % 3 ? laughF(c, L.T + i) : cara(c, L.T + i, { expr: 'happy', mouth: 'open_smile' })); return c; }
// gente en la piscina: n nadadores + niños en el borde
function poolLife(L, n = 10, from = 0, o = {}) { const r = RNG(from + 3); for (let i = 0; i < n; i++) { const c = KIDS[(from + i) % KIDS.length]; if (c.root.visible) continue; swimmer(c, FBX - 22 + r() * 44, -11 + r() * 22, L, i + from); } 
  const m = o.edge ?? 6; for (let i = 0; i < m; i++) { const c = KIDS[(from + n + i) % KIDS.length]; if (c.root.visible) continue; const x = FBX - 24 + i * 9 + r() * 3, z = 15.5 + r() * 2; kid(c, x, z, L, i, ['cheer', 'talk', 'wave', 'clap', 'laugh', 'point'][i % 6], { ry: PI + (r() - .5) * .8 }); } }
// salpicadura (gotas con gravedad) en p, desde t0, n gotas, tamaño s
function splash(p, L, t0, n = 40, s = 1) { const t = L.lt - t0; if (t < 0) return; DROPS.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 7 + 2); const a = r() * 6.283, v = (2 + r() * 5) * s, up = (6 + r() * 8) * s; const y = p.y + up * t - 14 * t * t; if (y < p.y - .5) return; d.visible = true; d.position.set(p.x + Math.cos(a) * v * t, y, p.z + Math.sin(a) * v * t); d.scale.setScalar(s * (.6 + r() * .8)); }); }
// hojas cayendo alrededor de c (lluvia de hojas al final)
function leafFall(c, L, t0 = 0, n = 160, r0 = 30) { const t = L.lt - t0; if (t < 0) return; FALL.forEach((f, i) => { if (i >= n) return; const r = RNG(i * 3 + 1); const tt = t + r() * 1.5; f.visible = true; f.position.set(c.x + (r() - .5) * r0 * 2 + Math.sin(tt * 2 + i) * 1.5, c.y + 26 - ((tt * 5 + r() * 26) % 30), c.z + (r() - .5) * r0); f.rotation.set(tt * 3 + i, tt * 2 + i, tt); }); }
const lbl = (text, k, kind = 'big', y = .2, x = .5, sc = 1) => badge(kind, text, W * x, H * y, k, 1, sc);
// Emil: cara según emoción con la boca que habla en sus frases (es el narrador: casi siempre callado; talk en diálogos)
const emo = (c, L, expr = 'neutral', mouth) => cara(c, L.T, { expr, mouth });
const pose = (c, L, p) => actuar(c, 0, [[0, p]], { T: L.T });
// colocar la cámara delante de c a cierta distancia (plano medio), mirando su pecho/cara
const front = (c, d, L, o = {}) => onBody(c, d, o.yaw ?? 0, o.pitch ?? .1, o.fov ?? 40, L.k, o.d2 ?? d * .86, o.yaw2 ?? null, o.dy ?? 3.3);
const face = (c, d, L, o = {}) => onFace(c, d, o.dy ?? 0, o.side ?? 0, o.fov ?? 38, L.k, o.d2 ?? d * .82);
const smug = (ch, T, ex = {}) => cara(ch, T, { expr: 'smug', mouth: 'smile', ...ex });
const fear = (ch, T, ex = {}) => cara(ch, T, { expr: 'fear', mouth: 'grimace', ...ex });
const inHand = (obj, c, side = 'R', p = [0, -.95, .35], r = [0, 0, 0], s = 1) => attach(obj, (side === 'L' ? c.aL : c.aR).hand, p, r, s);
