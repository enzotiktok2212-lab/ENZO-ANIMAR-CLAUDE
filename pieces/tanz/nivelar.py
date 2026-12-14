# python3 nivelar.py → voz a -16 LUFS y cada canción a -14.5 LUFS (un poco por encima de la voz, sin pasarse; pedido del usuario 01-12).
# Escribe audio/voz-final-n.wav y audio/canciones-n.wav (las que usa la mezcla).
import json, subprocess, re
VOZ, CAN = -16.0, -14.5
def lufs(f, a=None, d=None):
    cmd = ['ffmpeg'] + (['-ss', str(a), '-t', str(d)] if a is not None else []) + ['-i', f, '-af', 'ebur128', '-f', 'null', '-']
    o = subprocess.run(cmd, capture_output=True, text=True).stderr; return float(re.findall(r'I:\s+(-?[0-9.]+) LUFS', o)[-1])
gv = VOZ - lufs('audio/voz-sin-silencios.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'audio/voz-final.wav', '-af', f'volume={gv:.2f}dB,alimiter=limit=0.95', 'audio/voz-final-n.wav'], check=True)
C = json.load(open('audio/canciones.json')); parts = []
for c in C: g = CAN - lufs('audio/canciones.wav', c['t0'], c['t1'] - c['t0']); parts.append(f"between(t,{c['t0']-.05:.3f},{c['t1']+.05:.3f})*{10 ** (g / 20):.4f}"); print(c['name'], round(g, 1), 'dB')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'audio/canciones.wav', '-af', f"volume='{'+'.join(parts)}':eval=frame,alimiter=limit=0.95", 'audio/canciones-n.wav'], check=True)
print('voz', round(gv, 1), 'dB')
