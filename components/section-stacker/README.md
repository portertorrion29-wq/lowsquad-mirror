# COMPONENT — section-stacker

**What:** The on-device page composer — a visitor picks blocks from a page's PALETTE, adds them to their STACK, reorders them (up/down), and sends them back to the palette, with the stack saved only on the visitor's own device. Banked Dec 17, 2026 (home-base-build-advance-daily, BUILDER capability run #8) — the queued-next capability named on components.html since capability run #7. It is the natural next step past edit-mode: edit-mode rearranges sections a page already has; the stacker composes a page out of blocks the page offers.

**Files:** `section-stacker.html` (tokenized snippet + stacker script) · `section-stacker.css` (reference extract — live rules are the `.section-stacker*` section in shared `style.css`).

**Usage:**
1. Paste the snippet, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}` and `{{STORAGE_KEY}}`.
2. Fill `{{CATALOG}}` with the page's own blocks — `{id, badge, title, body, href, cta}` — real doors and true copy only; set `{{DEFAULT_IDS}}` to the shipped default stack, in order.
3. Add uses the palette buttons (a stacked block's button disables — a block rides the stack once); UP/DOWN buttons reorder, no drag library, keyboard- and touch-safe; BACK TO PALETTE removes a block — removal is never deletion, the block waits in the palette to be re-added.
4. RESET clears the saved key and restores the shipped default stack. Saved state is block ids + order only, in localStorage under the instance key.

**Honest scope (printed on the part):** the stack changes this visitor's view on this device only. It never publishes, never saves to a server, and never changes the page for anyone else — publishing stays the standing build → checkpoint → verify flow. Like edit-mode, it narrows the visual-editing side of replacement-meter gap #2 without closing the server-side half: publish-from-the-board stays on the meter until our own backend serves the live domain.

**Used by:** components.html (working HOUSE STACKER instance, prefix `stack-`, storage key `lowsquad-section-stacker-v1` — five house blocks in the palette: THE FEED, THE LIVE STAGE (offline slate wording, no live claimed), RECOVERY, LOW SQUAD RADIO, THE ARCADE; shipped stack = THE FEED + RECOVERY; banked and used in the same run, Dec 17, 2026). This is also this run's live-feed capability gain: a visitor can now stack THE FEED's door at the top of their own house page, on-device.

**Meter note:** no gap closes — the stacker is a page-composition pattern on the client side. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN.
