# Comprueba que los trozos de renders/partes son consecutivos y suman T fotogramas; con un segundo argumento, escribe la lista en orden. uso: python3 partes.py T [lista.txt]
import sys, glob, subprocess, os
T = int(sys.argv[1]); os.chdir(os.path.dirname(os.path.abspath(__file__))); L = sorted(glob.glob('renders/partes/p*.mp4')); f = 0; use = []
for p in L:
    s = int(os.path.basename(p)[1:-4]); n = int(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout.strip().strip(',') or 0)
    if s != f: print(f'hueco o solape: esperaba {f} y {p} empieza en {s}'); sys.exit(1)
    f += n; use.append(p)
if f != T: print(f'suman {f} de {T}'); sys.exit(1)
if len(sys.argv) > 2: open(sys.argv[2], 'w').write('\n'.join(use) + '\n')
print(f'{len(use)} trozos, {f} fotogramas')
