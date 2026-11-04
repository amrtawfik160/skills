"""API keys for the pipeline: the environment first, then the optional key file.

The key file is ~/.config/fastcut-reel/.env (or the path in FASTCUT_ENV), with KEY=value lines:
  OPENAI_API_KEY=...    the voice (make_reel.py)
  PIXABAY_API_KEY=...   clips (media.py)
  PEXELS_API_KEY=...    clips (media.py)
Keys are read at run time and never printed or written anywhere.
"""
import os
import sys

ENV_FILE = os.environ.get("FASTCUT_ENV") or os.path.expanduser("~/.config/fastcut-reel/.env")


def key(name, why=""):
    if os.environ.get(name):
        return os.environ[name]
    if os.path.isfile(ENV_FILE):
        for line in open(ENV_FILE):
            line = line.strip()
            if line.startswith("export "):
                line = line[7:]
            if line.startswith(name + "="):
                v = line.split("=", 1)[1].strip().strip('"').strip("'")
                if v:
                    return v
    sys.exit(f"{name} is not set{' (' + why + ')' if why else ''}. Export it, or add a {name}=... line to {ENV_FILE}.")
