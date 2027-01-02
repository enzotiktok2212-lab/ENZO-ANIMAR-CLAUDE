#!/bin/bash
# vuelve a renderizar solo los tramos dados y rehace los trozos MP4 que los contienen: ./nachdreh.sh "2024-2168 2393-2464"
cd "$(dirname "$0")"; mkdir -p renders/frames-viejos
for r in $1; do for f in $(seq ${r%-*} $((${r#*-} - 1))); do F=f$(printf %05d $f).jpg; [ -f renders/frames-viejos/$F ] || mv renders/frames/$F renders/frames-viejos/$F; done; done
for r in $1; do ./rango.sh ${r%-*} ${r#*-} 4; done
python3 - "$1" <<'P'
import glob,re,subprocess,sys,os,math
R=[tuple(map(int,r.split('-'))) for r in sys.argv[1].split()]
for p in sorted(glob.glob('renders/partes/p*.mp4')):
    a=int(re.search(r'p(\d+)',p)[1]); n=int(subprocess.run(['ffprobe','-v','error','-count_packets','-select_streams','v','-show_entries','stream=nb_read_packets','-of','csv=p=0',p],capture_output=True,text=True).stdout.strip().strip(','))
    if any(a<y and x<a+n for x,y in R): os.remove(p); subprocess.run(['./trozos.sh',str(a),str(a+n)],check=True); print('rehecho',p,a,a+n)
P
