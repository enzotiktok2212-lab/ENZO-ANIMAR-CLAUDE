"""Frames + voice + music + sound effects + word captions -> out/in_diesem_dorf.mp4 (1080x1920).
python3 assemble.py [--draft]   (draft: any missing frame is filled by the nearest rendered one)"""
import json, os, re, subprocess, sys, glob, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, 'blender'))
FPS = 24
TPL = os.path.join(HERE, '..', '..', 'plugins', 'roblox-shorts', 'skills', 'roblox-shorts', 'template')
SFX = os.path.join(TPL, 'audio', 'sfx-kit')
MUSIC = os.path.join(TPL, 'audio', 'bg.mp3')
FONTS = os.path.join(TPL, 'fonts')
FR = os.path.join(HERE, 'frames')
OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
T = json.load(open(os.path.join(HERE, 'timing.json')))

# the shot list gives the last frame
src = open(os.path.join(HERE, 'blender', 'shots.py')).read()
ends = [float(m) for m in re.findall(r"\('\d\d_\w+',\s*[\d.]+,\s*([\d.]+),", src)]
last = int(round(max(ends) * FPS))
if '--test' in sys.argv:
    last = 8 * FPS
dur = last / FPS

# ---- frames: make a contiguous sequence (draft fills gaps) ----
seq = os.path.join(OUT, 'seq'); shutil.rmtree(seq, ignore_errors=True); os.makedirs(seq)
have = sorted(int(os.path.basename(p)[2:6]) for p in glob.glob(f'{FR}/f_*.png') if os.path.getsize(p) > 0)
if not have:
    sys.exit('no frames yet')
missing = 0
import bisect
for f in range(1, last + 1):
    p = f'{FR}/f_{f:04d}.png'
    if not (os.path.exists(p) and os.path.getsize(p) > 0):
        missing += 1
        if '--draft' not in sys.argv:
            continue
        i = bisect.bisect_left(have, f); i = min(i, len(have) - 1)
        p = f'{FR}/f_{have[i]:04d}.png'
    os.symlink(p, f'{seq}/s_{f:04d}.png')
if missing and '--draft' not in sys.argv:
    sys.exit(f'{missing} frames missing; use --draft for a preview')

# ---- captions (ASS, one word at a time, pop-in) ----
def ts(t):
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f'{h}:{m:02d}:{s:05.2f}'
ass = ['[Script Info]', 'ScriptType: v4.00+', 'PlayResX: 1080', 'PlayResY: 1920', 'WrapStyle: 2', '',
       '[V4+ Styles]',
       'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
       'Style: W,Montserrat,150,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,10,5,5,40,40,0,1',
       'Style: R,Montserrat,190,&H0040D8FF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,12,6,5,40,40,0,1', '',
       '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
W = T['words']
for i, w in enumerate(W):
    word = re.sub(r'[.,:;!?„“"»«]', '', w['w'])
    if not word:
        continue
    t0 = w['t0']; t1 = W[i + 1]['t0'] if i + 1 < len(W) and W[i + 1]['t0'] - w['t1'] < 0.6 else w['t1'] + 0.25
    style = 'R' if word.lower() in ('ruck', 'keks', 'zahnabdrücke', 'locker') else 'W'
    ass.append(f'Dialogue: 0,{ts(t0)},{ts(t1)},{style},,0,0,0,,{{\\pos(540,1150)\\fscx70\\fscy70\\t(0,90,\\fscx108\\fscy108)\\t(90,150,\\fscx100\\fscy100)}}{word}')
open(os.path.join(OUT, 'captions.ass'), 'w').write('\n'.join(ass) + '\n')

# ---- sound effects ----
sfx = []
for w in W:
    if w['w'].lower().startswith('ruck'):
        sfx.append(('hit.wav', w['t0'] - 0.03, -6))
for t, f, g in [(2.0, 'whoosh-1.wav', -10), (87.95, 'whoosh-2.wav', -8), (97.0, 'whoosh-3.wav', -10), (115.4, 'whoosh-1.wav', -8),
                (118.0, 'whoosh-2.wav', -8), (121.3, 'drop.wav', -8), (110.35, 'snap.wav', -4), (151.65, 'ting.wav', -10),
                (44.45, 'pop.wav', -10), (9.6, 'click.wav', -10), (36.6, 'ting.wav', -16), (105.7, 'whoosh-3.wav', -12)]:
    sfx.append((f, t, g))

# ---- mix: voice, music bed (ducked under the voice, quiet in the tense middle), sfx ----
inputs = ['-i', os.path.join(HERE, 'audio', 'voice.mp3'), '-stream_loop', '-1', '-i', MUSIC]
fc = []
for k, (f, t, g) in enumerate(sfx):
    inputs += ['-i', os.path.join(SFX, f)]
    fc.append(f'[{k + 3}:a]adelay={int(t * 1000)}|{int(t * 1000)},volume={g}dB,aformat=channel_layouts=stereo[s{k}]')
# music: -20 dB, dips to -30 dB for the night of the fall (64-121 s), back up for the ending, fade out
mv = "volume='if(between(t,64,121),0.03,0.1)':eval=frame"
fc.append(f'[2:a]atrim=0:{dur:.2f},{mv},afade=t=in:d=1.5,afade=t=out:st={dur - 2.5:.2f}:d=2.5,aformat=channel_layouts=stereo[m]')
fc.append('[1:a]aformat=channel_layouts=stereo,volume=1.6[v]')
mix = '[v][m]' + ''.join(f'[s{k}]' for k in range(len(sfx)))
fc.append(f'{mix}amix=inputs={len(sfx) + 2}:normalize=0:duration=longest,atrim=0:{dur:.2f},alimiter=limit=0.93[a]')
fontsdir = FONTS.replace(':', '\\:')
vf = (f'scale=1080:1920:flags=lanczos,unsharp=5:5:0.6:5:5:0.0,'
      f"subtitles='{os.path.join(OUT, 'captions.ass')}':fontsdir='{fontsdir}',format=yuv420p")
name = 'test.mp4' if '--test' in sys.argv else ('in_diesem_dorf_draft.mp4' if '--draft' in sys.argv else 'in_diesem_dorf.mp4')
cmd = ['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-start_number', '1', '-i', f'{seq}/s_%04d.png'] + inputs + [
    '-filter_complex', ';'.join(fc), '-map', '0:v', '-map', '[a]', '-vf', vf,
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-profile:v', 'high', '-c:a', 'aac', '-b:a', '192k', '-shortest',
    '-movflags', '+faststart', os.path.join(OUT, name)]
# -vf cannot be combined with -filter_complex for the same output: fold the video chain into the graph
vi = cmd.index('-vf'); cmd.pop(vi); cmd.pop(vi)
cmd[cmd.index('-filter_complex') + 1] = f'[0:v]{vf}[vo];' + ';'.join(fc)
cmd[cmd.index('0:v')] = '[vo]'
subprocess.run(cmd, check=True)
print('wrote', os.path.join(OUT, name), f'{dur:.1f}s', f'missing frames: {missing}')
