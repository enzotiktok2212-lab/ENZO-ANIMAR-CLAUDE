# Plan dramático (pista de tensión) y ambientes de «Sonnen». (t, nombre, ganancia, parámetros)
# d_ton: el tono grave del cielo = la bocina ralentizada; crece con los soles hasta el último paso y se resuelve en la bocina real (67,66)
MOLL = [220, 261.6, 329.6, 440]; DUR_ = [261.6, 329.6, 392, 523.3]; ENG = [146.8, 155.6, 220]
DRAMA = [
    # gancho: caída → dos soles → crecen
    (0.00, 'd_wunder', .7, {}), (0.00, 'd_riser', .7, {'d': .86}), (0.90, 'd_hit', .9, {}), (1.60, 'd_uhr', .5, {'d': 1.1}), (2.88, 'taiko', .6, {}), (3.30, 'd_hit', .8, {}), (4.20, 'd_streicher', .4, {'d': 1.4, 'f': ENG}),
    # vecinos: ligero
    (7.60, 'taiko', .35, {}), (10.9, 'd_streicher', .3, {'d': 1.0, 'f': ENG}), (12.9, 'd_wunder', .35, {}), (16.42, 'd_hit', .45, {}), (17.7, 'd_uhr', .4, {'d': 1.0}),
    # el tono del cielo
    (18.76, 'd_rueck', .5, {'d': 1.1}), (19.86, 'd_ton', .9, {'d': 3.3}), (19.96, 'd_hit', .6, {}), (22.17, 'd_puls', .5, {'d': 1.0}),
    # Ben: carrera y congelación
    (24.57, 'd_blech', .35, {'d': .8}), (26.4, 'd_riser', .7, {'d': .62}), (27.03, 'd_hit', 1.0, {}), (28.2, 'd_uhr', .5, {'d': 1.4}), (30.19, 'd_ton', .3, {'d': 1.2}), (31.2, 'd_puls', .4, {'d': 1.0}),
    # papá
    (33.35, 'd_riser', .8, {'d': 1.0}), (34.39, 'd_hit', 1.1, {}), (34.45, 'd_streicher', .5, {'d': 1.2, 'f': ENG}), (35.85, 'taiko', 1.0, {}), (37.18, 'taiko', 1.0, {}), (36.9, 'd_ton', .8, {'d': 2.1}), (37.2, 'd_hit', .7, {}),
    (39.0, 'd_uhr', .35, {'d': 1.2}), (41.7, 'd_streicher', .4, {'d': 1.8, 'f': ENG}), (44.15, 'taiko', .9, {}), (44.7, 'taiko', 1.0, {}), (45.3, 'd_ton', .6, {'d': 1.5}), (46.9, 'd_wunder', .5, {}), (47.0, 'd_chor', .3, {'d': 1.0, 'f': DUR_}),
    # sin cielo
    (48.04, 'd_hit', .9, {}), (48.04, 'd_ton', 1.0, {'d': 3.4}), (49.5, 'd_chor', .5, {'d': 1.2, 'f': MOLL}), (50.66, 'd_puls', .8, {'d': 1.0}), (51.6, 'd_streicher', .6, {'d': 1.8, 'f': ENG}), (52.66, 'd_hit', .6, {}),
    (53.5, 'd_chor', .35, {'d': 2.4, 'f': DUR_}), (55.4, 'd_ton', .9, {'d': 1.8}), (55.75, 'd_riser', 1.2, {'d': 1.45}), (57.22, 'd_hit', 1.4, {}),
    # el empujón
    (57.6, 'd_puls', .5, {'d': .9}), (58.80, 'd_hit', 1.4, {}), (58.82, 'd_blech', .9, {'d': .7}), (59.44, 'taiko', .9, {}), (59.8, 'taiko', .9, {}), (60.3, 'd_riser', .6, {'d': .55}),
    # las revelaciones: golpe a golpe
    (61.88, 'd_hit', 1.0, {}), (62.4, 'd_puls', .5, {'d': 1.0}), (63.46, 'd_hit', .8, {}), (63.5, 'd_streicher', .6, {'d': 1.1, 'f': ENG}), (64.9, 'd_puls', .4, {'d': 1.4}), (66.43, 'd_traurig', .6, {'d': 1.2, 'n': [293.7, 277.2, 220]}),
    (67.62, 'd_hit', .8, {}), (68.5, 'd_riser', 1.3, {'d': 1.12}), (69.64, 'd_hit', 1.6, {}), (69.66, 'd_blech', 1.0, {'d': .9}),
    # el silencio y la verdad
    (71.0, 'd_traurig', .6, {'d': 1.3, 'n': [261.6, 246.9, 196]}), (72.4, 'd_uhr', .7, {'d': 1.0}), (73.80, 'd_hit', .7, {}), (74.2, 'd_chor', .5, {'d': 2.1, 'f': MOLL}), (76.39, 'd_blech', .8, {'d': .8}), (76.4, 'taiko', 1.0, {}), (76.75, 'taiko', 1.0, {}),
    (77.19, 'd_puls', .7, {'d': 1.0}), (78.39, 'd_traurig', .9, {'d': 1.3, 'n': [220, 207.7, 164.8]}), (79.5, 'd_wunder', .7, {}), (79.5, 'd_chor', .6, {'d': 1.9, 'f': DUR_}),
]
AMB = [(0, 58.8, 'gasse'), (58.8, 69.6, 'himmel'), (69.6, 79.3, 'abend'), (79.3, 90, 'wiese')]
