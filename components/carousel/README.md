# COMPONENT — carousel

**What:** The horizontal snap-scroll shelf — cards glide sideways in place on the same page, staying inside the house. Prev / Next buttons and arrow keys move the shelf one card at a time; the status line prints the true position counted from the cards themselves (CARD X OF Y). Every card carries its own door fallback, so a card is never a dead end. Banked Dec 17, 2026 (builder round, following the accordion) — the queued-next capability named on components.html since the accordion landed.

**Files:** `carousel.html` (tokenized snippet + shelf script) · `carousel.css` (reference extract — live rules are the `.carousel*` section in shared `style.css`).

**Usage:**
1. Paste the snippet, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. Each card is a `<article class="carousel-card">` carrying the page's own true copy and one honest door link.
3. The status line counts the cards themselves: CARD X OF Y — never a guessed number, never a position the shelf is not actually showing.
4. Keyboard-safe: Prev / Next are native buttons, and Left / Right arrow keys move the shelf when a card or button in the instance has focus.

**Honest scope (printed on the part):** the carousel organizes cards already on the page — it is not a player, not a feed, and not a publisher. It saves nothing and stores nothing. It never prints LIVE unverified; a live-stage card states the honest offline rule.

**Used by:** components.html (working HOUSE DOORS CAROUSEL instance, prefix `car-` — five cards: THE FEED, LIVE STAGE (offline rule), CINEMA / DROPS 64 of 200, RECOVERY, THE ARCADE; banked and used in the same round, Dec 17, 2026).

**Meter note:** no gap closes — carousel is a client-side organization pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the progress-steps component.
