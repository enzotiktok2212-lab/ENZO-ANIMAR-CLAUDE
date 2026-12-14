# python3 canciones.py  → inserta los trozos de canción del vídeo de referencia en los huecos de baile.
# Lee audio/voz-sin-silencios.wav + audio/words.json; escribe audio/voz-final.wav (voz con huecos), audio/words-final.json,
# audio/canciones.wav (solo canciones, en su sitio) y audio/canciones.json. La referencia NO se sube: REF=<ruta del mp4>.
import json, subprocess, os, re
REF = os.environ.get('REF', 'ref.mp4')
W = json.load(open('audio/words.json'))
# (índice de la palabra tras la que entra la canción, inicio y fin en la referencia, nombre)
def idx(pat, n=1):
    k = 0
    for i, w in enumerate(W):
        if re.sub(r'[^\wäöüß]', '', w[2]) == pat:
            k += 1
            if k == n: return i
    raise SystemExit('no ' + pat)
SONGS = [(idx('Stadt'), .50, 4.20, 'gancho'), (idx('Elfmeter'), 14.15, 17.85, 'savage1'), (idx('Bohren'), 23.05, 28.25, 'zahnarzt'),
         (idx('tanzt', 3), 30.65, 34.70, 'dackel'), (idx('vor'), 53.06, 55.68, 'rightfoot'), (idx('nachgemacht', 1), 58.78, 62.35, 'savage2')]
print([(W[i][2], n) for i, a, b, n in SONGS])
voz = 'audio/voz-sin-silencios.wav'
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', voz], capture_output=True, text=True).stdout)
cuts, shift, out, C = [], 0.0, [], []
prev = 0.0; parts = []
for i, a, b, n in SONGS:
    t = min(W[i][1] + .06, W[i + 1][0] - .01) if i + 1 < len(W) else W[i][1] + .06
    parts.append(('v', prev, t)); L = b - a; parts.append(('s', L, n)); C.append({'name': n, 'ref': [a, b], 't0': round(t + shift, 3), 't1': round(t + shift + L, 3)}); shift += L; prev = t
parts.append(('v', prev, dur))
# voz con silencios donde suenan las canciones
f, k = [], 0
for p in parts:
    if p[0] == 'v': f.append(f"[0:a]atrim={p[1]:.3f}:{p[2]:.3f},asetpts=PTS-STARTPTS[p{k}]")
    else: f.append(f"anullsrc=r=44100:cl=mono,atrim=0:{p[1]:.3f}[p{k}]")
    k += 1
f.append(''.join(f'[p{j}]' for j in range(k)) + f'concat=n={k}:v=0:a=1[o]')
open('audio/_c.txt', 'w').write(';'.join(f))
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', voz, '-filter_complex_script', 'audio/_c.txt', '-map', '[o]', '-ar', '44100', '-ac', '1', 'audio/voz-final.wav'], check=True)
# palabras desplazadas
def sh(x):
    s = 0
    for c, (i, a, b, n) in zip(C, SONGS):
        if x >= c['t0'] - s - .0001 and x > W[i][1]: s += b - a
    return round(x + s, 3)
WF = []
for j, w in enumerate(W):
    s = sum(b - a for (i, a, b, n) in SONGS if j > i)
    WF.append([round(w[0] + s, 3), round(w[1] + s, 3), w[2], w[3]])
json.dump(WF, open('audio/words-final.json', 'w'), ensure_ascii=False)
json.dump(C, open('audio/canciones.json', 'w'), indent=1)
total = dur + shift
# pista de canciones (fundidos cortos)
inp, fl = [], []
for j, c in enumerate(C):
    a, b = c['ref']; L = b - a
    fl.append(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=stereo,afade=t=in:d=0.06,afade=t=out:st={L-.12:.3f}:d=0.12,adelay={int(c['t0']*1000)}|{int(c['t0']*1000)}[c{j}]")
fl.append(''.join(f'[c{j}]' for j in range(len(C))) + f'amix=inputs={len(C)}:normalize=0,apad=whole_dur={total:.3f}[o]')
open('audio/_s.txt', 'w').write(';'.join(fl))
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', REF, '-filter_complex_script', 'audio/_s.txt', '-map', '[o]', '-ar', '44100', 'audio/canciones.wav'], check=True)
print('total', round(total, 2), 's'); [print(c) for c in C]
