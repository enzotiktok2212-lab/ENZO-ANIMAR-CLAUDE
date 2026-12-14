"""Save each fully rendered shot as a near-lossless MP4 in backup/ and push it, so a restarted
container loses nothing.  python3 backup.py [--restore]  (restore: turn backups back into frames)"""
import os, re, subprocess, sys, glob
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, 'blender'))
FR = os.path.join(HERE, 'frames'); BK = os.path.join(HERE, 'backup')
os.makedirs(FR, exist_ok=True); os.makedirs(BK, exist_ok=True)
src = open(os.path.join(HERE, 'blender', 'shots.py')).read()
shots = [(m[0], float(m[1]), float(m[2])) for m in re.findall(r"\('(\d\d_\w+)',\s*([\d.]+),\s*([\d.]+),", src)]
F = lambda t: int(round(t * 24)) + 1
if '--restore' in sys.argv:
    for sid, t0, t1 in shots:
        p = f'{BK}/{sid}.mp4'
        if os.path.exists(p):
            fa = F(t0)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', p, '-start_number', str(fa), f'{FR}/f_%04d.png'], check=True)
            print('restored', sid)
    sys.exit()
new = []
for sid, t0, t1 in shots:
    fa, fb = F(t0), F(t1) - 1
    p = f'{BK}/{sid}.mp4'
    if os.path.exists(p):
        continue
    if all(os.path.exists(f'{FR}/f_{f:04d}.png') and os.path.getsize(f'{FR}/f_{f:04d}.png') > 0 for f in range(fa, fb + 1)):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '24', '-start_number', str(fa), '-i', f'{FR}/f_%04d.png',
                        '-frames:v', str(fb - fa + 1), '-c:v', 'libx264', '-crf', '10', '-preset', 'slow', '-pix_fmt', 'yuv444p', p], check=True)
        new.append(sid)
if new:
    root = os.path.abspath(os.path.join(HERE, '..', '..'))
    subprocess.run(['git', '-C', root, 'add', 'pieces/stange/backup'], check=True)
    subprocess.run(['git', '-C', root, 'commit', '-qm', f'Stange: rendered shots {", ".join(new)}\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017B1yBpePFznJXVrcEgonJo'], check=True)
    for i in range(4):
        if subprocess.run(['git', '-C', root, 'push', '-q', 'origin', 'claude/stoic-brahmagupta-fwmhhm']).returncode == 0:
            break
    print('backed up', new)
else:
    print('nothing new')
