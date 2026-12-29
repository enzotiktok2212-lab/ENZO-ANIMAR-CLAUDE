# Plan dramático y ambientes de «Achou!». La música del usuario va alta y lleva la emoción: aquí solo lo justo para subir y caer con la imagen.
MOLL = [220, 261.6, 329.6, 440]; DUR_ = [261.6, 329.6, 392, 523.3]; ENG = [146.8, 155.6, 220]
DRAMA = [
    # gancho: sirena, un minuto, la «estrella»
    (0.20, 'd_puls', .5, {'d': 2.0}), (2.36, 'd_hit', .7, {}), (3.0, 'd_puls', .45, {'d': 1.3}), (9.42, 'd_chor', .4, {'d': 1.6, 'f': MOLL}), (12.05, 'd_puls', .6, {'d': 1.8}), (13.9, 'd_riser', .6, {'d': 1.7}),
    # la regla y la madre que no volvió
    (24.36, 'd_traurig', .6, {'d': 1.8, 'n': [293.7, 277.2, 220]}), (25.62, 'd_hit', .5, {}),
    # la puerta solo cierra por fuera
    (27.46, 'd_puls', .55, {'d': 2.2}), (29.7, 'd_riser', .8, {'d': 1.55}), (31.28, 'd_hit', 1.0, {}), (31.5, 'd_streicher', .45, {'d': 1.6, 'f': ENG}), (34.22, 'd_traurig', .45, {'d': 2.0, 'n': [329.6, 293.7, 261.6]}), (39.72, 'd_streicher', .35, {'d': 1.8, 'f': MOLL[:3]}), (43.62, 'd_hit', .9, {}),
    # la ventanita
    (44.2, 'd_riser', .6, {'d': 2.2}), (51.56, 'd_chor', .4, {'d': 1.6, 'f': MOLL}), (54.0, 'd_uhr', .5, {'d': 1.4}), (57.5, 'd_herz', .6, {}), (58.5, 'd_herz', .7, {}), (59.4, 'd_puls', .5, {'d': 1.6}), (62.9, 'd_herz', .8, {}), (64.0, 'd_riser', 1.0, {'d': 3.1}), (67.10, 'd_hit', .9, {}),
    # el destello, el ruido y la oscuridad
    (69.0, 'd_fall', .5, {'d': 1.4}), (70.92, 'd_hit', 1.3, {}), (72.72, 'd_uhr', .5, {'d': 1.3}), (75.1, 'd_streicher', .35, {'d': 1.8, 'f': ENG}), (77.4, 'd_herz', .5, {}), (81.0, 'd_rueck', .5, {'d': .7}), (81.7, 'd_wunder', .35, {}),
    # el bombero
    (83.8, 'd_traurig', .5, {'d': 2.0, 'n': [261.6, 246.9, 196]}), (88.0, 'd_hit', .5, {}), (89.1, 'd_traurig', .55, {'d': 2.2, 'n': [293.7, 261.6, 220]}), (93.2, 'd_hit', .6, {}), (95.4, 'd_streicher', .4, {'d': 1.2, 'f': MOLL[:3]}),
    # veinte años después
    (96.12, 'd_wunder', .55, {}), (101.6, 'd_riser', .6, {'d': 1.4}), (103.45, 'd_hit', .8, {}), (105.4, 'd_streicher', .45, {'d': 2.0, 'f': ENG}), (108.4, 'd_riser', .8, {'d': 1.65}), (110.08, 'd_hit', 1.0, {}), (110.1, 'd_chor', .6, {'d': 2.2, 'f': DUR_}),
    (112.72, 'd_wunder', .5, {}), (114.0, 'd_riser', .7, {'d': .85}), (114.88, 'd_hit', 1.0, {}), (116.9, 'd_streicher', .35, {'d': 1.5, 'f': DUR_[:3]}), (118.40, 'd_wunder', .7, {}), (118.95, 'd_chor', .55, {'d': 1.1, 'f': DUR_}),
]
AMB = [(0, 4.45, 'wiese'), (4.45, 6.7, 'zimmer'), (6.7, 21.36, 'wiese'), (21.36, 25.62, 'zimmer'), (25.62, 27.46, 'wiese'), (27.46, 67.1, 'zimmer'), (67.1, 88.0, 'zimmer'), (88.0, 92.2, 'wiese'), (92.2, 93.74, 'zimmer'), (93.74, 100.3, 'abend'), (100.3, 1e4, 'wiese')]
