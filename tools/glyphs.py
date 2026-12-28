"""Bakes the Chinese sign lettering into 1-bit pixel data. Font: Fusion Pixel 12px (SIL OFL 1.1)."""
import json, sys
from PIL import Image, ImageDraw, ImageFont
font = ImageFont.truetype(sys.argv[1], 12)
chars = sorted(set('香港旺角地鐵茶餐廳麻雀館大押燒味涼藥房金行冰室酒樓海山頂維多利亞出口魚蛋撻奶渡輪電車粥麵士多押當' ))
out = {}
for c in chars:
    im = Image.new('1', (12, 13)); ImageDraw.Draw(im).text((0, 0), c, font=font, fill=1)
    b = im.getbbox(); assert b, c
    rows = [sum(1 << x for x in range(12) if im.getpixel((x, y))) for y in range(13)]
    while rows and rows[0] == 0: rows.pop(0)
    out[c] = (rows + [0] * 12)[:12]
json.dump(out, open('src/art/glyphs.json', 'w'), ensure_ascii=False, separators=(',', ':'))
for y in range(12): print(''.join('#' if out['港'][y] >> x & 1 else '.' for x in range(12)))
