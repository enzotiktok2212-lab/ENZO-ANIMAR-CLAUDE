# Plan de tensión y ambientes de «Schneekugel».
# Los d_* escritos en los planos se recogen de audio/cues.json (uno cada ≥1,6 s, el más fuerte gana); aquí se añaden los risers que ACABAN en el corte de cada revelación.
import json, os
MOLL = [220, 261.6, 329.6, 440]
RISER = [(2.5, .5), (5.84, .6), (12.0, .5), (25.4, .7), (26.9, .5), (35.35, .8), (43.31, .8), (49.02, .6), (58.83, .9), (65.96, .7), (70.6, .6), (75.98, .8)]
_f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio/cues.json'); _c = [c for c in json.load(open(_f)) if c['s'].startswith('d_') and c['s'] != 'd_stille'] if os.path.exists(_f) else []
_o = []
for c in sorted(_c, key=lambda c: -c.get('g', 1)):
    if all(abs(c['t'] - q['t']) >= 1.6 for q in _o): _o.append(c)
DRAMA = sorted([(c['t'], c['s'], c.get('g', 1), {k: v for k, v in c.items() if k not in 'tsg'}) for c in _o] + [(max(0, t - .9), 'd_riser', g, {'d': .9}) for t, g in RISER], key=lambda q: q[0])
AMB = [(0, 30.0, 'gasse'), (30.0, 40.6, 'zimmer'), (40.6, 44.1, 'gasse'), (44.1, 45.3, 'gasse'), (45.3, 50.1, 'zimmer'), (50.1, 53.1, 'gasse'), (53.1, 55.3, 'zimmer'), (55.3, 67.7, 'gasse'), (67.7, 70.6, 'zimmer'), (70.6, 72.1, 'gasse'), (72.1, 73.0, 'zimmer'), (73.0, 1e4, 'gasse')]
