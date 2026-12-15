"""Notify only for published URLs whose sitemap date changed."""
import json
import subprocess
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.request import urlopen

origin = "https://www.tontongear.com"
state = Path(".indexnow-state.json")
with urlopen(origin + "/sitemap.xml", timeout=25) as response:
    entries = ET.parse(response).findall("{*}url")
if not entries:
    raise ValueError("Empty sitemap")
previous = json.loads(state.read_text()) if state.exists() else {}
current = {}
updates = []
for item in entries:
    url = item.findtext("{*}loc")
    date = item.findtext("{*}lastmod")
    if not date or not (url == origin or url.startswith(origin + "/")):
        raise ValueError("Invalid production sitemap entry")
    current[url] = date
    if previous.get(url) != date and (previous or date[:10] >= "2026-12-15"):
        updates.append(url)
for url in updates:
    with urlopen(url, timeout=25) as page:
        if page.status != 200 or page.url.rstrip("/") != url.rstrip("/"):
            sys.exit("Unexpected production response: " + url)
if updates:
    print("Changed URLs:", *updates, flush=True)
    subprocess.run(["node", "scripts/submit-indexnow.mjs", *updates], check=True)
if previous != current:
    state.write_text(json.dumps(current))
print("Notifications:", len(updates))
