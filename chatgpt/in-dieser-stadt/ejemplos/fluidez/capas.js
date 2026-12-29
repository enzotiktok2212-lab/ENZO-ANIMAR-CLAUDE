// La MISMA escena en 6 capas (1,4 s cada una). Frase: «Der ganze Platz gehört ihm!» — Marit ve la plaza y no se lo cree.
const D_ = 1.4, luz = () => stadt('tag', { az: .9, h: 9, m: 20, leben: .5 }), Kl = [[0, 'lausch'], [.18, 'schock', { an: .18, dur: .3 }], [.78, 'zeig', { dur: .32 }]], Ca = [[0, 'ruhig'], [.16, 'schock'], [.8, 'panik']];
const quieta = L => rahm([marit], { yaw: .1, pitch: .08, fov: 38, z: 1.15 }, L);
const camara = L => { rahm([[marit, 'halb']], { yaw: [.42, .08], pitch: [.14, .05], fov: 38, z: schnapp(L, .2, 2.05, 1.5) }, L); stoss(L, .3, .5); };
const fondo = L => volk(L, { n: 4, pos: i => [[-3.4, 4.2, .3], [3.5, 3.8, -.3], [-5.6, 1.5, .4], [5.8, 1.2, -.4]][i], K: i => [[0, 'ruhe'], [.26 + i * .06, ['kopf', 'schock', 'zeig', 'jubel'][i]]], M: 'schock' });
// 0 · robot: brazo lineal, cuerpo apagado, cámara quieta
shot(0 * D_, '', '', L => { luz(); steht(marit, 0, 8, 0, L, {}, { koerper: 0, leben: 0, dazu: t => ({ aRx: 1.62 * clamp(t / 1.3), aLz: .05 }) }); mimik(marit, L.T, L.lt, 'ruhig'); quieta(L); sh([0, 0, 8], 12, 200); });
// 1 · claves con muelle: preparación → susto → señala
shot(1 * D_, '', '', L => { luz(); steht(marit, 0, 8, 0, L, Kl); mimik(marit, L.T, L.lt, 'ruhig'); quieta(L); sh([0, 0, 8], 12, 200); });
// 2 · la cara cambia un instante ANTES que el cuerpo
shot(2 * D_, '', '', L => { luz(); steht(marit, 0, 8, 0, L, Kl); mimik(marit, L.T, L.lt, Ca, { blick: [.5, .1] }); quieta(L); sh([0, 0, 8], 12, 200); });
// 3 · cámara: arco + zoom corto que golpea con el susto + sacudida
shot(3 * D_, '', '', L => { luz(); steht(marit, 0, 8, 0, L, Kl); mimik(marit, L.T, L.lt, Ca, { blick: [.5, .1] }); camara(L); sh([0, 0, 8], 12, 200); });
// 4 · el mundo reacciona después, cada uno a su tiempo
shot(4 * D_, '', '', L => { luz(); steht(marit, 0, 8, 0, L, Kl); mimik(marit, L.T, L.lt, Ca, { blick: [.5, .1] }); fondo(L); camara(L); sh([0, 0, 8], 14, 200); });
// 5 · remate: polvo, rayitas, viñeta y sonido
shot(5 * D_, '', '', L => { luz(); steht(marit, 0, 8, 0, L, Kl); mimik(marit, L.T, L.lt, Ca, { blick: [.5, .1] }); fondo(L); staub(L, V(0, 0, 8.4), .2, { n: 10, s: .6, r: 1.6 }); blitz(marit, L.lt - .2, .9); camara(L); sh([0, 0, 8], 14, 200); VIG = .34; }, [[0, 'riser_short', .4], [.2, 'gasp', .7], [.2, 'd_hit', .6]]);
