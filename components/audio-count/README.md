# COMPONENT — audio-count

**What:** A plain count of the audio elements actually on the page it runs on. The script counts every audio element on that page and prints the classes counted from the page itself: total audio elements (audio), audio elements carrying a title attribute, and audio elements carrying a src attribute. It is a count of the page's audio elements only; it never claims anybody listened to one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1242 (builder-capability-expansion-2h run); built Dec 19, 2026 (builder-capability-expansion-2h run, following canvas-count).

**Files:** `audio-count.html` (tokenized snippet + counting script) · `audio-count.css` (reference extract — live rules are the `.audio-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the audio cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the audio elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** audio-count is a client-side audio count for one page — it counts how many audio elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE AUDIO instance, prefix `aud-`) + feed.html (working FEED AUDIO instance, prefix `faud-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — audio-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the iframe-count component (a plain count of the iframe elements actually on the page it runs on, counted from the page itself; a count of the page's iframe elements only, never a claim anybody viewed one through them; saves/sends nothing).
