# COMPONENT — save-button

**What:** A one-tap on-device save door for a page's own note. The visitor edits the note field (prefilled with the page's own true lines), taps SAVE, and the note is written to localStorage on their own device under the instance key, then read back — the status counts a save only when the read-back matches what was written. A save counted is a save verified on that device; it is never a note received by the house, and the part never claims the house holds it. CLEAR removes the saved note from that device only. Banked Dec 18, 2026 (builder-update-20min round, capability run #22) — the queued-next named in the download-button README. Idea #739 banked in the idea surge before building.

**Files:** `save-button.html` (tokenized snippet + save script) · `save-button.css` (reference extract — live rules are the `.save-button*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the save door belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}` and its own `{{KEY}}`.
2. The default note carries only true, verified house copy (verified doors, verified numbers, the Squad's Rule). No phone numbers, ever.
3. The part saves only on the visitor's own device, sends nothing to the house, and never prints LIVE unverified.

**Honest scope:** save-button is a client-side on-device save pattern for one page — it saves a note in the visitor's own browser storage and claims nothing past a verified read-back on that device.

**Used by:** components.html (working HOUSE NOTE instance, prefix `sv-`, key `lowsquad-house-note-v1` — the note carries the three verified house doors, the true-numbers strip Spotify 334 / DROPS 64 of 200 / 204 channels / FB Group 408, Squad House $65K / $0 raised, and the Squad's Rule verbatim). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — save-button is a client-side on-device save pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the share-count receipt component (a receipt strip counted only from share/copy/print/download/save instances actually present on a page — never a house-wide share total the page cannot prove).
