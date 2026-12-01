import sys
from PIL import Image
src, out, pad = sys.argv[1], sys.argv[2], float(sys.argv[3])
im = Image.open(src).convert("RGBA")
bb = im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
im = im.crop(bb)
w, h = im.size
side = int(max(w, h) * (1 + 2 * pad))
canvas = Image.new("RGBA", (side, side), (255, 255, 255, 255))
canvas.alpha_composite(im, ((side - w) // 2, (side - h) // 2))
canvas = canvas.convert("RGB")
for size, name in [(512, "icon-512.png"), (180, "apple-180.png"), (64, "icon-64.png"), (32, "icon-32.png"), (16, "icon-16.png")]:
    canvas.resize((size, size), Image.LANCZOS).save(f"{out}-{name}", optimize=True)
