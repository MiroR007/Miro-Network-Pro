"""Public release metadata only; never send router data or execute downloads."""
import json
import re
from urllib.request import build_opener, ProxyHandler, Request, HTTPRedirectHandler

REPO = "MiroR007/Miro-Network-Pro"
VERSION = "1.9.0"
API = f"https://api.github.com/repos/{REPO}/releases?per_page=50"

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

def version(tag):
    m = re.fullmatch(r"v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)", tag or "")
    return tuple(map(int, m.groups())) if m else None

def select_release(rows, current=VERSION):
    base = version(current.split("-")[0])
    candidates = []
    for row in rows:
        if not isinstance(row, dict) or row.get("draft") is not False or row.get("prerelease") is not False:
            continue
        tag = row.get("tag_name")
        v = version(tag) if isinstance(tag, str) else None
        if v:
            candidates.append((v, tag, row))
    if not candidates:
        return {"current": current, "status": "no_stable"}
    v, tag, row = max(candidates, key=lambda x: (x[0], x[1]))
    available = v > base or (v == base and "-dev" in current)
    expected = "Miro-Network-Pro-Setup-" + ".".join(map(str, v)) + ".exe"
    assets = row.get("assets", [])
    names = {a.get("name") for a in assets if isinstance(a, dict) and isinstance(a.get("name"), str)} if isinstance(assets, list) else set()
    download = available and expected in names and expected + ".sha256" in names
    return {"current": current, "status": "available" if available else "current", "latest": tag, "download": download,
            "url": f"https://github.com/{REPO}/releases/tag/{tag}"}

def check():
    req = Request(API, headers={"Accept":"application/vnd.github+json","User-Agent":"Miro-Network-Pro-update"})
    with build_opener(ProxyHandler({}), NoRedirect()).open(req, timeout=8) as response:
        raw = response.read(2_000_001)
    if len(raw) > 2_000_000:
        raise ValueError("Oversized response")
    rows = json.loads(raw)
    if not isinstance(rows, list):
        raise ValueError("Invalid release list")
    return select_release(rows)
