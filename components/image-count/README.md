# COMPONENT — image-count

**What:** A plain count of the images actually on the page it runs on. The script counts every image (`img[src]`) on that page and prints the classes counted from the page itself — total images, distinct image files (src values), and images carrying alt text. It is a count of the page's images only; it never claims anybody saw an image, opened a page, or went anywhere. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round, capability run #31) — the queued-next named in the link-count README. Idea #796 banked in the idea surge before building.

**Files:** `image-count.html` (tokenized snippet + counting script) · `image-count.css` (reference extract — live rules are the `.image-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the image cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the images actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** image-count is a client-side image count for one page — it counts how many images that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE IMAGES instance, prefix `ic-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — image-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the video-count component (a plain count of the video and audio players actually on the page it runs on, counted from the page itself; a count of the page's players only, never a claim anybody played one; saves/sends nothing).
