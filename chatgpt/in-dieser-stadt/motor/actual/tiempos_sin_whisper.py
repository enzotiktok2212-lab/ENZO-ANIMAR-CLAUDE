# Tiempos de cada palabra SIN Whisper: reparte el guion exacto entre los tramos con voz, según lo que se tarda en decir cada palabra.
# uso: python3 tiempos_sin_whisper.py audio/voz-original.mp3 skript.txt audio/raw_words.json      (lo llama voz.sh si Whisper no está)
# Error típico: ver references/chatgpt.md. Si tienes los tiempos de ElevenLabs («with timestamps») o Whisper, úsalos: son mejores.
import json, re, subprocess, sys, numpy as np
voz, sk, out = sys.argv[1:4]; x = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', voz, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
H = 160; n = len(x) // H; e = 20 * np.log10(np.sqrt((x[:n * H].reshape(n, H) ** 2).mean(1)) + 1e-7); e = np.convolve(e, np.ones(3) / 3, 'same'); u = np.percentile(e, 95) - 32; on = e > u
T = []; i = 0
while i < n:   # tramos con voz (pausas de ≥0,12 s los separan)
    if not on[i]: i += 1; continue
    j = i
    while j < n and on[j:j + 12].any(): j += 1
    if j - i > 5: T.append([i / 100, j / 100])
    i = j + 1
def peso(w):
    q = re.sub(r'[^a-zäöüßáéíóúâêôãõç0-9]', '', w.lower()); sil = max(1, len(re.findall(r'[aeiouäöüyáéíóúâêôãõ]+', q))); return .55 * sil + .11 * len(q) + (1.2 * len(re.findall(r'\d', q)))
W = open(sk, encoding='utf8').read().split(); P = np.array([peso(w) for w in W]); fin = np.array([.0 if not re.search(r'[.!?:…][“"»]?$', w) else 1. for w in W]); com = np.array([1. if w.endswith(',') else 0. for w in W])
D = np.array([b - a for a, b in T]); tot = D.sum(); C = np.concatenate([[0], np.cumsum(P)]) / P.sum() * tot   # tiempo de voz acumulado esperado
m, k = len(W), len(T); A = np.concatenate([[0], np.cumsum(D)]); INF = 1e18; J = np.full((k + 1, m + 1), INF); J[0, 0] = 0; B = np.zeros((k + 1, m + 1), int)
pausa = np.array([T[i + 1][0] - T[i][1] for i in range(k - 1)] + [1.])
for i in range(1, k + 1):   # programación dinámica: qué palabras caen en cada tramo; premia que las pausas largas caigan en punto o coma
    c = np.array([0 if j == 0 else (-(1.2 if pausa[i - 1] > .3 else .5) * fin[j - 1] - .35 * com[j - 1] + (.7 * min(1, pausa[i - 1] / .3)) * (1 - max(fin[j - 1], com[j - 1]))) for j in range(m + 1)]) * .12
    for j in range(m + 1):
        lo = np.maximum(0, j - 60); s = np.arange(lo, j + 1); d = C[j] - C[s]; v = J[i - 1, s] + (d - D[i - 1]) ** 2 / (.06 + .10 * D[i - 1]) + (C[j] - A[i]) ** 2 * .02 + (s == j) * .6; q = int(v.argmin()); J[i, j] = v[q] + c[j]; B[i, j] = s[q]
cor = [m]; 
for i in range(k, 0, -1): cor.append(B[i, cor[-1]])
cor = cor[::-1]; R = []
for i in range(k):
    a, b = cor[i], cor[i + 1]
    if a == b: continue
    t0, t1 = T[i]; p = np.concatenate([[0], np.cumsum(P[a:b])]) / P[a:b].sum()
    for j in range(a, b): R.append([round(t0 + (t1 - t0) * p[j - a], 3), round(t0 + (t1 - t0) * p[j - a + 1], 3), W[j]])
json.dump(R, open(out, 'w'), ensure_ascii=False); print(f'{len(R)} palabras repartidas en {k} tramos de voz (aproximado, sin Whisper)')
