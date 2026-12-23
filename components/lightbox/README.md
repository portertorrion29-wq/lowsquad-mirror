# COMPONENT — lightbox

**What:** The in-page large viewer — tap a card or poster in a gallery and it opens large in an overlay on the same page, staying inside the house. Esc, the close button, or a backdrop tap closes it; PREV/NEXT (or arrow keys) walk the gallery; focus returns to the card that opened it. Banked Dec 17, 2026 (builder-capability-expansion-2h run #10) — the queued-next capability named on components.html since capability run #9 (filter-chips).

**Files:** `lightbox.html` (tokenized snippet + viewer script) · `lightbox.css` (reference extract — live rules are the `.lightbox*` section in shared `style.css`).

**Usage:**
1. Paste the snippet, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. Each gallery item is a real `<button class="lightbox-item">` carrying `data-lightbox-src` (the large image — a real house file or the source platform's own poster for a verified post), `data-lightbox-title`, `data-lightbox-caption` (the page's own true copy), and optionally `data-lightbox-door` + `data-lightbox-doorlabel` — the one honest door out, taken only on the visitor's own tap.
3. The overlay is `role="dialog" aria-modal="true"`; the count line prints the true CARD X OF Y counted from the gallery itself. A broken image hides the `<img>` and the caption + door still show — never a broken window.
4. The viewer is transient: it saves nothing, stores nothing, and closing restores the page and the visitor's scroll/focus exactly as they were.

**Honest scope (printed on the part):** the lightbox is a viewer, not a player and not a publisher. Platform videos still play in THE FEED's players; the lightbox opens posters/cards large. It never prints LIVE unverified — a live-room item states its honest state.

**Used by:** components.html (working FEED LIGHTBOX instance, prefix `lb-` — four verified feed cards: Scoopz newest post, YouTube After Dark teaser, TikTok LEVELING UP, and the CEO portrait / house door; banked and used in the same run, Dec 17, 2026). This is also this run's live-feed capability gain: THE FEED's lead cards now open large in place, inside the house, instead of bouncing the visitor out to read a poster.

**Meter note:** no gap closes — lightbox is a client-side viewer pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the accordion component.
