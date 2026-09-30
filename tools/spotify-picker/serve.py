#!/usr/bin/env python3
"""Local Spotify playlist picker for the portfolio.

Run:  python3 tools/spotify-picker/serve.py
Opens http://127.0.0.1:8765 in the browser. Standard library only.

Endpoints
  GET  /                 the picker page
  GET  /callback         same page; the page finishes the PKCE login itself
  GET  /api/oembed?url=  title + cover for a public playlist URL (server side, no CORS)
  GET  /api/seed         playlists listed in content/playlists.md and the current content/playlists.json
  POST /api/save         writes content/playlists.json
"""

import json
import os
import re
import sys
import threading
import urllib.error
import urllib.parse
import urllib.request
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HOST = "127.0.0.1"
PORT = int(os.environ.get("PICKER_PORT", "8765"))
HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "..", ".."))
CONTENT = os.path.join(REPO, "content")
MD_PATH = os.path.join(CONTENT, "playlists.md")
JSON_PATH = os.path.join(CONTENT, "playlists.json")
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"

PLAYLIST_RE = re.compile(r"(?:open\.spotify\.com/(?:intl-[a-z]{2}/)?playlist/|spotify:playlist:)([A-Za-z0-9]{22})")
NEXT_DATA_RE = re.compile(r'<script id="__NEXT_DATA__" type="application/json">(.*?)</script>', re.S)


def playlist_id(text):
    m = PLAYLIST_RE.search(text or "")
    return m.group(1) if m else None


def fetch(url, timeout=10):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "en"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", "replace")


def embed_details(pid):
    """Best effort: the public embed page carries a 640px cover, owner and track list."""
    try:
        html = fetch("https://open.spotify.com/embed/playlist/" + pid)
        m = NEXT_DATA_RE.search(html)
        if not m:
            return {}
        entity = json.loads(m.group(1))["props"]["pageProps"]["state"]["data"]["entity"]
    except Exception:
        return {}
    out = {}
    images = ((entity.get("visualIdentity") or {}).get("image")) or []
    if images:
        best = max(images, key=lambda i: i.get("maxWidth") or 0)
        out["cover"] = best.get("url")
    if not out.get("cover"):
        srcs = ((entity.get("coverArt") or {}).get("sources")) or []
        if srcs:
            out["cover"] = srcs[0].get("url")
    if entity.get("subtitle"):
        out["owner"] = entity["subtitle"]
    tracks = entity.get("trackList")
    if isinstance(tracks, list) and tracks:
        # The embed may truncate long lists, so only trust counts below 100.
        out["trackCount"] = len(tracks) if len(tracks) < 100 else None
    return out


def oembed(url):
    pid = playlist_id(url)
    if not pid:
        raise ValueError("Not a Spotify playlist URL")
    canonical = "https://open.spotify.com/playlist/" + pid
    data = json.loads(fetch("https://open.spotify.com/oembed?url=" + urllib.parse.quote(canonical, safe="")))
    item = {
        "id": pid,
        "title": data.get("title") or "",
        "url": canonical,
        "cover": data.get("thumbnail_url") or "",
        "owner": None,
        "trackCount": None,
        "source": "url",
    }
    extra = embed_details(pid)
    for k, v in extra.items():
        if v:
            item[k] = v
    return item


def read_seed():
    seeds = []
    if os.path.exists(MD_PATH):
        with open(MD_PATH, encoding="utf-8") as f:
            for line in f:
                parts = [p.strip() for p in line.strip().split("|")]
                pid = playlist_id(parts[0]) if parts else None
                if not pid:
                    continue
                seeds.append({
                    "url": "https://open.spotify.com/playlist/" + pid,
                    "subtitle": parts[1] if len(parts) > 1 else "",
                    "description": " | ".join(parts[2:]) if len(parts) > 2 else "",
                })
    saved = None
    if os.path.exists(JSON_PATH):
        try:
            with open(JSON_PATH, encoding="utf-8") as f:
                saved = json.load(f)
        except Exception:
            saved = None
    return {"seeds": seeds, "saved": saved}


FIELDS = ["id", "title", "subtitle", "description", "mood", "year", "url",
          "platform", "cover", "featuredHome", "order"]


def clean_items(items):
    if not isinstance(items, list):
        raise ValueError("Expected a JSON array")
    out = []
    for i, it in enumerate(items):
        if not isinstance(it, dict) or not playlist_id(str(it.get("url", ""))) and not it.get("id"):
            raise ValueError("Item %d is missing id or url" % i)
        row = {k: it.get(k) for k in FIELDS}
        row["platform"] = "Spotify"
        row["featuredHome"] = bool(row.get("featuredHome"))
        row["order"] = int(row.get("order") or i + 1)
        for k in ("title", "subtitle", "description", "mood", "year", "url", "cover", "id"):
            row[k] = "" if row[k] is None else str(row[k])
        out.append(row)
    out.sort(key=lambda r: r["order"])
    return out


class Handler(BaseHTTPRequestHandler):
    server_version = "SpotifyPicker/1.0"

    def log_message(self, fmt, *args):
        sys.stderr.write("  %s\n" % (fmt % args))

    def send(self, code, body, ctype="application/json; charset=utf-8"):
        if isinstance(body, (dict, list)):
            body = json.dumps(body, ensure_ascii=False)
        if isinstance(body, str):
            body = body.encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def page(self):
        with open(os.path.join(HERE, "index.html"), "rb") as f:
            self.send(200, f.read(), "text/html; charset=utf-8")

    def do_GET(self):
        u = urllib.parse.urlparse(self.path)
        q = urllib.parse.parse_qs(u.query)
        if u.path in ("/", "/index.html", "/callback"):
            return self.page()
        if u.path == "/api/oembed":
            try:
                return self.send(200, oembed(q.get("url", [""])[0]))
            except urllib.error.HTTPError as e:
                return self.send(502, {"error": "Spotify returned %s. Is the playlist public?" % e.code})
            except Exception as e:
                return self.send(400, {"error": str(e)})
        if u.path == "/api/seed":
            return self.send(200, read_seed())
        self.send(404, {"error": "Not found"})

    def do_POST(self):
        u = urllib.parse.urlparse(self.path)
        if u.path != "/api/save":
            return self.send(404, {"error": "Not found"})
        # Only accept saves from the page this server serves.
        origin = self.headers.get("Origin")
        if origin and origin not in ("http://%s:%d" % (HOST, PORT), "http://localhost:%d" % PORT):
            return self.send(403, {"error": "Bad origin"})
        try:
            length = int(self.headers.get("Content-Length") or 0)
            items = clean_items(json.loads(self.rfile.read(length).decode("utf-8")))
            os.makedirs(CONTENT, exist_ok=True)
            tmp = JSON_PATH + ".tmp"
            with open(tmp, "w", encoding="utf-8") as f:
                json.dump(items, f, ensure_ascii=False, indent=2)
                f.write("\n")
            os.replace(tmp, JSON_PATH)
            return self.send(200, {"ok": True, "path": JSON_PATH, "count": len(items)})
        except Exception as e:
            return self.send(400, {"error": str(e)})


def main():
    httpd = ThreadingHTTPServer((HOST, PORT), Handler)
    url = "http://%s:%d/" % (HOST, PORT)
    print("Spotify picker running at %s  (Ctrl+C to stop)" % url)
    print("Saves to %s" % JSON_PATH)
    if "--no-open" not in sys.argv:
        threading.Timer(0.4, lambda: webbrowser.open(url)).start()
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")


if __name__ == "__main__":
    main()
