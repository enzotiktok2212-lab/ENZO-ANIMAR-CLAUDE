# Plan de tensión y ambientes de «Hunger».
# Los d_* escritos en los planos se recogen de audio/cues.json (uno cada ≥1,6 s, el más fuerte gana); aquí se añaden los risers que ACABAN en el corte de cada revelación.
import json, os
MOLL = [220, 261.6, 329.6, 440]
RISER = [(3.4, .5), (15.05, .6), (36.9, .6), (51.43, .7), (62.7, .6), (68.56, .9), (77.0, .6), (86.18, .7), (93.81, .8), (99.7, .5), (111.3, .9), (117.12, .6), (120.68, .7), (129.96, .8), (142.15, .6), (148.32, .7), (164.31, .9), (169.51, .8), (178.33, .5)]
_f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio/cues.json'); _c = [c for c in json.load(open(_f)) if c['s'].startswith('d_') and c['s'] != 'd_stille'] if os.path.exists(_f) else []
_o = []
for c in sorted(_c, key=lambda c: -c.get('g', 1)):
    if all(abs(c['t'] - q['t']) >= 1.6 for q in _o): _o.append(c)
DRAMA = sorted([(c['t'], c['s'], c.get('g', 1), {k: v for k, v in c.items() if k not in 'tsg'}) for c in _o] + [(max(0, t - .9), 'd_riser', g, {'d': .9}) for t, g in RISER], key=lambda q: q[0])
AMB = [(0, 8.5, 'gasse'), (8.5, 14.1, 'zimmer'), (14.1, 17.5, 'gasse'), (17.5, 46.76, 'zimmer'), (46.76, 48.24, 'gasse'), (48.24, 66.74, 'zimmer'), (66.74, 155.79, 'abend'), (155.79, 1e4, 'zimmer')]
