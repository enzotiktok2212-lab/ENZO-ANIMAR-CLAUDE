# guion.py — separa y mide un guion. uso: python3 guion.py guion.txt [palabras por segundo=4.25]
# guion.txt: bloques separados por una línea en blanco. En cada bloque, línea 1 = alemán con etiquetas de ElevenLabs y marcas; línea 2 (empieza por «ES:») = traducción.
#   ^palabra = aquí cae una SORPRESA   ·   °palabra = aquí nace una DUDA (mini-gancho)
# Escribe skript.txt (limpio), skript_elevenlabs.txt y skript_es.txt, y dice qué falla.
import re, sys
raw = open(sys.argv[1], encoding='utf8').read().strip(); V = float(sys.argv[2]) if len(sys.argv) > 2 else 4.25
B = [b.strip().split('\n') for b in re.split(r'\n\s*\n', raw) if b.strip() and not b.startswith('#')]
de = [' '.join(l for l in b if not l.startswith('ES:')).strip() for b in B]; es = [' '.join(l[3:].strip() for l in b if l.startswith('ES:')) for b in B]
sin = lambda t: re.sub(r' {2,}', ' ', re.sub(r'\[[^\]]+\] ?', '', t)).strip(); lim = lambda t: re.sub('[\\^°]', '', t)
open('skript_elevenlabs.txt', 'w', encoding='utf8').write('\n\n'.join(map(lim, de)) + '\n'); open('skript.txt', 'w', encoding='utf8').write('\n\n'.join(sin(lim(x)) for x in de) + '\n'); open('skript_es.txt', 'w', encoding='utf8').write('\n\n'.join(es) + '\n')
W = ' '.join(sin(x) for x in de).split(); fin = len(W) / V; txt = lim(' '.join(W)); F = [f for f in re.split(r'(?<=[.!?:…])["“»]?\s+', txt) if f.strip()]; n = [len(f.split()) for f in F]
S = [i / V for i, w in enumerate(W) if '^' in w]; G = [i / V for i, w in enumerate(W) if '^' in w or '°' in w]
hue = lambda L: sorted(((round(b - a, 1), round(a)) for a, b in zip([0] + L, L + [fin])), reverse=True); con = len(re.findall(r'\b(denn|deshalb|weil|also|damit|trotzdem|seitdem|doch|aber)\b', txt, re.I)); R = []
def r(q, ok, v, como=''): R.append(ok); print(('  bien ' if ok else '  MAL  ') + f'{q}: {v}' + ('' if ok else f'  → {como}'))
print(f'{len(W)} palabras ≈ {fin:.0f} s de voz ≈ {round(fin / 1.1)} planos')
r('empieza por «In dieser …»', txt.lower().startswith('in dieser'), txt[:60], 'la regla va en la primera frase'); r('la regla cabe en ≤16 palabras', n[0] <= 16, n[0], 'acórtala: se tiene que entender en 3–4 s')
r('palabras por frase (media)', 4.5 <= sum(n) / len(n) <= 7.6, round(sum(n) / len(n), 1), 'los reales están entre 5 y 7,5'); r('frases de más de 18 palabras', sum(x > 18 for x in n) == 0, [f for f in F if len(f.split()) > 18][:2] or 0, 'pártelas')
r('conectores de causa', con >= len(W) / 45, con, 'une los hechos con denn, deshalb, also, doch…'); r('hueco mayor sin sorpresa (^)', bool(S) and hue(S)[0][0] <= 10, hue(S)[:3], 'mete algo que no se vea venir ahí (segundos de hueco, desde el segundo)')
r('hueco mayor sin nada (^ o °)', bool(G) and hue(G)[0][0] <= 7, hue(G)[:3], 'siembra una duda ahí'); r('traducción en todos los bloques', all(es), f'{sum(bool(x) for x in es)}/{len(es)}', 'falta «ES:» en algún bloque')
q = [f for f in F if f.endswith('?') and re.search(r'\b(du|dir|dich|ihr|euch)\b', f, re.I)]; print('  mira  preguntas con «du/ihr» (solo valen dentro de un diálogo, nunca al espectador):', q[:6] or 'ninguna')
print('VEREDICTO:', 'APRUEBA' if all(R) else 'CORRIGE lo marcado antes de enseñarlo'); sys.exit(0 if all(R) else 1)
