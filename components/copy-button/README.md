# COMPONENT — copy-button

**What:** A one-tap copy door for a page's own true copy-ready lines. Each row carries one line in a readonly field plus a COPY button. The button prints COPIED only after the clipboard write actually resolves (Clipboard API, with a select-and-copy fallback); on failure it prints a plain did-not-land state and selects the line — never a fake COPIED. The status counts successful copies this visit from the copies themselves — never typed in ahead of the build. Banked Dec 18, 2026 (builder-update-20min round, capability run #19) — the queued-next named in the sticky-door-bar README.

**Files:** `copy-button.html` (tokenized snippet + copy script) · `copy-button.css` (reference extract — live rules are the `.copy-button*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the copy rows belong, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. Every row carries only a true, copy-ready house line (a verified house door or verified house copy). No phone numbers, ever.
3. The part saves nothing, sends nothing, stores nothing, and never prints LIVE unverified.

**Honest scope:** copy-button is a client-side clipboard pattern for one page — it copies only what the page itself prints, and claims a copy only when the browser confirms it.

**Used by:** components.html (working HOUSE LINES instance, prefix `cp-` — three verified house doors: the hub https://www.low-squad-website.com, DBMG https://dbmggang.low-squad-website.com, Linktree https://linktr.ee/lowsquad). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — copy-button is a client-side clipboard pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the print-button component (a one-tap print door for a page's own printable pack, printing only what the page itself carries).
