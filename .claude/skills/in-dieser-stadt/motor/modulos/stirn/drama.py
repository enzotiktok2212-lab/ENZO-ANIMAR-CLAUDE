# Plan de tensión y ambientes de «stirn».
# Los d_* escritos en los planos se recogen de audio/cues.json (uno cada ≥1,6 s, el más fuerte gana); aquí se añaden los risers que ACABAN en el corte de cada revelación.
import json, os
MOLL = [220, 261.6, 329.6, 440]; DUR_ = [261.6, 329.6, 392, 523.3]; ENG = [146.8, 155.6, 220]
RISER = [(2.28, .6), (15.18, .9), (22.73, .7), (27.15, .45), (44.52, .8), (63.0, .7), (67.75, .9), (74.9, .6), (84.05, .7), (87.62, .8), (99.0, .6), (103.76, .8)]
HIT = [(2.28, 'd_chor', .7, {'d': .9, 'f': DUR_}), (8.57, 'd_traurig', .5, {'d': 1.9}), (18.19, 'd_blech', .5, {'d': 1}), (22.9, 'd_chor', .7, {'d': 2, 'f': MOLL}), (34.68, 'd_chor', .6, {'d': 1.9, 'f': DUR_}), (46.47, 'd_traurig', .5, {'d': 1.3}), (52.4, 'd_wunder', .5, {'d': 1.8}), (65.62, 'd_hit', .7, {}), (70.6, 'd_streicher', .7, {'d': 2.8, 'f': ENG}), (75.9, 'd_puls', .7, {'d': 3.4}), (84.84, 'd_hit', .7, {}), (89.9, 'd_chor', .9, {'d': 1.5, 'f': DUR_}), (94.42, 'd_hit', .8, {}), (95.45, 'd_puls', .6, {'d': 3}), (101.8, 'd_chor', .8, {'d': 1.8, 'f': MOLL}), (104.5, 'd_streicher', .6, {'d': 2, 'f': MOLL})]
_f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio/cues.json'); _c = [c for c in json.load(open(_f)) if c['s'].startswith('d_') and c['s'] not in ('d_stille', 'd_triste')] if os.path.exists(_f) else []
_o = []
for c in sorted(_c, key=lambda c: -c.get('g', 1)):
    if all(abs(c['t'] - q['t']) >= 1.6 for q in _o): _o.append(c)
DRAMA = sorted([(c['t'], c['s'], c.get('g', 1), {k: v for k, v in c.items() if k not in 'tsg'}) for c in _o] + [(max(0, t - .9), 'd_riser', g, {'d': .9}) for t, g in RISER] + HIT, key=lambda q: q[0])
AMB = [(0, 2.28, 'gasse'), (2.28, 3.21, 'gasse'), (3.21, 10.85, 'zimmer'), (10.85, 13.19, 'gasse'), (13.19, 32.6, 'abend'), (32.6, 39.85, 'himmel'), (39.85, 44.35, 'gasse'), (44.35, 46.47, 'himmel'), (46.47, 60.95, 'gasse'), (60.95, 88.85, 'abend'), (88.85, 95.45, 'himmel'), (95.45, 96.51, 'abend'), (96.51, 99.0, 'himmel'), (99.0, 99.6, 'abend'), (99.6, 103.76, 'himmel'), (103.76, 104.42, 'abend'), (104.42, 1e4, 'himmel')]
