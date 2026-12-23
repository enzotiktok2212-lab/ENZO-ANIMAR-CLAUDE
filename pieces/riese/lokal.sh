#!/bin/bash
# parte local del render repartido (0–360); el resto (360–4212) lo hacen 9 sesiones hijas de 428 fotogramas
cd "$(dirname "$0")"; ./rango.sh 0 360 3
