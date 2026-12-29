#!/bin/bash
# ./tt.sh dir planos fracs [sin] : prueba con src/t/*.js («sin» = sin mundo)
cd "$(dirname "$0")"; python3 armar.py test $4; [ "$4" = leer ] && python3 - <<'P'
s=open('src/index_t.js').read(); i=s.index("// ---------- ayudas y atrezo (0) ----------"); j=s.index("//@@TEST"); s=s[:i]+"const Q3=0,B3=0;\n"+s[j:]; open('src/index_t.js','w').write(s)
P
node --check src/index_t.js; rm -rf $1; SEITE=index_t PK=.5 timeout ${T:-250} node sicht.mjs $1 "$2" "${3:-.5}" 0/1 ${SS:-1} 2>&1 | grep -v "sin muss" | cut -c1-400; ls $1
