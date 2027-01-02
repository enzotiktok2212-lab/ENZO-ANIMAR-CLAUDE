#!/bin/bash
# Varias correcciones seguidas, después de la que esté en marcha (PID opcional en ESPERA). uso: ESPERA=pid ./nachs.sh A-B C-D …
cd "$(dirname "$0")"; while [ -n "$ESPERA" ] && kill -0 $ESPERA 2>/dev/null; do sleep 2; done
for r in "$@"; do ./nach.sh ${r%-*} ${r#*-}; done
