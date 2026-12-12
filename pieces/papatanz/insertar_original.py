# python3 insertar_original.py  → inserta los gritos/canción del audio original (audio/original/*.wav, recortados con Demucs)
# en la voz de ElevenLabs sin silencios (audio/voz-eleven.wav + audio/words-eleven.json).
# Salida: audio/voz-sin-silencios.wav, audio/words.json (las palabras insertadas llevan 5.º campo 'orig'), audio/insertos.json
import json, subprocess, numpy as np
SR = 44100
W = json.load(open('audio/words-eleven.json'))
# (archivo, inicio del recorte en la referencia, palabras de la referencia [ini, fin, texto], detrás de (palabra, n-ésima aparición))
INS = [
 ('o6_mezcla', 65.45, [[65.54, 66.0, 'Papa'], [66.0, 66.46, 'Fritas,'], [66.68, 66.8, 'Papa'], [66.8, 67.14, 'Papa'], [67.14, 67.74, 'Fritas,'], [67.98, 68.28, 'una,'], [68.62, 68.9, 'dos!']], None),
 ('o6_mezcla', 65.45, [[65.54, 66.0, 'Papa'], [66.0, 66.46, 'Fritas,'], [66.68, 66.8, 'Papa'], [66.8, 67.14, 'Papa'], [67.14, 67.74, 'Fritas,'], [67.98, 68.28, 'una,'], [68.62, 68.9, 'dos!']], ('kuchenbacken', 1)),
 ('o6_mezcla', 65.45, [[65.54, 66.0, 'Papa'], [66.0, 66.46, 'Fritas,'], [66.68, 66.8, 'Papa'], [66.8, 67.14, 'Papa'], [67.14, 67.74, 'Fritas,'], [67.98, 68.28, 'una,'], [68.62, 68.9, 'dos!']], ('überall', 1)),
 ('o6_triste', 0.0, [[0.106, 0.647, 'Papa'], [0.647, 1.188, 'Fritas,'], [1.447, 1.588, 'Papa'], [1.588, 1.988, 'Papa'], [1.988, 2.694, 'Fritas,'], [2.976, 3.329, 'una,'], [3.729, 4.059, 'dos!']], ('etwas', 1)),
 ('o2_mezcla', 4.92, [[4.98, 5.16, 'Ah,'], [5.36, 5.5, 'Papa'], [5.5, 6.26, 'Frita,'], [6.26, 6.46, 'bien'], [6.46, 7.34, 'saladita!']], ('hinauf', 1)),
 ('o6_mezcla', 65.45, [[65.54, 66.0, 'Papa'], [66.0, 66.46, 'Fritas,'], [66.68, 66.8, 'Papa'], [66.8, 67.14, 'Papa'], [67.14, 67.74, 'Fritas,'], [67.98, 68.28, 'una,'], [68.62, 68.9, 'dos!']], 'prev'),
 ('o6_mezcla', 65.45, [[65.54, 66.0, 'Papa'], [66.0, 66.46, 'Fritas,'], [66.68, 66.8, 'Papa'], [66.8, 67.14, 'Papa'], [67.14, 67.74, 'Fritas,'], [67.98, 68.28, 'una,'], [68.62, 68.9, 'dos!']], ('an', 2)),
 ('o2_mezcla', 4.92, [[4.98, 5.16, 'Ah,'], [5.36, 5.5, 'Papa'], [5.5, 6.26, 'Frita,'], [6.26, 6.46, 'bien'], [6.46, 7.34, 'saladita!']], ('hinauf', 3)),
 ('o6_mezcla', 65.45, [[65.54, 66.0, 'Papa'], [66.0, 66.46, 'Fritas,'], [66.68, 66.8, 'Papa'], [66.8, 67.14, 'Papa'], [67.14, 67.74, 'Fritas,'], [67.98, 68.28, 'una,'], [68.62, 68.9, 'dos!']], 'prev'),
 ('o2_mezcla', 4.92, [[4.98, 5.16, 'Ah,'], [5.36, 5.5, 'Papa'], [5.5, 6.26, 'Frita,'], [6.26, 6.46, 'bien'], [6.46, 7.34, 'saladita!']], ('tanz', 1)),
 ('o6_mezcla', 65.45, [[65.54, 66.0, 'Papa'], [66.0, 66.46, 'Fritas,'], [66.68, 66.8, 'Papa'], [66.8, 67.14, 'Papa'], [67.14, 67.74, 'Fritas,'], [67.98, 68.28, 'una,'], [68.62, 68.9, 'dos!']], 'prev'),
]
def load(p):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).copy()
V = load('audio/voz-eleven.wav')
norm = lambda w: ''.join(c for c in w.lower() if c.isalnum())
ev = np.sqrt(np.convolve(V ** 2, np.ones(882) / 882, 'same'))
rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x[np.abs(x) > .02] ** 2)) + 1e-9)
vref = rms(V)
cuts = []
for f, a0, ws, aft in INS:
    if aft is None: cuts.append(0.0); continue
    if aft == 'prev': cuts.append(cuts[-1]); continue
    wd, n = aft; idx = [i for i, w in enumerate(W) if norm(w[2]) == wd]
    for k, i in enumerate(idx): pass
    i = idx[n - 1]
    a = W[i][1]; b = W[i + 1][0] - .02 if i + 1 < len(W) else a + .3
    if b - a < .08: a, b = a - .04, a + .06
    cuts.append(a + int(np.argmin(ev[int(a * SR):int(b * SR)])) / SR)
    for w in W:   # una palabra que empieza justo antes del corte va detrás del inserto
        if w[0] < cuts[-1] < w[1] - .05: w[0] = cuts[-1] + .002
print('cortes', [round(c, 2) for c in cuts], [W[[j for j, w in enumerate(W) if w[0] >= c][0]][2] if c < W[-1][0] else '' for c in cuts])
out, NW, INF, prev, t = [], [], [], 0.0, 0.0
gap = lambda d: np.zeros(int(d * SR), np.float32)
for (f, a0, ws, aft), c in zip(INS, cuts):
    seg = V[int(prev * SR):int(c * SR)]; out.append(seg)
    NW += [[w[0] - prev + t, w[1] - prev + t] + w[2:] for w in W if prev <= w[0] < c]
    t += len(seg) / SR; prev = c
    pre = .05 if c > 0 else 0; out.append(gap(pre)); t += pre
    h = load(f'audio/original/{f}.wav'); h = np.clip(h * 10 ** ((vref - rms(h)) / 20) * (.85 if ('mezcla' in f or 'triste' in f) else 1), -1, 1)
    out.append(h); INF.append([round(t, 3), round(t + len(h) / SR, 3), f])
    NW += [[round(t + w[0] - a0, 3), round(t + w[1] - a0, 3), w[2], 0, 'orig'] for w in ws]
    t += len(h) / SR; out.append(gap(.06)); t += .06
seg = V[int(prev * SR):]; out.append(seg); NW += [[w[0] - prev + t, w[1] - prev + t] + w[2:] for w in W if w[0] >= prev]
Y = np.concatenate(out)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', 'audio/voz-sin-silencios.wav'], input=Y.astype(np.float32).tobytes(), check=True)
NW = [[round(w[0], 3), round(w[1], 3)] + w[2:] for w in NW]
json.dump(NW, open('audio/words.json', 'w'), ensure_ascii=False); json.dump(INF, open('audio/insertos.json', 'w'))
print('duración', round(len(Y) / SR, 2), 'palabras', len(NW))
