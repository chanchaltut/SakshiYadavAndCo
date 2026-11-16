"""Generates the favicons / app icons in public/ from a raster of the official CA India logo
(public/ca-india-logo.svg, rendered by scripts/build-brand-assets.sh).

The logo is only ever scaled as a whole and centred on white — never recoloured, cropped,
rotated or stretched — in line with the Institute's logo guidelines.
Usage: python3 scripts/brand-assets/make_icons.py <logo.png>
"""
import sys
from PIL import Image, ImageDraw

PUB = 'public'


def tile(mark, size, inner=0.86, radius=0.22, border=True, rounded=True):
    """Logo centred on a white (rounded) square; `inner` is the logo's width as a share of the square."""
    S = size * 4
    t = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(t)
    if rounded:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * radius), fill=(255, 255, 255, 255),
                            outline=(214, 224, 233, 255) if border else None,
                            width=max(4, S // 128) if border else 0)
    else:
        d.rectangle([0, 0, S - 1, S - 1], fill=(255, 255, 255, 255))
    w = int(S * inner)
    h = round(w * mark.height / mark.width)
    t.alpha_composite(mark.resize((w, h), Image.LANCZOS), ((S - w) // 2, (S - h) // 2))
    return t.resize((size, size), Image.LANCZOS)


if __name__ == '__main__':
    src = Image.open(sys.argv[1]).convert('RGB')
    # white → transparent so the square's rounded corners and border stay clean behind the logo
    mark = src.convert('RGBA')
    mark.putalpha(Image.eval(src.convert('L'), lambda v: 0 if v > 250 else 255))

    big = tile(mark, 512)
    for name in ('favicon-512.png', 'favicon.png', 'logo.png'):
        big.save(f'{PUB}/{name}', optimize=True)
    tile(mark, 192).save(f'{PUB}/favicon-192.png', optimize=True)
    tile(mark, 48, inner=0.9).save(f'{PUB}/favicon-48.png', optimize=True)
    tile(mark, 32, inner=0.96, border=False).save(f'{PUB}/favicon-32.png', optimize=True)
    tile(mark, 16, inner=1.0, border=False).save(f'{PUB}/favicon-16.png', optimize=True)
    # iOS rounds touch icons itself and ignores transparency
    tile(mark, 180, inner=0.84, border=False, rounded=False).convert('RGB').save(f'{PUB}/apple-touch-icon.png', optimize=True)
    # Maskable: full-bleed white with the logo inside the 80% safe zone
    tile(mark, 512, inner=0.66, border=False, rounded=False).convert('RGB').save(f'{PUB}/maskable-512.png', optimize=True)
    tile(mark, 256, inner=0.96, border=False).save(f'{PUB}/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    print('icons written to public/')
