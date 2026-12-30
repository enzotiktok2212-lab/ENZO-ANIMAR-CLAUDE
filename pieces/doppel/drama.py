# Plan de tensión y ambientes de «Doppel».
# Los d_* escritos en los planos se recogen de audio/cues.json (uno cada ≥1,6 s, el más fuerte gana); aquí se añaden los risers que ACABAN en el corte de cada revelación.
import json, os
MOLL = [220, 261.6, 329.6, 440]
RISER = [(2.6, .5), (10.14, .6), (13.97, .5), (23.25, .8), (29.63, .7), (37.01, .7), (41.16, .8), (52.0, .7), (59.62, .7), (61.95, .8), (63.70, .9), (72.9, .7), (76.4, .6), (80.20, .9), (84.75, .5), (89.5, .6), (96.5, .9), (101.0, .6), (108.9, .7), (114.95, .8), (120.62, .9), (126.95, .8), (130.6, .6)]
_f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio/cues.json'); _c = [c for c in json.load(open(_f)) if c['s'].startswith('d_') and c['s'] != 'd_stille'] if os.path.exists(_f) else []
_o = []
for c in sorted(_c, key=lambda c: -c.get('g', 1)):
    if all(abs(c['t'] - q['t']) >= 1.6 for q in _o): _o.append(c)
DRAMA = sorted([(c['t'], c['s'], c.get('g', 1), {k: v for k, v in c.items() if k not in 'tsg'}) for c in _o] + [(max(0, t - .9), 'd_riser', g, {'d': .9}) for t, g in RISER], key=lambda q: q[0])
AMB = [(0, 7.3, 'gasse'), (7.3, 10.1, 'abend'), (10.1, 47.1, 'gasse'), (47.1, 53.1, 'zimmer'), (53.1, 54.8, 'abend'), (54.8, 57.7, 'regen'), (57.7, 63.7, 'zimmer'), (63.7, 68.5, 'regen'), (68.5, 70.2, 'zimmer'), (70.2, 78.0, 'regen'), (78.0, 101.5, 'abend'), (101.5, 111.0, 'regen'), (111.0, 115.4, 'zimmer'), (115.4, 1e4, 'abend')]
