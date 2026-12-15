// ---------- a: gancho, el Kästchen, Krause, la familia, cómo funciona el Glückstaler (0 – 40 s) ----------
const PT = (x, y, z) => V(x, y, z);
function gasse(L, o = {}) { use('MG'); setEnv('street', .3); night(o); }
function flames(T) { MP.FIRE.forEach((fl, j) => fl.forEach((f, k) => { const s = .8 + .35 * Math.sin(T * (9 + k) + j * 3 + k); f.scale.set(s, .8 + .5 * Math.abs(Math.sin(T * (7 + k * 1.3) + k)), s); })); }
function markt(L, o = {}) { use('MP'); setEnv('town', .3); night(o); flames(L.T); const f = .85 + .15 * Math.sin(L.T * 17); xl(0, PT(MPX - 16, 5, -6), 0xff8a30, 55 * f); xl(1, PT(MPX + 16, 5, -6), 0xff8a30, 55 * f); }
function villa(L, o = {}) { use('VH'); setEnv('night', .3); night(o); }
function bridge(L, o = {}) { use('BR'); setEnv('night', .28); night(o); BR.cars.forEach((c, i) => { if (i < 2) xl(i, wpos(c).add(V(0, 7, 0)), 0x2a5aff, 90 * (c.blue || 0)); }); }
function forest(L, o = {}) { use('WA'); setEnv('forest', .22); night({ fog: .0095, ...o }); }
function stubeS(L, o = {}) { use('ST'); setEnv('warm', .35); inside(o.h ?? .7, o.fill ?? 34); xl(0, PT(STX - 14, 9, -7), 0xffc888, 60); }
function kellerS(L, o = {}) { use('KE'); setEnv('room', .12); inside(.16, o.fill ?? 6); BULBL.position.copy(wpos(KE.bulb).add(V(0, -4.8, 0))); BULBL.intensity = o.bulb ?? 130; TINT = 'rgba(14,22,50,.16)'; }
function funkS(L) { use('SF'); setEnv('room', .25); inside(.45, 22); xl(0, PT(SFX_, 10, -8), 0xff2a2a, 40); xl(1, PT(SFX_ - 6, 8, 4), 0x5a8aff, 40); }
function act(c, L, keys, expr = 'neutral', f = {}) { actuar(c, L.lt, Array.isArray(keys) ? keys : [[0, keys]], { T: L.T }); cara(c, L.T, { expr, ...f }); return c; }
const glowAt = (p, k = 60, col = 0xffc040, i = 2) => xl(i, p, col, k, 30);
// rayos dorados (2D) que salen de un punto 3D
function rays(p3, T, k = 1, col = '255,210,90') { FX2D.push(c => { const [x, y, z] = proj(p3); if (z >= 1) return; c.save(); c.translate(x, y); c.rotate(T * .25); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { c.rotate(Math.PI * 2 / 14); const g = c.createLinearGradient(0, 0, 0, -520 * k); g.addColorStop(0, `rgba(${col},.42)`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.beginPath(); c.moveTo(-14 * k, 0); c.lineTo(14 * k, 0); c.lineTo(0, -520 * k); c.fill(); } c.restore(); }); }
function sparkle(p3, T, n = 10, r = 140) { FX2D.push(c => { const [x, y, z] = proj(p3); if (z >= 1) return; c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const rr = RNG(i + 3), a = rr() * 6.283, d = rr() * r, ph = (T * 1.6 + rr()) % 1, s = Math.sin(ph * PI) * (10 + rr() * 14);
  c.fillStyle = `rgba(255,240,180,${Math.sin(ph * PI)})`; c.beginPath(); const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d; c.moveTo(px, py - s); c.lineTo(px + s * .25, py); c.lineTo(px, py + s); c.lineTo(px - s * .25, py); c.fill(); c.beginPath(); c.moveTo(px - s, py); c.lineTo(px, py + s * .25); c.lineTo(px + s, py); c.lineTo(px, py - s * .25); c.fill(); } c.restore(); }); }
// linterna en la mano: cono de luz
function torch(c, L, side = 'R', to = null) { POST.push(() => { const h = (side === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)); const a = c.root.rotation.y; const t = to || h.clone().add(V(Math.sin(a) * 30, -4, Math.cos(a) * 30)); beam(h, t, .35, .35); }); }
function hunters(L, cx, cz, n, seed, o = {}) { crowdAt(L, cx, cz, n, o.r0 ?? 4, o.r1 ?? 14, seed, { mode: o.mode || 'run', dir: o.dir ?? 0, speed: o.speed ?? 6, expr: 'angry', face: o.face, gap: o.gap ?? 1.4, ry: o.ry, from: o.from || 0 });
  POST.push(() => { let k = 0; for (const c of CR) if (c.root.visible && k < (o.beams ?? 4)) { const h = c.aR.hand.getWorldPosition(V(0, 0, 0)), a = c.root.rotation.y; beam(h, h.clone().add(V(Math.sin(a) * 34, -5, Math.cos(a) * 34)), .3, .32); k++; } }); }

// 1 «In dieser Stadt» golpe de zoom sobre la plaza nevada: el alcalde levanta el Glückstaler brillante; la multitud con antorchas lo aclama
shot(0, 'Z', null, L => { markt(L); put(graf, MPX, 2.7, -14, 0); act(graf, L, [[0, { aRx: 2.6, aRz: .2, aRe: .2, aLx: .4, aLz: .4, headX: -.2 }]], 'smug', { mouth: 'grin' }); inHand(TALER, graf, 'R', [0, -1.2, .2], [0, .4 + L.T * 2, 0], .9);
  POST.push(() => { const p = wpos(TALER); glowAt(p, 120); rays(p, L.T, .9); sparkle(p, L.T, 12, 160); });
  crowdAt(L, MPX, 6, 22, 6, 22, 3, { mode: i => i % 3 === 1 ? 'torch' : 'cheer', face: PT(MPX, 8, -14), gap: 1.7 });
  cm([MPX, 18, 46, MPX, 8, -12, 52], [MPX, 11, 30, MPX, 8.5, -13, 52], L.k, easeOut); sh(V(MPX, 0, -6), 50); }, [[0, 'crowd_run', .2], [.05, 'cheer', .55], [.1, 'sparkle', .5]]);
// 2 «gewinnt jedes Jahr eine Familie» una familia sube al escenario y salta de alegría con el Taler en alto; confeti
shot(wt('gewinnt') - .02, 'F', null, L => { markt(L); const f = [EX[4], EX[7], EX[11]]; f.forEach((c, i) => { put(c, MPX - 4 + i * 4, 2.7, -14 + Math.abs(i - 1) * .8, -.1 * (i - 1)); const j = Math.abs(Math.sin(L.T * 7 + i)); c.root.position.y += j * .7; act(c, L, { aLx: 2.8, aRx: 2.8, aLz: .45, aRz: .45, crouch: j * .1 }); laughF(c, L.T + i); });
  inHand(TALER, f[1], 'R', [0, -1.2, .2], [0, L.T * 3, 0], .8); POST.push(() => { const p = wpos(TALER); glowAt(p, 90); sparkle(p, L.T, 10, 120); }); confetti(PT(MPX, 2.7, -14), L.t0, L.T, 80, 1.2);
  orb(L.k, PT(MPX, 7.4, -14), null, [17, -.3, -.02, 46], [14, -.18, .02, 46]); sh(V(MPX, 0, -14), 30); }, [[0, 'party_horn', .5], [.1, 'confetti', .5], [.3, 'kids_laugh', .4]]);
// 3 «den Glückstaler» la moneda gira en primer plano, brillando sobre la calle nevada
shot(wt('Glückstaler') - .02, 'R', null, L => { gasse(L); show(TALER, 0, 6.4, 6, L.T * 1.6, 1.5); TALER.rotation.x = .15; const p = wpos(TALER); glowAt(p, 150, 0xffc040, 2); rays(p, L.T, 1.1); sparkle(p, L.T, 16, 220);
  cm([0, 6.9, 13.5, 0, 6.4, 6, 40], [0, 6.6, 12, 0, 6.4, 6, 40], L.k); DOF = 2; sh(V(0, 0, 6), 20); }, [[0, 'magic_hit', .6], [.15, 'coin_flip', .5]]);
// 4 «Und danach jagt sie» la multitud corre por la Mühlengasse con linternas y redes; pick-ups con barras de focos detrás
shot(wt('Und', 1, 2.5) - .02, 'W', null, L => { gasse(L, { fog: .009 }); hunters(L, 0, -2, 16, 5, { dir: 0, r0: 3, r1: 16, face: PT(0, 0, 40), beams: 5 });
  show(RG2, -5, 0, -38 + L.lt * 6, 0); show(RG3, 6, 0, -50 + L.lt * 6, 0); POST.push(() => { for (const R of [RG2, RG3]) R.spots.forEach((s, j) => { const p = wpos(s); beam(p, p.clone().add(V((j - 1.5) * 6, -6, 40)), .28, .8); }); });
  cm([2, 4.5, 26, 0, 4.5, -6, 50], [1, 4.8, 22, 0, 4.6, -6, 50], L.k); sh(V(0, 0, -4), 40); }, [[0, 'crowd_run', .7], [.2, 'shout_crowd', .45], [.4, 'bark', .5]]);
// 5 «die ganze Stadt.» perros rastreadores tiran de las correas; detrás, la multitud con antorchas y focos en la niebla
shot(wt('ganze', 1, 3) - .02, 'C', 'punch', L => { gasse(L, { fog: .01 }); HUNDE.forEach((h, i) => { show(h, -4 + i * 4, 0, 6 + L.lt * 7 + Math.sin(i) * 2, 0); h.legs.forEach((l, j) => l.rotation.x = Math.sin(L.T * 16 + j * 1.6 + i) * .7); h.tail.rotation.y = Math.sin(L.T * 8 + i) * .3; h.headG.rotation.x = .2 + Math.sin(L.T * 12 + i) * .08; });
  hunters(L, 0, -6, 14, 9, { dir: 0, r0: 2, r1: 14, face: PT(0, 0, 40), beams: 6 });
  cm([0, 2.4, 22, 0, 3.2, 4, 54], [0, 2.2, 20, 0, 3.4, 4, 54], L.k); sh(V(0, 0, 4), 30); }, [[0, 'bark', .8], [.35, 'growl', .6], [.6, 'bark', .6]]);
// 6 «Um sieben Uhr klopfte es,» la puerta roja de los Brandt tiembla con cada golpe; 07:00
shot(wt('Um', 1, 4.5) - .02, 'S', null, L => { gasse(L); const d = MG.B.userData.door; const kk = [0, .32, .62].some(t => L.lt > t && L.lt < t + .09); d.rotation.y = kk ? .015 : 0;
  badge('clock', '07:00', W / 2, H * .2, (L.lt - .1) / .3);
  cm([2.2, 4.4, -11.5, 0, 4.6, -19.3, 44], [1.6, 4.5, -12.6, 0, 4.6, -19.3, 44], L.k); sh(V(0, 0, -17), 20); }, [[.02, 'knock', 1], [.34, 'knock', .9], [.64, 'knock', .9], [.1, 'clock_tick', .3]]);
// 7 «und vor unserer Haustür lag» se abre la puerta: Tim en pijama y parka mira hacia abajo, vaho
shot(wt('und', 1, 5.5) - .02, 'Z', null, L => { gasse(L); const d = MG.B.userData.door; d.rotation.y = -easeOut(clamp(L.lt / .5)) * 1.4; put(tim, 0, 1.75, -18.2, 0); act(tim, L, [[0, { headX: .1 }], [.35, { headX: .5, lean: .12, aLx: .3 }]], 'shock', { mouth: 'o' }); breath(tim, L.T);
  show(BOX, 0, 1.8, -15.8, 0, .9); POST.push(() => glowAt(wpos(BOX).add(V(0, 1, 0)), 25));
  cm([0, 3.4, -10.2, 0, 4.4, -17, 46], [0, 3.6, -11.2, 0, 4.6, -17, 46], L.k); sh(V(0, 0, -16), 20); }, [[0, 'door_open', .8], [.4, 'wind', .3]]);
// 8 «ein goldenes Kästchen.» la cajita dorada sobre el felpudo nevado, con lazo rojo; destellos
shot(wt('goldenes') - .02, 'F', null, L => { gasse(L); show(BOX, 0, 1.8, -15.8, .25, 1); const p = wpos(BOX).add(V(0, .8, 0)); glowAt(p, 45); sparkle(p, L.T, 8, 120); put(tim, 0, 1.75, -18.2, 0); act(tim, L, { headX: .5, lean: .15 }, 'shock'); MG.B.userData.door.rotation.y = -1.4;
  cm([2.4, 4.6, -12.6, 0, 2.2, -15.8, 38], [1.8, 4.2, -13.2, 0, 2.2, -15.8, 38], L.k); sh(V(0, 0, -16), 15); }, [[.05, 'sparkle', .6]]);
// 9 «Darauf stand: Familie Brandt.» Tim lo coge: primer plano de la tarjeta
shot(wt('Darauf', 1, 8) - .02, 'S', null, L => { gasse(L); put(tim, 0, 1.75, -17.4, 0); act(tim, L, { aLx: 1.3, aRx: 1.3, aLz: -.25, aRz: -.25, aLe: .9, aRe: .9, headX: .35 }, 'worried'); inHand(BOX, tim, 'R', [-.9, -1.2, .7], [0, 0, 0], .8);
  POST.push(() => { const p = wpos(BOX); cam([p.x + .4, p.y + 1.7, p.z + 3.6], [p.x, p.y + .5, p.z], 34 - L.k * 3); glowAt(p.clone().add(V(0, 1, 1)), 30); }); sh(V(0, 0, -17), 15); }, [[.05, 'paper', .5]]);
// 10 «Ein Jahr Glück.» se abre la tapa: la luz dorada del Taler ilumina la cara de Tim
shot(wt('Ein', 1, 9.5) - .02, 'Z', 'slow', L => { gasse(L); put(tim, 0, 1.75, -17.4, 0); act(tim, L, { aLx: 1.3, aRx: 1.3, aLz: -.25, aRz: -.25, aLe: .9, aRe: .9, headX: .3 }, 'shock', { mouth: 'o' }); inHand(BOX, tim, 'R', [-.9, -1.2, .7], [0, 0, 0], .8); BOX.lid.rotation.x = -easeOut(clamp(L.lt / .4)) * 1.9;
  POST.push(() => { const p = wpos(BOX).add(V(0, .9, 0)); glowAt(p, 180, 0xffc040, 2); rays(p, L.T, .7); sparkle(p, L.T, 12, 150); }); onFace(tim, 3.6, -.6, .4, 42, L.k, 3.1); sh(V(0, 0, -17), 15); }, [[0, 'lid_click', .6], [.1, 'magic_hit', .7]]);

// 11 «Durchs Fenster sah ich» en el salón, Tim aparta la cortina y mira por la ventana con escarcha
shot(wt('Durchs') - .02, 'W', null, L => { stubeS(L); put(tim, STX - 4, 0, -8.4, PI); act(tim, L, [[0, { aRx: 1.6, aRz: -.1, aRe: .6 }], [.3, { aRx: 1.8, aRz: .3, aRe: .4, headX: .05, lean: .1 }]], 'worried');
  cm([STX + 2.2, 7.2, -1.5, STX - 4, 6.4, -9, 46], [STX + 1.4, 7.0, -2.6, STX - 4, 6.4, -9, 46], L.k); }, [[.05, 'cloth', .5], [.3, 'clock_tick', .2]]);
// 12 «Herrn Krause von gegenüber.» al otro lado de la calle, Krause (gorra de camuflaje) junto a su pick-up rojo, bajo el farol
shot(wt('Herrn') - .02, 'Z', null, L => { gasse(L); put(krause, -14.5, 0, 17.5, -PI / 2 - .3); act(krause, L, { aLx: .2, headY: .2 }, 'sus');
  cm([-6, 8, -4, -12, 4.2, 15.5, 40], [-7, 7.4, -3, -12, 4.2, 15.5, 38], L.k); sh(V(-12, 0, 16), 25); }, [[.1, 'wind', .3], [.2, 'snow_crunch', .4]]);
// 13 «Er lud ein riesiges Fangnetz» Krause levanta una red enorme y la echa a la caja del pick-up
shot(wt('Er', 1, 12) - .02, 'S', null, L => { gasse(L); const k = clamp(L.lt / 1.1); put(krause, -15.6, 0, 15.5, PI / 2); act(krause, L, [[0, { aLx: 1.1, aRx: 1.1, aLe: 1.2, aRe: 1.2, crouch: .2, lean: .3 }], [.45, { aLx: 2.6, aRx: 2.6, aLz: .2, aRz: .2, aLe: .3, aRe: .3, lean: -.1 }, { anti: .2 }]], 'determined');
  NET.visible = true; const p = MG.RG.net; p.visible = k > .8; NET.position.set(-15.6 + 1.5 + k * 1.2, 3 + Math.sin(k * PI) * 5.5, 15.5); NET.rotation.set(-.3 - k * 1.2, PI / 2, Math.sin(L.T * 3) * .2); NET.visible = k < .85;
  { const pa = NET.mesh.geometry.attributes.position, b = NET.base; for (let i = 0; i < pa.count; i++) pa.setZ(i, b[i * 3 + 2] + Math.sin(b[i * 3] * .8 + L.T * 6) * .5 + Math.cos(b[i * 3 + 1] * .7 + L.T * 5) * .4); pa.needsUpdate = true; }
  cm([-11.5, 4.6, 4.5, -15.2, 4.8, 15.5, 46], [-12.2, 5.2, 5.5, -15.2, 5.2, 15.5, 46], L.k); sh(V(-14, 0, 15), 25); }, [[.2, 'strain', .4], [.55, 'cloth', .6], [.95, 'thud', .5]]);
// 14 «in seinen Ford Ranger,» el pick-up rojo: la parrilla con el óvalo azul de Ford y los faros encendidos
shot(wt('in', 1, 13.5) - .02, 'F', null, L => { gasse(L); POST.push(() => { const p = wpos(MG.RG); cam([p.x + 13, 3.2 + L.k * .4, p.z + 6 - L.k * 2], [p.x + 5, 3.1, p.z], 40); }); badge('tag', 'FORD RANGER', W / 2, H * .22, (L.lt - .15) / .3); sh(V(-9, 0, 15.5), 25); }, [[0, 'car', .4], [.1, 'click_metal', .4]]);
// 15 «den stärksten Pick-up der ganzen Straße.» contrapicado: el Ranger arranca, faros y nieve levantada; ruge el motor
shot(wt('den', 1, 14.3) - .02, 'R', null, L => { gasse(L); const R = MG.RG; const dx = easeIn(clamp(L.lt / 1.6)) * 4; R.position.x = -9 + dx; R.wheels.forEach(w => w.rotation.x = 0); R.wheels.forEach(w => w.rotation.z = 0); dust(PT(-15 + dx, 0, 15.5), L.t0 + .1, L.T, 10, 1.2);
  POST.push(() => { const p = wpos(R); for (const h of R.head) { const q = wpos(h); beam(q, q.clone().add(V(40, -3, 0)), .35, .5); } cam([p.x + 9, 1.4, p.z - 8], [p.x, 3.4, p.z], 52); });
  badge('red', 'STARK!', W / 2, H * .2, (L.lt - .3) / .3, 1, .8); sh(V(-9, 0, 15.5), 25); MG.RG.position.x = -9 + dx; }, [[0, 'car', .8], [.3, 'ignite', .5]]);
// 16 «Er sah, dass ich ihn beobachtete,» Krause se gira despacio y mira directamente a la ventana de los Brandt
shot(wt('Er', 1, 16.8) - .02, 'Z', null, L => { gasse(L); MG.RG.position.x = -9; put(krause, -15.6, 0, 15.5, PI / 2 + lerp(0, PI / 2 + .3, easeInOut(clamp(L.lt / .7)))); act(krause, L, { headX: -.05 }, 'sus', { mouth: 'flat' }); breath(krause, L.T);
  onFace(krause, 4.6, 0, -.8, 40, L.k, 3.9); sh(V(-15, 0, 15), 20); }, [[.1, 'snow_crunch', .5], [.2, 'tension_str', .5]]);
// 17 «und winkte.» saluda despacio con la mano, con una sonrisa que da miedo
shot(wt('und', 1, 17.5) - .02, 'C', null, L => { gasse(L); MG.RG.position.x = -9; put(krause, -15.6, 0, 15.5, PI + .3); act(krause, L, [[0, {}], [.1, 'wave']], 'smug', { mouth: 'grin' }); breath(krause, L.T);
  onBody(krause, 15, 0, .1, 40, L.k, 13.5); sh(V(-15, 0, 15), 20); }, [[.1, 'creepy_ting', .6]]);
// 18 «Ich bin Tim, ich bin sechzehn.» Tim en el porche con la parka y la bufanda mostaza; «16»
shot(wt('Ich', 1, 18.5) - .02, 'I', null, L => { gasse(L); put(tim, 2.2, 1.75, -15.6, -.2); act(tim, L, [[0, {}], [.5, { aRx: 1.1, aRz: -.4, aRe: 1.6 }]], 'happy', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'smile' }); breath(tim, L.T);
  badge('big', '16', W / 2, H * .2, (L.T - wt('sechzehn')) / .25); onBody(tim, 15, -.15, .12, 40, L.k, 12.5); sh(V(2, 0, -15), 20); }, [[0, 'pop', .4], [.75, 'ding_soft', .6]]);
// 19 «Das sind ich, meine kleine Schwester Emma, sie ist neun,» Emma lanza una bola de nieve y se ríe; «9»
shot(wt('Das', 1, 20) - .02, 'W', null, L => { gasse(L); put(emma, -4, 0, -10.2, .5); const k = clamp((L.lt - .2) / .3); act(emma, L, [[0, { aRx: -.6, aRe: 1.6, lean: -.05 }], [.25, { aRx: 2.4, aRe: .2, lean: .2 }, { anti: .3 }]], 'happy', { mouth: 'open_smile' }); breath(emma, L.T);
  const sb = DUST[0]; sb.visible = L.lt > .4; sb.material.opacity = 1; sb.scale.setScalar(.35); sb.position.set(-4 + 2 + (L.lt - .4) * 9, 4 + (L.lt - .4) * 2 - (L.lt - .4) ** 2 * 5, -10.2 + (L.lt - .4) * 6);
  badge('big', '9', W / 2, H * .2, (L.T - wt('neun')) / .25); onBody(emma, 14, .2, .14, 40, L.k, 12); sh(V(-4, 0, -10), 20); }, [[.3, 'throw', .5], [.4, 'kids_laugh', .5], [1.4, 'ding_soft', .6]]);
// 20 «und Mama und Papa.» Mama y Papa en la puerta, abrazados, Papa con la mano en el hombro de Mama
shot(wt('Mama', 1, 21.5) - .04, 'S', null, L => { gasse(L); MG.B.userData.door.rotation.y = -1.4; put(mama, -1.2, 1.75, -17, .15); put(papa, 1.4, 1.75, -17.2, -.15); act(mama, L, { aRx: .6, aRz: -.4, aRe: 1.2 }, 'warm', { mouth: 'smile' }); act(papa, L, { aLx: 1.3, aLz: -.9, aLe: .6 }, 'warm', { mouth: 'smile' }); breath(mama, L.T); breath(papa, L.T);
  orb(L.k, PT(.1, 5.6, -17), null, [13, .1, .08, 42], [11.5, -.05, .1, 42]); sh(V(0, 0, -17), 20); }, [[.05, 'door_creak', .3]]);
// 21 «Wir wohnen im kleinsten Haus in der Mühlengasse.» grúa: la casita de madera entre casas de entramado mucho más grandes; cartel de la calle
shot(wt('Wir', 1, 23) - .02, 'Z', null, L => { gasse(L); badge('tag', 'MÜHLENGASSE', W / 2, H * .17, (L.lt - .3) / .3);
  cm([0, 6, 16, 0, 8, -22, 54], [0, 16, 18, 0, 6, -24, 54], L.k); sh(V(0, 0, -22), 50); }, [[.1, 'wind_howl', .35], [.3, 'bell_far', .3]]);

// 22 «So funktioniert der Glückstaler.» la plaza mayor: el Rathaus con su reloj, el escenario con la Lostrommel cubierta de nieve
shot(wt('So', 1, 25) - .02, 'R', null, L => { markt(L); crowdAt(L, MPX, 8, 8, 10, 26, 41, { mode: 'walk', gap: 1.9 });
  cm([MPX + 10, 5, 22, MPX, 9, -20, 52], [MPX + 4, 7, 16, MPX, 8, -20, 52], L.k); sh(V(MPX, 0, -16), 50); }, [[.1, 'bells', .45]]);
// 23 «Jeden Dezember» calendario de Adviento: «DEZEMBER»
shot(wt('Jeden', 1, 26) - .02, 'F', null, L => { markt(L); put(graf, MPX + 1, 2.7, -12.5, .25); act(graf, L, { aLx: .3 }, 'smug'); badge('gold', 'DEZEMBER', W / 2, H * .2, (L.lt - .05) / .3);
  orb(L.k, PT(MPX, 6, -16), null, [24, .25, .12, 46], [20, .15, .14, 46]); sh(V(MPX, 0, -16), 30); }, [[.05, 'pages', .5]]);
// 24 «legt der Bürgermeister für jede Familie eine Holzkugel» Graf mete una bola de madera con un apellido por la portezuela del bombo
shot(wt('legt') - .02, 'S', null, L => { markt(L); const D = MP.LT.drum; put(graf, MPX + 1.2, 2.7, -14.6, PI); act(graf, L, [[0, { aRx: 1.2, aRe: 1.1, headX: .25 }], [.5, { aRx: 2.3, aRe: .4, headX: .3, lean: .1 }]], 'smug');
  const kb = KUG[1]; inHand(kb, graf, 'R', [0, -1.3, .4], [L.T, 0, 0], .7); badge('tag', 'HOLZKUGEL', W / 2, H * .18, (L.T - wt('Holzkugel')) / .3);
  POST.push(() => { const p = wpos(kb); cam([p.x + 3.5, p.y + 1.4, p.z + 4.2], [p.x - .5, p.y - .3, p.z - 1], 44); }); sh(V(MPX, 0, -18), 25); }, [[.6, 'golpe_madera', .6]]);
// 25 «in eine große Lostrommel» el bombo enorme de madera y latón, con las bolas dentro
shot(wt('in', 1, 29) - .02, 'Z', null, L => { markt(L); put(graf, MPX + 5.2, 2.7, -18, -PI / 2); act(graf, L, { aRx: 1.2, aRe: .9 }, 'smug'); badge('tag', 'LOSTROMMEL', W / 2, H * .18, (L.lt - .2) / .3);
  cm([MPX - 8, 8, -6, MPX, 8.4, -19, 46], [MPX - 5, 8.6, -7, MPX, 8.4, -19, 46], L.k); sh(V(MPX, 0, -18), 25); }, [[.1, 'chain_rattle', .3]]);
// 26 «und dreht sie.» Graf gira la manivela: el bombo da vueltas y las bolas ruedan dentro
shot(wt('und', 1, 30) - .02, 'R', null, L => { markt(L); const D = MP.LT.drum; D.rotation.x = L.lt * 6; D.balls.forEach((b, i) => { const a = L.lt * 6 + i; b.position.y = -2.2 + Math.abs(Math.sin(a * 1.3 + i)) * 1.6; b.position.z = Math.cos(a + i) * 1.6; });
  put(graf, MPX + 4.6, 2.7, -19, -PI / 2); act(graf, L, { aRx: 1.4 + Math.sin(L.T * 12) * .4, aRe: .8 + Math.cos(L.T * 12) * .3, lean: .1 }, 'smug', { mouth: 'grin' });
  cm([MPX + 1, 9.5, -9, MPX, 8.6, -19, 44], [MPX - 1, 9.5, -10, MPX, 8.6, -19, 44], L.k); sh(V(MPX, 0, -18), 25); }, [[0, 'ratchet', .7], [.1, 'rattle', .6]]);
// 27 «Wessen Kugel herausrollt,» una bola sale rodando por la rampa y se para en el borde del escenario
shot(wt('Wessen') - .02, 'C', null, L => { markt(L); const k = clamp(L.lt / 1.3); const b = KUG[0]; show(b, MPX + lerp(-1, -1, k), 3.45, -15 + easeOut(k) * 4.4, 0); b.rotation.x = k * 9; b.scale.setScalar(1);
  crowdAt(L, MPX, 2, 8, 8, 16, 33, { mode: 'stare', face: PT(MPX, 3, -12) }); cm([MPX + 3, 4.4, -5, MPX - 1, 3.6, -12.5, 42], [MPX + 2, 4.2, -6.4, MPX - 1, 3.6, -11.5, 42], L.k); sh(V(MPX, 0, -12), 25); }, [[0, 'golpe_madera', .5], [.2, 'wheels', .5], [1.1, 'thud', .4]]);
// 28 «bekommt den Taler.» el alcalde pone el Taler en la mano del ganador (manos y moneda en primer plano)
shot(wt('bekommt') - .02, 'F', null, L => { markt(L); put(graf, MPX + 1.6, 2.7, -14, -PI / 2); put(EX[5], MPX - 2, 2.7, -14, PI / 2); act(graf, L, { aRx: 1.4, aRe: .3 }, 'smug'); act(EX[5], L, { aLx: 1.3, aLe: .3, aLz: .1 }, 'shock', { mouth: 'o' });
  inHand(TALER, graf, 'R', [0, -1.2, .2], [0, PI / 2, 0], .6); POST.push(() => { const p = wpos(TALER); glowAt(p, 80); sparkle(p, L.T, 8, 90); cam([p.x + 1, p.y + 1.6, p.z + 5.4], [p.x, p.y, p.z], 38 - L.k * 3); }); sh(V(MPX, 0, -14), 25); }, [[.1, 'coin_flip', .6], [.2, 'sparkle', .5]]);
// 29 «Und wer ihn bei Sonnenaufgang in der Hand hält,» una mano enguantada sostiene la moneda contra el horizonte que empieza a clarear
shot(wt('Und', 1, 33) - .02, 'Z', null, L => { gasse(L); setSky([.05, .08, .2], [.4, .28, .4], [1, .55, .3]); scene.fog.color.setRGB(.4, .28, .3); put(EX[2], 0, 0, 10, PI); act(EX[2], L, { aRx: 2.0, aRe: .2, headX: -.3 }, 'happy');
  inHand(TALER, EX[2], 'R', [0, -1.2, .3], [0, 0, 0], .7); POST.push(() => { const p = wpos(TALER); glowAt(p, 90, 0xffa050); rays(p, L.T, .8, '255,170,90'); cam([p.x + .8, p.y - .6, p.z + 5], [p.x, p.y + .4, p.z - 20], 44); }); badge('tag', 'SONNENAUFGANG', W / 2, H * .17, (L.T - wt('Sonnenaufgang')) / .3); sh(V(0, 0, 10), 20); }, [[.1, 'sunrise_shine', .6]]);
// 30 «hat ein ganzes Jahr lang Glück.» trébol de cuatro hojas y destellos: «1 JAHR GLÜCK»
shot(wt('hat', 1, 34.5) - .02, 'I', null, L => { gasse(L); show(TALER, 0, 6, 8, L.T * 1.2, 1.3); const p = wpos(TALER); glowAt(p, 140); rays(p, L.T, 1.2); sparkle(p, L.T, 20, 260);
  badge('gold', '1 JAHR GLÜCK', W / 2, H * .2, (L.lt - .2) / .3); cm([0, 6.4, 15, 0, 6, 8, 42], [0, 6.2, 13.5, 0, 6, 8, 42], L.k); sh(V(0, 0, 8), 20); }, [[.1, 'magic_hit', .6], [.3, 'choir', .4]]);
// 31 «Jedes Los gewinnt,» rasca un boleto: «GEWINN!» y confeti
shot(wt('Jedes', 1, 36) - .02, 'F', null, L => { stubeS(L); put(EX[8], STX + 6, 0, 1, PI); act(EX[8], L, [[0, { aRx: 1.3, aLx: 1.3, aRe: 1, aLe: 1, headX: .3 }], [.4, { aRx: 2.7, aLx: 2.7, aRz: .4, aLz: .4 }]], 'happy', { mouth: 'open_smile' }); inHand(LOS, EX[8], 'R', [0, -1.3, .4], [-.3, PI, 0], 1);
  badge('green', 'GEWINN!', W / 2, H * .2, (L.lt - .3) / .3); confetti(PT(STX + 6, 4, 1), L.t0 + .35, L.T, 50); orb(L.k, PT(STX + 6, 6, 1), null, [12, PI + .2, .05, 44], [10, PI + .1, .05, 44]); }, [[.05, 'paper', .5], [.35, 'cash_reg', .6]]);
// 32 «jede Ampel ist grün,» el semáforo se pone verde y un coche pasa con un destello
shot(wt('jede', 1, 37) - .02, 'W', null, L => { gasse(L); show(AMPEL, 4, 0, 8, -.6); AMPEL.L[0].emissiveIntensity = L.lt < .2 ? 3 : .1; AMPEL.L[2].emissiveIntensity = L.lt < .2 ? .1 : 3.4; xl(2, PT(4.5, 9, 9), L.lt < .2 ? 0xff3030 : 0x30ff60, 40, 25);
  show(MG.KO, -40 + L.lt * 46, 0, 3, PI / 2); MG.KO.position.set(-40 + L.lt * 46, 0, 3); badge('green', 'GRÜN', W / 2, H * .2, (L.lt - .25) / .3, 1, .8);
  cm([10, 4, 18, 3, 7, 8, 46], [9, 4.4, 17, 3, 7, 8, 46], L.k); sh(V(0, 0, 6), 30); }, [[.2, 'pling', .6], [.4, 'car_pass', .6]]);
// 33 «und am Ende des Jahres ist er Millionär.» lluvia de billetes sobre el ganador; caja registradora; «1.000.000 €»
shot(wt('und', 1, 38.3) - .02, 'C', 'punch', L => { gasse(L); put(EX[5], 0, 0, 4, 0); act(EX[5], L, { aLx: 2.8, aRx: 2.8, aLz: .5, aRz: .5, crouch: Math.abs(Math.sin(L.T * 8)) * .1 }, 'happy'); laughF(EX[5], L.T); moneyRain(PT(0, 0, 4), L.t0, L.T, 40, 7);
  badge('gold', '1.000.000 €', W / 2, H * .2, (L.T - wt('Millionär')) / .3); orb(L.k, PT(0, 4.6, 4), null, [18, .2, .2, 48], [15, .1, .14, 48]); sh(V(0, 0, 4), 30); }, [[0, 'cash_reg', .7], [.1, 'money_rain', .7], [.5, 'coins', .5]]);
