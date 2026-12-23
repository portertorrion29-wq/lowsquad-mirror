# REORG PLAN — Website Expansion + Organization Pass · Dec 19, 2026

Torrion's order: the house looks "too compact," "everything's everywhere." Expand it,
make more pages where that settles the layout, keep it neat — and make sure everything
connects. Nothing deleted; content moves, doors stay.

## AUDIT (188 root pages, measured Dec 19, 2026)

### Over-stuffed pages (the compact problem)
| Page | Size | Problem |
|---|---|---|
| cards.html | 465 KB / 4,359 lines | SEVEN waves of the free-cards shelf (Waves 1–6 + global + open-more) crammed on one page: main shelf, Wave 2 global shelf, wired-live rows, door cards, Google account cards, rejected row. |
| components.html | 436 KB / 3,062 lines | Component demos PLUS ~50 "count / receipt" family blocks (Dec 19 builder rounds) stacked in one run, lines ~1188–1785 (133 KB of receipts alone). |
| feed.html | 327 KB / 2,292 lines | The river itself ends ~line 855; lines 856–2291 (219 KB) are a tail of ~35 "FEED X — A PLAIN COUNT" receipt cards appended under the river. |
| index.html | 95 KB | Hub — big but it is the hub; left as is this pass. |
| creators.html | 57 KB | Category sections on one page; acceptable, left as is. |

### Orphan pages (no inbound link from any other page)
- family-dedication.html — the FOR DAD & DUWAYNE room. Worst orphan: it must be one tap from home.
- old-entertainment.html — public-domain classics room, no door in.
- free-template-lowsquad.html — template page, no door in.

### Other gaps found
- diaj.html is the ONE root page missing the AdSense auto-ads snippet (187/188 carry it).
- sitemap.xml: 188 locs = 188 pages (complete today; new pages must be added).
- search-index.json powers find.html — new pages must be added there too.

## THE SPLITS (content MOVES, a door card stays on the old page, doors run both ways)

1. **cards.html → cards-global.html** (NEW)
   Move lines 253–4208 of cards.html (Wave 2 global shelf, wired-live, global door cards,
   Waves 3–6 shelves, Google Account cards, Rejected Row — 403 KB) into a new page:
   "LOW SQUAD — THE GLOBAL CARDS". cards.html keeps Wave 1 (62 KB) + closing sections.
   Parser-verified: the moved range is div-balanced (net 0) and sits in its own wrap.
2. **feed.html → feed-counts.html** (NEW)
   Move lines 856–2291 (the ~35 FEED count/receipt cards, 219 KB) into
   "LOW SQUAD — FEED COUNTS & RECEIPTS". feed.html keeps the river (108 KB).
   Parser-verified: at line 855 the open-element stack is just html/body — clean cut.
3. **components.html → components-receipts.html** (NEW)
   Move lines 1188–1785 (the count + receipt family run, 133 KB) into
   "LOW SQUAD — THE RECEIPTS WALL". components.html keeps the demos (~303 KB).
   The moved range carries one extra `</div>` (it closes the page wrap opened at line 10):
   the new page opens its own wrap so the range balances; components.html gets a
   replacement `</div>` at the cut so its wrap still closes.

Every new page gets: house head (style.css, theme, manifest) + AdSense auto-ads snippet,
GO LIVE top bar, the full house nav, house-ad div + house-ads.js + Glanceia widget,
an H1 + intro card, a door card back to its parent page, and the CONNECTED DOORS mesh.

## CONNECTIONS CLOSED
- Door card left on each parent page pointing at its new page; door card on each new
  page pointing back (both-ways law).
- House nav: 6 links appended to the "MORE — HOUSE SYSTEM" group on EVERY page —
  cards-global, feed-counts, components-receipts, family-dedication, old-entertainment,
  free-template-lowsquad — so every one is one click from anywhere.
- Hub: a new "THE HOUSE, ORGANIZED — NEW ROOMS" card on index.html with doors to all 6.
- sitemap.xml: +3 entries (cards-global, feed-counts, components-receipts), lastmod 2026-12-19.
- search-index.json: +3 entries so FIND carries the new rooms.
- diaj.html: AdSense snippet added (187/188 → 188/188, plus the 3 new pages = 191/191).

## NOT TOUCHED (per orders)
- No numbers changed anywhere (Spotify prints stay exactly as they are).
- No phone numbers added; no LIVE claims; GO LIVE bar + Glanceia kept; podcast.xml untouched.
- Nothing deleted — every moved block still exists, on its new page, with a door back.

## ADDITION (Torrion, Dec 19 ~20:26 MST) — ON THE RECORD room
New page **accountability.html** — "⚖️ ON THE RECORD: ACCOUNTABILITY + KNOW YOUR RIGHTS":
- Video side: officially released public-record footage only, via official YouTube embeds,
  played uninterrupted — SDPD public records releases IA #2024-0398 (phone search, sustained
  findings) and IA 2019-0893 ("we don't have consent"), built from the department's own
  SB 1421 / AB 748 disclosures; plus the ACLU's own teaching videos (Know Your Rights —
  Stop and Frisk; BUSTED, the citizen's guide), embedded from the ACLU's own pages.
  Held material stays OUT, unnamed and untouched — per the standing cop-content law.
- Rights side: the rights stated plain (stopped in public / in a car / at your door /
  recording + if your rights were violated), drawn from the ACLU's published guides and
  framed as general information, NOT legal advice (fine-print card on the page).
  Help doors: ACLU Know Your Rights library, ACLU Stopped by Police, Utah Legal Services,
  Utah Legal Help, Utah Courts Self-Help Center. NO details of any private case anywhere.
- Cross-linked both ways with public-records.html (door card added there), hub card on
  index.html, nav link on every page, sitemap + search-index entries.

## NAV NOTES
- 7 new links appended to the MORE — HOUSE SYSTEM group on 187 pages (checklist anchor on
  most; licensing anchor on find/index/licensing/one-take; nav-tabs on family-dedication).
- golive.html / watch.html keep their compact utility navs by design — they route through
  FIND, so every new room is still within two clicks.
- feed-embed.html / free-template-lowsquad.html carry no sitenav (embed tool / template) —
  both are now linked from every house nav + the hub, so they are reachable in one click
  from anywhere; their own design is unchanged.

## PUBLISH
rsync build → repo (excluding builder-import/ and streamyard-intro-video.mp4),
commit "website expansion/organization pass", push, wait for Cloudflare Pages deploy,
public-verify: new pages HTTP 200 on the custom domain, hub shows the new doors,
repo-wide grep confirms every root .html carries the AdSense client id.
