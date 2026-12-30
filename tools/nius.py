"""Copies the latest episodes of ABC Radio Australia's Wantok program into nius.json.

Run once a day by .github/workflows/nius.yml. Only titles, dates, links and the
address of ABC's own audio are kept; no audio or article text is copied."""
import json, re, sys, urllib.request, html
from email.utils import parsedate_to_datetime
from datetime import datetime, timezone
import xml.etree.ElementTree as ET

FEEDS = ["https://www.abc.net.au/feeds/9416490/podcast.xml"]
ITUNES = "{http://www.itunes.com/dtds/podcast-1.0.dtd}"

def minutes(d):
    if not d: return None
    d = d.strip()
    if d.isdigit(): return round(int(d) / 60)
    p = [int(x) for x in d.split(":") if x.isdigit()]
    if len(p) == 3: return p[0] * 60 + p[1]
    if len(p) == 2: return p[0]
    return None

def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "LainimTokPisin/1.0 (+https://jhmainland.github.io/lainimtokpisin/)"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()

def main():
    for url in FEEDS:
        try:
            root = ET.fromstring(fetch(url))
        except Exception as e:
            print("Could not read", url, e, file=sys.stderr)
            continue
        items = []
        for it in root.iter("item"):
            title = html.unescape((it.findtext("title") or "").strip())
            date = it.findtext("pubDate") or ""
            try: iso = parsedate_to_datetime(date).isoformat()
            except Exception: iso = date
            enc = it.find("enclosure")
            items.append({
                "title": re.sub(r"\s+", " ", title),
                "date": iso,
                "link": (it.findtext("link") or "").strip(),
                "audio": enc.get("url") if enc is not None else "",
                "mins": minutes(it.findtext(ITUNES + "duration")),
            })
        items.sort(key=lambda x: x["date"], reverse=True)
        if not items:
            continue
        out = {"source": url, "fetched": datetime.now(timezone.utc).isoformat(timespec="seconds"), "items": items[:10]}
        with open("nius.json", "w", encoding="utf-8") as f:
            json.dump(out, f, ensure_ascii=False, indent=1)
        print(len(items), "episodes; kept", len(out["items"]))
        return
    sys.exit("No feed could be read; nius.json left as it was.")

if __name__ == "__main__":
    main()
