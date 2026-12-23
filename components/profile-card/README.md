# COMPONENT — profile-card

**What:** A reusable verified-profile card for any platform or crew/member profile in the house: display name, handle, badge, verified stats, newest verified post door, honest status pill, and a profile door button. Banked Dec 17, 2026 (builder-capability-expansion-2h run #3).

**Files:** `profile-card.html` (tokenized snippet) · `profile-card.css` (reference extract — live rules are the `.profile-card*` section in shared `style.css`).

**Usage:**
1. Paste the snippet, replace every `{{TOKEN}}` (see the snippet header for the full token list).
2. **Stats law:** every figure on the card is supplied by the page and must be read off the profile's own public page in the same cycle the card ships. The part itself carries no numbers. A figure that cannot be verified is omitted, never invented.
3. **Status law:** the status pill prints honest state only (e.g. VERIFIED — DOOR BY DESIGN). Never print LIVE unless a live is verified on the platform's public page in that same cycle.
4. **Door law:** where a platform offers no official embed (Scoopz is the standing example), the card is a door by design — never fake a player.
5. Give every instance its own `{{PREFIX}}` so ids never collide.

**Used by:** components.html (working Scoopz instance, prefix `scoopz-`, verified Dec 17, 2026: LOW SQUAD on Scoopz, 146 posts / 689 followers / 508 following, newest verified post PEER SUPPORT IS LIVED EXPERIENCE). Queued: crew/member profile walls (member-profiles.html pattern) pull this part instead of hand-building profile cards.
