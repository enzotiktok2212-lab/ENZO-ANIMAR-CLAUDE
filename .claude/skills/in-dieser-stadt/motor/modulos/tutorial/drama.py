# Plan de tensión y ambientes de «Tutorial».
# Los d_* escritos en los planos se recogen de audio/cues.json (uno cada ≥1,6 s, el más fuerte gana); aquí se añaden los risers que ACABAN en el corte de cada revelación.
import json, os
MOLL = [220, 261.6, 329.6, 440]
RISER = [(0.9, .5), (3.83, .8), (4.38, .5), (17.4, .7), (26.3, .7), (36.4, .5), (45.9, .7), (53.5, .6), (60.6, .6), (66.6, .7), (73.7, .8), (86.2, .6), (105.6, .6), (123.0, .7), (137.6, .6), (157.4, .8), (166.4, .7), (174.4, .6), (182.7, .7), (185.2, .9), (198.9, .6), (205.3, .6)]
_f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio/cues.json'); _c = [c for c in json.load(open(_f)) if c['s'].startswith('d_') and c['s'] != 'd_stille'] if os.path.exists(_f) else []
_o = []
for c in sorted(_c, key=lambda c: -c.get('g', 1)):
    if all(abs(c['t'] - q['t']) >= 1.6 for q in _o): _o.append(c)
DRAMA = sorted([(c['t'], c['s'], c.get('g', 1), {k: v for k, v in c.items() if k not in 'tsg'}) for c in _o] + [(max(0, t - .9), 'd_riser', g, {'d': .9}) for t, g in RISER], key=lambda q: q[0])
AMB = [(0, 7.0, 'gasse'), (7.0, 8.1, 'zimmer'), (8.1, 18.3, 'gasse'), (18.3, 62.0, 'zimmer'), (62.0, 65.7, 'abend'), (65.7, 78.8, 'zimmer'), (78.8, 89.4, 'gasse'), (89.4, 92.5, 'zimmer'), (92.5, 119.8, 'gasse'), (119.8, 123.2, 'zimmer'), (123.2, 166.4, 'gasse'), (166.4, 185.6, 'abend'), (185.6, 193.6, 'gasse'), (193.6, 1e4, 'abend')]
