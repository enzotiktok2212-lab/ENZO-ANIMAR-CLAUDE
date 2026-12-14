# python3 patrick_insert.py — mete los 10 «PATRICK!» del original (audio/patrick/) en la voz de ElevenLabs.
# Entrada: audio/voz-eleven.wav + audio/words-eleven.json. Salida: audio/voz-sin-silencios.wav, audio/words.json, audio/patrick.json
import json, numpy as np, soundfile as sf
SR = 44100
V, sr = sf.read('audio/voz-eleven.wav'); V = V.mean(1) if V.ndim > 1 else V
W = json.load(open('audio/words-eleven.json'))
GRUPOS = [5, 10, 11, 12, 13, 14, 16, 17, 18, 38]
PRE, POST = .10, .16
ev = np.sqrt(np.convolve(V ** 2, np.ones(882) / 882, 'same'))
def rms_act(x):
    e = np.sqrt(np.convolve(x ** 2, np.ones(882) / 882, 'same')); return np.sqrt((x[e > e.max() * .25] ** 2).mean())
ref = rms_act(V)
cuts = []
for g in GRUPOS:
    real = [i for i, w in enumerate(W) if w[3] == g and w[1] - w[0] > .02]
    i = real[-1]; a = W[i][1]
    nxt = [w[0] for w in W if w[3] > g and w[1] - w[0] > .02]
    b = (nxt[0] if nxt else len(V) / SR) - .01
    if b - a < .03: b = a + .03
    seg = ev[int(a * SR):int(b * SR)]; cuts.append(a + int(np.argmin(seg)) / SR)
for c in cuts:   # una palabra que empieza antes del corte y sigue después va detrás del PATRICK
    for w in W:
        if w[0] < c < w[1] - .03: w[0] = c + .002
out, pos, ins, newW = [], 0, [], []
shift = 0.0; k = 0
for n, c in enumerate(cuts):
    P, _ = sf.read(f'audio/patrick/patrick{n + 1:02d}.wav'); P = P.mean(1) if P.ndim > 1 else P
    P = P * (1.15 * ref / rms_act(P)); P = np.clip(P, -.98, .98)
    ci = int(c * SR); out += [V[pos:ci], np.zeros(int(PRE * SR)), P, np.zeros(int(POST * SR))]; pos = ci
    t0 = c + shift + PRE; ins.append([round(t0, 3), round(t0 + len(P) / SR, 3), c])
    shift += PRE + len(P) / SR + POST
out.append(V[pos:]); Y = np.concatenate(out)
def mv(t):
    s = 0
    for (a, b, c) in ins:
        if t >= c - 1e-4: s += PRE + (b - a) + POST
    return round(t + s, 3)
for w in W:
    if w[2] in ('…', '–'): continue
    newW.append([mv(w[0]), mv(w[1])] + w[2:])
for a, b, c in ins: newW.append([a, b, 'PATRICK!', 'P'])
newW.sort(key=lambda w: w[0])
sf.write('audio/voz-sin-silencios.wav', Y, SR)
json.dump(newW, open('audio/words.json', 'w')); json.dump([[a, b] for a, b, c in ins], open('audio/patrick.json', 'w'))
print('dur', round(len(Y) / SR, 2), 'patricks', [[a, b] for a, b, c in ins])
