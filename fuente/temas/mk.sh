#!/bin/bash
# construye y prueba un tema: ./mk.sh tema9
cd "$(dirname "$0")"; S=${S:-/tmp/pruebas}; mkdir -p $S
./build.sh $1 $(pwd)/../../$1 | tail -1; rm -rf build ../../$1.zip $S/$1
timeout 590 python prueba.py $1 $(cd ../../$1 && pwd) $S 2>&1 | tail -30
python -I $S/hoja.py $S/$1 $S/$1.png
