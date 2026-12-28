# Plan de tensión y ambientes de la pieza. Se rellena después de escribir los planos (ejemplo completo: src/p_ejemplo/drama_ejemplo.py).
# DRAMA: (segundo, capa, ganancia, parámetros). Capas: d_riser d_hit d_rueck d_puls d_streicher d_traurig d_chor d_wunder d_herz d_uhr d_blech d_fall, taiko
#   regla: d_riser ACABA justo en el corte de la revelación y ahí cae un d_hit; silencio de ~0,3 s antes de las frases importantes
MOLL = [220, 261.6, 329.6, 440]; DUR_ = [261.6, 329.6, 392, 523.3]; ENG = [146.8, 155.6, 220]
DRAMA = [
 (0.00, 'd_hit', .75, {}), (1.0, 'd_riser', .5, {'d': 1.0}), (3.6, 'd_rueck', .5, {}), (4.64, 'd_hit', .55, {}), (7.4, 'd_hit', .5, {}), (13.0, 'd_riser', .6, {'d': 1.8}), (14.8, 'd_wunder', .5, {}),
 (23.42, 'd_blech', .45, {}), (28.83, 'd_blech', .4, {}), (30.36, 'd_streicher', .5, {'d': 2.4, 'f': MOLL}), (31.6, 'd_puls', .45, {'d': 2.6}),
 (37.0, 'd_rueck', .5, {}), (37.82, 'd_streicher', .6, {'d': 2.2}), (39.0, 'd_riser', .7, {'d': 1.2}), (40.2, 'd_hit', .9, {}), (41.84, 'd_traurig', .7, {'d': 3.0}), (45.43, 'd_uhr', .5, {'d': 2.8}), (46.86, 'd_hit', .6, {}), (48.4, 'd_puls', .35, {'d': 1.6}), (52.9, 'd_fall', .4, {}), (53.6, 'd_streicher', .5, {'d': 1.8}),
 (55.88, 'd_chor', .35, {'f': DUR_, 'd': 2.4}), (69.67, 'd_hit', .7, {}), (69.9, 'd_uhr', .5, {'d': 3.4}), (71.0, 'd_streicher', .5, {'d': 3.4}), (74.0, 'd_riser', .7, {'d': 1.3}), (75.65, 'd_hit', .6, {}), (76.3, 'd_riser', .6, {'d': 1.0}), (77.34, 'd_hit', .8, {}),
 (78.56, 'taiko', .6, {}), (79.1, 'taiko', .55, {}), (79.65, 'taiko', .6, {}), (80.2, 'taiko', .5, {}), (81.94, 'd_wunder', .45, {}), (83.34, 'd_uhr', .6, {'d': 2.4}), (83.4, 'd_herz', .6, {}), (84.4, 'd_herz', .6, {}), (85.4, 'd_riser', .9, {'d': 1.3}), (86.72, 'd_hit', 1.0, {}), (86.8, 'd_fall', .7, {}),
 (87.95, 'taiko', .7, {}), (88.6, 'taiko', .7, {}), (89.05, 'taiko', .6, {}), (89.55, 'taiko', .7, {}), (90.0, 'taiko', .6, {}), (88.6, 'd_streicher', .6, {'d': 2.6, 'gl': 1.35}), (90.0, 'd_riser', .8, {'d': 1.45}), (91.5, 'd_wunder', .7, {}),
 (92.4, 'd_traurig', .5, {'d': 2.4}), (94.76, 'd_chor', .45, {'f': DUR_, 'd': 1.8}), (95.6, 'd_fall', .4, {}), (96.4, 'd_traurig', .5, {'d': 1.6}), (98.97, 'd_puls', .4, {'d': 1.2}), (99.3, 'd_riser', .5, {'d': 1.05}), (100.4, 'd_hit', .4, {}), (100.5, 'd_chor', .6, {'f': DUR_, 'd': 2.6}), (102.66, 'd_wunder', .55, {}), (105.45, 'd_chor', .5, {'f': DUR_, 'd': 2.0}), (108.2, 'd_wunder', .5, {})]
# AMB: (desde, hasta, ambiente)
AMB = [(0, 35.03, 'zimmer'), (35.03, 44.2, 'zimmer'), (44.2, 57.2, 'zimmer'), (57.2, 58.15, 'gasse'), (58.15, 74.77, 'abend'), (74.77, 78.56, 'abend'), (78.56, 79.65, 'gasse'), (79.65, 83.34, 'zimmer'), (83.34, 97.81, 'abend'), (97.81, 110, 'zimmer')]
