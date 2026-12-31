# Plan de tensión y ambientes de «himmelstuer».
# Los d_* escritos en los planos se recogen de audio/cues.json (uno cada ≥1,6 s, el más fuerte gana); aquí se añaden los risers que ACABAN en el corte de cada revelación.
import json, os
MOLL = [220, 261.6, 329.6, 440]
RISER = [(1.40, .6), (3.15, .7), (6.68, .6), (27.68, .9), (29.02, .6), (33.45, .7), (50.05, .9), (60.74, .95), (67.43, .7), (71.29, .8)]
HIT = [(0, 'd_hit', .8, {}), (3.15, 'd_hit', .8, {}), (7.56, 'd_hit', .7, {}), (13.0, 'd_hit', .5, {}), (27.70, 'd_hit', 1, {}), (29.02, 'd_chor', .8, {'d': 2.2}), (31.3, 'd_hit', .7, {}), (33.45, 'd_hit', .9, {}), (35.19, 'd_blech', .8, {}), (41.17, 'd_herz', .8, {'d': 2}), (45.4, 'd_traurig', .7, {'d': 1.4}), (46.44, 'd_puls', .8, {'d': 3.5}), (50.12, 'd_hit', 1, {}), (55.89, 'd_wunder', .9, {'d': 2}), (60.76, 'd_hit', 1, {}), (61.0, 'd_chor', .9, {'d': 2.6}), (65.76, 'd_herz', .8, {'d': 1.6}), (67.43, 'd_hit', .8, {}), (70.9, 'd_blech', .8, {}), (71.45, 'd_hit', 1, {})]
_f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio/cues.json'); _c = [c for c in json.load(open(_f)) if c['s'].startswith('d_') and c['s'] != 'd_stille'] if os.path.exists(_f) else []
_o = []
for c in sorted(_c, key=lambda c: -c.get('g', 1)):
    if all(abs(c['t'] - q['t']) >= 1.6 for q in _o): _o.append(c)
DRAMA = sorted([(c['t'], c['s'], c.get('g', 1), {k: v for k, v in c.items() if k not in 'tsg'}) for c in _o] + [(max(0, t - .9), 'd_riser', g, {'d': .9}) for t, g in RISER] + HIT, key=lambda q: q[0])
AMB = [(0, 8.38, 'gasse'), (8.38, 20.24, 'himmel'), (20.24, 21.5, 'wiese'), (21.5, 25.41, 'abend'), (25.41, 26.7, 'zimmer'), (26.7, 38.18, 'himmel'), (38.18, 39.97, 'abend'), (39.97, 1e4, 'himmel')]
