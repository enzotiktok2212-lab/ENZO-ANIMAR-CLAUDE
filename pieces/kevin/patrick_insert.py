# python3 patrick_insert.py <vocals.wav de la referencia separada con Demucs>
# Recorta los «Patrick» gritados del audio original (patrick_ref.json) y los mete en la voz de ElevenLabs
# (audio/voz-eleven.wav + audio/words-eleven.json) detrás de la palabra que toca, en el punto más silencioso.
# Salida: audio/patrick/p<i>.wav, audio/voz-sin-silencios.wav, audio/words.json (los Patrick con marca 98), audio/patrick.json
import json, os, subprocess, sys
import numpy as np
SR = 44100
voc = sys.argv[1]
REF = json.load(open('patrick_ref.json'))          # [[inicio, fin, palabra tras la que va, n-ésima aparición], ...]
W = json.load(open('audio/words-eleven.json'))
GAP = float(os.environ.get('GAP', .05))

def load(path):
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(pcm, np.float32).copy()
def save(x, path):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', path], input=x.astype(np.float32).tobytes(), check=True)
def norm(w): return w.strip('„“".,!?:…').lower()
def rms_db(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)

V = load('audio/voz-eleven.wav'); A = load(voc)
ev = np.sqrt(np.convolve(V ** 2, np.ones(882) / 882, 'same'))
cuts = []
for a, b, wd, n in REF:
    if wd is None: cuts.append(len(V) / SR); continue
    i = [j for j, w in enumerate(W) if norm(w[2]) == wd.lower()][n - 1]
    s = W[i][1]; e = W[i + 1][0] - .02 if i + 1 < len(W) else s + .3
    if e - s < .08: e = s + .25
    seg_ = ev[int(s * SR):min(len(V), int(e * SR))]
    cuts.append(s + int(np.argmin(seg_)) / SR if len(seg_) else len(V) / SR)
for c in cuts:   # una palabra que cruza el corte va detrás del Patrick
    for w in W:
        if w[0] < c < w[1] - .05: w[0] = c + .002

def gate(h):   # quita el rastro de música fuera de la palabra
    e = np.sqrt(np.convolve(h ** 2, np.ones(441) / 441, 'same')); m = (e > e.max() * .12).astype(np.float32)
    m = np.convolve(m, np.ones(int(.06 * SR)), 'same') > 0
    r = int(.012 * SR); m = np.convolve(m.astype(np.float32), np.ones(r) / r, 'same'); h = h * m
    nz = np.where(m > .01)[0]; return h[max(0, nz[0] - r):nz[-1] + r] if len(nz) else h

vref = rms_db(V[np.abs(V) > .02])
os.makedirs('audio/patrick', exist_ok=True)
order = sorted(range(len(REF)), key=lambda k: cuts[k])
out, NW, PJ, prev, t = [], [], [], 0.0, 0.0
for k in order:
    a, b = REF[k][:2]; c = cuts[k]
    seg = V[int(prev * SR):int(c * SR)]; out.append(seg)
    NW += [[w[0] - prev + t, w[1] - prev + t, w[2], w[3]] for w in W if prev <= w[0] < c]
    t += len(seg) / SR; prev = c
    h = gate(A[int((a - .05) * SR):int((b + .1) * SR)].copy())
    h = np.clip(h * 10 ** ((vref + 1.5 - rms_db(h[np.abs(h) > .02])) / 20), -1, 1)   # un pelín por encima de la voz (es un grito)
    fi = int(.006 * SR); h[:fi] *= np.linspace(0, 1, fi); h[-fi:] *= np.linspace(1, 0, fi)
    save(h, f'audio/patrick/p{k + 1}.wav')
    gap = np.zeros(int(GAP * SR), np.float32); out += [gap, h.astype(np.float32), gap]
    t0 = t + GAP; t1 = t0 + len(h) / SR
    NW.append([round(t0, 3), round(t1, 3), 'Patrick!', 98]); PJ.append([round(t0, 3), round(t1, 3)])
    t = t1 + GAP
    print(f'Patrick {k + 1}: {t0:.2f}–{t1:.2f} s')
seg = V[int(prev * SR):]; out.append(seg)
NW += [[w[0] - prev + t, w[1] - prev + t, w[2], w[3]] for w in W if w[0] >= prev]
NW.sort(key=lambda w: w[0]); NW = [[round(w[0], 3), round(w[1], 3), w[2], w[3]] for w in NW]
Y = np.concatenate(out); save(Y, 'audio/voz-sin-silencios.wav')
json.dump(NW, open('audio/words.json', 'w'), ensure_ascii=False); json.dump(PJ, open('audio/patrick.json', 'w'))
print(f'duración {len(Y) / SR:.2f} s, {len(NW)} palabras')
