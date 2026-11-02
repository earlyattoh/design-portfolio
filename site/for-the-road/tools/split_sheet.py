"""Split a ChatGPT sheet of separate objects into one transparent PNG per object.

usage: split_sheet.py SHEET.png OUT_DIR name1 name2 name3 name4 [--bg white|dark]

Objects are numbered in reading order (top row left to right, then bottom row).
If the sheet already has a transparent background (corner alpha near 0) the alpha
channel is used as is. Otherwise a flood fill from the border removes a white
(--bg white, default) or dark (--bg dark) background.
Needs pillow, numpy, scipy.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi

args = [a for a in sys.argv[1:] if not a.startswith("--")]
bgmode = "dark" if "--bg" in sys.argv and sys.argv[sys.argv.index("--bg") + 1] == "dark" else "white"
if "--bg" in sys.argv:
    args.remove(sys.argv[sys.argv.index("--bg") + 1])
sheet, out, names = args[0], args[1], args[2:]

im = Image.open(sheet).convert("RGBA")
a = np.asarray(im)
corner = a[:6, :6, 3].mean() + a[-6:, -6:, 3].mean()
if corner < 20:  # real transparency
    alpha = a[:, :, 3].astype(np.float32) / 255
    fg = alpha > 0.5
    print("transparent sheet, using its alpha")
else:
    rgb = a[:, :, :3].astype(np.int16)
    cand = (rgb.max(2) < 70) if bgmode == "dark" else (rgb.min(2) > 236)
    lab, _ = ndi.label(cand)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(border))
    fg = ndi.binary_opening(~bg, iterations=1)
    m = ndi.binary_erosion(fg, iterations=1)
    al = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.9))).astype(np.float32) / 255
    alpha = np.clip((al - 0.5) * 2.2 + 0.5, 0, 1)
    print("opaque sheet, flood-filled", bgmode)

lab, n = ndi.label(ndi.binary_dilation(fg, iterations=3))
sizes = ndi.sum(fg, lab, range(1, n + 1))
objs = []
for k, s in enumerate(sizes, 1):
    if s < 8000:
        continue
    sl = ndi.find_objects((lab == k).astype(int))[0]
    objs.append(((sl[0].start + sl[0].stop) / 2, (sl[1].start + sl[1].stop) / 2, k, sl))
objs.sort(key=lambda o: (o[0] > im.height / 2, o[1]))
print(len(objs), "objects found,", len(names), "names given")
rgb8 = a[:, :, :3]
for (cy, cx, k, sl), name in zip(objs, names):
    keep = ndi.binary_dilation(lab == k, iterations=2)
    al8 = (alpha * keep * 255).astype(np.uint8)
    p = 6
    y0, y1 = max(sl[0].start - p, 0), min(sl[0].stop + p, im.height)
    x0, x1 = max(sl[1].start - p, 0), min(sl[1].stop + p, im.width)
    o = Image.fromarray(np.dstack([rgb8, al8])[y0:y1, x0:x1], "RGBA")
    o.save(f"{out}/{name}.png", optimize=True)
    print(name, o.size)
