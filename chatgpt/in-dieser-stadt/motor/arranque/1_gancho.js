// ===== gancho: 5 escenas en 5 s (plantilla: cambia lugares, reparto y acciones por los de tu historia) =====
// shot(segundo, transición, zoom, L => {...}, [[retraso, 'efecto', volumen], …])
//   segundo: número, o wt('palabra', nº de aparición, después de) para que el corte caiga en la palabra dicha
//   transición: '' corte · 'W' barrido · 'S' vertical · 'Z' zoom · 'F' destello (las sobrias); las demás, solo 2–3 veces por vídeo
//   L = { lt: segundos desde el corte, k: 0→1 del plano, T: segundo absoluto, d: duración }
// 1 · «In dieser Stadt»: la regla YA se ve en el fotograma 0; zoom rápido de entrada
shot(0, 'Z', '', L => { stadt('morgen', { az: 1.1, h: 9, m: 0 }); steht(ich, 0, 7, 0, L, [[0, 'schock'], [.5, 'zeig']]); mimik(ich, L.T, L.lt, [[0, 'schock'], [.5, 'froh']]); volk(L, { n: 6, pr: 6, z: -8, x: -8, dx: 3.4, K: 'jubel', M: 'lach' });
  rahm([ich], { yaw: [.35, .10], pitch: [.16, .07], fov: 40, z: [1.95, 1.05], in: .55, e: easeOut }, L); muss(ich); sh([0, 0, 4], 18, 200); }, [[0, 'whoosh_up', .5], [.1, 'crowd_run', .4]]);
// 2 · la regla en acción, otro sitio y otro ángulo
shot(1.2, '', '', L => { stadt('tag', { az: 2.2, h: 9, m: 20 }); steht(marit, 2, 9, -.2, L, [[0, 'vor'], [.3, 'jubel']]); mimik(marit, L.T, L.lt, [[0, 'staun'], [.35, 'lach']]); volk(L, { n: 4, pr: 4, z: -10, x: 3, dx: 3.6, K: 'winken', M: 'froh' });
  rahm([marit], { yaw: [-.40, -.15], pitch: [.05, .08], fov: 36, z: [1.2, 1.06], vs: [0, .04] }, L); muss(marit); sh([2, 0, 9], 14, 200); }, [[.3, 'pop', .6]]);
// 3 · ejemplo 1 (máximo tres, de menos a más)
shot(2.4, 'W', '', L => { stadt('tag', { az: .6, leben: .5 }); steht(eisf, EIS[0] + 1, EIS[1] + 8, 0, L, [[0, 'winken'], [.4, 'schock']]); mimik(eisf, L.T, L.lt, [[0, 'froh'], [.4, 'schock']]);
  rahm([eisf], { yaw: [.25, .05], pitch: [.10, .12], fov: 38, z: [1.25, 1.05] }, L); muss(eisf); sh([EIS[0], 0, EIS[1] + 8], 16, 200); }, [[.4, 'gasp', .6]]);
// (en planos medios y de cara no se pone muss: el comprobador avisaría de que las piernas quedan bajo el subtítulo, y es normal)
// 4 · ejemplo 2: golpe de zoom en la palabra clave (schnapp devuelve el valor de z)
shot(3.6, '', '', L => { stadt('spaet', { az: 1.0 }); steht(vito, 0, 8, 0, L, [[0, 'kreuz'], [.12, 'lauer'], [.42, 'prahl', { an: .16 }], [.95, 'zeig']]); mimik(vito, L.T, L.lt, [[0, 'ernst'], [.4, 'trotz']]); rahm([[vito, 'bust']], { yaw: .12, pitch: .05, fov: 34, z: schnapp(L, .45, 1.6, 1.06) }, L); stoss(L, .55, .6); sh([0, 0, 8], 10, 160); }, [[.45, 'd_hit', .7]]);
// 5 · «ich»: el narrador es la excepción; acercamiento lento
shot(4.8, 'F', 'slow', L => { stadt('spaet', { az: .9, leben: .3 }); steht(ich, -2, 9, .15, L, [[0, 'kreuz'], [.25, 'denk']]); mimik(ich, L.T, L.lt, [[0, 'ernst'], [.22, 'sorge']]); rahm([[ich, 'halb']], { yaw: [.2, .05], pitch: .05, fov: 34, z: [1.3, 1.05] }, L); sh([-2, 0, 9], 12, 160); VIG = .32; }, [[0, 'riser_short', .6]]);
