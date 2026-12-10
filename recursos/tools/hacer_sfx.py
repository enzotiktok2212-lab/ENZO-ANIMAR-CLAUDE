#!/usr/bin/env python3
"""Construye recursos/sfx/ a partir de bancos CC0 clonados (ver recursos/sfx/FUENTES.md).

uso: python3 -I recursos/tools/hacer_sfx.py <carpeta con los clones> recursos/sfx

Cada sonido: mono 48 kHz, silencio recortado (-50 dB), pico a -1 dBFS, máximo 8 s
(ambientes 20 s), guardado en Opus 96 kbps. Escribe recursos/sfx/indice.tsv
(nombre, categoría, duración, origen).
"""
import os, re, subprocess, sys, json

SRC, DST = sys.argv[1], sys.argv[2]
EF = 'EternityForest_Free-SFX'
OW = EF + '/Owlish/Sound Effects Pack'
RD = EF + '/rubberduck'
KN = 'zuujis-cc0_opengameart-kenney-sound-effect'
FO = 'constructive-io_media-engine-library-foley/sounds'
IG = 'ignition-bench_sound-library/sounds'

# (carpeta de origen, filtro regex sobre el nombre, categoría, prefijo, es_ambiente)
SEL = [
    (FO, r'^(murmur|fire|knock|footsteps|open|page-turn|night|birds|wind|ding|heartbeat|rain|close|sea|typing|impact|door|hum|click|room-tone|chime|shutter|tick|bell|thunder|riser)\.', 'foley', '', None),
    (OW + '/Footsteps', r'.', 'pasos', '', False),
    (OW + '/Human', r'.', 'humano', '', False),
    (OW + '/Impacts', r'.', 'golpes', '', False),
    (OW + '/Paper', r'.', 'papel', '', False),
    (OW + '/Cloth, Rustle', r'.', 'tela', '', False),
    (OW + '/Water', r'.', 'agua', '', False),
    (OW + '/Technology', r'.', 'tecnologia', '', False),
    (OW + '/Ambience', r'.', 'ambiente', '', True),
    (OW + '/Misc Foley', r'.', 'objetos', '', False),
    (EF + '/Freesound/Animals', r'\.(opus|ogg)$', 'animales', '', False),
    (EF + '/Freesound/Foley', r'\.(opus|ogg)$', 'objetos', '', False),
    (EF + '/Freesound/Mechanical', r'stopwatch', 'objetos', '', False),
    (EF + '/Freesound/Nature', r'\.(opus|ogg)$', 'ambiente', '', True),
    (EF + '/Freesound/Stings', r'\.(opus|ogg)$', 'tension', '', False),
    (EF + '/ShipsBells', r'\.opus$', 'campanas', 'barco_', False),
    (EF + '/qubodup/Ghost Moans', r'\.opus$', 'terror', '', False),
    (EF + '/LokiF/Swamp', r'.', 'ambiente', 'pantano_', True),
    (RD + '/BreakingFalling', r'.', 'roturas', '', False),
    (RD + '/WoodMetal', r'.', 'madera_metal', '', False),
    (RD + '/SFX100', r'^(?!.*(shot|weird|explosion))', 'casa', '', False),
    (RD + '/SFX100V2', r'^(?!.*(misc|loop))', 'casa', '', False),
    (RD + '/SFX100V2', r'loop_(ambient|construction|highway|water)', 'ambiente', '', True),
    (RD + '/Loops', r'^(rain|water_|ambient|alarm|rolling)', 'ambiente', 'loop_', True),
    (RD + '/WaterSplashSlime', r'^(splash|bubble|loop_rain|loop_water)', 'agua', '', None),
    (RD + '/Mud', r'.', 'barro', '', False),
    (RD + '/Bang', r'^(fw_0|cannon)', 'fuegos', '', False),
    (RD + '/RPG', r'^(book|chain|item_coins|item_gem|item_stone|item_wood|lock|metal|stones|wood|creature_(roar|monster|hurt))', 'rpg', 'rpg_', False),
    (KN + '/50-rpg-sound-effects/RPGsounds_Kenney/OGG', r'\.ogg$', 'kenney_rpg', 'k_', False),
    (KN + '/54-casino-sound-effects-cards-dice-chips/kenney_casino-audio/Audio', r'^(?!Preview).*\.ogg$', 'casino', '', False),
    (IG + '/DESIGNED', r'Boom', 'golpes', 'boom_', False),
    (IG + '/METAL', r'.', 'madera_metal', 'kmetal_', False),
    (IG + '/EXPLOSIONS', r'.', 'golpes', 'blast_', False),
]

def clean(n):
    n = os.path.splitext(n)[0].lower()
    n = re.sub(r'^\d+__[^_]+__', '', n)              # prefijos de freesound
    n = re.sub(r'^(sfx100v2_|bfh1_|qubodup-)', '', n)
    n = re.sub(r'_kenney_kenneyscifi$', '', n)
    n = re.sub(r'[^a-z0-9]+', '_', n).strip('_')
    return n

os.makedirs(DST, exist_ok=True)
rows, seen = [], set()
for folder, rx, cat, pre, amb in SEL:
    d = os.path.join(SRC, folder)
    if not os.path.isdir(d):
        print('falta', d); continue
    for f in sorted(os.listdir(d)):
        if not re.search(r'\.(opus|ogg|wav|flac)$', f, re.I) or not re.search(rx, f, re.I):
            continue
        name = pre + clean(f)
        a = amb if amb is not None else bool(re.search(r'loop|rain|night|wind|sea|room|hum|birds|murmur|fire', name))
        while name in seen: name += 'b'
        seen.add(name)
        out = os.path.join(DST, cat, name + '.opus'); os.makedirs(os.path.dirname(out), exist_ok=True)
        maxd = 20 if a else 8
        af = (f'silenceremove=start_periods=1:start_threshold=-50dB,atrim=0:{maxd},'
              'areverse,silenceremove=start_periods=1:start_threshold=-50dB,afade=t=in:d=0.08,areverse')
        if not os.path.exists(out):
            # pico a -1 dBFS en dos pasadas
            r = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-i', os.path.join(d, f), '-ac', '1', '-ar', '48000', '-af', af + ',volumedetect', '-f', 'null', '-'], capture_output=True, text=True)
            m = re.search(r'max_volume: (-?[\d.]+) dB', r.stderr)
            if not m: print('sin audio', f); continue
            g = -1 - float(m.group(1))
            subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', os.path.join(d, f), '-ac', '1', '-ar', '48000', '-af', af + f',volume={g:.2f}dB',
                            '-c:a', 'libopus', '-b:a', '96k', out], check=True)
        dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout or 0)
        if dur < .03:
            os.remove(out); seen.discard(name); continue
        rows.append((name, cat, f'{dur:.2f}', 'ambiente' if a else 'puntual', folder.split('/')[0].split('_')[0] + '/' + '/'.join(folder.split('/')[1:]) + '/' + f))

with open(os.path.join(DST, 'indice.tsv'), 'w') as fh:
    fh.write('nombre\tcategoria\tsegundos\ttipo\torigen\n')
    for r in sorted(rows, key=lambda r: (r[1], r[0])): fh.write('\t'.join(r) + '\n')
print(len(rows), 'sonidos')
