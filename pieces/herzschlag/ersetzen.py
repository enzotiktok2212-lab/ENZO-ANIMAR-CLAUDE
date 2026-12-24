# Mete en renders/partes los fotogramas corregidos [A, B) de renders/neu (los hace ./nach.sh A B): corta sin pérdida el trozo que los contiene y pone el nuevo en medio; el original se guarda en renders/partes-antes.
# uso: python3 ersetzen.py A B     (cuando ya están todos los trozos: recoger.sh terminado)
import sys, glob, subprocess, os, shutil
os.chdir(os.path.dirname(os.path.abspath(__file__))); A, B = int(sys.argv[1]), int(sys.argv[2]); os.makedirs('renders/partes-antes', exist_ok=True)
N = [f'renders/neu/f{f:05d}.jpg' for f in range(A, B)]; falta = [p for p in N if not os.path.exists(p)]
if falta: sys.exit(f'faltan {len(falta)} fotogramas nuevos, p. ej. {falta[0]}')
anz = lambda p: int(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout.strip().strip(',') or 0)
CO = '-color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709'.split()
def corta(q, a, b, o): subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', q, '-vf', f'trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS', '-c:v', 'libx264', '-qp', '0', '-preset', 'fast', '-pix_fmt', 'yuv420p', *CO, o], check=True); assert anz(o) == b - a, o
for p in sorted(glob.glob('renders/partes/p*.mp4')):
    s = int(os.path.basename(p)[1:-4]); n = anz(p); e = s + n
    if e <= A or s >= B: continue
    q = f'renders/partes-antes/{os.path.basename(p)[:-4]}-{n}.mp4'; shutil.move(p, q)
    if s < A: corta(q, 0, A - s, f'renders/partes/p{s:05d}.mp4')
    if e > B: corta(q, B - s, n, f'renders/partes/p{B:05d}.mp4')
for p in N: shutil.copy(p, 'renders/frames/')
subprocess.run(['./trozos.sh', str(A), str(B)], check=True); print('cambiados', A, B)
