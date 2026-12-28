# Mete en renders/partes los fotogramas corregidos [A, B): corta sin pérdida el trozo que los contiene y pone el nuevo en medio; el original se guarda en renders/partes-antes.
# Los nuevos salen de renders/korr/pAAAAA.mp4 (hecho por una sesión hija con ./korr.sh) o, si no está, de renders/neu/fNNNNN.jpg (hechos aquí con ./nach.sh A B).
# uso: python3 ersetzen.py A B     (cuando ya están todos los trozos: recoger.sh terminado)
import sys, glob, subprocess, os, shutil
os.chdir(os.path.dirname(os.path.abspath(__file__))); A, B = int(sys.argv[1]), int(sys.argv[2]); os.makedirs('renders/partes-antes', exist_ok=True)
anz = lambda p: int(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout.strip().strip(',') or 0)
K = f'renders/korr/p{A:05d}.mp4'; N = [f'renders/neu/f{f:05d}.jpg' for f in range(A, B)]; fertig = os.path.exists(K)
if fertig and anz(K) != B - A: sys.exit(f'{K} tiene {anz(K)} fotogramas, no {B - A}')
if not fertig and any(not os.path.exists(p) for p in N): sys.exit(f'faltan fotogramas nuevos de {A}-{B}')
CO = '-color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709'.split()
def corta(q, a, b, o): subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', q, '-vf', f'trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS', '-c:v', 'libx264', '-qp', '0', '-preset', 'fast', '-pix_fmt', 'yuv420p', *CO, o], check=True); assert anz(o) == b - a, o
for p in sorted(glob.glob('renders/partes/p*.mp4')):
    s = int(os.path.basename(p)[1:-4]); n = anz(p); e = s + n
    if e <= A or s >= B: continue
    q = f'renders/partes-antes/{os.path.basename(p)[:-4]}-{n}.mp4'; shutil.move(p, q)
    if s < A: corta(q, 0, A - s, f'renders/partes/p{s:05d}.mp4')
    if e > B: corta(q, B - s, n, f'renders/partes/p{B:05d}.mp4')
if fertig: shutil.copy(K, f'renders/partes/p{A:05d}.mp4'); subprocess.run(['./juntar.sh', f'renders/partes/p{A:05d}.mp4'], check=True)
else:
    for p in N: shutil.copy(p, 'renders/frames/')
    subprocess.run(['./trozos.sh', str(A), str(B)], check=True)
print('cambiados', A, B)
