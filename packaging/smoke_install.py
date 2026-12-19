"""Read-only local smoke test; no router or Internet connection."""
import sys
import urllib.request
from pathlib import Path
from unittest.mock import patch
sys.path.insert(0, str(Path(__file__).resolve().parent))
import network
import update_check
assert update_check.VERSION == "1.9.0-dev"
url = network.start_server((0,)).split("#")[0].rstrip("/")
opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
for path, needle in (
    ("/", "Miro Network"),
    ("/app.js", "miroLanguage"),
    ("/Miro-Preview.html", "Miro Network"),
):
    with opener.open(url + path, timeout=5) as response:
        assert response.status == 200 and needle in response.read().decode("utf-8"), path
print("PASS: installed runtime, update module and three local HTTP resources")
