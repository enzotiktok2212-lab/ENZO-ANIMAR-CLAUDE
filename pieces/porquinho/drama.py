# Plan de tensión y ambientes de «Porquinho».
# Los d_* escritos en los planos se recogen de audio/cues.json (uno cada ≥1,6 s, el más fuerte gana); aquí se añaden los risers que ACABAN en el corte de cada revelación.
import json, os
MOLL = [220, 261.6, 329.6, 440]
RISER = [(3.28, .6), (5.22, .5), (9.61, .6), (18.3, .6), (31.6, .6), (36.07, .5), (37.29, .7), (48.0, .8), (61.24, .7), (72.36, .7), (75.86, .8), (81.42, .8), (82.54, .7), (88.05, .6), (90.96, .8)]
_f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio/cues.json'); _c = [c for c in json.load(open(_f)) if c['s'].startswith('d_') and c['s'] != 'd_stille'] if os.path.exists(_f) else []
_o = []
for c in sorted(_c, key=lambda c: -c.get('g', 1)):
    if all(abs(c['t'] - q['t']) >= 1.6 for q in _o): _o.append(c)
DRAMA = sorted([(c['t'], c['s'], c.get('g', 1), {k: v for k, v in c.items() if k not in 'tsg'}) for c in _o] + [(max(0, t - .9), 'd_riser', g, {'d': .9}) for t, g in RISER], key=lambda q: q[0])
AMB = [(0, 33.5, 'gasse'), (33.5, 35.7, 'zimmer'), (35.7, 41.8, 'gasse'), (41.8, 64.2, 'zimmer'), (64.2, 1e4, 'gasse')]
