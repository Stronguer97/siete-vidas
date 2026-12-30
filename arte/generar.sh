#!/bin/sh
# Regenera www/img y www/medidas.js: sh arte/generar.sh [piso] [cerca] [portada]. Hace falta Playwright con Chromium y Pillow.
cd "$(dirname "$0")" && [ -d node_modules/three ] || npm i --no-save --no-package-lock --ignore-scripts three@0.170
node generar.js "$@" && python3 empaquetar.py
