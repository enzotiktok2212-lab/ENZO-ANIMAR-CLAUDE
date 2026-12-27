# Ritmo: duración de cada plano, media, y los que pasan de 2 s. Lee audio/shots.json (lo crea «node cues.mjs» o ./ton.sh). uso: python3 nums.py
import json
S = json.load(open('audio/shots.json')); D = [b - a for a, b, *_ in S]
print(' | '.join(f'P{i + 1} {s[0]:.2f} ({d:.2f})' for i, (s, d) in enumerate(zip(S, D))))
print(len(S), 'planos · media', round(sum(D) / len(D), 2), 's · más largo', round(max(D), 2), 's · en los primeros 5 s:', sum(s[0] < 5 for s in S))
print('de más de 2 s:', [f'P{i + 1}' for i, d in enumerate(D) if d > 2.001] or 'ninguno')
