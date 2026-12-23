# COMPONENT — stats-strip

**What:** The true-numbers strip that opens nearly every door page in the build ("Spotify 334 episodes · DROPS 64 of 200 · 204 free channels · Facebook Group 408 members").

**Files:** `stats-strip.html` (tokenized snippet + filled example) · `stats-strip.css` (reference extract — live rule is `.stats b` in shared `style.css`).

**Usage:**
1. Paste the snippet, replace the four `{{STAT_N}}` tokens with `<b>`-wrapped figures.
2. **True numbers only — the hard rule:** every figure must match the latest verified count Squad Muse holds at build time. If a figure can't be verified, leave that stat out — never carry a stale or invented number in a fresh build. When a verified figure changes, sweep every page that prints it in the same run.
3. Known split to respect: the hub prints Crew 117 in its strip while its AI SQUAD card reads 193 bots — roster verification is still owed, so this component's standard set does NOT include a crew figure until that is resolved.
