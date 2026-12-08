"""Generates the favicons / app icons in public/ from the AIO Tax Solutions mark (public/aio-mark.svg).

The mark is drawn straight from the SVG's polygon path (supersampled, so edges are clean at every size)
in logo navy on a white tile — the same treatment as the firm's own profile logo.
Usage: python3 scripts/brand-assets/make_icons.py
"""
import re
from PIL import Image, ImageDraw

PUB = 'public'
NAVY = (0, 60, 112, 255)
SVG = open(f'{PUB}/aio-mark.svg', encoding='utf-8').read()
VB_W, VB_H = map(float, re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', SVG).groups())
POLYS = []
for sub in re.findall(r'M([^Z]+)Z', re.search(r' d="([^"]+)"', SVG).group(1)):
    n = list(map(float, sub.split()))
    POLYS.append(list(zip(n[0::2], n[1::2])))


def mark(height):
    """The mark at the given pixel height, navy on transparent."""
    k = height / VB_H
    im = Image.new('RGBA', (round(VB_W * k), height), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for p in POLYS:  # sub-paths don't overlap, so plain fills reproduce the evenodd artwork
        d.polygon([(x * k, y * k) for x, y in p], fill=NAVY)
    return im


def tile(size, inner=0.66, radius=0.22, border=True, rounded=True):
    """Mark centred on a white (rounded) square; `inner` is the mark's height as a share of the square."""
    S = size * 4
    t = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(t)
    if rounded:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * radius), fill=(255, 255, 255, 255),
                            outline=(214, 224, 233, 255) if border else None,
                            width=max(4, S // 128) if border else 0)
    else:
        d.rectangle([0, 0, S - 1, S - 1], fill=(255, 255, 255, 255))
    m = mark(int(S * inner))
    t.alpha_composite(m, ((S - m.width) // 2, (S - m.height) // 2))
    return t.resize((size, size), Image.LANCZOS)


if __name__ == '__main__':
    big = tile(512)
    for name in ('favicon-512.png', 'favicon.png'):
        big.save(f'{PUB}/{name}', optimize=True)
    tile(192).save(f'{PUB}/favicon-192.png', optimize=True)
    tile(48, inner=0.76).save(f'{PUB}/favicon-48.png', optimize=True)
    tile(32, inner=0.84, border=False).save(f'{PUB}/favicon-32.png', optimize=True)
    tile(16, inner=0.9, border=False).save(f'{PUB}/favicon-16.png', optimize=True)
    # iOS rounds touch icons itself and ignores transparency
    tile(180, inner=0.64, border=False, rounded=False).convert('RGB').save(f'{PUB}/apple-touch-icon.png', optimize=True)
    # Maskable: full-bleed white with the mark inside the 80% safe zone
    tile(512, inner=0.5, border=False, rounded=False).convert('RGB').save(f'{PUB}/maskable-512.png', optimize=True)
    tile(256, inner=0.86, border=False).save(f'{PUB}/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    print('icons written to public/')
