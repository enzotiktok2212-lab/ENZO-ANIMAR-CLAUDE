# Merges word timings: script words (voice/script.txt, via align_text.py -> words_asr.json) get whisper's word
# times where the tokens match (difflib on normalised tokens); unmatched words are spread between their matched neighbours.
import json, re, difflib, sys
R = sys.argv[1]
A = json.load(open(f"{R}/voice/words_asr.json")); Wh = json.load(open(f"{R}/voice/words_whisper.json"))
NUM = {'zehn': '10', 'siebenunddreißig': '37', 'fünf': '5'}
def norm(w): w = re.sub(r"[^\wäöüß]", '', w.lower()); return NUM.get(w, w)
a = [norm(w['w']) for w in A]; b = [norm(w['w']) for w in Wh]
sm = difflib.SequenceMatcher(None, a, b, autojunk=False); m = {}
for blk in sm.get_matching_blocks():
    for k in range(blk.size): m[blk.a + k] = blk.b + k
out = [dict(w=x['w'], s=None, e=None) for x in A]
for i, j in m.items(): out[i]['s'], out[i]['e'] = Wh[j]['s'], Wh[j]['e']
i = 0; N = len(out)
while i < N:
    if out[i]['s'] is None:
        j = i
        while j < N and out[j]['s'] is None: j += 1
        t0 = out[i - 1]['e'] if i else A[i]['s']; t1 = out[j]['s'] if j < N else A[j - 1]['e']
        # use align_text's relative spacing inside the gap
        a0, a1 = A[i]['s'], A[j - 1]['e']
        for k in range(i, j):
            f0 = (A[k]['s'] - a0) / max(1e-3, a1 - a0); f1 = (A[k]['e'] - a0) / max(1e-3, a1 - a0)
            out[k]['s'] = round(t0 + f0 * (t1 - t0), 3); out[k]['e'] = round(t0 + f1 * (t1 - t0), 3)
        print('filled:', ' '.join(o['w'] for o in out[i:j]), f'{t0:.2f}-{t1:.2f}')
        i = j
    else: i += 1
print('matched', len(m), 'of', N)
json.dump(out, open(f"{R}/voice/words_asr.json", 'w'), ensure_ascii=False)
