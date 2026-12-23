# HOUSE ADS — the house's own ad system (banked Dec 20, 2026)

Torrion's order (Dec 20, 2026, 21:44 MST): "Definitely add ads to everything. We have our own
personal ads — build our own personal ads so I get paid through Stripe." Sharpening (21:45 MST):
"Add Ko-fi to ALL" — Ko-fi leads the rotation AND stands on every page.

## The parts
- `house-ads.js` (live copy at build root) — the rotation engine. Renders into every
  `.house-ad` and `.house-ad-slot` element on a page: Ko-fi first, then Merch (Fourthwall),
  Squad House (GoFundMe), CEO LOW-KEY (Spotify), Peer Support (recovery.html), GO LIVE
  (live.html), DIAJ House (her purple/gold vars). Rotates every ~9s, staggered per slot,
  fades between ads, pauses when the tab is hidden, holds still on prefers-reduced-motion.
  Every slot is labeled "🏠 HOUSE AD" — our ads, no fake third-party look.
- `house-ads.css` — the dated section in shared style.css: .ha-* card styles + .kofi-bar.
- THE KO-FI BAR (`.kofi-bar`, `data-kofi-bar`) — a static standing tip-door block inserted
  before `</body>` on EVERY root page (204/204 on Dec 20, 2026). Ko-fi is the ONE tip door,
  Stripe connected: https://ko-fi.com/lowsquad

## Rules
- Destinations are doors already live on the site only — never invent a payment link.
- No popunders anywhere, ever (AdSense law). Slots never cover or pause a video.
- /live slots sit BELOW the stage; the stage gate block is never touched by this system.
