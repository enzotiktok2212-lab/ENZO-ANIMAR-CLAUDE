# Copies Whisper word times onto the script's own words (voice/script.txt) -> voice/words_asr.json
import json, re, sys, difflib
R = sys.argv[1]; W = json.load(open(f"{R}/voice/words_whisper.json")); S = open(f"{R}/voice/script.txt").read().split()
norm = lambda w: re.sub(r"[^\wäöüß]", "", w.lower())
NUM = {'drei': '3', 'ein': '1', 'hundert': '100', 'zwei': '2', 'ihm': 'ihn'}
a = [NUM.get(norm(w), norm(w)) for w in S]; b = [norm(w['w']) for w in W]
out = [None] * len(S)
for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
    if tag == 'equal':
        for k in range(i2 - i1): out[i1 + k] = (W[j1 + k]['s'], W[j1 + k]['e'])
    elif j2 > j1:   # spread the whisper span over the script words
        s, e = W[j1]['s'], W[j2 - 1]['e']; n = i2 - i1
        for k in range(n): out[i1 + k] = (s + (e - s) * k / n, s + (e - s) * (k + 1) / n)
        if n == 0: pass
        print('fix', S[i1:i2], '<-', [w['w'] for w in W[j1:j2]])
for i in range(len(S)):
    if out[i] is None:
        p = out[i - 1][1] if i else 0; out[i] = (p, p + 0.2); print('miss', S[i])
json.dump([{'w': w, 's': round(s, 3), 'e': round(e, 3)} for w, (s, e) in zip(S, out)], open(f"{R}/voice/words_asr.json", 'w'), ensure_ascii=False)
print(len(S), 'words')
