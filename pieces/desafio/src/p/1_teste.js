const est = L => { licht('morgen', .5, { el: 40 }); };
[davi, irmao, mae, maej, masc, velho, osv, marl, pref].forEach((c, i) => shot(i, '', '', L => { est(L); steht(c, 0, 0, .35, L, 'ruhe'); mimik(c, L.T, L.lt, 'ruhig'); cam([0, 4.2, 9], [0, 3.6, 0], 36); }));
const CAR = VD.baueFusca(scene); DINGE.push(CAR);
shot(9, '', '', L => { fundos({ porta: 1 }); show(CAR, 6, 0, 9.5, 1.57); sitz(mae, { x: 6.1, y: 2.0, z: 10.4, ry: 1.57 }, L, 'ruhe'); cam([14, 5, 14], [5, 2.6, 6], 55); });
shot(10, '', '', L => { quarto('noite'); steht(davi, -1, 1, .3, L, 'ruhe'); cam([-3.5, 5, 12], [0, 4, -3], 55); });
shot(11, '', '', L => { rua('noite', { porta: 1 }); show(CAR, 0, 0, -58, PI); cam([6, 5, -44], [0, 6, -80], 55); });
