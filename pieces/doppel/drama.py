# Plan de tensión y ambientes de «Fangen».
# Los d_* escritos en los planos se recogen de audio/cues.json (uno cada ≥1,6 s, el más fuerte gana); aquí se añaden los risers que ACABAN en el corte de cada revelación.
import json, os
MOLL = [220, 261.6, 329.6, 440]
RISER = [(2.06, .6), (5.86, .6), (11.11, .7), (13.8, .5), (24.99, .5), (30.38, .8), (35.58, .8), (44.52, .5), (65.58, .8), (75.2, .9), (77.21, .6), (84.67, .7), (91.1, .8), (104.25, .7), (116.19, .8), (129.66, .6), (137.5, .9), (139.63, .7), (152.39, .8), (155.54, .5), (163.99, .9), (168.38, .6), (179.95, .6), (182.47, .9)]
_f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio/cues.json'); _c = [c for c in json.load(open(_f)) if c['s'].startswith('d_') and c['s'] != 'd_stille'] if os.path.exists(_f) else []
_o = []
for c in sorted(_c, key=lambda c: -c.get('g', 1)):
    if all(abs(c['t'] - q['t']) >= 1.6 for q in _o): _o.append(c)
DRAMA = sorted([(c['t'], c['s'], c.get('g', 1), {k: v for k, v in c.items() if k not in 'tsg'}) for c in _o] + [(max(0, t - .9), 'd_riser', g, {'d': .9}) for t, g in RISER], key=lambda q: q[0])
AMB = [(0, 11.1, 'gasse'), (11.1, 12.0, 'zimmer'), (12.0, 44.5, 'gasse'), (44.5, 65.5, 'zimmer'), (65.5, 84.6, 'zimmer'), (84.6, 94.4, 'gasse'), (94.4, 102.0, 'zimmer'), (102.0, 137.0, 'abend'), (137.0, 139.6, 'abend'), (139.6, 173.1, 'zimmer'), (173.1, 174.0, 'gasse'), (174.0, 181.4, 'zimmer'), (181.4, 1e4, 'abend')]
