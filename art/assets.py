"""Genera src/assets.js a partir de assets/*.webp (personajes, animales y objetos que van dentro de game.js)."""
import glob, os
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
names = sorted(os.path.basename(f)[:-5] for f in glob.glob(os.path.join(root, 'assets', '*.webp')))
out = ['/* generado por art/assets.py: dibujos que van dentro de game.js */']
out += [f"import f{i} from '../assets/{n}.webp';" for i, n in enumerate(names)]
out.append('export const DATA = {' + ', '.join(f"'{n}': f{i}" for i, n in enumerate(names)) + '};')
open(os.path.join(root, 'src', 'assets.js'), 'w').write('\n'.join(out) + '\n')
