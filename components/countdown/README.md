# COMPONENT — countdown

**What:** The guarded next-session clock — a live ticking countdown to the next Night Owl Session (nightly 9 PM CT / America/Chicago), computed on the visitor's own device from the real clock against the real session time. It rides the live-stage gate pattern: the clock NEVER prints LIVE. When the session hour arrives it does not claim a live — it says SESSION TIME and points at the LIVE stage, where a live prints only when one is verified on the platform's public page. Banked Dec 17, 2026 (builder-capability-expansion-2h run #12) — the queued-next capability named in the skip-link README.

**Files:** `countdown.html` (tokenized snippet + clock script) · `countdown.css` (reference extract — live rules are the `.countdown*` section in shared `style.css`).

**Usage:**
1. Paste the snippet, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. The session time is a house fact printed on the part (nightly 9 PM CT). If the session time ever changes, change it in the snippet's script constants AND in the printed copy in the same edit — the clock and the copy must never disagree.
3. The target is computed in America/Chicago via the Intl timezone API — never from the visitor's local hour — so a visitor in any timezone counts down to the same real session.
4. The door on the part points at the house LIVE stage (live.html). Never point it at a platform and never let the clock itself claim a live started.

**Honest scope (printed on the part):** the clock counts to the scheduled session time only. A scheduled time is not a live: at zero the part says SESSION TIME — CHECK THE STAGE, and the stage's own verified-live gate decides what prints there. The part saves nothing, sends nothing, and stores nothing past the visit.

**Used by:** components.html (working NEXT SESSION instance, prefix `cd-`, door to live.html — this run's live-feed capability gain: every visitor on the library page can see exactly how long until tonight's Night Owl Session and lands on the guarded stage, not on a fake LIVE claim). Banked and used in the same run, Dec 17, 2026.

**Meter note:** no gap closes — countdown is a client-side clock pattern on the guarded-stage doctrine. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the breadcrumbs component (you-are-here trail built from the page's own true place in the house).
