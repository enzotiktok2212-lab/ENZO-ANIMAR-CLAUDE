// portada 1: de día en la calle: yo con los brazos llenos de migas, cara de susto; el monstruo paloma asoma enorme detrás
shot(190, null, null, L => { stadt_(); const c = put(ich, 0, 0, -1, 0); act(c, L, [[0, HOLD2]]); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  const h = wpos(c.aR.hand).lerp(wpos(c.aL.hand), .5); const list = []; const r = RNG(5); for (let i = 0; i < 60; i++) list.push([h.x + (r() - .5) * 1.6, h.y - .15 + r() * .35, h.z + .7 + (r() - .5) * .6]); for (let i = 0; i < 70; i++) list.push([(r() - .5) * 8, .12, (r() - .5) * 6]); KR.set(list, 1.1);
  monstruo({ ...L, lt: .3 }, 0, 0, -10, 0, .85, { flap: .6, hx: .45 }); cam([.4, 3.4, 10.2], [0, 7.8, -4], 62); });
// portada 2: el Markt: todos con sus migas miran arriba; el monstruo se lleva a uno volando
shot(200, null, null, L => { markt_(); crowdAt(L, MX, 12, 9, 3, 8, 13, { mode: 'point', full: true, face: V(MX, 40, 14) });
  const m = monstruo({ ...L, lt: .4 }, MX + 2, 16, 2, PI / 2 - .4, 1.0, { flap: 1, fly: true }); const v = put(EX[9], MX + 2, 13.5, 3, 0); act(v, L, [[0, UP2]]); cara(v, L.T, { expr: 'shock', mouth: 'o' });
  cam([MX, 3, 30], [MX + 1, 13, 4], 60); });
S.forEach((s, i) => { if (s.t0 >= 190) s.t1 = S[i + 1]?.t0 ?? s.t0 + 10; });
