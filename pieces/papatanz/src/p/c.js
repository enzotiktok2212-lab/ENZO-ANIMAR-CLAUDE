// ---------- c: bajo corriendo, nadie escucha, devuelvo 1 €, el río de euros sube la colina (78,1 – 102 s) ----------
// punto del sendero de la colina (k 0 abajo … 1 cima), coordenadas del mundo
const senda = k => { const p = FH.HU.path.getPointAt(clamp(k)); return V(p.x, p.y + .6, p.z + HZ); };
// la moneda de 1 € volando en arco de a → b
const muenzeFlug = (a, b, k, h, s = 1) => { const q = clamp(k); show(MUENZE, lerp(a.x, b.x, q), lerp(a.y, b.y, q) + Math.sin(q * PI) * h, lerp(a.z, b.z, q), q * 14, s); MUENZE.rotation.x = q * 9; };
// río de billetes por el sendero, hacia arriba
const fluss = (T, n = 200, sc = 2.2, sp = .25) => billsAlong(n, T, (i, T) => { const r = RNG(i * 13 + 5), k = (T * sp + i / n) % 1, p = senda(k); return [p.x + (r() - .5) * 6, p.y + .8 + r() * 2 + Math.sin(T * 4 + i) * .4, p.z + (r() - .5) * 6, sc]; });

// 1 «Ich rannte den Hügel hinunter.»: bajo corriendo por la ladera, con prisa, los billetes vuelan a mi lado
shot(wt('Ich', 1, 78), 'W', null, L => { hang(L, { rain: false }); const p = caminar(ich, L.lt, { x: LAX, z: -40, ry: 0, run: 1, T: L.T, speed: 10 }); cara(ich, L.T, { expr: 'worried' });
  billsAlong(40, L.T, (i, T) => { const r = RNG(i * 3 + 2), k = (T * .4 + i / 40) % 1; return [LAX + (r() - .5) * 12, 12 - k * 4 + (r() - .5) * 4, -80 + k * 120, 1.1]; });
  cm([LAX - 6, 4, p.z + 12, p.x, 3.5, p.z, 46], [LAX - 5, 4, p.z + 10, p.x, 3.5, p.z, 46], L.k); sh(V(p.x, 0, p.z), 25); }, [[0, 'swipe', .35], [.05, 'running', .5]]);
// 2 «Stopp!»: golpe de zoom: freno en la calle con los brazos abiertos y grito
shot(wt('Stopp', 1, 79), 'C', 'punch', L => { stadt(L); put(ich, 0, 0, 30, 0); actuar(ich, L.lt, [[0, { aLx: 1.5, aRx: 1.5, aLz: 1.3, aRz: 1.3, lean: -.1, lLx: .4, lLk: .3 }]], { T: L.T }); cara(ich, L.T, { expr: 'shout' }); shoutRings_(ich, clamp(L.lt / .3));
  tanzCrowd(L, 0, 20, 8, 5, 12, 21, { sync: true }); onBody(ich, 11, 0, .08, 44, L.k, 8.5, 0); sh(V(0, 0, 30), 25); }, [[0, 'impact', .45], [.05, 'skid', .4]]);
// 3 «Hört alle auf zu tanzen!»: subido a la fuente, grito a la plaza llena de gente que baila
shot(wt('Hört', 1, 79.8), 'S', null, L => { stadt(L, { rain: 1.1 }); put(ich, -34, 1.6, -183.2, .3); actuar(ich, L.lt, [[0, { aRx: 2.7, aRz: .3, aLx: .6, aLe: 1.2, lean: -.05 }]], { T: L.T }); cara(ich, L.T, { expr: 'shout' }); shoutRings_(ich, .6 + Math.sin(L.T * 9) * .2);
  tanzCrowd(L, -15, -182, 12, 3, 10, 22, { sync: true }); orbit(V(-32, 5, -182), lerp(24, 20, L.k), -.4, .2, 46); sh(V(-32, 0, -182), 35); }, [[0, 'slide', .3], [.1, 'crowd_cheer', .3]]);
// 4 «Niemand hörte zu.»: la gente pasa bailando a mi lado sin mirarme; me quedo con los brazos caídos
shot(wt('Niemand', 1, 80.8), 'R', null, L => { stadt(L); put(ich, 0, 0, 30, 0); actuar(ich, L.lt, [[0, 'slump']], { T: L.T }); cara(ich, L.T, { expr: 'worried' });
  [1, 2, 5, 7].forEach((j, q) => { const c = EX[j]; put(c, (q % 2 ? 4 : -4), 0, 22 + q * 3 + ((L.lt * 3) % 6) * (q % 2 ? 1 : -1), q % 2 ? -1.6 : 1.6); tanz(c, L, q, { sync: true }); });
  onBody(ich, 14, .25, .1, 44, L.k, 12, .15); sh(V(0, 0, 30), 30); }, [[0, 'spin_whoosh', .3], [.3, 'sad_trombone', .3]]);
// 5 «Nicht mal der Bürgermeister.»: el alcalde en el escenario baila con dos fajos en las manos y ni me mira
shot(wt('Nicht', 1, 81.5), 'I', null, L => { stadt(L, { rain: 1.2 }); put(bm, 0, 3.1, -207, 0); tanz(bm, L, 0, { sync: true, face: { expr: 'smug' } }); plusEuro(bm, L.lt - .2); plusEuro(bm, L.lt - .8);
  onBody(bm, 15, -.2, .1, 44, L.k, 12, -.1); sh(V(0, 3, -207), 25); }, [[0, 'iris', .3], [.2, 'cash_reg', .4]]);
// 6 «Also tat ich etwas,»: zoom lento: me agacho y recojo un euro del suelo, decidido
shot(wt('Also', 1, 82.6), 'B', 'slow', L => { stadt(L, { rain: .8 }); put(ich, 0, 0, 30, 0); actuar(ich, L.lt, [[0, 'idle'], [.2, { crouch: .5, lean: .4, aRx: 1.0, aRe: .8 }], [.8, { aRx: 1.6, aRe: 1.4, headX: .1 }]], { T: L.T }); cara(ich, L.T, { expr: L.lt < .8 ? 'neutral' : 'angry' });
  onBody(ich, 14, .3, .05, 44, L.k, 8, .1, 2.6); sh(V(0, 0, 30), 25); }, [[0, 'whoosh_soft', .3], [.3, 'paper_rustle', .35]]);
// 7 «was hier noch nie jemand getan hat.»: la gente se detiene y mira; la moneda brilla en mi mano
shot(wt('was', 1, 83.7), 'W', null, L => { stadt(L, { rain: .8 }); put(ich, 0, 0, 30, 0); actuar(ich, L.lt, [[0, { aRx: 1.7, aRe: 1.2, aRz: .1 }]], { T: L.T }); cara(ich, L.T, { expr: 'angry' }); inHand(MUENZE, ich, 'R', .55, .2, .8);
  crowdAt(L, 0, 30, 9, 6, 13, 23, { mode: 'shock' }); orbit(V(0, 4, 30), lerp(15, 13, L.k), PI - .3, .12, 46); sh(V(0, 0, 30), 30); }, [[0, 'swipe', .3], [.2, 'gasp_crowd', .4], [.4, 'shimmer', .35]]);
// 8 «Ich gab einen Euro zurück.»: la moneda de 1 € de cerca, en alto; 1 €
shot(wt('Ich', 1, 85), 'F', null, L => { stadt(L, { rain: .7 }); put(ich, 0, 0, 30, 0); actuar(ich, L.lt, [[0, { aRx: 2.9, aRe: .1, aRz: .1, headX: -.2 }]], { T: L.T }); cara(ich, L.T, { expr: 'smile' }); inHand(MUENZE, ich, 'R', .7, .9, .3);
  badge('green', '1 €', W * .5, H * .2, clamp(L.lt / .2), 1, 1.2); const h = hp(ich); cm([h.x + 2, h.y + 1, h.z + 8, h.x, h.y + 1.6, h.z, 44], [h.x + 1.4, h.y + 1.2, h.z + 6.5, h.x, h.y + 1.8, h.z, 42], L.k); sh(V(0, 0, 30), 20); }, [[0, 'flash', .3], [.15, 'shimmer', .45]]);
// 9 «Ich warf ihn»: cojo impulso y lanzo la moneda hacia la colina
shot(wt('Ich', 1, 86.4), 'Z', null, L => { stadt(L, { rain: .7 }); put(ich, 0, 0, 30, PI); actuar(ich, L.lt, [[0, { aRx: -1.4, aRe: .8, lean: -.15, twist: -.4 }], [.3, { aRx: 2.6, aRe: .1, lean: .3, twist: .4, lLx: .7, lLk: .3 }]], { T: L.T }); cara(ich, L.T, { expr: 'angry' });
  if (L.lt < .32) inHand(MUENZE, ich, 'R', .55, .2, .6); else muenzeFlug(V(0, 7, 28), V(0, 60, -120), (L.lt - .32) / 1.2, 18, .7);
  cm([5, 4, 40, 0, 5, 20, 46], [4, 5, 38, 0, 8, 0, 46], L.k); sh(V(0, 0, 30), 25); }, [[0, 'whoosh_fast', .4], [.3, 'throw_whoosh', .45]]);
// 10 «den Hügel hinauf.»: la moneda vuela sobre los tejados hasta la cima, brillando
shot(wt('den', 1, 87), 'S', null, L => { stadt(L, { rain: .6 }); const k = L.k; muenzeFlug(V(0, 40, -60), V(0, 128, HZ + 10), k, 30, 2.2); const m = MUENZE.position;
  cm([m.x + 12, m.y + 4, m.z + 26, m.x, m.y, m.z, 44], [m.x + 10, m.y + 4, m.z + 22, m.x, m.y, m.z, 44], 0); }, [[0, 'slide', .3], [.2, 'coin_spin', .45], [.9, 'pling', .4]]);
// 11 «Dann warf Oma ihre»: la abuela sale de su panadería con una montaña de dinero en brazos
shot(wt('Dann', 1, 88.2), 'R', null, L => { stadt(L, { bak: 1 }); const h = FH.H[4]; put(oma, -20, 0, h.z + 3, 1.1); actuar(oma, L.lt, [[0, { aLx: 1.5, aRx: 1.5, aLe: 1.2, aRe: 1.2, lean: -.15 }]], { T: L.T }); cara(oma, L.T, { expr: 'smile' }); inHand(HAUF[0], oma, 'R', .6, -.5, 1.4);
  cm([-6, 8, h.z + 16, -20, 4, h.z + 2, 48], [-7, 7.5, h.z + 13, -20, 4.5, h.z + 2, 46], L.k); sh(V(-20, 0, h.z + 3), 20); }, [[0, 'spin_whoosh', .3], [.2, 'grunt_old', .35]]);
// 12 «7 Bäckereien zurück.»: las 7 panaderías: de cada puerta sale un chorro de billetes hacia la colina; 7 BÄCKEREIEN
shot(wt('7', 1, 89), 'C', 'punch', L => { stadt(L, { bak: 1, rain: false }); billsAlong(140, L.T, (i, T) => { const b = i % 7, r = RNG(i * 5 + 1), k = (T * .45 + i / 140) % 1, x0 = (b % 2 ? 24 : -24), z0 = 40 - b * 30; return [lerp(x0, 0, k) + (r() - .5) * 3, 4 + k * 60 + Math.sin(k * PI) * 20, lerp(z0, -300, k), 1.8]; });
  badge('gold', '7 BÄCKEREIEN', W * .5, H * .2, clamp(L.lt / .2)); cm([0, 40, 110, 0, 10, -40, 50], [0, 36, 96, 0, 14, -60, 50], L.k, easeOut); }, [[0, 'impact', .4], [.1, 'paper_burst', .5], [.3, 'whoosh_long', .35]]);
// 13 «Der Postbote seinen Heißluftballon.»: el cartero suelta el globo, que sube hacia la colina; él dice adiós
shot(wt('Der', 1, 90.6), 'I', null, L => { stadt(L, { rain: .6 }); put(post, 8, 0, 36, PI - .4); actuar(post, L.lt, [[0, 'wave']], { T: L.T }); cara(post, L.T, { expr: 'smile' });
  show(BALL, 0 - L.lt * 4, 10 + L.lt * 9, 20 - L.lt * 10, L.T * .3, 1); cm([16, 4, 50, 2, 12, 20, 50], [14, 4, 48, 0, 18, 14, 52], L.k); sh(V(8, 0, 36), 25); }, [[0, 'iris', .3], [.1, 'burner', .45], [.4, 'wave_bye', .25]]);
// 14 «Lukas seine 3 Meter Geld.»: Lukas vacía su cuarto por la ventana con una pala; 3 METER
shot(wt('Lukas', 1, 92), 'B', null, L => { innen('ZI', L, { h: .9, fill: 30, env: 'day' }); boden(GELDW, ZIX, 2.5 - L.k * 1.5, 0, .8); put(lukas, ZIX - 2, 0, 0, -.8); actuar(lukas, L.lt, [[0, { aLx: 1.2, aRx: 1.6, lean: .4, crouch: .3 }], [.35, { aLx: 2.4, aRx: 2.6, lean: -.2, twist: -.5 }], [.7, { aLx: 1.2, aRx: 1.6, lean: .4, crouch: .3 }]], { T: L.T }); cara(lukas, L.T, { expr: 'happy' });
  billsAlong(40, L.T, (i, T) => { const r = RNG(i * 3 + 1), k = (T * .9 + i / 40) % 1; return [ZIX - 2 - k * 20 + (r() - .5) * 2, 6 + k * 8 - k * k * 6, (r() - .5) * 4 - k * 10, 1]; });
  badge('green', '3 METER', W * .5, H * .2, clamp(L.lt / .2)); cm([ZIX + 6, 7, 10, ZIX - 3, 4, -1, 48], [ZIX + 5, 7, 9, ZIX - 3, 4, -1, 48], L.k); sh(V(ZIX - 2, 0, 0), 20); }, [[0, 'whoosh_soft', .3], [.2, 'shovel', .4], [.55, 'paper_burst', .35]]);
// 15 «Ein Fluss aus Euros»: vista aérea: un río de billetes sube serpenteando por el sendero de la colina
shot(wt('Ein', 1, 93.6), 'W', 'slow', L => { stadt(L, { rain: false }); fluss(L.T); cm([120, 110, HZ + 330, 0, 50, HZ + 60, 46], [90, 120, HZ + 290, 0, 70, HZ + 30, 44], L.k); }, [[0, 'swipe', .3], [.1, 'river', .4]]);
// 16 «floss den Hügel hinauf.»: a ras del sendero: los billetes pasan subiendo junto a mí, que corro con ellos
shot(wt('floss', 1, 94.3), 'F', null, L => { hang(L, { rain: false }); const p = caminar(ich, L.lt, { x: LAX + 4, z: 10, ry: PI, run: 1, speed: 8, T: L.T }); cara(ich, L.T, { expr: 'joy' });
  billsAlong(70, L.T, (i, T) => { const r = RNG(i * 3 + 9), k = (T * .6 + i / 70) % 1; return [LAX + (r() - .5) * 6, 1 + r() * 3, 30 - k * 120, 1.2]; });
  cm([LAX + 9, 3, p.z + 9, p.x, 3, p.z - 6, 46], [LAX + 8, 3.5, p.z + 8, p.x, 3, p.z - 8, 46], L.k); sh(V(p.x, 0, p.z), 25); }, [[0, 'flash', .3], [.1, 'river', .45], [.2, 'running', .35]]);
// 17 «Ah, Papa Frita,» (voz original): el dinero entra en la cueva como una ola; ella deja de bailar, sorprendida
shot(wt('Ah', 1, 95.6), 'S', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'shock', { thin: 1, face: { eyes: 'wide', mouth: 'o' } }); boden(GELDW, HOX, .2 + L.k * .8, 0, .7);
  billsAlong(80, L.T, (i, T) => { const r = RNG(i * 7 + 2), k = (T * .7 + i / 80) % 1; return [HOX + (r() - .5) * 14 * k, 1 + r() * 4 + Math.sin(k * PI) * 3, 24 - k * 26, 1]; });
  cm([HOX - 8, 4, 18, HOX, 7, -6, 50], [HOX - 6, 4.5, 15, HOX, 7.5, -6, 48], L.k); sh(V(HOX, 0, -6), 25); }, [[0, 'slide', .3], [.1, 'paper_wave', .5]]);
// 18 «bien saladita!»: engorda de golpe, vuelve a estar redonda y sonríe cantando
shot(wt('bien', 1, 96.9), 'Z', 'punch', L => { cueva(L); const k = easeOut(clamp(L.lt / .6)); pf(L, HOX, 0, -6, 0, 2.4 - k * .5, 'sing', { thin: 1 - k, face: { eyes: 'happy', mouth: 'open' } }); boden(GELDW, HOX, 1, 0, .7); coinBurst(V(HOX, 6, -4), 0, L.lt, 20);
  cm([HOX + 4, 5, 14, HOX, 6.5, -6, 48], [HOX + 3, 5, 12, HOX, 6.5, -6, 48], L.k); sh(V(HOX, 0, -6), 25); }, [[0, 'impact', .4], [.05, 'inflate', .45], [.5, 'sparkle', .35]]);
// 19 «Papa Fritas,» (canción): baila feliz y redonda entre montones de billetes; confeti
shot(wt('Papa', 1, 98.4), 'I', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 1.9, 'dance', { sync: true }); boden(GELDW, HOX, 1, 0, .7); show(HAUF[0], HOX - 9, 0, -2, 0, 1.6); show(HAUF[1], HOX + 9, 0, -3, 1, 1.4); confetti(V(HOX, 14, -4), 0, L.lt, 60);
  orbit(V(HOX, 5.5, -6), lerp(18, 15, L.k), .3 - L.k * .5, .1, 46); }, [[0, 'iris', .3], [.1, 'party_horn', .4]]);
// 20 «Papa Papa Fritas,»: el pueblo baila en la calle mirando a la colina y aplaude
shot(wt('Papa', 1, 99.6), 'R', null, L => { stadt(L, { rain: 1.1 }); tanzCrowd(L, 0, 30, 16, 3, 15, 25, { sync: true }); put(oma, -3, 0, 36, .2); tanz(oma, L, 0, { sync: true }); put(post, 3, 0, 36, -.2); tanz(post, L, 0, { sync: true });
  cm([0, 6, 54, 0, 5, 30, 46], [0, 7, 50, 0, 5, 30, 46], L.k); sh(V(0, 0, 32), 35); }, [[0, 'spin_whoosh', .3], [.2, 'crowd_cheer', .4]]);
// 21 «una,»: yo y Papa Frita bailamos juntos en la cueva, mismo paso
shot(wt('una', 1, 100.8), 'B', null, L => { cueva(L); pf(L, HOX - 2, 0, -6, .2, 1.9, 'dance', { sync: true }); put(ich, HOX + 5, 0, 0, -.3); tanz(ich, L, 0, { sync: true }); boden(GELDW, HOX, 1, 0, .7); ich.root.position.y += 1;
  cm([HOX + 4, 5, 18, HOX + 1, 5, -3, 46], [HOX + 3, 5, 16, HOX + 1, 5, -3, 46], L.k); sh(V(HOX, 0, -3), 25); }, [[0, 'whoosh_soft', .3], [.1, 'pling', .3]]);
// 22 «dos!»: golpe de zoom: salta con los brazos arriba, estallan monedas
shot(wt('dos', 1, 101.4), 'C', 'punch', L => { cueva(L); const j = Math.sin(clamp(L.lt / .4) * PI); pf(L, HOX, j * 3, -6, 0, 1.9, 'cheer', {}); boden(GELDW, HOX, 1, 0, .7); coinBurst(V(HOX, 4, -4), 0, L.lt, 24);
  cm([HOX + 2, 4, 14, HOX, 6, -6, 48], [HOX + 1.5, 4, 11, HOX, 6.5, -6, 46], L.k, easeOut); }, [[0, 'impact', .45], [.05, 'coins', .45]]);
