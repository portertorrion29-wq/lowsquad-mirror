#!/usr/bin/env python3
"""
build-search-index.py — regenerate search-index.json for low-squad-website.com
from the CURRENT site tree in this directory. Re-runnable at publish time:

    python3 build-search-index.py

Output shape (consumed by find.html's house-search script — do not change keys):
    [ {"t": title, "u": url, "h": headings, "x": keywords/snippet, "type": page|episode|video|track}, ... ]

Sources:
  * every root *.html page          -> type "page"    (title from <title>, headings from <h1>-<h3>)
  * every <item> in podcast.xml     -> type "episode" (title + enclosure url)
  * every .mp4 in feed/ podcast/ videos/ dbmg-assets/ -> type "video" (title from filename)
  * every .mp3 in podcast/          -> type "track"   (title from filename)
"""
import json
import re
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent
VIDEO_DIRS = ["feed", "podcast", "videos", "dbmg-assets"]
MAX_H = 400   # headings field cap (chars)
MAX_X = 700   # keywords/snippet field cap (chars)


def clean(text: str) -> str:
    return re.sub(r"\s+", " ", text or "").strip()


class PageParser(HTMLParser):
    """Pull <title>, headings and visible body text (nav/script/style stripped)."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title = ""
        self.headings = []
        self.text = []
        self._skip = 0          # inside script/style/nav
        self._in_title = False
        self._heading = None    # current heading tag buffer

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style", "nav"):
            self._skip += 1
        elif tag == "title":
            self._in_title = True
        elif tag in ("h1", "h2", "h3") and self._skip == 0:
            self._heading = []

    def handle_endtag(self, tag):
        if tag in ("script", "style", "nav") and self._skip > 0:
            self._skip -= 1
        elif tag == "title":
            self._in_title = False
        elif tag in ("h1", "h2", "h3") and self._heading is not None:
            h = clean(" ".join(self._heading))
            if h:
                self.headings.append(h)
            self._heading = None

    def handle_data(self, data):
        if self._in_title:
            self.title += data
        if self._skip:
            return
        if self._heading is not None:
            self._heading.append(data)
        self.text.append(data)


def page_entries():
    entries = []
    for path in sorted(ROOT.glob("*.html")):
        parser = PageParser()
        try:
            parser.feed(path.read_text(encoding="utf-8", errors="replace"))
        except Exception as exc:  # keep building; report and skip the bad page
            print(f"WARN: could not parse {path.name}: {exc}", file=sys.stderr)
            continue
        title = clean(parser.title) or path.stem
        headings = " · ".join(parser.headings) or title  # heading-less embed pages fall back to title
        body = clean(" ".join(parser.text))
        url = "/" if path.name == "index.html" else "/" + path.stem
        keywords = clean(f"{title} {headings} {body}")
        entries.append({
            "t": title,
            "u": url,
            "h": headings[:MAX_H],
            "x": keywords[:MAX_X],
            "type": "page",
        })
    return entries


def episode_entries():
    entries = []
    feed_path = ROOT / "podcast.xml"
    if not feed_path.exists():
        return entries
    tree = ET.parse(feed_path)
    for item in tree.getroot().iter("item"):
        title = clean(item.findtext("title") or "")
        enc = item.find("enclosure")
        url = enc.get("url") if enc is not None else ""
        if not title or not url:
            continue
        desc = clean(item.findtext("description") or "")
        entries.append({
            "t": title,
            "u": url,
            "h": "LOW SQUAD PODCAST · EPISODE",
            "x": clean(f"{title} podcast episode LOW SQUAD {desc}")[:MAX_X],
            "type": "episode",
        })
    return entries


def title_from_filename(path: Path) -> str:
    name = path.stem.replace("-", " ").replace("_", " ")
    return clean(name)


def video_entries():
    entries = []
    for dirname in VIDEO_DIRS:
        folder = ROOT / dirname
        if not folder.is_dir():
            continue
        for path in sorted(folder.rglob("*.mp4")):
            rel = path.relative_to(ROOT).as_posix()
            title = title_from_filename(path)
            entries.append({
                "t": title,
                "u": rel,
                "h": "HOUSE VIDEO · MP4",
                "x": clean(f"{title} video mp4 LOW SQUAD watch"),
                "type": "video",
            })
    return entries


def track_entries():
    entries = []
    folder = ROOT / "podcast"
    if not folder.is_dir():
        return entries
    for path in sorted(folder.glob("*.mp3")):
        rel = path.relative_to(ROOT).as_posix()
        title = title_from_filename(path)
        entries.append({
            "t": title,
            "u": rel,
            "h": "HOUSE TRACK · MP3 · AUDIO",
            "x": clean(f"{title} track audio mp3 LOW SQUAD Guardian Realm listen"),
            "type": "track",
        })
    return entries


def main():
    entries = page_entries() + episode_entries() + video_entries() + track_entries()
    out = ROOT / "search-index.json"
    out.write_text(json.dumps(entries, ensure_ascii=False, indent=1), encoding="utf-8")
    counts = {}
    for e in entries:
        counts[e["type"]] = counts.get(e["type"], 0) + 1
    print(f"search-index.json written: {len(entries)} entries -> {out}")
    for kind in ("page", "episode", "video", "track"):
        print(f"  {kind}: {counts.get(kind, 0)}")


if __name__ == "__main__":
    main()
