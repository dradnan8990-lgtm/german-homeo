"""Collect Google web + YouTube autocomplete suggestions for seed keywords.

Evidence source for KEYWORD_MASTER.csv. Autocomplete shows that a phrase is
searched; it does NOT give search volume. Volumes stay "Not verified".

Usage: python research/scripts/collect_autocomplete.py
Output: research/raw/autocomplete_<date>.json
"""
import json
import time
import urllib.parse
import urllib.request
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SEEDS = (ROOT / "scripts" / "seeds.txt").read_text(encoding="utf-8").splitlines()
EXPAND = (ROOT / "scripts" / "expand_seeds.txt").read_text(encoding="utf-8").splitlines()


def suggest(q: str, ds: str = "", hl: str = "en"):
    params = {"client": "firefox", "hl": hl, "gl": "in", "q": q}
    if ds:
        params["ds"] = ds
    url = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 keyword-research"})
    with urllib.request.urlopen(req, timeout=15) as r:
        raw = r.read().decode("utf-8", errors="replace")
    return json.loads(raw)[1]


def main():
    out = []
    today = date.today().isoformat()
    queries = []
    for s in SEEDS:
        s = s.strip()
        if s and not s.startswith("#"):
            queries.append((s, "web"))
            queries.append((s, "yt"))
    for s in EXPAND:
        s = s.strip()
        if s and not s.startswith("#"):
            for ch in "abcdefghijklmnoprstuvwy":
                queries.append((f"{s} {ch}", "web"))
    for q, src in queries:
        hl = "hi" if any("ऀ" <= c <= "ॿ" for c in q) else "en"
        try:
            sugg = suggest(q, "yt" if src == "yt" else "", hl)
        except Exception as e:  # network hiccup: record and continue
            sugg, err = [], str(e)
        else:
            err = ""
        out.append({"seed": q, "source": "google_autocomplete" if src == "web" else "youtube_autocomplete",
                    "gl": "in", "hl": hl, "date": today, "suggestions": sugg, "error": err})
        time.sleep(0.4)
    dest = ROOT / "raw" / f"autocomplete_{today}.json"
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print(len(out), "queries ->", dest)


if __name__ == "__main__":
    main()
