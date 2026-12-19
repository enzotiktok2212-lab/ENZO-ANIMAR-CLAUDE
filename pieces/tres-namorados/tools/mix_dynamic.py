#!/usr/bin/env python3
"""Final audio with the voice in front and the sfx following the voice's dynamics.

- voice a little louder overall, sfx a little lower overall;
- per phrase (words.json groups), the voice level is measured: the quieter the phrase
  (whispered / soft delivery) the more the voice is lifted and the more sfx + music are pulled down;
- music and sfx ducked under the voice while it speaks; then two-pass loudnorm to -14 LUFS.

usage (from the piece dir, after export.mjs wrote renders/stem-*.wav):
  python3 tools/mix_dynamic.py [voice_dB=+2] [music_dB=-8] [sfx_dB=-10]
"""
import json, subprocess, sys
import numpy as np

SR = 48000
VOICE_DB = float(sys.argv[1]) if len(sys.argv) > 1 else 2.0
MUSIC_DB = float(sys.argv[2]) if len(sys.argv) > 2 else -10.0
SFX_DB = float(sys.argv[3]) if len(sys.argv) > 3 else 4.0
DUR = 106.4


def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    a = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).astype(np.float64)
    n = int(DUR * SR)
    return np.pad(a, ((0, max(0, n - len(a))), (0, 0)))[:n]


def db(x): return 20 * np.log10(np.maximum(x, 1e-9))


def smooth(curve, sec):
    """moving average (ramps between gain steps, no clicks)"""
    k = max(1, int(sec * SR))
    c = np.cumsum(np.concatenate([[curve[0]] * k, curve, [curve[-1]] * k]))
    return ((c[2 * k:] - c[:-2 * k]) / (2 * k))[:len(curve)]


voice, music, sfx = load('voice/voice.wav'), load('renders/stem-music.wav'), load('renders/stem-sfx.wav')
words = json.load(open('voice/words.json'))
mono = voice.mean(axis=1)

# phrases = word groups; level = RMS over the words' spans
groups = {}
for w in words: groups.setdefault(w['g'], []).append(w)
phr = []
for g, ws in groups.items():
    t0, t1 = ws[0]['t0'], ws[-1]['t1']
    seg = np.concatenate([mono[int(w['t0'] * SR):int(w['t1'] * SR)] for w in ws])
    phr.append((t0, t1, db(np.sqrt(np.mean(seg ** 2))), ' '.join(w['w'] for w in ws)))
ref = np.median([p[2] for p in phr])

n = len(mono)
vg = np.zeros(n); fxg = np.zeros(n)     # extra dB per sample
print(f'reference phrase level {ref:.1f} dBFS')
for i, (t0, t1, lv, txt) in enumerate(phr):
    deficit = max(0.0, ref - lv - 1.0)            # dB quieter than a normal phrase (1 dB tolerance)
    boost = min(deficit * 0.6, 6.0)               # lift the soft voice
    cut = min(deficit * 1.2, 12.0)                # pull the sfx/music down further
    # hold the setting until the next phrase starts (covers the gap after a whisper)
    a = int(max(0, t0 - 0.15) * SR); b = int(((phr[i + 1][0] if i + 1 < len(phr) else t1 + 0.4)) * SR)
    vg[a:b] = boost; fxg[a:b] = -cut
    if deficit > 0: print(f'  {t0:6.2f}-{t1:6.2f}  {lv:6.1f} dB  voice +{boost:.1f}  sfx -{cut:.1f}  "{txt[:50]}"')

vg, fxg = smooth(vg, 0.12), smooth(fxg, 0.12)

# music ducking under the voice (envelope follower, ~-3.5 dB while speaking)
env = smooth(np.abs(mono), 0.05)
speaking = smooth((env > 10 ** (-40 / 20)).astype(float), 0.25)
duck = -3.5 * speaking

g = lambda x: 10 ** (x / 20)
# v2 (the sfx were judged inaudible): the sfx barely step back under the voice, and the MUSIC dips under every sfx
# (sidechain from the sfx envelope, up to -6 dB) so each sound pops out of the bed
sfx_env = smooth(np.abs(sfx.mean(axis=1)) * g(SFX_DB), 0.04)
sfx_on = np.clip((db(sfx_env) + 42) / 18, 0, 1)              # 0 below -42 dBFS, 1 above -24 dBFS
sc_duck = -6.0 * smooth(sfx_on, 0.08)
out = (voice * g(VOICE_DB + vg)[:, None]
       + music * g(MUSIC_DB + fxg * 0.7 + duck + sc_duck)[:, None]
       + sfx * g(SFX_DB + fxg * 0.5 + duck * 0.25)[:, None])

tmp = 'renders/mix-pre.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', tmp],
               input=out.astype(np.float32).tobytes(), check=True)
# two-pass loudnorm (linear: keeps the balance above instead of re-compressing it)
m = subprocess.run(['ffmpeg', '-hide_banner', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json', '-f', 'null', '-'],
                   capture_output=True, text=True).stderr
j = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
af = (f"loudnorm=I=-14:TP=-1.0:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:"
      f"measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', af, '-ar', str(SR), 'renders/mix.wav'], check=True)
print(f'wrote renders/mix.wav (voice {VOICE_DB:+} dB, music {MUSIC_DB} dB, sfx {SFX_DB} dB, dynamic whisper ducking)')
