# COMPONENT — live-stage

**What:** The guarded live stage that runs `live.html` — an offline intro slate (the 40-second StreamYard intro clip, looping) with an honest status pill, plus a hidden live player that loads NOTHING until a live is verified. Banked Dec 16, 2026 (builder-capability-expansion-2h run #2) so any page in the house can carry a real stage without re-inventing the guard.

**Files:** `live-stage.html` (tokenized snippet: markup + gate script) · `live-stage.css` (reference extract — the live rules are `.stage-video`, `.stage-status`, `.intro-slate` in shared `style.css`).

**Usage:**
1. Paste the snippet, replace every `{{TOKEN}}`:
   - `{{PREFIX}}` — a short unique id prefix per stage instance (e.g. `demo-`, `wp-`). live.html itself is the original unprefixed instance; every later stage MUST use its own prefix so ids never collide on a page.
   - `{{PREFIX_JS}}` — the same instance's JS-safe twin (e.g. `DEMO_`) for the gate variable name, since id prefixes carry a hyphen.
   - `{{STAGE_TITLE}}` — the card heading.
   - `{{WATCH_LABEL}}` / `{{WATCH_URL}}` — the watch door under the stage (the platform stage the lives run on).
2. **The gate law — the whole point of this part:** the gate object ships as `{ confirmed: false, embedUrl: "" }` and the printed state is the offline slate. The crew flips it ONLY after a live is verified on the platform's public page, setting `confirmed: true` and the verified official embed URL in the same edit. Only then does the player load and the pill read LIVE. **Never print LIVE unverified, never pre-fill an embed URL, never invent one.**
3. The intro hold is self-healing: if the clip errors, stalls, or ends, the branded poster slate shows and the script keeps trying to restart the clip — never a blank stage, never a stale LIVE claim.
4. Styles live in shared `style.css` (`.stage-video`, `.stage-status` / `.stage-status.live`, `.intro-slate`) — extend there, never fork per page.

**Used by:** live.html (the original instance the pattern was lifted from) + components.html (working demo instance, prefix `demo-`, gate closed — banked and used in the same run, Dec 16, 2026).
