# COMPONENT — share-card

**What:** The share-ready pattern — every page ships with the social title, description and image lines the paid builders add automatically, plus a visible share row. Banked Dec 17, 2026 (builder-capability-expansion-2h run #6) — the queued-next capability named on components.html since run #5. Before this run, 0 of the build's 146 root pages carried a description meta and only 1 carried any Open Graph lines (the standalone free template); after this run the pattern is banked and live on the pages below.

**Files:** `share-card.html` (tokenized snippet: (A) head block + (B) share row with copy-link script) · `share-card.css` (reference extract — live rules are the `.share-card*` section in shared `style.css`).

**Usage:**
1. Paste the HEAD BLOCK into the page's `<head>` right after the `<title>` line; paste the SHARE ROW into the card that carries the share. Replace every `{{TOKEN}}`; give the row its own `{{PREFIX}}`.
2. `{{PAGE_DESC}}` comes from the page's own copy (its tag/intro line). It is public copy: true numbers only, no phone numbers, and standing copy never claims a live — "live nightly 9 PM CT", never "LIVE NOW".
3. `{{IMAGE_URL}}` must be a real file in the build — QA verifies the file exists before the instance ships. House default: `ceo-portrait.jpg` (the CEO's real portrait, 1080×1920, in the build root).
4. **Serving base (honest staging):** instances today use the build's staging-public host `https://weelevate.web.app/` (the host that serves this code build) for `{{PAGE_URL}}` / `{{IMAGE_URL}}`. The day our own backend serves the live domain natively, every instance re-bases to `https://www.low-squad-website.com/` in the same round — one find-and-replace, logged in MANIFEST.md.
5. In href query strings, `{{SHARE_URL}}` and `{{SHARE_TEXT}}` ride percent-encoded; the copy button reads the raw URL from its `data-share-url`. The copy status prints COPIED only after the clipboard write resolves; on failure it prints the URL to copy by hand. Share links are the platforms' official intent routes — no SDK, no tracking script, no third-party widget, and the house never posts for the visitor.

**Used by:** components.html (head block instance + working SHARE THE FEED row, prefix `share-`, sharing the feed's staging-public URL) and feed.html (head block instance — THE FEED is share-ready: a pasted feed link now arrives with its title, description and the CEO portrait). Both banked and used in the same run, Dec 17, 2026. Queued: house-wide sweep — every root page gets its head block in ranked rounds (feed doors first), each description drawn from that page's own copy.

**Meter note (honest):** this closes the share/Open Graph pattern the paid builder applies automatically — a page-level capability, not a meter gap of its own. The remaining meter is unchanged: (1) live-domain native serving, (2) drag-and-drop visual editing, (3b) server-side form inbox, (4b) DBMG-side built-in CDN.
