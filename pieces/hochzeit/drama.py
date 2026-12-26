# drama.py: capa dramática de «hochzeit». (t, nombre, ganancia, {opciones}); los risers acaban justo en el golpe
R = lambda hit, d, g=.8, **k: (round(hit - d, 3), 'd_riser', g, {'d': d, **k})
DRAMA = [
 # gancho
 (0.0, 'd_hit', .8, {}), R(3.24, 1.7, .7), (3.24, 'd_hit', .9, {}),
 (5.0, 'd_wunder', .35, {}),
 (6.58, 'd_puls', .5, {'d': 2.2}), R(9.39, 1.0, .5), (9.39, 'd_hit', .5, {}),
 (13.4, 'd_traurig', .45, {}), (16.7, 'd_wunder', .45, {}),
 (17.3, 'd_uhr', .5, {'d': 2.2}),
 # «alguien de aquí dentro»
 R(22.84, 1.3, .6), (22.84, 'd_hit', .8, {}), (22.95, 'd_streicher', .5, {'d': 1.2}),
 (26.43, 'd_puls', .6, {'d': 1.9}), R(28.82, 1.2, .6), (28.82, 'd_hit', .8, {}),
 (31.28, 'd_uhr', .7, {'d': 2.4}), R(35.93, 1.2, .5),
 (35.93, 'd_puls', .4, {'d': 1.6}), (40.63, 'd_puls', .35, {'d': 1.6}), (42.27, 'd_hit', .35, {}),
 # el pie
 (47.56, 'd_streicher', .4, {'d': 1.2}), R(50.62, 1.9, .8), (50.62, 'd_hit', .9, {}),
 (54.57, 'd_uhr', .7, {'d': 2.0}), (56.66, 'd_puls', .5, {'d': 1.6}), (58.3, 'd_hit', .6, {}),
 # se abre la puerta
 R(61.45, 1.9, .9), (61.45, 'd_hit', 1.0, {}), (61.6, 'd_chor', .6, {'d': 2.2}), (64.4, 'd_wunder', .5, {}), (67.35, 'd_blech', .55, {}), (69.5, 'd_wunder', .5, {}), (73.5, 'd_chor', .45, {'d': 2.0}),
 # los anillos y Piet
 (75.0, 'd_fall', .4, {'d': .8}), (75.58, 'd_hit', .6, {}), R(78.66, 1.7, .8), (78.66, 'd_hit', 1.0, {}), (79.53, 'd_hit', .7, {}), (80.6, 'd_puls', .5, {'d': 1.2}),
 (83.98, 'd_traurig', .7, {}), (87.88, 'd_herz', .7, {}), (88.4, 'd_herz', .6, {}),
 # el golpe en la tarta
 R(90.47, 1.9, .9), (90.47, 'd_hit', 1.0, {}), (90.6, 'd_puls', .6, {'d': 1.0}), R(92.0, 1.0, .7), (92.0, 'd_hit', 1.0, {}),
]
S = [0, 1.18, 3.24, 4.95, 6.58, 10.49, 17.30, 20.54, 22.84, 24.07, 26.43, 35.0, 35.93, 92.4]
AMB = list(zip(S, S[1:], ['zimmer', 'gasse', 'zimmer', 'wiese', 'zimmer', 'gasse', 'zimmer', 'wiese', 'zimmer', 'gasse', 'zimmer', 'wiese', 'zimmer']))
