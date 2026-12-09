"""Put the video plate (media/plate.mp4) under the HTML layer of build/index.html: muted, from 0 to the end, on a black root.
Run from the project folder after make_reel.py; build.sh does this for you. Without media/plate.mp4 it does nothing."""
import os
import re
import sys

p = "build/index.html"
if not os.path.exists("media/plate.mp4"):
    print("no media/plate.mp4 yet: run plate.py, then build again")
    sys.exit(0)
s = open(p).read()
total = re.search(r'data-duration="([\d.]+)"', s).group(1)
v = (f'<video id="plate" src="media/plate.mp4" muted playsinline data-start="0" data-duration="{total}" data-track-index="0" '
     'style="position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover;z-index:0"></video>\n  ')
if 'id="plate"' not in s:
    s = s.replace('<div id="world">', v + '<div id="world" style="position:absolute;inset:0;z-index:1">', 1)
s = s.replace("#root { position: relative; width: 100%; height: 100%; overflow: hidden; background: #0d1117;",
              "#root { position: relative; width: 100%; height: 100%; overflow: hidden; background: #000;")
open(p, "w").write(s)
os.makedirs("build/media", exist_ok=True)
dst = "build/media/plate.mp4"
if os.path.lexists(dst):
    os.remove(dst)
os.link("media/plate.mp4", dst) if os.stat("media").st_dev == os.stat("build").st_dev else __import__("shutil").copy("media/plate.mp4", dst)
print("plate injected" if 'id="plate"' in s else "FAILED to inject the plate")
