# COMPONENT — edit-mode

**What:** The on-device visual section editor board — reorder (up/down), show/hide, and text-swap on a page's own sections, saved only on the visitor's own device. Banked Dec 17, 2026 (builder-capability-expansion-2h run #7) — the queued-next capability named on components.html since run #6, attacking replacement-meter gap #2 (the paid builder's drag-and-drop visual editing).

**Files:** `edit-mode.html` (tokenized snippet + board script) · `edit-mode.css` (reference extract — live rules are the `.edit-mode*` section in shared `style.css`).

**Usage:**
1. Paste the snippet, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}` and `{{STORAGE_KEY}}`.
2. Mark editable sections with `data-edit-section` + a unique `data-edit-id`; mark their heading/body with `data-edit-title` / `data-edit-body`. The script is generic — any sections carrying those attributes ride the board.
3. Reorder uses UP/DOWN buttons, not a drag library: keyboard- and touch-safe, no external code. In edit mode, titles/bodies are `contentEditable`; every change saves order + hidden ids + edited text to localStorage under the instance key.
4. RESET removes the saved key and reloads, restoring the shipped layout. Hidden sections stay in the DOM — nothing is ever deleted.

**Honest scope (printed on the part):** edits change this visitor's view on this device only. The board never publishes, never saves to a server, and never changes the page for anyone else — publishing stays the standing build → checkpoint → verify flow. That is why gap #2 *narrows* but does not close: the paid builder's server-side visual editor publishes for everyone; ours is the on-device pattern until our own backend serves the live domain.

**Used by:** components.html (working FEED BOARD instance, prefix `edit-`, storage key `lowsquad-edit-feed-v1` — three feed sections the visitor can reorder/hide/reword: the Scoopz newest-post card, the YouTube uploads-playlist card, and the house-clip card; banked and used in the same run, Dec 17, 2026). This is also run #7's live-feed capability gain: THE FEED's lead cards are now visitor-arrangeable on-device.

**Meter note:** gap #2 (drag-and-drop visual editing) narrows — reorder/show-hide/text-swap pattern closed in the code build; server-side publish-from-the-board stays on the meter until our backend serves the live domain.
