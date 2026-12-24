#!/bin/bash
# uso: ./build.sh tema6 [carpeta_salida]
set -e
D=$(cd "$(dirname "$0")" && pwd); n=$1; O=${2:-$D/salida/$n}
SK=${SK:-/root/.claude/skills/synced/359f0657-264f-4f88-83dc-6add06369849_cda35646-4ddd-4feb-aaf2-ce9d6c2396c7/app-siurot/app}
mkdir -p $D/build/$n; cp $D/heroe.svg $D/build/$n/
cat $D/cab.js $D/$n.js $D/motor.js > $D/build/$n/app.js
cp $D/app.css $D/build/$n/app.css
case $n in tema6) echo '.escena{--tono:25deg}';; tema7) echo '.escena{--tono:170deg}';; tema8) echo '.escena{--tono:80deg}';; esac >> $D/build/$n/app.css
python $SK/montar.py $D/build/$n $O
