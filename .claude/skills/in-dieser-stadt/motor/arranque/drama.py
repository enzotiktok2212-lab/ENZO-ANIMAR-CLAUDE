# Plan de tensión y ambientes de la pieza. Se rellena después de escribir los planos (ejemplo completo: src/p_ejemplo/drama_ejemplo.py).
# DRAMA: (segundo, capa, ganancia, parámetros). Capas: d_riser d_hit d_rueck d_puls d_streicher d_traurig d_chor d_wunder d_herz d_uhr d_blech d_fall, taiko
#   regla: d_riser ACABA justo en el corte de la revelación y ahí cae un d_hit; silencio de ~0,3 s antes de las frases importantes
MOLL = [220, 261.6, 329.6, 440]; DUR_ = [261.6, 329.6, 392, 523.3]; ENG = [146.8, 155.6, 220]
DRAMA = [(0.00, 'd_hit', .8, {}), (2.90, 'd_riser', .8, {'d': 1.1}), (4.05, 'd_hit', .8, {}), (4.80, 'd_puls', .5, {'d': 1.0})]
# AMB: (desde, hasta, ambiente): wiese (campo) gasse (calle) zimmer (interior) pool himmel (altura) abend (noche) regen (lluvia)
AMB = [(0, 1e4, 'gasse')]
