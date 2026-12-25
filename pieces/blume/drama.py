# Plan dramático (pista de tensión) y ambientes de «Blume». (t, nombre, ganancia, parámetros)
MOLL = [220, 261.6, 329.6, 440]; DUR_ = [261.6, 329.6, 392, 523.3]
DRAMA = [
    # gancho: la flor crece en la cabeza → «una flor» → el último día
    (0.00, 'd_riser', .9, {'d': 1.55}), (1.62, 'd_hit', 1.0, {}), (1.66, 'd_wunder', .55, {}), (3.58, 'd_streicher', .55, {'d': 1.35, 'f': MOLL[:3]}), (4.98, 'd_hit', .7, {}),
    # el atardecer: se abre y se duermen
    (6.10, 'd_wunder', .8, {}), (6.20, 'd_chor', .4, {'d': 2.4, 'f': DUR_}),
    # la regla: nunca se lo digas
    (7.95, 'd_puls', .75, {'d': 1.1}), (9.12, 'd_hit', .95, {}), (10.05, 'd_uhr', .6, {'d': .9}), (12.05, 'd_rueck', .5, {'d': .7}),
    (16.16, 'd_riser', .85, {'d': 1.0}), (17.24, 'd_hit', .9, {}),
    # Nele y su corazón débil → el deseo
    (25.40, 'd_traurig', .6, {'d': 1.4, 'n': [293.7, 277.2, 220]}), (31.45, 'd_chor', .45, {'d': 1.6, 'f': DUR_}),
    # la mañana: gorro en julio → sospecha
    (33.02, 'd_rueck', .5, {'d': .9}), (36.20, 'd_puls', .6, {'d': 1.1}), (38.72, 'd_hit', .6, {}), (39.62, 'd_uhr', .6, {'d': 1.6}), (41.30, 'd_traurig', .55, {'d': 1.3, 'n': [261.6, 246.9, 196]}),
    (42.65, 'd_riser', .95, {'d': 1.3}), (43.98, 'd_hit', 1.0, {}), (44.82, 'd_traurig', .6, {'d': 1.3, 'n': [220, 207.7, 174.6]}),
    # millones de piojos
    (50.54, 'd_blech', .8, {'d': .8}), (54.0, 'd_streicher', .55, {'d': .95, 'f': [146.8, 155.6, 220]}), (55.75, 'd_hit', .5, {}),
    # la vecina, los zapatos
    (60.45, 'd_streicher', .6, {'d': 1.9, 'f': [146.8, 155.6, 220]}), (62.98, 'd_hit', .7, {}), (65.05, 'd_puls', .55, {'d': 1.0}), (66.17, 'taiko', .7, {}), (66.32, 'taiko', .8, {}), (66.47, 'taiko', .95, {}),
    # ocho y media: el cielo naranja → ¿cómo se dice adiós?
    (66.66, 'd_uhr', .7, {'d': .95}), (67.66, 'd_chor', .5, {'d': 1.0, 'f': MOLL}), (68.55, 'd_traurig', .75, {'d': 1.9, 'n': [329.6, 293.7, 246.9, 220]}), (70.55, 'd_rueck', .5, {'d': .25}), (70.80, 'd_wunder', .6, {}),
    # la colina
    (74.95, 'd_hit', .5, {}), (75.40, 'd_chor', .45, {'d': 1.8, 'f': [196, 246.9, 293.7, 392]}), (78.30, 'd_streicher', .4, {'d': 1.6, 'f': [174.6, 220, 261.6]}),
    # la mano… el gorro
    (80.02, 'd_riser', 1.0, {'d': 2.28}), (82.36, 'd_hit', .95, {}), (82.90, 'd_chor', .5, {'d': 2.3, 'f': MOLL}), (84.90, 'd_rueck', .5, {'d': .6}),
    # el conejo… y la flor
    (86.35, 'd_wunder', .5, {}), (87.14, 'd_rueck', .8, {'d': .66}), (87.80, 'd_hit', 1.2, {}), (87.95, 'd_streicher', .7, {'d': .85, 'f': [146.8, 155.6, 220]}), (88.72, 'd_herz', .8, {}), (89.36, 'd_herz', .85, {}),
    # los recuerdos encajan
    (89.80, 'd_puls', .6, {'d': 4.4, 'gap': .5}), (91.05, 'd_streicher', .5, {'d': 1.9, 'f': [164.8, 196, 246.9]}), (92.98, 'd_traurig', .6, {'d': 1.3, 'n': [261.6, 246.9, 196]}), (94.36, 'd_riser', 1.0, {'d': 1.5}), (95.92, 'd_hit', 1.3, {}), (96.0, 'd_chor', .7, {'d': 1.6, 'f': MOLL}),
    # la conversación
    (97.55, 'd_traurig', .65, {'d': 2.6, 'n': [329.6, 293.7, 261.6, 246.9]}), (100.48, 'd_wunder', .45, {}), (100.6, 'd_chor', .4, {'d': 2.0, 'f': DUR_}), (103.30, 'd_wunder', .4, {}),
    # el deseo, el sol se pone, la flor se abre
    (104.26, 'd_chor', .55, {'d': 2.2, 'f': [196, 246.9, 293.7, 392]}), (106.56, 'd_rueck', .7, {'d': 1.1}), (107.70, 'd_wunder', .9, {'n': [523.3, 659.3, 784, 987.8, 1174.7, 1568]}), (107.75, 'd_chor', .6, {'d': 2.8, 'f': DUR_}),
    # el último latido
    (110.90, 'd_herz', .6, {}), (111.95, 'd_herz', .7, {}), (113.0, 'd_herz', .9, {}), (113.0, 'd_chor', .65, {'d': 2.4, 'f': [261.6, 329.6, 392, 523.3]}), (114.05, 'd_herz', 1.1, {}),
]
AMB = [
    (0, 4.98, 'gasse'), (4.98, 7.86, 'abend'), (7.86, 12.74, 'gasse'), (12.74, 16.16, 'zimmer'), (16.16, 19.98, 'gasse'), (19.98, 23.9, 'wiese'), (23.9, 25.38, 'zimmer'), (25.38, 33.0, 'wiese'), (33.0, 59.5, 'zimmer'), (59.5, 60.42, 'himmel'),
    (60.42, 62.38, 'zimmer'), (62.38, 63.62, 'wiese'), (63.62, 66.64, 'zimmer'), (66.64, 68.5, 'gasse'), (68.5, 71.7, 'zimmer'), (71.7, 89.8, 'abend'), (89.8, 94.34, 'zimmer'), (94.34, 115.6, 'abend'),
]
