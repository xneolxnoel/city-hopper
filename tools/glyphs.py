"""Bakes sign lettering into 1-bit pixel data. Font: Fusion Pixel 12px (SIL OFL 1.1).
Usage: glyphs.py <zh_hk font> <ja font> <zh_hans font>. Shared characters keep their Hong Kong form."""
import json, sys
from PIL import Image, ImageDraw, ImageFont
HK = '香港旺角地鐵茶餐廳麻雀館大押燒味涼藥房金行冰室酒樓海山頂維多利亞出口魚蛋撻奶渡輪電車粥麵士多押當站MongKkExit婆的明信片'
JA = '東京浅草渋谷下鉄銀座線タワー福寿司焼鳥薬局喫書店居屋天丼団子煎餅甘ラメンカオケ雷門湯'
out = {}
BJ = '北京胡同故宫长城地铁鼓楼大街前门出口福太和号线'
NY = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&'
for path, text in ((sys.argv[1], HK), (sys.argv[2], JA), (sys.argv[1], NY), (sys.argv[3], BJ)):
    font = ImageFont.truetype(path, 12)
    for c in sorted(set(text)):
        if c in out: continue
        im = Image.new('1', (12, 13)); ImageDraw.Draw(im).text((0, 0), c, font=font, fill=1)
        assert im.getbbox(), c
        rows = [sum(1 << x for x in range(12) if im.getpixel((x, y))) for y in range(13)]
        # Kana sit where the font puts them; only full-height characters are pulled up.
        if ord(c) > 0x3100:
            while rows and rows[0] == 0: rows.pop(0)
        out[c] = (rows + [0] * 12)[:12]
json.dump(out, open('src/art/glyphs.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(out))
