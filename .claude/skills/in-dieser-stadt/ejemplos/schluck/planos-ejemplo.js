// Extracto de pieces/schluck/src/p/a.js (primeros planos: gancho). Código real del canal.
// ---------- a: gancho, la regla y la ciudad (0 – 44,2 s) ----------
// Plaza de Brauheim con el Biergarten: fila del gancho en z = 8 (delante del Ausschank, z = -12); mesas en (±14, 24/37/50).
// Getränkemarkt: fachada en x = -43, z ≈ 10 (cajas apiladas en (-40, 21)). Maibaum (18, -14) con la placa de la leyenda.
const TAFP = V(-22, 0, -30);   // pizarra de la regla
// cámara para ver beber: frente y algo de lado (la jarra entra por el otro lado y no tapa los ojos)
// (de tres cuartos desde el lado de la mano libre: se ve la cara de perfil con la jarra en la boca)
const dcam = (ch, k, d = 10, yaw = -1.0, dy = 5.2, fov = 40) => onBody(ch, d, yaw, .1, fov, k, d * .84, yaw + .12, dy);
const sit2 = (c, x, z, ry, seat = 2.7) => { put(c, x, sitY(c, seat), z, ry); c.blob.visible = false; return c; };
const SITP = sitPose({ aLx: .5, aLe: 1.2, aLz: -.1 });
function drawRule(c, w, h, k) { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#12204a'); g.addColorStop(1, '#2a0a3a'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 60px ${FONT}`; c.fillStyle = '#ffffff'; c.fillText('JE MEHR BIER,', w / 2, 64); c.fillStyle = '#ffd23f'; c.fillText('DESTO MEHR GELD!', w / 2, 132);
  [['1 BIER', '20 €', .1], ['5 BIER', '600 €', .32], ['20 BIER', '1 MIO. €', 1]].forEach(([a, b, v], i) => { const x = 200 + i * 312, bh = 300 * v * clamp(k * 1.8 - i * .35); c.fillStyle = ['#3ab8ff', '#ffd23f', '#5aff9a'][i]; c.beginPath(); c.roundRect(x - 84, 520 - bh, 168, bh, 18); c.fill();
    c.font = `700 40px ${FONT}`; c.fillStyle = '#ffffff'; c.fillText(a, x, 552); if (bh > 30) { c.font = `700 44px ${FONT}`; c.fillText(b, x, 520 - bh - 32); } }); }

// 1 «In dieser Stadt bekommst du»: cinco vecinos en fila levantan la Maß a la vez y beben; de golpe cae una lluvia de billetes. Plano frontal centrado, empuje.
shot(0, 'C', null, L => { town(L); const row = [CR[0], CR[1], CR[2], CR[3], CR[4]]; const RP = [[-4.6, 8], [0, 9], [4.6, 8], [-2.3, 4], [2.3, 4]];
  row.forEach((c, i) => { put(c, RP[i][0], 0, RP[i][1], .75); drink(c, L, .12 + Math.abs(i - 2) * .05, .75, { meter: true, bg: i !== 2, expr: 'happy', l1: .2 }); if (L.lt > .95) cashPop(c, '+20 €', clamp((L.lt - .95 - i * .03) / .2), 'green', .8); });
  crowdAt(L, 0, 2, 8, 6, 12, 2, { mode: i => ['prost', 'drink', 'cheer'][i % 3], from: 5, gap: 1.0 });
  billFall(V(0, 0, 8), L.t0 + .55, L.T, 70, 24, 8, 16);
  cm([0, 6.4, 34, 0, 5.2, 7, 46], [0, 6.2, 27, 0, 5.4, 7, 44], L.k, easeOut); sh(V(0, 0, 8), 30); },
  [[0, 'gulp', .6], [.2, 'crowd_cheer', .3], [.55, 'money_rain', .7], [.9, 'cash', .6]]);
// 2 «jedes Mal Geld,»: de cerca, una vecina con Dirndl baja la jarra satisfecha; el Bierzähler marca 1 Bier · 20 € y un billete le cae en la mano
shot(1.35, 'W', 'punch', L => { town(L); const c = put(CR[1], 0, 0, 10, 0); drink(c, L, L.t0 - .9, .6, { meter: true, expr: 'happy', after: 'joy' }); meterOf(c).userData.set('1 Bier', '20 €');
  billDrop(c, L.t0 + .15, L.T, 4, 1.6); cashPop(c, '+20 €', clamp((L.lt - .3) / .2), 'green', 1.1); crowdAt(L, 0, 10, 6, 7, 14, 5, { mode: i => ['drink', 'prost'][i % 2], from: 6 });
  orbit(V(0, 5.6, 10), lerp(11, 9, L.k), -.18, .06, 40); sh(V(0, 0, 10), 18); }, [[0, 'ahh', .6], [.15, 'cash_reg', .6], [.3, 'paper', .4]]);
// 3 «wenn du ein Bier trinkst.»: en la mesa, un hombre con camisa de cuadros se bebe la Maß de un trago (de perfil a tres cuartos); la cámara se acerca
shot(2.39, 'Z', null, L => { town(L); const c = sit2(CR[2], -14, 21.7, 0); drink(c, L, L.t0 - .05, 1.0, { sit: true, pose: SITP, meter: true, expr: 'determined', bg: false });
  tableMugs(0, 3); crowdAt(L, -14, 14, 5, 8, 14, 3, { mode: 'drink', gap: 1.6 });
  dcam(c, L.k, 11, -1.0, 4.2); sh(V(-14, 0, 22), 18); }, [[0, 'swoosh_up', .5], [.1, 'gulp_long', .7], [.8, 'glass_down', .4]]);
// 4 «Und je mehr Bier du trinkst,»: la pizarra de la regla con las barras que crecen; la gente debajo mira con su jarra
shot(3.59, 'S', null, L => { town(L, { bg: false }); show(TAFEL, TAFP.x, 0, TAFP.z, .25); TAFEL.userData.draw((c, w, h) => drawRule(c, w, h, L.lt / 1.1));
  crowdAt(L, TAFP.x, TAFP.z + 14, 10, 4, 9, 9, { mode: i => ['sithold', 'drink', 'prost'][i % 3] === 'sithold' ? 'drink' : ['drink', 'prost'][i % 2], face: V(TAFP.x, 15, TAFP.z), full: false, gap: 1.6 });
  const tp = TAFP.clone(), fx = Math.sin(.25), fz = Math.cos(.25); cm([tp.x + fx * 40, 8, tp.z + fz * 40, tp.x, 14.4, tp.z, 46], [tp.x + fx * 33, 9.5, tp.z + fz * 33, tp.x, 15, tp.z, 46], L.k); sh(V(tp.x, 0, tp.z + 10), 34); DOF = 0; },
  [[0, 'whoosh', .4], [.15, 'power_on', .6], [.4, 'pling', .4], [.8, 'pling', .4]]);
// 5 «desto mehr bekommst du.»: un vecino con una torre de jarras vacías bebe otra y le llueven billetes; los de alrededor aplauden
shot(4.95, 'F', null, L => { town(L); const c = sit2(CR[5], 14, 21.7, 0); drink(c, L, L.t0 - .1, .6, { sit: true, pose: SITP, meter: true, expr: 'happy', after: 'joy' }); meterOf(c).userData.set('9 Bier', '4.800 €');
  for (let i = 0; i < 8; i++) { const m = KRUG[i]; show(m, 16.4 + (i % 4) * 1.1, 4.15 + Math.floor(i / 4) * 1.32, 24 + (i % 2) * .3, i, 1); m.userData.level(0, 0); }
  tableFolk(L, 1, -1, 2, i => i % 2 ? 'sitprost' : 'sitdrink', 0, { dx: 6 }); billFall(V(14, 0, 22), L.t0 + .1, L.T, 50, 14, 8, 14); cashPop(c, '+4.800 €', clamp((L.lt - .3) / .2), 'gold', 1);
  orb(L.k, V(13, 4.8, 22), null, [17, -.5, .16, 44], [14, -.62, .12, 44]); sh(V(14, 0, 22), 20); }, [[0, 'flash', .4], [.1, 'money_rain', .6], [.4, 'clap', .5], [.6, 'cheer', .4]]);
// 6 «Ein Bier?»: un chico con gorra levanta una sola Maß y bebe; el HUD del Bierzähler arranca
shot(6.16, 'C', 'punch', L => { town(L); const c = put(CR[6], 30, 0, 2, -.3); drink(c, L, L.t0 + .02, .4, { meter: true, expr: 'happy', sip: true }); setHUD(clamp((L.lt - .1) / .45));
  crowdAt(L, 30, 2, 6, 6, 12, 14, { mode: 'drink', from: 8, gap: 1.4 }); dcam(c, L.k); sh(V(30, 0, 2), 16); }, [[0, 'thump', .5], [.08, 'gulp', .6], [.3, 'tick', .4]]);
// 7 «20 Euro.»: baja la jarra, ¡ding!: un billete de 20 cae en su mano
shot(6.76, null, null, L => { town(L); const c = put(CR[6], 30, 0, 2, -.3); drink(c, L, L.t0 - .75, .4, { meter: true, sip: true, after: 'joy' }); meterOf(c).userData.set('1 Bier', '20 €'); setHUD(1);
  billDrop(c, L.t0, L.T, 3, 1.4); cashPop(c, '+20 €', clamp(L.lt / .2), 'green', 1.2); crowdAt(L, 30, 2, 6, 6, 12, 14, { mode: 'drink', from: 8, gap: 1.4 });
