# Plan de tensión y ambientes de «Knochen». Los d_* de los planos se recogen de audio/cues.json; aquí, los risers que ACABAN en el corte de cada revelación.
import json, os
MOLL = [220, 261.6, 329.6, 440]
RISER = [(2.95, .5), (4.6, .8), (17.4, .6), (33.1, .8), (38.1, .4), (47.4, .6), (52.0, .5), (57.3, .5), (77.6, .7), (80.15, .8), (82.2, .7), (93.4, .6), (101.3, .6), (105.4, .5), (110.4, .6), (119.0, .9), (120.8, .8), (130.1, .4), (137.8, .6), (141.1, .9), (146.0, .9), (149.3, .7), (160.9, .4)]
_f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio/cues.json'); _c = [c for c in json.load(open(_f)) if c['s'].startswith('d_') and c['s'] != 'd_stille'] if os.path.exists(_f) else []
_o = []
for c in sorted(_c, key=lambda c: -c.get('g', 1)):
    if all(abs(c['t'] - q['t']) >= 1.5 for q in _o): _o.append(c)
DRAMA = sorted([(c['t'], c['s'], c.get('g', 1), {k: v for k, v in c.items() if k not in 'tsg'}) for c in _o] + [(max(0, t - .9), 'd_riser', g, {'d': .9}) for t, g in RISER], key=lambda q: q[0])
AMB = [(0, 4.6, 'gasse'), (4.6, 5.1, 'abend'), (5.1, 36.7, 'gasse'), (36.7, 38.1, 'zimmer'), (38.1, 39.1, 'abend'), (39.1, 65.8, 'zimmer'), (65.8, 111.5, 'himmel'), (111.5, 114.3, 'gasse'), (114.3, 116.4, 'abend'), (116.4, 132.7, 'himmel'), (132.7, 133.9, 'wiese'), (133.9, 141.1, 'himmel'), (141.1, 142.0, 'zimmer'), (142.0, 143.0, 'gasse'), (143.0, 146.0, 'zimmer'), (146.0, 150.7, 'himmel'), (150.7, 157.2, 'gasse'), (157.2, 1e4, 'wiese')]
