import sys, glob, os
from PIL import Image
src="/Users/infotech/Claude/Projects/Design Portfolio/site/for-the-road/textures"
out="/tmp/ftr-webp"; os.makedirs(out, exist_ok=True)
only=set(sys.argv[1:])
for f in sorted(glob.glob(src+"/items/*.png")):
    n=os.path.basename(f)[:-4]
    if "naira" in n or (only and n not in only): continue
    im=Image.open(f); im.thumbnail((640,640), Image.LANCZOS)
    im.save(f"{out}/{n}.webp","WEBP",quality=80,method=6)
if not only or "canvas" in only:
    im=Image.open(src+"/canvas.jpg").convert("RGB"); im.thumbnail((1024,1024), Image.LANCZOS)
    im.save(f"{out}/canvas.webp","WEBP",quality=72,method=6)
tot=sum(os.path.getsize(p) for p in glob.glob(out+"/*.webp")); print(len(glob.glob(out+"/*.webp")),"files",tot//1024,"KB")
