#!/usr/bin/env python3
"""Find, download and log media for a fast-cut reel. Run it from the project folder.

  media.py pixabay "<words>" [n]          Pixabay videos that are real footage (not AI-made, not low quality): id, seconds, size, tags
  media.py pixabay-sheet "<words>" <out.jpg> [n]
                                          a contact sheet of those hits (thumbnails only, nothing saved to media/); needs Pillow
  media.py pixabay-get <id> [<id> ...]    download Pixabay videos by id to media/px_<id>.mp4 (refuses AI-made clips)
  media.py pixabay-photo "<words>"        Pixabay photo search (prints id, size, url)
  media.py pexels "<words>" [video|photo] Pexels search: id, seconds, size, url
  media.py pexels-get <id> [<id> ...]     download Pexels videos by id to media/pexels_<id>.mp4
  media.py fetch-used [media/USED.tsv]    download every Pixabay id listed in a USED.tsv (an example's clips) and check its size
  media.py ia-search "<words>" [rows]     public-domain old films (Internet Archive, Prelinger collection), no key
  media.py ia-get <identifier>            download a film's mp4 to media/ia/ plus a contact sheet (1 frame / 12 s)
  media.py get <url> <outfile>            download one file

Keys: PIXABAY_API_KEY and PEXELS_API_KEY, from the environment or ~/.config/fastcut-reel/.env (see keys.py).
Every download is logged to media/LOG.tsv with its source page and licence, so the reviewer and the final
report can credit and check each item. Requests send only a generic User-Agent and the key."""
import io
import json
import os
import subprocess
import sys
import urllib.parse
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from keys import key  # noqa: E402

UA = {"User-Agent": "fastcut-reel/1.0"}
PX_LICENSE = "Pixabay Content License"


def fetch(url, headers=None, timeout=120):
    req = urllib.request.Request(url, headers={**UA, **(headers or {})})
    return urllib.request.urlopen(req, timeout=timeout).read()


def log(path, source, license_):
    os.makedirs("media", exist_ok=True)
    with open("media/LOG.tsv", "a") as f:
        f.write(f"{path}\t{source}\t{license_}\n")


def download(url, out, source, license_, headers=None):
    os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
    open(out, "wb").write(fetch(url, headers, timeout=600))
    log(out, source, license_)
    print("saved", out, os.path.getsize(out) // 1000, "KB")


# ---------- Pixabay ----------
def px_api(params, kind="video"):
    base = "https://pixabay.com/api/videos/" if kind == "video" else "https://pixabay.com/api/"
    return json.loads(fetch(base + "?" + urllib.parse.urlencode({"key": key("PIXABAY_API_KEY"), **params})))


def px_real(h):
    """Real footage only: Pixabay's own AI flag, an 'ai generated' tag, the low-quality flag, and animations all rule a clip out."""
    return not h.get("isAiGenerated") and not h.get("isLowQuality") and "ai generated" not in h.get("tags", "") and h.get("type", "film") == "film"


def px_file(h):
    v = h["videos"]
    return v["large"] if v.get("large", {}).get("url") else v["medium"]


def pixabay(words, n=60):
    d = px_api({"q": words, "per_page": int(n), "safesearch": "true"})
    hits = [h for h in d.get("hits", []) if px_real(h)]
    print(f"found {d.get('totalHits')} | real footage shown: {len(hits)} of {len(d.get('hits', []))} | licence: {PX_LICENSE}")
    for h in hits:
        f = px_file(h)
        print(h["id"], h["duration"], "s", f'{f["width"]}x{f["height"]}', "|", h["tags"][:110])


def pixabay_sheet(words, out, n=40):
    from PIL import Image, ImageDraw
    d = px_api({"q": words, "per_page": int(n), "safesearch": "true"})
    hits = [h for h in d.get("hits", []) if px_real(h)][:24]
    W, H = 320, 180
    sheet = Image.new("RGB", (W * 4, (H + 22) * max(1, (len(hits) + 3) // 4)), "black")
    dr = ImageDraw.Draw(sheet)
    for i, h in enumerate(hits):
        t = h["videos"]["tiny"].get("thumbnail") or h["videos"]["small"].get("thumbnail")
        x, y = (i % 4) * W, (i // 4) * (H + 22)
        try:
            im = Image.open(io.BytesIO(fetch(t, timeout=30))).convert("RGB")
            im.thumbnail((W, H))
            sheet.paste(im, (x + (W - im.width) // 2, y))
        except Exception as e:  # a missing thumbnail leaves a black tile
            print("no thumbnail for", h["id"], e)
        dr.text((x + 4, y + H + 4), f'{h["id"]} {h["duration"]}s {px_file(h)["width"]}px', fill="white")
    sheet.save(out, quality=85)
    print(out, len(hits), "hits")


def pixabay_get(ids, expect=None):
    expect = expect or {}
    for i in ids:
        i = str(i)
        out = f"media/px_{i}.mp4"
        hits = px_api({"id": i}).get("hits", [])
        if not hits:
            print(i, "NOT FOUND on Pixabay (removed?)")
            continue
        h = hits[0]
        if h.get("isAiGenerated") or "ai generated" in h.get("tags", ""):
            print(i, "marked or tagged AI-generated on Pixabay: skipped")
            continue
        f = px_file(h)
        size = f'{f["width"]}x{f["height"]}'
        if not os.path.exists(out):
            download(f["url"], out, h["pageURL"], f"{PX_LICENSE}; id {i}; isAiGenerated={h.get('isAiGenerated')}; user {h.get('user')}; {size}")
        warn = f"  WARNING: expected {expect[i]}; check the crops in plate_spec.py" if expect.get(i) and expect[i] != size else ""
        print(i, size, h["duration"], "s |", h["tags"][:80] + warn)


def pixabay_photo(words):
    d = px_api({"q": words, "per_page": 20, "safesearch": "true", "image_type": "photo"}, kind="image")
    print("found", d.get("totalHits"), "| licence:", PX_LICENSE)
    for h in d.get("hits", []):
        print(h["id"], f'{h["imageWidth"]}x{h["imageHeight"]}', h["largeImageURL"], "|", h.get("tags"))


def fetch_used(path="media/USED.tsv"):
    rows = [l.rstrip("\n").split("\t") for l in open(path) if l.strip()]
    head, rows = rows[0], rows[1:]
    ci, cs = head.index("pixabay_id"), head.index("source_size") if "source_size" in head else None
    want = {}
    for r in rows:
        if r[ci].isdigit():
            want.setdefault(r[ci], r[cs] if cs is not None else None)
    print(len(want), "Pixabay clips:", " ".join(want))
    pixabay_get(list(want), want)


# ---------- Pexels ----------
def pexels(words, kind="video"):
    base = "https://api.pexels.com/videos/search" if kind == "video" else "https://api.pexels.com/v1/search"
    d = json.loads(fetch(base + "?" + urllib.parse.urlencode({"query": words, "per_page": 15}), {"Authorization": key("PEXELS_API_KEY")}))
    print("found", d.get("total_results"), "| licence: Pexels License")
    for h in d.get("videos", d.get("photos", [])):
        if kind == "video":
            f = pexels_file(h)
            print(h["id"], h["duration"], "s", f'{f["width"]}x{f["height"]}', "|", h["url"])
        else:
            print(h["id"], f'{h["width"]}x{h["height"]}', h["src"]["original"], "|", h["url"])


def pexels_file(h):
    return max(h["video_files"], key=lambda f: (f.get("height") or 0) if (f.get("height") or 0) <= 2160 else 0)


def pexels_get(ids):
    for i in ids:
        h = json.loads(fetch(f"https://api.pexels.com/videos/videos/{i}", {"Authorization": key("PEXELS_API_KEY")}))
        f = pexels_file(h)
        out = f"media/pexels_{i}.mp4"
        if not os.path.exists(out):
            download(f["link"], out, h["url"], f"Pexels License; id {i}; user {h.get('user', {}).get('name')}; {f['width']}x{f['height']}")
        print(i, f'{f["width"]}x{f["height"]}', h["duration"], "s")


# ---------- Internet Archive (public domain films) ----------
def ia_search(words, rows=15):
    q = f"collection:prelinger AND licenseurl:*publicdomain* AND ({words})"
    url = "https://archive.org/advancedsearch.php?" + urllib.parse.urlencode(
        [("q", q), ("fl[]", "identifier"), ("fl[]", "title"), ("fl[]", "year"), ("rows", rows), ("output", "json")])
    d = json.loads(fetch(url))["response"]
    print("found", d["numFound"], "(public domain only)")
    for x in d["docs"]:
        print(x["identifier"], "|", x.get("year", "?"), "|", x["title"][:70])


def ia_get(ident, outdir="media/ia"):
    meta = json.loads(fetch(f"https://archive.org/metadata/{ident}"))
    lic = meta.get("metadata", {}).get("licenseurl", "")
    if "publicdomain" not in lic:
        sys.exit(f"{ident}: not marked public domain ({lic or 'no licence'}); do not use it")
    files = [f for f in meta["files"] if f["name"].endswith(".mp4")]
    best = max(files, key=lambda f: (int(f.get("height", 0) or 0), -int(f.get("size", 0))))
    out = f"{outdir}/{ident}.mp4"
    download(f"https://archive.org/download/{ident}/{urllib.parse.quote(best['name'])}", out,
             f"https://archive.org/details/{ident}", "public domain (Prelinger, Internet Archive); mute its audio")
    sheet = f"{outdir}/{ident}_sheet.png"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", out, "-vf", "fps=1/12,scale=160:120,tile=8x8", "-frames:v", "1", sheet], check=False)
    print("contact sheet", sheet, "(tile n = second n*12)")


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    cmd, r = a[0], a[1:]
    cmds = {
        "pixabay": lambda: pixabay(*r), "pixabay-sheet": lambda: pixabay_sheet(*r), "pixabay-get": lambda: pixabay_get(r),
        "pixabay-photo": lambda: pixabay_photo(*r), "pexels": lambda: pexels(*r), "pexels-get": lambda: pexels_get(r),
        "fetch-used": lambda: fetch_used(*r), "ia-search": lambda: ia_search(r[0], int(r[1]) if len(r) > 1 else 15),
        "ia-get": lambda: ia_get(*r), "get": lambda: download(r[0], r[1], r[0], "see the source page"),
    }
    if cmd not in cmds:
        sys.exit(__doc__)
    cmds[cmd]()
