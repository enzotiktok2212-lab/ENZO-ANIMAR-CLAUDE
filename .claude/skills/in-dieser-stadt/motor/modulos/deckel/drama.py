# Plan de tensión y ambientes de «deckel».
# Los d_* escritos en los planos se recogen de audio/cues.json (uno cada ≥1,6 s, el más fuerte gana); aquí se añaden los risers que ACABAN en el corte de cada revelación.
import json, os
MOLL = [220, 261.6, 329.6, 440]
RISER = [(1.56, .6), (4.09, .6), (10.78, .6), (18.95, .5), (31.56, .4), (38.3, .8), (42.43, .6), (49.62, .6), (55.42, .7), (60.46, .9), (65.58, .7), (69.4, .9), (76.98, .6), (82.49, .5), (89.17, .9), (93.61, .7), (99.0, .6), (104.9, .6), (114.5, .9), (121.0, .5), (129.59, .9)]
_f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio/cues.json'); _c = [c for c in json.load(open(_f)) if c['s'].startswith('d_') and c['s'] != 'd_stille'] if os.path.exists(_f) else []
_o = []
for c in sorted(_c, key=lambda c: -c.get('g', 1)):
    if all(abs(c['t'] - q['t']) >= 1.6 for q in _o): _o.append(c)
DRAMA = sorted([(c['t'], c['s'], c.get('g', 1), {k: v for k, v in c.items() if k not in 'tsg'}) for c in _o] + [(max(0, t - .9), 'd_riser', g, {'d': .9}) for t, g in RISER], key=lambda q: q[0])
AMB = [(0, 18.6, 'gasse'), (18.6, 19.6, 'zimmer'), (19.6, 24.8, 'gasse'), (24.8, 27.6, 'zimmer'), (27.6, 30.5, 'abend'), (30.5, 35.9, 'gasse'), (35.9, 37.1, 'zimmer'), (37.1, 53.5, 'gasse'), (53.5, 56.1, 'abend'), (56.1, 59, 'zimmer'), (59, 77.4, 'gasse'), (77.4, 84.2, 'zimmer'), (84.2, 86.4, 'gasse'), (86.4, 111.3, 'himmel'), (111.3, 119.8, 'gasse'), (119.8, 121.7, 'himmel'), (121.7, 126, 'gasse'), (126, 129.4, 'zimmer'), (129.4, 1e4, 'abend')]
