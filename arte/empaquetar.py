"""Pasa los dibujos de /tmp/capas a www/img en webp y junta las medidas en www/medidas.js."""
import json, os, glob
from PIL import Image
aqui = os.path.dirname(os.path.abspath(__file__)); www = os.path.join(aqui, '..', 'www')
todo = {}
for esc in sorted(os.listdir('/tmp/capas')):
    base = f'/tmp/capas/{esc}'
    todo[esc] = json.load(open(base + '/medidas.json'))
    for f in glob.glob(base + '/**/*.png', recursive=True):
        n = os.path.relpath(f, base)[:-4]; o = os.path.join(www, 'img', esc, n + '.webp'); os.makedirs(os.path.dirname(o), exist_ok=True)
        im = Image.open(f); im = im.convert('RGB') if im.getextrema()[-1][0] == 255 else im
        im.save(o, quality=86, method=6, alpha_quality=95)
open(os.path.join(www, 'medidas.js'), 'w').write('/* Lo escribe arte/empaquetar.py */\nwindow.MEDIDAS=' + json.dumps(todo, separators=(',', ':')) + ';\n')
