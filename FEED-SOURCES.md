# FEED-SOURCES — THE MULTI-SOURCE FEED REGISTRY

Built Dec 16, 2026 (Torrion's key-point order, 22:51 MST + TikTok-card refinement 22:52 + BIGO lane add 22:53).
Registry for THE FEED (feed.html in this build) — the house river that sources our own posts
from every platform into one scroll, and feeds the crowd back out to every platform.

## THE DOCTRINE

- **Sourcing = official embeds and official public doors ONLY.** YouTube / TikTok / Rumble /
  Facebook / Instagram / Spotify embed players and door cards pointed at OUR OWN accounts'
  content. Never rip, download, or re-host another platform's files. Never embed anyone
  else's content as if it were ours.
- **Collaborator content** may join only via official embeds and only with credit by name on
  the card (credit law — e.g., Ilkan Ali panels credited by name). No collaborator card ships
  until its post ID is verified on the collaborator's own public page.
- **The TikTok card is the spine.** The scroll feels like scrolling his TikTok: full-screen
  vertical cards, swipe up, next video. TikTok embeds of @dequanpeee's own verified posts
  lead the mix; every other platform's card follows the SAME card design, so the whole river
  reads as one consistent scroll — one card design, every source.
- **The funnel is the point (BIGO lane doctrine):** their scroll → our live cards → the crowd
  lands on his lives. Entertainment scroll brings the crowd in; HIS LIVE CARDS sit inside the
  river (Night Owl Sessions card, BIGO room card, the LIVE ROOMS strip) so scrollers land on
  the lives, and views/reactions grow. Live cards print TRUE STATE ONLY — OFFLINE / intro
  slate when not live, never fake LIVE.
- **No fake For You feed.** TikTok offers no door to source a For You feed — the feed carries
  OUR verified posts and credited collaborator posts only. Nothing is faked.
- **PRIVACY BOUNDARY (Torrion's own line):** the feed is PUBLIC CONTENT ONLY. Nothing
  personal, no messages/DMs, no private account material ever enters the feed or this
  registry.

## REFRESH RULE (every cycle)

1. Crew opens OUR OWN public channel/account pages and reads the newest public post/video
   IDs directly off them.
2. Verified new IDs swap into the lead cards (TikTok first, then YouTube, then the rest);
   older verified cards rotate down the river — nothing is dropped, it reschedules down.
3. A platform whose public page cannot be read in a cycle ships a DOOR CARD instead of an
   embed and is marked UNVERIFIED below — the next cycle fills it. NEVER invent an ID, a
   URL, or a view count.

## AUTO-REFRESH RULE (standing — Torrion, Dec 16, 2026, 22:56 MST: "make sure it's automatically updated — updates, updates, updates")

- **Every builder round / upgrade-check cycle re-reads our own platforms' newest public
  posts** and swaps the feed's embed cards to the newest verified IDs — TikTok posts rotate
  newest-first, older verified cards rotate DOWN the river (nothing is dropped, it
  reschedules down), and the whole build re-QAs after the swap. The feed never sits stale.
- **Prefer self-updating embeds wherever a platform offers one.** The pattern is the YouTube
  uploads-playlist embed already in the river (`list=UUZ7SgzmMfkpfF0VJcV3oPxA`): YouTube
  itself keeps that card current with zero crew labor. When any other platform ships an
  equivalent self-updating shelf/player, it replaces the hand-swapped cards for that source.
- feed.html carries an honest build-date stamp ("RIVER BUILT — DEC 16, 2026") next to this
  rule — a build date only, never a fake live counter.

## CONTINUOUS PULL RULE (standing doctrine — Torrion, Dec 16, 2026, 23:10 MST: "always, always, always pull, pull, pull — the feed will never stop")

From this day forward the feed pulls CONSISTENTLY, forever, the way every major platform's
feed never stops:

- **Every builder round AND every 2-hour capability run re-pulls** our own platforms' newest
  public posts and swaps the newest VERIFIED IDs into the cards (the AUTO-REFRESH RULE above
  is the mechanism; this rule makes it permanent and non-negotiable — no cycle ships without
  a pull, even if the pull finds nothing new and the river stands as-is).
- **Self-updating embeds are the always-on layer.** Wherever a platform offers an embed that
  keeps itself current, that embed carries the card between crew pulls. In the river today:
  the YouTube uploads-playlist embed (`list=UUZ7SgzmMfkpfF0VJcV3oPxA` — YouTube itself keeps
  it current) and the Spotify show embed (the show player surfaces the newest episodes on
  its own). Any platform that ships an equivalent self-updating shelf/player gets wired the
  cycle it is verified — it replaces hand-swapped cards for that source.
- **The river never shows a dead card.** The feed-source health check (idea #172) runs with
  the pull: embed validity and source up/down are checked each cycle, and a dead embed swaps
  to a verified backup card (or an honest door card) in the same cycle — a broken player
  never sits in the scroll.
- **Scoopz joins the pull** (Dec 16, 2026, 23:10 MST order): Scoopz offers no embed, so its
  card is a door — and the pull still applies: every cycle re-reads his public Scoopz profile,
  and the card's "newest verified post" line swaps to the newest /v/ post verified that cycle.

## THE AUTO-FEED RULE (standing — Torrion, Dec 16, 2026, 23:35 MST: "make it to where auto feeds, just like every other platform — and everything else add on")

The river is no longer a fixed set of hand-placed cards. It is an ENGINE, and this rule is
its operating law:

- **ONE DATA SOURCE — `feed-data.json`** (build root) carries every verified river + world
  source as structured entries (platform, creator, title, official embed or door URL,
  type player/door/native, hashtag set, verified date, status, backupId). It was extracted
  from the registry-verified static cards (54 entries at build: river 37 — TikTok 4,
  YouTube 6, house-library natives 10, games 3, doors 12, Spotify 1, Pinterest widget 1;
  world 17). **feed.html, every feed-box instance, feed-embed.html, the search page's feed
  strip and the start page's feed strip ALL read this one file** via `feed-engine.js`.
- **THE CONTINUOUS PULL IS NOW MECHANIZED CREW-SIDE:** every builder round AND every
  2-hour capability run refreshes `feed-data.json` from the newest verified posts (the
  CONTINUOUS PULL RULE above, executed as a data edit, not a page edit): verify the new
  post on the platform's own public page → add/rotate its entry in the data (newest first,
  older entries rotate DOWN, nothing dropped) → mark a dead source `status:"dead"` with
  its `backupId` pointing at the verified backup entry → re-run QA. Pages pick the new
  data up on their own cycle — no page edit is needed for a freshness swap ever again.
- **WHILE A PAGE IS OPEN, IT SELF-REFRESHES:** the engine re-fetches `feed-data.json`
  every 10 minutes; new verified entries prepend quietly at the top of the river, and a
  source marked dead is swapped in place for its backup — no reload, no dead cards.
- **ENDLESS RIVER:** feed.html reveals cards in batches of 6 as the visitor scrolls
  (IntersectionObserver sentinel inside the scroll shell); native clips play through IN
  FULL and only at their natural end does the river glide to the next card (the
  let-it-play-through law — the engine removes `loop` and listens for `ended`).
  **LIVE-ON-ARRIVAL (Dec 17, 2026):** platform players obey the same law — they swap
  in and play as their card scrolls into view, pause on scroll-out, and glide at
  their natural end, inside a two-player live window (in-view + next). The full
  per-platform table is the LIVE-ON-ARRIVAL section of this registry.
- **FALLBACK LAW:** the static cards stay baked into every page. If the data fetch fails,
  the page renders exactly as shipped — the engine enhances, it never gates.
- **MACHINE PIPES — what can poll itself, honestly stated:**
  - **YouTube (flagship UCZ7SgzmMfkpfF0VJcV3oPxA):** YouTube's public channel RSS
    pattern is `https://www.youtube.com/feeds/videos.xml?channel_id=<CHANNEL_ID>` —
    the flagship's feed URL on that pattern is
    `https://www.youtube.com/feeds/videos.xml?channel_id=UCZ7SgzmMfkpfF0VJcV3oPxA`.
    A live read was attempted this run (Dec 16, 2026) and the fetch route returned an
    upstream 503, so the pipe is **pattern-known, live-read UNVERIFIED this run** — it is
    the first candidate for a future server-side poller, and nothing in the build depends
    on it yet. (The uploads-playlist embed, already in the river, remains the verified
    self-updating YouTube layer.)
  - **Spotify (show 7u7QqjFqAwVIlSfOm41Xmy):** Spotify publishes NO public RSS feed for
    a show on its own pages; a show's RSS exists only if the creator enables one in
    Spotify for Podcasters, and no public RSS URL for this show is in hand — **UNVERIFIED /
    not public**. The show embed (which surfaces newest episodes itself) stays the layer.
  - **TikTok, Instagram, Facebook, Scoopz, Rumble, Kick, BIGO, Pinterest:** no public
    machine pipe is offered for our accounts — these remain **crew-verified pulls** (read
    the newest post ID off the public page, swap the data entry), exactly as the
    CONTINUOUS PULL RULE describes. Never rip a feed; official pipes + verified pulls only.

## SEARCH FROM INSIDE, STAY INSIDE (standing design law — Torrion, Dec 16, 2026, 22:56 MST)

His words: "like how Facebook has — if you hit a link then you can search it from inside of
Facebook — I want our website to be like that. You can search something and then you can stay
on it from our website."

- **PERSISTENT SEARCH:** the house search lives in the shared nav on EVERY page (nav search
  box → find.html), searching the whole house and landing the visitor on the door — never
  off-site. find.html indexes every house page (title + door + one-line description taken
  from the page itself).
- **STAY INSIDE:** house pages link to house pages. Platform content opens INSIDE our pages
  as embed cards/viewers (the feed pattern) wherever an official embed exists, instead of
  bouncing the visitor out. Where a door must go out (e.g., the OnePay app), it opens from a
  house card that keeps the house one tap back.

## THE SOURCES

| # | Platform | Our account / channel | Embed method | Status (Dec 16, 2026 run) |
|---|----------|----------------------|--------------|---------------------------|
| 1 | TikTok | @dequanpeee | Official blockquote embed (`tiktok-embed` + embed.js) | ✅ VERIFIED — 4 posts read live off TikTok this run (IDs below) |
| 2 | YouTube (flagship) | LOW SQUAD @LOWSQUAD602 — UCZ7SgzmMfkpfF0VJcV3oPxA | iframe embed (videos + Shorts + uploads playlist) | ✅ VERIFIED — 4 video IDs via youtube.com this run + uploads playlist embed keyed to the channel ID |
| 3 | Spotify | LOW SQUAD Podcast — show 7u7QqjFqAwVIlSfOm41Xmy | Official show embed iframe (talking-only lane) | ✅ VERIFIED — show page read live this run |
| 4 | YouTube (second / live door) | @LOWSQUAD-602 — UCxQDyLGBGfK9o3ZpIgnpwBQ | iframe embed when verified; door card until then | ⚠️ UNVERIFIED this run — door card shipped; next cycle reads its public page and fills embeds |
| 5 | Rumble | @Dequanpee — channel c-11589514 | Rumble embed player when a video ID is verified; door card until then | ⚠️ DOOR — re-tested Dec 16, 23:12 sweep: rumble.com is blocked to this worker's fetch (policy), so no video ID could be verified; door card stays, blocker in the sweep ledger below |
| 6 | Instagram | @dequanpee | Official blockquote embed (`instagram-media` + embed.js) exists; door card until a logged-out render verifies | ⚠️ DOOR — re-tested Dec 16, 23:12 sweep: route confirmed on Meta's own docs, render still unverified logged-out; newest verified reel Dg_qK5rPVyl (WE ON RUMBLE NOW, posted Dec 15 19:40 — page opened this sweep) linked on the card |
| 7 | Facebook | Main Page 61594695819515 | Official Embedded Video Player iframe (`facebook.com/plugins/video.php`) | ✅ PLAYER — upgraded Dec 16, 23:12 sweep: newest verified Page reel 1675601320726781 (StreamYard intro reel, posted Dec 16 12:13; reel page opened this sweep, author = the main Page) plays in feed card 25 |
| 8 | BIGO | LOW SQUAD — BIGO ID 1016p | NO rich public embed feed exists — official door/room cards only, never rip streams | ✅ DOOR BY DESIGN — room card inside the river + LIVE ROOMS strip |
| 9 | Kick | torrion29 | Official live player iframe (`player.kick.com/<channel>` — Kick Help Center embedding guide) | ✅ PLAYER — upgraded Dec 16, 23:12 sweep: feed card 30 embeds player.kick.com/torrion29 (live channels only; off-air it holds the channel, wakes on live — no LIVE printed until then) |
| 10 | Twitch | lowhancho | Door card in the river (official player window rides CHANNELS) | ✅ DOOR BY DESIGN — rides the live-doors card |
| 11 | X | @lowkeylocco29 | Door card | ✅ DOOR BY DESIGN — rides the live-doors card |
| 12 | Scoopz | @dequanpee (handle @dequanpee4dfa9) — display name LOW SQUAD | NO official embed/share player exists (checked live Dec 16, 2026 run) — labeled LIVE CARD (door card) to the verified profile + newest verified post | ✅ VERIFIED — profile read live this run (LOW SQUAD, 146 posts); newest verified post /v/5034284980087 (PEER SUPPORT IS LIVED EXPERIENCE — refreshed Dec 16, 23:12 sweep; profile re-read Dec 17, 01:34 MST run: still 146 posts, 689 followers, 508 following — river stands verified-current, no swap needed; re-read again Dec 17, 03:34 MST run #4: still 146 posts, 689 followers, 508 following, newest post still PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 17, 05:34 MST run #5: still 146 posts, 689 followers, 508 following, newest post still PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 17, 07:34 MST run #6: still 146 posts, 689 followers, 508 following, newest post page opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 17, 09:34 MST run #7: still 146 posts, 689 followers, 508 following, newest post page opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 17, 11:34 MST run #9: still 146 posts, 689 followers, 508 following, newest post page opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 17, 13:34 MST run #10: still 146 posts, 689 followers, 508 following, newest post page opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 17, 15:34 MST run #11: still 146 posts, 689 followers, 508 following, newest post still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 17, 19:34 MST run #12: still 146 posts, 689 followers, 508 following, newest post page opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 17, 21:34 MST run #13: profile re-read live — still 146 posts, 689 followers, 508 following, newest post still PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 17, 23:34 MST run #14: profile re-read live — still 146 posts, 689 followers, 508 following, newest post still PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 18, 01:34 MST run #15: profile re-read live at thescoopz.com/@dequanpee4dfa9 (the www.scoopz.com address redirects off-platform; the live profile door is thescoopz.com) — still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 18, 03:34 MST run #16: profile re-read live at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 18, 05:34 MST run #23: profile re-read live at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 18, 07:34 MST run #30: profile re-read live at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 18, 09:34 MST run #36: profile re-read live at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 18, 11:34 MST builder-capability-expansion-2h run: profile re-read live at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post still PEER SUPPORT IS LIVED EXPERIENCE /v/5034284980087 — river verified-current, no swap needed; re-read again Dec 18, 13:34 MST builder-capability-expansion-2h run: profile re-read live at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post still PEER SUPPORT IS LIVED EXPERIENCE /v/5034284980087 — river verified-current, no swap needed; re-read again Dec 18, 15:34 MST builder-capability-expansion-2h run: profile re-read live at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post still PEER SUPPORT IS LIVED EXPERIENCE /v/5034284980087 — river verified-current, no swap needed; re-read again Dec 18, 17:34 MST builder-capability-expansion-2h run: profile re-read live at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 18, 19:34 MST builder-capability-expansion-2h run: profile re-read live at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 19, 05:34 MST builder-capability-expansion-2h run: profile re-read live via live browser 05:35–05:37 MST at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed); re-read again Dec 18, 21:34 MST builder-capability-expansion-2h run: profile re-read live at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 18, 23:34 MST builder-capability-expansion-2h run: profile re-read live at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 19, 01:34 MST builder-capability-expansion-2h run: profile re-read live at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 19, 03:34 MST builder-capability-expansion-2h run: profile re-read live via live browser 03:35–03:39 MST at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 19, 07:34 MST builder-capability-expansion-2h run: profile re-read live via live browser 07:36–07:37 MST at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 19, 09:34 MST builder-capability-expansion-2h run: profile re-read live via live browser 09:35 MST at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 19, 11:34 MST builder-capability-expansion-2h run: profile re-read live at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post still PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed). re-read again Dec 19, 13:34 MST builder-capability-expansion-2h run: profile re-read live at thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, newest post still PEER SUPPORT IS LIVED EXPERIENCE /v/5034284980087 — river verified-current, no swap needed). Card in feed.html river + world.html shelf; re-read again Dec 19, 17:34 MST builder-capability-expansion-2h run (17:35-17:36 MST live browser): still 146 posts, 689 followers, 508 following, newest still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 20, 01:34 MST builder-capability-expansion-2h run (01:35-01:36 MST live browser): still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 20, 03:34 MST builder-capability-expansion-2h run (03:36-03:37 MST live browser): still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 20, 05:34 MST builder-capability-expansion-2h run (05:35-05:36 MST live browser): still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 20, 07:34 MST builder-capability-expansion-2h run (07:35-07:36 MST live browser): still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed  ; re-read again Dec 20, 09:34 MST builder-capability-expansion-2h run (09:35-09:37 MST live browser): still 146 posts, 689 followers, 508 following, newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed; re-read again Dec 20, 13:34 MST builder-capability-expansion-2h run (13:35-13:37 MST live browser): still 146 posts, 689 followers, 508 following, BUT the newest post now resolves under a NEW ID /v/01KCRSKB7DFG6J4S48C1C6WQKZ (same PEER SUPPORT IS LIVED EXPERIENCE post, caption verified live this run) — the old /v/5034284980087 ID was swapped to the new verified ID in feed.html, feed-data.json, feed-embed.html, world.html and components.html the same run; river verified-current on the new ID |
river verified-current on the new ID |
| 12b | Scoopz re-read — Dec 20, 2026, 15:34 MST builder-capability-expansion-2h run (live browser 15:35–15:38 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following; newest post opened this run at /v/5034284980087 (PEER SUPPORT IS LIVED EXPERIENCE, caption verified live) — NOTE: the 13:34 run read the same post under /v/01KCRSKB7DFG6J4S48C1C6WQKZ and the river carries that ID (13 instances, 0 of the old ID in feed files); both IDs appear to resolve to the same post, so NO swap this run — discrepancy logged, next run re-checks which ID the profile links |
| 12d | Scoopz re-read — Dec 20, 2026, 19:34 MST builder-capability-expansion-2h run (live browser 19:35–19:37 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following; newest post opened this run at /v/5034284980087 (PEER SUPPORT IS LIVED EXPERIENCE, caption verified live) — third consecutive profile-link confirmation of the numeric ID (15:34 + 17:34 + 19:34) — river verified-current on the numeric ID, no swap needed |
| 12e | Scoopz re-read — Dec 20, 2026, 21:34 MST builder-capability-expansion-2h run (live browser 21:36–21:38 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following; newest post opened this run at /v/5034284980087 (PEER SUPPORT IS LIVED EXPERIENCE, caption verified live) — fourth consecutive profile-link confirmation of the numeric ID (15:34 + 17:34 + 19:34 + 21:34) — river verified-current on the numeric ID, no swap needed |
| 12f | Scoopz re-read — Dec 21, 2026, 01:34 MST builder-capability-expansion-2h run (live browser 01:36–01:38 MST) | thescoopz.com/@dequanpee4dfa9 — profile rendered fully: still 146 posts, 689 followers, 508 following; newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — fifth consecutive profile-link confirmation of the numeric ID (Dec 20 15:34 + 17:34 + 19:34 + 21:34 + this run); river carries the numeric ID (15 instances across feed files, 0 of the one-time alpha ID) — river verified-current, no swap needed |
| 12g | Scoopz re-read — Dec 21, 2026, 03:34 MST builder-capability-expansion-2h run (live browser 03:35–03:36 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following (36 Circles also shown); newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — sixth consecutive profile-link confirmation of the numeric ID (Dec 20 15:34 + 17:34 + 19:34 + 21:34 + Dec 21 01:34 + this run); river verified-current, no swap needed |
| 12h | Scoopz re-read — Dec 21, 2026, 05:34 MST builder-capability-expansion-2h run (live browser 05:35–05:36 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following; newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — seventh consecutive profile-link confirmation of the numeric ID (Dec 20 15:34 + 17:34 + 19:34 + 21:34 + Dec 21 01:34 + 03:34 + this run); river verified-current, no swap needed |
| 12i | Scoopz re-read — Dec 21, 2026, 09:34 MST builder-capability-expansion-2h run (live browser 09:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following; newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — eighth consecutive profile-link confirmation of the numeric ID (Dec 20 15:34 + 17:34 + 19:34 + 21:34 + Dec 21 01:34 + 03:34 + 05:34 + this run); river verified-current, no swap needed |
| 12j | Scoopz re-read — Dec 21, 2026, 11:34 MST builder-capability-expansion-2h run (page fetch 11:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following (36 Circles also shown); newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — ninth consecutive confirmation of that newest post (Dec 20 15:34 + 17:34 + 19:34 + 21:34 + Dec 21 01:34 + 03:34 + 05:34 + 09:34 + this run); the post's numeric link ID was not exposed in this run's fetched text, so no ID change is claimed and none is needed — river verified-current, no swap needed |
| 12k | Scoopz re-read — Dec 21, 2026, 13:34 MST builder-capability-expansion-2h run (page fetch 13:36 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following (36 Circles also shown); newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — tenth consecutive confirmation of that newest post (Dec 20 15:34 + 17:34 + 19:34 + 21:34 + Dec 21 01:34 + 03:34 + 05:34 + 09:34 + 11:34 + this run); the post's numeric link ID was not exposed in this run's fetched text, so no ID change is claimed and none is needed — river verified-current, no swap needed |
| 12l | Scoopz re-read — Dec 21, 2026, 17:34 MST builder-capability-expansion-2h run (page fetch 17:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following (36 Circles also shown); newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — eleventh consecutive confirmation of that newest post (Dec 20 15:34 + 17:34 + 19:34 + 21:34 + Dec 21 01:34 + 03:34 + 05:34 + 09:34 + 11:34 + 13:34 + this run); the post's numeric link ID was not exposed in this run's fetched text, so no ID change is claimed and none is needed — river verified-current, no swap needed |
| 12m | Scoopz re-read — Dec 21, 2026, 19:34 MST builder-capability-expansion-2h run (page fetch 19:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following (36 Circles also shown); newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — twelfth consecutive confirmation of that newest post (Dec 20 15:34 + 17:34 + 19:34 + 21:34 + Dec 21 01:34 + 03:34 + 05:34 + 09:34 + 11:34 + 13:34 + 17:34 + this run); the post's numeric link ID was not exposed in this run's fetched text, so no ID change is claimed and none is needed — river verified-current, no swap needed |
| 12n | Scoopz re-read — Dec 21, 2026, 21:34 MST builder-capability-expansion-2h run (page fetch 21:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following (36 Circles also shown); newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — thirteenth consecutive confirmation of that newest post (Dec 20 15:34 + 17:34 + 19:34 + 21:34 + Dec 21 01:34 + 03:34 + 05:34 + 09:34 + 11:34 + 13:34 + 17:34 + 19:34 + this run); the post's numeric link ID was not exposed in this run's fetched text, so no ID change is claimed and none is needed — river verified-current, no swap needed |
| 12o | Scoopz re-read — Dec 21, 2026, 23:34 MST builder-capability-expansion-2h run (page fetch 23:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following (36 Circles also shown); newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — fourteenth consecutive confirmation of that newest post; the post's numeric link ID was not exposed in this run's fetched text, so no ID change is claimed and none is needed — river verified-current, no swap needed |
| 12p | Scoopz re-read — Dec 22, 2026, 01:34 MST builder-capability-expansion-2h run (page fetch 01:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following (36 Circles also shown); newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — fifteenth consecutive confirmation of that newest post; the post's numeric link ID was not exposed in this run's fetched text, so no ID change is claimed and none is needed — river verified-current, no swap needed |
| 12q | Scoopz re-read — Dec 22, 2026, 03:34 MST builder-capability-expansion-2h run (page fetch 03:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, 36 Circles; newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — sixteenth consecutive confirmation of that newest post; the post's numeric link ID was not exposed in this run's fetched text, so no ID change is claimed and none is needed — river verified-current, no swap needed |
| 12r | Scoopz re-read — Dec 22, 2026, 11:34 MST builder-capability-expansion-2h run (page fetch 11:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, 36 Circles; newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — the post's numeric link ID was not exposed in this run's fetched text, so no ID change is claimed and none is needed — river verified-current, no swap needed. This run's live-feed capability gain: FEED DOOR-STATUS BOARD (Idea #3366) — the registry grouped by each entry's own doorStatus family (DOOR 118 / NO DOOR STATUS 96 / IN WIRING 7 / OFFLINE 3 of 233), so every door's honest state is readable in one board without any label upgrading into a live claim |
| 12y | Scoopz re-read — Dec 22, 2026, 21:34 MST builder-capability-expansion-2h run (page fetch 21:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, 36 Circles; newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — river verified-current, no swap needed. This run's live-feed capability gain: FEED SURFACE-TYPE MATRIX (Idea #3602) — the registry crossed surface x type in one true matrix (240 entries: river 83 / cards 130 / world 27 against door 162 / player 59 / native 18 / widget 1), so the river's full shape is readable at a glance without any label upgrading into a live claim |
| 12z | Scoopz re-read — Dec 22, 2026, 23:34 MST builder-capability-expansion-2h run (page fetch 23:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, 36 Circles; newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — river verified-current, no swap needed. This run's live-feed capability gain: FEED HASHTAG-QUAD BOARD (Idea #3671) — the registry grouped by its first-four-hashtag quad in one true board (240 entries: 235 distinct quads, top quad x5, 0 short-tag, 1,252 hashtags total), so every entry's opening spread is readable at a glance without any label upgrading into a live claim |
| 12aa | Scoopz re-read — Dec 23, 2026, 17:34 MST builder-capability-expansion-2h run (page fetch 17:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, 36 Circles; newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — river verified-current, no swap needed. This run's live-feed capability gain: FEED FIELD-COVERAGE BOARD (Idea #3806) — the registry counted per optional wiring field (241 entries: sourceUrl 216, doorTitle 162, doorDesc 162, buttons 162, doorStatus 138, kind 60, embedSrc 52, aspect 52, embedTitle 52, embedAllow 49, src 19, thumb 12, tkId 7, tkCite 7, profileUrl 1, backupId 0 printed plain, never upgraded), so what each card actually carries is readable in one board without any label upgrading into a live claim |
| 13 | StreamYard | Studio / production door (account-side; no public channel claimed) | NO persistent public embed for regular broadcasts — official Help (read live Dec 16, 2026, 23:13 run): a live broadcast "cannot be embedded yet"; finished recordings embed after the stream from the account's Past Broadcasts code; On-Air webinars have a hosted watch page + a NEW embed code per event | ✅ STUDIO DOOR — room cards added to feed.html LIVE ROOMS strip + live.html strip, and a full #streamyard-studio card on live.html dooring to the YouTube + Rumble watch doors with both official Help routes linked. No event/recording code in hand, so no player is faked and no LIVE is printed |

## VERIFIED IDS IN THE RIVER (Dec 16, 2026 run)

- **TikTok (@dequanpeee)** — each page fetched live this run, resolved under his account:
  - 7720023966198336798 — LEVELING UP (posted Dec 16, 2026)
  - 7720023606436072735 — PEER SUPPORT CIRCLE (posted Dec 16, 2026)
  - 7720024312767593759 — STUDIO SESSION (posted Dec 16, 2026; page names author @dequanpeee)
  - 7719652365669764382 — house shelf clip (also in THE SCROLL / CINEMA)
- **YouTube flagship (@LOWSQUAD602)** — watch URLs returned by youtube.com this run:
  - a3Usg9zZx5A — January 6 Capitol Riot: Police Bodycam Footage Revealed 🚨 | LOW SQUAD BODYCAM FILES
  - LBEIi7N9CPI — Shorts: LOW SQUAD — After Dark (Teaser) — Night Owl's Up. We Live.
  - Puf2DTaup1I — Shorts: LOW SQUAD — After Dark (Teaser) — HQ After Dark
  - vhkYlfK48Q0 — LOW SQUAD Team Teaser — SAME GRIND. HIGHER VIBES.
  - Uploads playlist embed: list=UUZ7SgzmMfkpfF0VJcV3oPxA (the flagship's own uploads shelf)
- **Spotify** — show embed: open.spotify.com/embed/show/7u7QqjFqAwVIlSfOm41Xmy
  (show page read live this run: "LOW SQUAD Podcast with Torrion Porter (LOW-KEY)")
- **Facebook (main Page 61594695819515)** — added Dec 16, 23:12 sweep, reel page opened live:
  - 1675601320726781 — StreamYard intro reel (posted Dec 16, 2026, 12:13) — plays in feed
    card 25 via the official plugins/video.php player
- **Instagram (@dequanpee)** — newest verified reel, both pages opened live in the 23:12 sweep:
  - Dg_qK5rPVyl — WE ON RUMBLE NOW (bodycam reaction; posted Dec 15, 2026, 19:40) — linked
    on the IG door cards (feed 23 + world 16); Dg_nc5nT7wv (posted Dec 15, 19:16) rotated down
- **Scoopz (@dequanpee4dfa9)** — profile + post pages opened live in the 23:12 sweep:
  - /v/5034284980087 — PEER SUPPORT IS LIVED EXPERIENCE (newest post on the profile;
    /v/5032522279297 THE HOOK rotated down)

## FEEDABLE OUTWARD

- THE FEED promo block appended to the website post queue
  (~/workspace/goals/low-squad-website-promotion-posts/hidden_files/website-post-queue.md)
  so the fan-out carries the feed door onto the platforms — POST ONCE, it goes everywhere.
- **OWED LINKTREE ADD:** "📱 THE FEED — SCROLL THE SQUAD" → the feed door (code build
  feed.html door reference; swaps to the public feed URL the day the code build serves the
  live domain). Linktree edit is a separate owner action — not attempted here.
- DBMG mirror of feed.html still owed in an owner builder session, same as every door page.

## THE WORLD SOURCES (world.html — THE WORLD FEED, added Dec 16, 2026, 23:04 MST order)

Torrion's order: African-platform cards and Chinese/global-platform cards as live cards in
our scroll, plus the funny public videos people post everywhere — a visitor logs in and
scrolls ALL of it on our live card, pure entertainment. Same door as the main river:
**official embeds + official doors only.** An embed plays the real post on OUR card, in OUR
house, streams from the source, credit rides with the creator, views count at the source.
Never download, rip, or re-host anyone's video file; never copy a platform's code or design.

world.html ships standalone this run (15 cards: 8 global doors + 6 funny-rail embeds + 1
Instagram door card). **UPDATE (Dec 16, 2026, 23:11 MST run):** a 16th card joined the
shelf — SCOOPZ (see source #12 in THE SOURCES): his own verified profile, door card by
design (no Scoopz embed exists), newest verified post THE HOOK linked on the card. **RIVER INTEGRATION IS THE NEXT ROUND'S STEP:** a WORLD card inside
feed.html pointing at world.html — logged, not yet built (other builds were editing
feed.html/index.html during this run).

### Global doors on world.html (all from the verified global sweep, Dec 15, 2026)

| Platform | Lane / region | Official door | Our state (honest) |
|----------|---------------|---------------|--------------------|
| Afripods | Podcasts · Africa-wide (30+ countries), Kenya-founded | https://afripods.com (verified live Dec 16 run) | ⚠️ DOOR IN THE WIRING — first Africa hook in the sweep queue; NO account claimed |
| Kwai | Short video + live · LatAm (Brazil stronghold), SEA, MENA | https://www.kwai.com (verified live) | ⚠️ DOOR IN THE WIRING — hook queued |
| Likee | Short video + live · global (BIGO Technology / JOYY — BIGO family) | https://likee.video (domain resolved + page fetched live; JS app shell, no extractable text) | ⚠️ DOOR IN THE WIRING — hook queued |
| Kumu | Live + community · Philippines + diaspora (18M+ registered, per its own homepage read this run) | https://www.kumu.ph (verified live) | ⚠️ DOOR IN THE WIRING — hook queued |
| Clapper | Short video + live + audio rooms · US, 80+ countries | https://www.clapperapp.com (verified live) | ⚠️ DOOR IN THE WIRING — hook queued |
| Moj | Short video · India, 15+ languages (ShareChat) | https://mojapp.in (verified live) | ⚠️ DOOR IN THE WIRING — FLAGGED: creator verification asks a confirmed phone number (CEO's tap if it blocks) |
| Yalla | Voice rooms + social gaming · MENA (Dubai, Yalla Group) | https://www.yalla.com (verified live — Yalla Group official site) | ⚠️ DOOR IN THE WIRING — hook queued; Google-door confirmation happens at hook time per the sweep flag |
| MICO | Live + social · global, MENA flagship · 18+ | https://www.micoworld.net (VERIFIED Dec 16, 23:12 sweep — MICO's own terms page read live on the domain; App Store seller links point to the same domain) | ✅ DOOR LINK LIVE on the card — account hook still queued, no presence claimed |

### THE FUNNY RAIL (world.html cards 9–15)

The entertainment shelf: public funny/entertainment videos from OTHER creators, via official
embeds ONLY, every ID verified live on the creator's own public post page during the run,
creator credited by name on the card, caption honest ("from TikTok/YouTube — plays here,
counts there"). Grown-adults content only — no kids-led content, nothing held/garbled.

VERIFIED IDS IN THE RAIL (Dec 16, 2026 run — each page fetched live this run):
- **TikTok — Khaby Lame (@khaby.lame, verified account)**:
  - 7714392424071630094 — "The future looks bright" (Dec 1, 2026; page read live in the Dec 16, 23:12 sweep: author khaby.lame ✓, 99.5M plays at source — swapped in for 6961405079870115077, which rotated out this sweep)
  - 7262742676338937121 — "Maybe I should change sport" (with David Beckham; read live ✓)
  - 7611615657754381599 — "Very refreshing, thank you man" (read live ✓)
- **YouTube — Key & Peele (Comedy Central)**:
  - Dd7FixvoKBw — "Substitute Teacher - Key & Peele" (watch page read live ✓)
  - WLAq3JVJ6Ho — "Substitute Teacher Pt. 2 - Key & Peele" (read live ✓)
- **YouTube — Trevor Noah (Netflix Is A Joke)**:
  - Vcv5_3fQRNc — "Trevor Noah Orders His First Taco | Netflix Is A Joke" (read live ✓)
- **Instagram — DOOR CARD, not an embed:** IG embeds do not render reliably logged-out (the
  same documented finding as the main river's IG card), so the rail's Instagram shelf rides
  the house Instagram door (instagram.html) until an embed verifies clean.

### FUNNY RAIL REFRESH RULE (every cycle)

1. Crew picks fresh public funny/entertainment posts (grown-adults only) and opens each
   candidate's public post page; the ID is read off that page — never off a listicle,
   a search snippet, or memory.
2. Verified new embeds swap into the rail; the creator's name goes on the card before the
   card ships — credit always, no exceptions. Older verified cards rotate down or retire to
   make room — embeds only, nothing is ever downloaded or re-hosted to keep it.
3. A source that cannot be verified in a cycle ships a labeled DOOR CARD instead (the
   Instagram pattern). NEVER invent an ID, a URL, or a view count.

## STAGING NOTE

The code build does not yet serve the live domain. Nothing in this registry is claimed
public-live; every embed points at a verified public post on the platform itself.

## THE FREE CARDS REGISTRY (cards.html — THE FREE CARDS SHELF, added Dec 16, 2026, 23:08 MST order)

Torrion's order: "find all these other free cards that people are using on their websites —
free cards that's wired into their shit. Find them and use them." The crew scouted the free
embeddable card/widget ecosystem (social feed walls, video walls, music players, live chat,
countdown/event cards, review cards, donation/support widgets, booking cards, weather/radio
players, share kits) and verified every candidate on the PROVIDER'S OWN pricing/terms pages
(checked Dec 16, 2026). **The free law applied:** free = $0 forever tier, no card-on-file,
no trial-that-converts, and basic use that does not break — a free tier that switches off
after a few hundred views, holds its main feature hostage, or forces third-party ads onto
our pages FAILS and is named OUT below. A small "powered by" credit line is the disclosed
rent on the passing cards and is stated on the card itself. Methods + official embeds only —
no provider's code or design assets were copied; every wired widget is the provider's own
official snippet/iframe pattern. Wave 1 totals as built: 5 wired live, 7 door cards, 10 named out (22 providers). Wave 2 (global, 20 more providers) is registered after the Wave 1 tables below; the FREE CARDS REFRESH RULE governs both waves.

### WIRED LIVE on cards.html (no account, no key — render now)

| Card | Provider | What it does | Free verdict + evidence (provider's own pages, Dec 16, 2026) |
|------|----------|--------------|----------------------------------------------------------------|
| Home Base Weather (SLC) | WeatherWidget.io | 7-day forecast box for Salt Lake City | ✅ VERIFIED $0 ALL THE WAY — weatherwidget.io: "free to be used in any website, personal or commercial. You do not even need to sign up or give your email." Terms keep the forecast7.com link (kept, disclosed on the card); up to 35 locations/website |
| Nevada Weather (Las Vegas) | WeatherWidget.io | 7-day forecast box for Las Vegas | ✅ Same verdict/terms as above — second city inside the same allowance |
| The Night Owl Countdown | TickCounter | Countdown to the next Night Owl Session (9 PM CT nightly; page JS aims the provider's dynamic widget at the next session, America/Chicago) | ✅ VERIFIED $0 ALL THE WAY — tickcounter.com's own widget API docs: dynamic widgets are built in code with no account; unlimited counters/views; free widgets carry a small link to TickCounter (disclosed on the card; removal is a paid extra) |
| The SoundCloud Player | SoundCloud | Official profile player for the CEO's SoundCloud (soundcloud.com/torrionporter — the profile the Linktree hub carries) | ✅ VERIFIED FREE PLATFORM FEATURE — SoundCloud's Share → Embed player; its Widget API/oEmbed need no credentials at all (per SoundCloud's developer docs as surfaced this run); plays count on SoundCloud |
| The Universal Share Kit | AddToAny | Share buttons (Facebook, X, Threads, WhatsApp, Telegram, email, copy link + universal menu) | ✅ VERIFIED $0 ALL THE WAY — AddToAny's own listing: "AddToAny is free — no signup, no login, no accounts to manage"; there is NO paid tier — the whole product is free |

### DOOR CARDS on cards.html (verified free — one signup activates; never claimed live)

| Card | Provider | Free verdict + evidence | Exact activation step |
|------|----------|-------------------------|-----------------------|
| Live Chat | Tawk.to | ✅ Core product $0 forever: unlimited agents/chats/websites/history, no credit card (tawk.to pricing/add-on pages). Free widget carries a "Powered by tawk.to" badge — removal is a $29/mo add-on; chat itself never meters | Sign up free → create a property for the house → copy their embed snippet → crew pastes it house-wide |
| The Social Wall | SociableKIT | ✅ Free plan is a standing plan (since 2014): 1 source, 1 widget, 2,000 views/mo, no credit card; past the view line the feed KEEPS displaying; small "Powered by SociableKIT" link (sociablekit.com free-plan pages) | Sign up free → connect ONE source first (main Facebook Page) → paste embed into the card |
| The Ko-fi Button | Ko-fi | ✅ $0/month; Ko-fi Free mode = 0% service fee on one-time tips + goals, 5% on memberships/monthly tips/shop/commissions; Stripe/PayPal processing applies on top (ko-fi.com/pricing + help.ko-fi.com fee table). New pages DEFAULT to Standard mode (5% on everything) | Sign up free → Settings → Payment → switch Standard OFF → connect Stripe/PayPal (CEO's money tap) → copy the website widget |
| The Zeffy Form Embed | Zeffy | ✅ 100% free: "no platform fees, no transaction fees, no credit card fees — ever" (zeffy.com); funded by optional donor tips; forms embed on any website. House org already stands; form rides pay.html today | Zeffy dashboard → Squad House form → Share → copy embed code → crew pastes it on cards.html + squad-house.html |
| Book a Peer Session | Calendly | ✅ Free plan is a standing $0 plan: 1 event type, 1 calendar, unlimited 1:1 bookings, embeddable booking page; paid trials fall back to Free rather than charging (calendly.com/pricing). Free booking page carries Calendly branding | Sign up free → create the "Peer Support Session" event → copy the inline embed → crew pastes it into the Care Desk flow |
| The Discord Widget | Discord | ✅ Official platform feature, $0: Server Settings → Widget gives a premade iframe showing online members + join button (discord.com's own widget announcement/docs). No house Discord server exists yet | CEO opens the house Discord server → Server Settings → Widget → Enable + pick invite channel → copy premade iframe → crew pastes it |
| Find the House (Map) | Google Maps | ✅ Official Share → Embed a map iframe: no API key, no Cloud project, no billing; Google's Geo Guidelines: embedding a map needs no permission. The embed src is generated inside Google Maps and is never hand-typed (house never guesses URLs) | Open Salt Lake City in Google Maps → Share → Embed a map → Copy HTML → crew pastes the iframe |

### CHECKED AND OUT (named with the reason — provider's own pages, Dec 16, 2026)

| Provider | Reason OUT |
|----------|-----------|
| Elfsight | Free plan = 200 views/app/month, then the widget TEMPORARILY DEACTIVATES; Elfsight branding on free (elfsight.com/pricing + help center). Basic use breaks |
| Tagembed | Free plan = 300 views/month + Tagembed branding; TikTok/YouTube/Pinterest feeds not on the free tier at all (tagembed.com/price) |
| Juicer | Free plan = Juicer branding + ~300 views/month allowance; X/LinkedIn/hashtag sources are a 1-week TRIAL on free (juicer.io/pricing + plan listings) |
| Common Ninja | Free plan = 1 widget, 200 pageviews/month, Common Ninja branding (commoninja.com plan tables) |
| POWR | Every free app wears the POWR logo — "Remove POWR Logo" is the headline paid feature; free Social Feed = 1 channel / 6 posts / 24h refresh (powr.io app pricing pages) |
| Disqus | Free Basic plan REQUIRES a top ad placement for Disqus's own ads on our pages (about.disqus.com getting-started). Our ad space is ours. (A free Plus exists for eligible small nonprofits by application — not a self-serve $0 route; noted, not used) |
| Buy Me a Coffee | Free to start but a flat 5% platform fee on EVERY transaction + Stripe fees (buymeacoffee.com's own pages). The lane is covered at $0 by Ko-fi Free mode (0% tips) and Zeffy (0% everything) |
| Zeno.FM | Free streaming plans DISCONTINUED January 2025 — its own help center says so; broadcasting is paid from $35/mo behind a 7-day trial. House radio already runs on our own server |
| Walls.io | NO free plan: 14-day trial, then the account goes inactive; plans from $270/mo (per its published pricing as compared on juicer.io's vendor-checked page) |
| EmbedSocial | Free tier = 1 source / 500 views/month and widgets STOP at the cap; its paid trial requires a card verified up front |

## THE FREE CARDS REGISTRY — WAVE 2, GLOBAL (cards.html ccard-13 → ccard-26, added Dec 16, 2026, 23:19 MST order)

Torrion's order: "Find more free cards and sign them in as well globally too everywhere."
The scout ran worldwide — Europe, Asia, and the global niches Wave 1 missed — and checked
20 more providers on their OWN pricing/terms pages (Dec 16, 2026) under the same free law.
Result: 1 wired live, 13 door cards, 6 out. **Google-door column:** the activation route
takes "Sign in with Google" doors first — YES below means the provider's own pages/docs
confirm a Google sign-in route; "not verified" means it was not confirmed on the provider's
own pages this run and the registry does not print it as fact.

### WAVE 2 — WIRED LIVE on cards.html (no account, no key — renders now)

| Card | Provider | What it does | Free verdict + evidence (provider's own pages, Dec 16, 2026) |
|------|----------|--------------|----------------------------------------------------------------|
| The Open Street Map — Home Base (ccard-13) | OpenStreetMap (global open community) | Interactive street map of Salt Lake City with the home-base marker | ✅ VERIFIED $0 ALL THE WAY — OSM's own Share → Embeddable HTML iframe (openstreetmap.org/export/embed.html), free for personal/educational/non-profit/commercial use, no account/key; attribution "© OpenStreetMap contributors" required and printed on the card; volunteer-server fair-use limits noted (house scale is far inside them). SLC coords 40.7608, -111.8910 (same point as the Wave 1 weather card) |

### WAVE 2 — DOOR CARDS on cards.html (verified free — one signup activates; never claimed live)

| Card | Provider | Free verdict + evidence | Google door | Exact activation step |
|------|----------|-------------------------|-------------|-----------------------|
| Crisp Live Chat (ccard-14) | Crisp (France) | ✅ Free $0 forever on crisp.chat/en/pricing: 2 seats, chat widget, shared inbox, contact form, 100 customer profiles; flat per-workspace pricing = unlimited conversations on every plan incl. Free; 14-day paid-plan trial (no card) falls back to Free | YES — Crisp's own login page offers "Sign in with Google"; its help center covers Google-created accounts | Sign up with Google → Settings → Website Settings → copy chat snippet → crew pastes house-wide |
| The Second Social Wall (ccard-15) | Curator.io (Australia) | ✅ Free $0, no card (curator.io pricing): 3 sources, 1,000 posts, 2,000 views/mo, unlimited admins, 24h refresh, "Powered by Curator" link. Its help center states SOFT limits: past the view line the feed KEEPS displaying; only new-post pulling pauses until reset — the SociableKIT pass condition | Not verified | Sign up free → build feed from main Facebook Page first → copy embed → crew pastes |
| Tally Forms (ccard-16) | Tally (Belgium) | ✅ Free $0 (tally.so pricing + FAQ): unlimited forms + submissions under published fair use (~50,000 submissions/mo extensive-use examples), logic/payments/signatures/uploads (10 MB/file), webhooks + integrations; Tally branding on free forms; no card | YES — Tally's own FAQ: "Continue with Google" on signup/login | Continue with Google → build peer-support intake form → Share → Embed → crew pastes into Care Desk |
| Cal.com Booking (ccard-17) | Cal.com | ✅ Individuals plan free forever (cal.com pricing + help): 1 user, unlimited booking links + calendar connections, payments/workflows/webhooks, embeddable. Disclosed: Cal.com branding stays on free pages; SMS reminders run on purchased credits (none on Free) | YES — Cal.com's own help: sign up using your Google account | Sign up with Google → connect calendar → create "LOW SQUAD — Talk With The Squad" → Embed → crew pastes |
| The Wall of Love (ccard-18) | Senja | ✅ Free $0 forever (senja.io/pricing): 15 testimonials, collection form, imports from 30+ platforms, unlimited widgets + Walls of Love, NO visitor limits, no card; past 15, new testimonials hide — widgets keep working (their FAQ); Senja branding on free | YES — Senja support docs: "Sign up with Google, the only single sign-on (SSO) Senja supports" | Sign up with Google → import testimonials → build Wall of Love widget → crew pastes onto Elevation Wall |
| The Squad Poll (ccard-19) | StrawPoll (Hamburg, Germany) | ✅ Free forever (strawpoll.com): unlimited polls + votes on every plan; embeds never show ads on any plan; NO account needed to create or embed; small StrawPoll badge on free embeds | N/A — no account exists to make | Create poll at strawpoll.com (no signup) → Share → copy embed code → crew pastes |
| The RSS Window (ccard-20) | FeedWind / Mikle KK (Tokyo, Japan) | ✅ Free $0 (feed.mikle.com plans): 1 widget, 1 feed, 5 posts, 12h refresh, branding; NO view cap (size limits only — never goes dark). ⚠️ Its separate 14-day Plus trial DISABLES trial widgets at end — stay on Free, never start the trial | Not verified | Sign up free → point widget at one house feed → copy code → crew pastes |
| The Email Door (ccard-21) | MailerLite (Lithuania) | ✅ Free $0, no card (mailerlite.com/pricing): 250 subscribers, 2,500 emails/mo, 2 seats, 3 forms, 1 landing page + 1 website, automations; 14-day premium trial falls back to Free with data kept. Disclosed edge: sending pauses above 250 subscribers until trimmed/upgraded; forms keep collecting | Not confirmed | Sign up free → build signup form → Embed → crew pastes |
| Liberapay — Recurring Support (ccard-22) | Liberapay (France, nonprofit) | ✅ No paid plan exists; 0% platform fee by charter (liberapay.com FAQ: "does not take a cut of payments"); recurring donations ONLY (no rewards/sales by design); payout via own Stripe/PayPal — processor fees apply (their figures ~3% Stripe / ~5.1% PayPal); money connection = CEO's tap | NO — email/GitHub routes | Create account → build profile → connect Stripe/PayPal (CEO tap) → support button drops in |
| The Givebutter Form (ccard-23) | Givebutter | ✅ Platform free (givebutter.com): embeddable donation forms/buttons; 0% platform fee with optional donor tips enabled (Givebutter Guarantee covers processing donors don't); tips OFF = flat 3% platform fee — activation step keeps tips ON; payout setup = CEO's tap | Not verified | Create org account → build Squad House campaign form, tips ON → Embed → crew pastes |
| The Radar Map (ccard-24) | meteoblue (Switzerland) | ✅ Weather Maps widget free for commercial AND non-commercial use; Forecast widget free for non-commercial use (business.meteoblue.com); no registration, no API key; widget used as configured + auto-links to meteoblue. Snippet is GENERATED in their configurator per location — door, never hand-typed (same rule as Google Maps) | N/A — no sign-in | Open Weather Maps configurator → set Salt Lake City → copy generated snippet → crew pastes |
| The World Clocks (ccard-25) | timeanddate (Norway) | ✅ Free countdowns + clocks: "No registration is needed — the HTML code is available immediately" (timeanddate.com); code generated by their on-page form (door). Terms disclosed: up to 6 clocks/countdowns per page; >2 on a page requires a separate link to timeanddate.com on the page | N/A — no sign-in | Build clock set on their free page → copy HTML → crew pastes |
| The HubSpot Free Tools (ccard-26) | HubSpot | ✅ Free tools $0, no expiration, no credit card (hubspot.com free-tools/pricing pages): live chat, forms, 1 personal meeting link, email, CRM — 2 users, 1,000 contacts, no chat-conversation cap. Disclosed: HubSpot branding on all public-facing free tools | Not verified | Sign up free → add chat widget or build a form → paste embed code |

### WAVE 2 — CHECKED AND OUT (named with the reason — provider's own pages, Dec 16, 2026)

| Provider | Reason OUT |
|----------|-----------|
| Windy (Czechia) | Free embed exists, but Windy's own Terms of Use bar iframe embedding for COMMERCIAL use (widgets intended for media/personal use; commercial use requires the paid API). The house runs ads + support rails, so the embed is not terms-clean at $0 — OUT on terms, not price |
| Tidio (Poland) | Free plan caps at 50 answered conversations/month; at the cap new chats can no longer be seen or answered until reset (its own blog/help figures). Core function stops — the Elfsight failure class |
| Smartsupp (Czechia) | Free plan caps at 25 conversations/month across all channels (smartsupp.com/pricing). The chat stops answering the room |
| Flockler (Finland) | NO free plan: 14-day trial only (no card), then Basic $129/mo billed monthly ($110/mo billed annually) and up |
| Taggbox (India) | Its own pricing page (taggbox.com/price/widget-price) now shows Free at 300 views/month, 100 posts, manual once-a-day refresh, Taggbox branding; its FAQ: at 100% of views the widget stays live with cached content + an upgrade bar. The 300-view line is the same line that put Tagembed out in Wave 1 |
| RSS.app | Free = 2 native RSS feeds, 1 widget, 24h refresh, 5 posts/feed — and the free widget carries a link to RSS.app AND third-party ADS (its own pricing page + free-plan guide). Third-party ads on our pages = the Disqus failure class from Wave 1 |

### FREE CARDS REFRESH RULE (every cycle)

1. Re-read every wired/door provider's own pricing page. Free tiers change without asking
   (Zeno.FM is the standing lesson) — a provider that starts charging, caps, or converts a
   trial gets its card pulled or re-labeled OUT the same cycle, with the reason logged here.
2. Door cards upgrade to live widgets the cycle their signup lands — the card's state line
   is rewritten to WIRED LIVE with the activation date, never backdated.
3. New candidates enter only through this registry: provider-page evidence first, card
   second. NEVER wire a widget off a listicle's claim, and never print a verdict the
   provider's own figures do not support.

## STAGING NOTE (free cards)

Same as the rest of this registry: the code build does not yet serve the live domain, and
third-party widget RENDER verification (weather boxes filling, countdown ticking, share
buttons painting) is owed in a real browser render — the widgets are the providers' own
official snippets, and every card carries its honest state until that render is checked.

## CARD UPGRADE SWEEP — DID BETTER / STILL TO DO (Dec 16, 2026, 23:12 MST)

Torrion's order: from all these live cards — how did we do better, how can we still do
better — "and do it." Every door-state card in feed.html + world.html was re-tested against
its platform's official embed/share route, live, this run.

### DID BETTER (this sweep)

- **FACEBOOK: DOOR → PLAYER.** The official route is Meta's Embedded Video Player
  (plugins/video.php iframe). Newest verified main-Page reel — the StreamYard intro reel
  1675601320726781, posted Dec 16, 12:13, reel page opened this run and authored by the
  main Page — now plays inside feed card 25. (channels.html already carried a Facebook
  Page Plugin iframe; this is the river's first FB player card.)
- **KICK: DOOR → PLAYER.** The registry's old "no official embed" line was WRONG — Kick's
  own Help Center documents an official live player (player.kick.com/<channel>, autoplay /
  muted params). Feed card 30 now embeds player.kick.com/torrion29. Live channels only:
  off-air the player holds the channel; no LIVE is printed until a live is real.
- **MICO: NO LINK → VERIFIED DOOR LINK.** The official site is micoworld.net — verified
  this run by reading MICO's own Terms page live on that domain (MICO World Limited) with
  the App Store seller links pointing at the same domain. World card 8 now carries the live
  door link. Account hook still queued — no presence claimed.
- **SCOOPZ: FRESHNESS.** Profile re-read live (LOW SQUAD, 146 posts, 689 followers). The
  cards' "newest post" was stale — THE HOOK (/v/5032522279297) rotated down; the true
  newest post, PEER SUPPORT IS LIVED EXPERIENCE (/v/5034284980087, post page opened this
  run), now leads both Scoopz cards (feed 16 + world 9).
- **INSTAGRAM: FRESHNESS.** Both candidate reel pages opened this run: Dg_qK5rPVyl
  (WE ON RUMBLE NOW, Dec 15, 19:40) is newer than Dg_nc5nT7wv (Dec 15, 19:16). The door
  cards (feed 23 + world 16) now point at Dg_qK5rPVyl.
- **FUNNY RAIL: FRESHNESS.** Khaby Lame's lead card swapped from a 2021 classic to his
  newest verified comedy post — 7714392424071630094 "The future looks bright" (Dec 1,
  2026; post page opened this run, 99.5M plays at source). His Dec 4 post is a sponsored
  Adobe ad — skipped on purpose; the rail carries comedy, not ads.
- **CONSISTENCY:** every card in both files re-checked for the full set — source label,
  creator credit on others' posts, bank hashtag set, #card-N / #wcard-N share anchor,
  honest state line. No card was missing a piece after this sweep's edits; the two upgraded
  cards got their state lines rewritten to match their new player state.

### STILL DOORS — EXACT BLOCKERS (re-test next cycle)

- **Instagram (feed 23 + world 16):** official embed route EXISTS (Meta Embed Button /
  oEmbed: blockquote.instagram-media + instagram.com/embed.js; account is public, embeds
  not disabled as far as the public pages show) — but a logged-out RENDER could not be
  verified from this worker (no live-browser render available; prior cycles found IG
  embeds unreliable logged-out). Blocker: render verification. Next cycle: render-test in
  a real browser; if it renders, both cards upgrade to players the same cycle.
  WAVE 4 RE-TEST (Dec 17, 2026): the embed endpoint for the current door reel
  (instagram.com/p/Dg_qK5rPVyl/embed/) answered HTTP 403 to this worker's logged-out
  fetch — consistent with the unverified state, NOT a render verdict either way.
  Blocker unchanged: the render test needs the parent agent's real browser.
- **Rumble (feed 19):** official embed exists (rumble.com/embed/<video-id>) but this
  worker's fetch of rumble.com is blocked by policy, so no video ID from @Dequanpee /
  c-11589514 could be verified this run. Blocker: channel read access. Next cycle: read
  the channel through any working route, verify the newest video ID, upgrade to player.
  WAVE 4 RE-TEST (Dec 17, 2026): rumble.com still returns "blocked by policy" to this
  worker's fetch — re-confirmed this run, not assumed from last cycle. No @Dequanpee
  video ID verified. Blocker unchanged: channel read via the parent agent's live
  browser, then the official rumble.com/embed/<verified-id> upgrade of feed card 19.
- **BIGO (feed 15 + LIVE ROOMS strip):** re-checked BIGO's official blog/help this run —
  BIGO publishes NO official public embed/share player; web rooms require sign-in and
  lives run in the app. Door by design stands. Re-test only if BIGO ships an embed product.
- **Scoopz (feed 16 + world 9):** no official embed/share player exists (checked again
  this run — Scoopz offers in-app/web share links only). Door by design; freshness pull
  keeps the newest-post link current every cycle.
- **YouTube second channel (feed 33):** no video ID verified this run — the channel's
  public page was not read (rename/access still parked under Gmail-login-or-park).
  Next cycle: read @LOWSQUAD-602's public videos page, verify newest ID, upgrade.
  WAVE 4 RE-TEST (Dec 17, 2026): three routes tried this run — (1) the /videos page
  extraction carries no video IDs (JS shell; a find for "videoId" returned zero hits),
  (2) the channel RSS read answered upstream 503 again, (3) the uploads-playlist embed
  page (list=UUxQDyLGBGfK9o3ZpIgnpwBQ, the pattern derived from the flagship's verified
  UU… playlist) fetched with no extractable text. Verdict: INCONCLUSIVE — explicitly
  NOT a verification; nothing was wired. Blocker: a parent live-browser read of the
  channel, or a vidIQ channel read, for the newest video ID.
- **LinkedIn (feed 26):** LinkedIn embeds apply to individual public POSTS (URN-based),
  not profiles; no verified public post URN in hand. Door stands until a post URN verifies.
- **Patreon (feed 20), Zoom/Green Room (feed 8), Tap Pay (feed 9), Squad House (feed 32),
  Night Owl live card (feed 7):** no public embed product exists for these — doors by
  design (Zoom stays invite-only by house law; links/passcodes never printed).
- **X (feed 30, rides with the live doors):** X embeds need a verified public post ID;
  none verified this run. Twitch's official player already rides channels.html.
- **World global doors (Afripods, Kwai, Likee, Kumu, Clapper, Moj, Yalla):** these are
  platforms we do not yet hold accounts on — there is nothing of ours to embed. They stay
  honest doors until each hook lands; the cycle a hook lands, that card gets our newest
  verified post or the platform's official player.

### NEXT CYCLE ATTACKS (in order)

1. Instagram render-test in a real browser → player upgrade if it renders.
2. Rumble channel read → newest verified video ID → player upgrade.
3. YouTube second-channel public read → newest verified ID → player upgrade.
4. Funny-rail rotation: next fresh verified comedy embeds (Key & Peele / Trevor Noah
   shelves re-verify; new creators welcome, credit first).
5. MICO + the seven world doors: hook queue — the cycle an account lands, its card upgrades.

## PLAYERS-MAX + GOOGLE CARDS + PLUG-IN ONE-TAP + NO PAYWALLS (Dec 16, 2026, 23:13 MST run)

Torrion's orders: "Make everything players — doors players, make it players... don't make
it to where they pay yet" + "use that StreamYard live card too, we need them" + "Use all
of our plug in cards and all of our Google account cards."

### StreamYard — route evidence (official Help Center, read live this run)
- "How to Embed Your Recordings" (support.streamyard.com): recordings embed from Past
  Broadcasts → 3 dots → Embed & Share → Embed → Copy code; FAQ: "Can I embed the live
  stream? Not yet! Right now, you can only embed your recording after the live stream ends."
- "Embed your On-Air Webinar onto your website": On-Air broadcasts + live chat embed via
  Share with Viewers → Embed, BUT "the embed code will be different for each new webinar"
  — no persistent embed exists. "Can people watch on StreamYard?" confirms On-Air carries
  the hosted watch page. On-Air starts on the Advanced plan (per its create-webinar help).
- STATE: no specific recording code and no On-Air event code is in hand, and account-side
  codes are never invented — so StreamYard ships as a STUDIO DOOR: room cards in the
  feed.html + live.html LIVE ROOMS strips and the full #streamyard-studio card on
  live.html, dooring to the YouTube + Rumble stages where StreamYard productions land,
  with both official Help routes linked on the card. The cycle a recording or On-Air code
  is handed over, the card upgrades to a real player the same run.

### Google account cards — wired (public only; private Google items are OUT)
| Google card | Where it lives in the house | State |
|-------------|------------------------------|-------|
| YouTube uploads-playlist embed (list=UUZ7SgzmMfkpfF0VJcV3oPxA) | feed.html card 28 + live.html YouTube window | ✅ PLAYER — verified present this run; self-updating from the flagship channel |
| YouTube flagship door (@LOWSQUAD602) | youtube.html + feed cards + cards.html Google shelf | ✅ DOOR |
| YouTube second channel / live door (@lowsquad-602, LOW SQUAD Uncut) | feed.html card 33 + youtube.html + cards.html Google shelf | ✅ DOOR (registry source #4 keeps its embed state honest) |
| Google Docs — Guardian Realm full manuscript | NEW card on guardian-realm.html + cards.html Google shelf | ✅ DOOR — public Doc read live this run (title verified: "The Guardian Realm — Full Manuscript"); exact URL from the house Drive inventory (drive-inventory-2026-12-15.md), the same door the Linktree hub carries; no text re-hosted |
| Google Sites hub | cards.html Google shelf + house-wide hub doors | ✅ DOOR — https://www.low-squad-website.com |
| Google Maps — Salt Lake City (home base) | cards.html card 12 (door) | ✅ DOOR BY DESIGN — official Share → Embed a map route needs no API key, no Cloud project, no billing (Google Support answer 7101463, read this run); the embed src is generated inside Google Maps and is never hand-typed, so the card carries the exact activation step + the official guide button — one copy-paste from live |

A "🌐 GOOGLE ACCOUNT CARDS — OUR PUBLIC DOORS, ALL WIRED" shelf card now sits on
cards.html gathering all six, so the Google side reads in one place.

### Plug-in cards — one-tap-ready (cards.html door cards 6–12)
Every account-gated door card now carries, next to its house door, an
"⚡ ONE-TAP ACTIVATION — OFFICIAL … GUIDE" button to the provider's own guide, with the
exact activation step already printed on the card and in the Free Cards registry above:
Tawk.to (official account-creation guide), SociableKIT (official free-plan guide), Ko-fi
(official tip-widget guide), Zeffy (official embed guide), Calendly (official embed
guide), Discord (official server-setup guide), Google Maps (official Google Support
embed guide). NO accounts were created — account creation stays the CEO's tap, and no
demo/preview embed was wired for any of them because none of the six offers an official
no-account embed that renders a house widget (their previews live inside their own
dashboards). The wired-live no-account cards (WeatherWidget.io ×2, TickCounter,
SoundCloud, AddToAny) are unchanged and stay.

### NO PAYWALLS pass — result
Full-build text audit this run (all 116 pages scanned for paywall / members-only /
subscribe-to-watch / unlock / pay-to / checkout language): **no page asks a visitor to
pay to watch, read, listen to, or use the core house.** Every money mention found
classifies as one of: optional support (Tap Pay / OnePay person-to-person, Patreon —
"free to join, $1 DOLLAR PACK optional... Nobody has to pay to be pack," Zeffy/GoFundMe
donations), the merch store's own checkout on the store's side (the house collects no
payment details), future sponsor placements (none set, none promised), property/domain
research prices printed as research, or explicit "no paywall" statements (news.html,
tools.html). Support doors stay doors — never gates.

## LOW SQUAD SEARCH — THE SEARCH DOMAIN (built Dec 16, 2026, 23:30 MST)

Torrion's order: "Not just a page — we are a search domain. Make our search domain like
Google. Build us." + tabs: "people can add tabs — like Google — multiple tabs at a time."

- **search.html** is the front door: one big box, scopes HOUSE / WEB / VIDEOS / MUSIC.
  HOUSE renders our own index in-page (the find.html index data). WEB is a real search
  submission to the no-key DuckDuckGo HTML endpoint (https://html.duckduckgo.com/html/?q=)
  — crew-tested Dec 16, 2026: it sends X-Frame-Options: SAMEORIGIN and CSP
  frame-ancestors 'self', so it CANNOT be framed; web results open in a full window and
  the page says so. VIDEOS/MUSIC: house doors open inside tabs; YouTube / channel /
  SoundCloud / Spotify search doors open full-window (their search pages block framing).
- **TAB SYSTEM** (components/tab-system/): browser-style tabs — + NEW TAB, × per tab,
  scrollable strip, per-tab state, lazy frames (only the active tab loads), house pages
  inside tabs, honest door tabs for frame-blockers, sessionStorage session persistence.
- **DOMAIN STEP (banked, crew wiring, no sign-ins in the build task):** host
  search.weelevate.dpdns.org → DigitalPlat DNS record to the code build's hosting
  target → hosting custom domain whose root serves search.html → verify → sitemap +
  Search Console property. Full steps in builder-bot-spec.md § LOW SQUAD SEARCH.
- **Browser tie-in (spec only):** lowsquad-browser-spec.md now names LOW SQUAD SEARCH
  as the browser's default search provider with the WEB scope as web fallback; the
  package itself is not rebuilt by this note (its own security-flagged step owns that).

## LIGHTER PASS + THE FEED BOX + PLACEMENT AUDIT (Dec 16, 2026, 23:29 MST order + 23:32 MST addition)

Torrion's orders: "get it to where the box throw the feed more and they make it lighter
and they pull it in more places that you can't even find" — then: "don't just stop there,
keep going, surprise me" (the embed weapon, below).

### THE LIGHTER PASS — click-to-play facades (structural facts, measured this run)

Every heavy third-party player in the river is now a **click-to-play facade**: a branded
poster + play button that swaps in the platform's REAL official embed only on tap. No
player weight rides a page before the tap; every original embed src is preserved verbatim
in the facade and restored exactly (YouTube gains only `autoplay=1` on activation).

- **feed.html:** 8 iframes → 0 on load (5 YouTube incl. the self-updating uploads
  playlist, Spotify show, Facebook video player, Kick live player) + 4 TikTok
  blockquotes → facades; the page no longer loads tiktok.com/embed.js up front (it loads
  on first TikTok tap only). Native clips: the 2 remaining `preload="auto"` videos →
  `preload="metadata"` (all 10 river clips now metadata + IntersectionObserver play/pause).
- **House-wide:** 53 of 56 iframes → facades across 16 pages (feed, index river strip,
  scroll, world, cinema, tv, radio, pages, book, browser, drops, channels, live, cards,
  components, shorts) and 19 TikTok embeds → facades (15 video + 4 creator embeds).
  embed.js up-front loads removed from 8 pages.
- **Deliberately untouched:** live.html's JS-driven stage iframe (src-less until a live
  verifies — the unverified-LIVE guard), the OpenStreetMap widget on cards.html (a map,
  not a player), and free-template-lowsquad.html (a template, not a page).
- Honest measure: these are structural counts, not speed claims — no timing numbers are
  printed because none were measured in a real browser; the render check stays owed with
  the rest of the widget render verification.

### LIVE-ON-ARRIVAL — THE FACADE RULE, REVISED (Dec 17, 2026, 00:11 MST order)

Torrion's order, verbatim: "You still put the links instead of the live feeds. It's
supposed to be live feeds — as soon as you get on you just start scrolling." + "Use all
these connections and everything we wired in — it's time to put into play on the website."

**THE REVISION:** on the surfaces the auto-feed engine manages — the river (feed.html)
and every feed-box / partner-embed instance the engine paints — the click-to-play facade
above is now a POSTER, not a gate. The engine's Arrival manager (feed-engine.js) swaps
the poster for the platform's REAL player the moment the card scrolls into view, plays
it, pauses it when it scrolls out, and unloads it back to the poster outside the live
window. **The live window is exactly two players: the in-view card (playing) + the next
player card (loaded, paused — "cued").** Everything behind/ahead sits as a poster, so
the page stays light on a phone. Facades survive as tap-gates ONLY where a platform
genuinely requires a tap before any playback — each such platform is named in the table
with its documented reason. Pages the engine does not manage (scroll.html, world.html
and the other static card pages) keep the LIGHTER PASS tap rule this run — they do not
load feed-engine.js; their arrival conversion is the named next step, not a claim made
here. games.html carries a feed-box shell but does not load the engine, so its box
stays static-baked this run (same next step).

**PER-PLATFORM ARRIVAL BEHAVIOR (itemized — every river/box player in the registry):**

- **YouTube (single videos — river cards 4, 11, 18, 22 + funny-rail world cards):**
  LIVE-ON-ARRIVAL, muted autoplay. In-view build:
  `youtube.com/embed/<id>?playsinline=1&rel=0&enablejsapi=1&autoplay=1&mute=1`.
  Next-card build (cued): same minus autoplay/mute — loaded and paused. Promotion
  cue→in-view rebuilds the src with the full muted-autoplay set (identical to a fresh
  arrival build) and rides the play command as backup. Pause/play/mute/unMute run over
  the IFrame API postMessage protocol (`{"event":"command","func":…}` after the
  `{"event":"listening","id":…}` handshake, re-sent on load + at 1.2s/2.6s retries).
  Natural end: the player's `onStateChange` info `0` glides the river to the next
  card — the play-through law holds for players exactly as for native clips.
  Sound: the card's chip (🔇 TAP FOR SOUND) sends `unMute` + `setVolume(100)`;
  tapping the poster before arrival builds the click variant (autoplay, unmuted).
- **YouTube uploads playlist (river card 28, `videoseries?list=UU…`):** same arrival
  builds and pause route, but its ended events do NOT glide the river — the playlist
  advances inside itself, and cutting it short would break the play-through law.
- **TikTok (river cards 1, 3, 6, 12 + funny-rail world cards):** LIVE-ON-ARRIVAL via
  the Embed Player (developers.tiktok.com/docs/en/embed-player, read live Dec 17,
  2026). In-view build: `tiktok.com/player/v1/<id>?rel=0&description=1&music_info=1&
  autoplay=1`. There is NO `muted` parameter in TikTok's documented set — the player
  manages mute state itself under browser autoplay policy; `force_muted` is NEVER
  used (it would lock the visitor out of sound). Next-card build: same minus
  `autoplay` (player loaded on its own poster frame). Control runs over the
  documented `x-tiktok-player` postMessage — host sends `{type:'play'|'pause'|
  'mute'|'unMute'|'seekTo', 'x-tiktok-player':true}`; promotion cue→in-view sends
  `play`, with an autoplay-reload fallback if no `playing` state answers in 1.1s.
  Natural end: player→host `onStateChange` value `0` glides the river. Sound: the
  chip sends `unMute`; the player's own volume control is never disabled.
- **Kick (river card 30, `player.kick.com/torrion29`):** LIVE-ON-ARRIVAL, player
  loads as-is in cue; in-view rewrites the URL's own documented `autoplay=false` →
  `autoplay=true` (`muted=true` already rides the verified URL). Off-air the player
  holds Kick's own channel slate — we never print LIVE; the player shows its own
  state. Kick documents no host pause route for this player, so scroll-out = unload
  to the poster (which stops playback outright).
- **Facebook (river card 25, plugins/video.php):** LIVE-ON-ARRIVAL — the real FB
  player replaces the poster on view-entry, loaded exactly as verified. Meta
  documents no autoplay/mute parameter for the iframe video plugin, so first
  playback is one tap inside Facebook's own chrome. NAMED HONESTLY: the tap lives
  inside the platform's player because the platform offers no host autoplay route;
  our poster does not survive.
- **Spotify (river card 14, show embed):** LIVE-ON-ARRIVAL — the real Spotify
  player replaces the poster on view-entry. Spotify's embed documentation offers
  NO autoplay parameter at all: playback always begins from Spotify's own play
  control. NAMED HONESTLY, same as Facebook: the unavoidable tap is Spotify's
  design, inside Spotify's chrome — our poster does not survive.
- **Playable games (river cards 35 Elevation City, 36 Elevation Duty):**
  **TAP-REQUIRED — THE FACADE SURVIVES, BY DESIGN.** Reason, documented: a game is
  interactive software, not a clip — there is no playback to autoplay; starting is
  a deliberate act (and the house playtest law wants a human at the controls from
  the first input), and a multi-MB WebGL boot is never spent on a scroll-past.
  Once a visitor starts a game, the Arrival manager never auto-unloads it.
- **Pinterest widget (river card 34):** not a player facade — Pinterest's own
  widget renders itself on load; unchanged.
- **Doors (BIGO, Scoopz, Rumble, Instagram, LinkedIn, Zoom, OnePay, Patreon, the
  live card, Squad House, After Dark):** unchanged and honestly doors — these
  platforms offer no official embed player (registry verdicts above stand), so
  there is no player to arrive. Instagram's render test and Rumble's channel read
  remain the parent-browser items already logged; the cycle either verifies, its
  card upgrades to a player and inherits this arrival table the same run.
- **Native house clips (river cards 2, 5, 10, 13, 17, 21, 24, 27, 29, 31):**
  already live-on-arrival before this run (muted autoplay in view, pause out of
  view, glide at natural end) — unchanged, and the standard the players now match.
- **Feed-box minis + partner embed view (feed-embed.html):** the same Arrival
  manager, surface scope — a mini wakes when ≥50% of it is in the viewport
  (cap: 2 live players per box), TikTok minis are players now (they were link
  cards before this run), and every mini unloads back to its poster out of view.
  A mini a page script tap-activated while off-screen is restored to its poster
  when it leaves view — the window rule holds even against foreign activation.
- **No-engine fallback:** feed.html's inline facade script still stands behind the
  engine (identical player builds, click route) and defers to the engine whenever
  `window.__LSArrival` exists — if the engine ever fails to load, the tap rule
  returns instead of dead posters. The fallback law is intact.

**HARNESS (bundled Chromium headless, CDP, local QA server port 8902 — Dec 17, 2026):**
10/11 checks PASS: (1) card-1 TikTok facade swapped to the real player/v1 iframe with
`autoplay=1` on arrival, poster gone; (2) live window = 2 players (card-1 playing +
card-3 cued without autoplay, card-4 still a poster); (3) native clip `ended` glided
the river (scrollTop 1440→2160); (4a) the YouTube card in view carried the full
muted-autoplay build (`…&enablejsapi=1&autoplay=1&mute=1`); (4b) the scrolled-out
TikTok card took the documented `pause` message and unloaded back to its poster
(live count stayed 2); (5) a YouTube `onStateChange` info-0 event through the
documented channel glided the river (2880→3600); (6) a TikTok `onStateChange`
value-0 event glided it (4320→5040); (7) the Elevation City game card sat IN VIEW
with its facade intact and no iframe booted — tap-required proven; (8a) the
channels.html feed box woke a live player in view, cap 2 respected (1 live);
(8b) scrolling away unloaded the box back to posters (0 live).
**Check 4c — real-player state events — is ENVIRONMENT-BLOCKED, proven, not
assumed:** a controlled minimal probe (a bare page, one correctly-built YouTube
embed, the listening handshake on load + retries, 12s watch) received ZERO
messages of any origin from the player in this bundled headless Chromium — the
player does not initialize its postMessage API for this client. Both player hosts
answer HTTP 200 from this machine, so this is the headless client, not the
network and not the wiring: checks 4a/5 prove our side end-to-end (builds,
commands, event handling, glide). Real-player state + render verification joins
the standing real-browser queue next to the Instagram render test — it is NOT
claimed here. QA this run: 128/128 pages HTTP 200 on port 8902; 0 phone-number
patterns and 0 "LIVE NOW" strings in the changed files; feed-data.json valid.

### THE FEED BOX — the river, boxed (components/feed-box.html)

One reusable component: horizontal snap strip of the newest verified registry cards —
TikTok LEVELING UP + PEER SUPPORT CIRCLE as poster doors into feed.html#card-1 / #card-3,
the MORNING MOVES house clip playing native, the AFTER DARK YouTube Short as an in-place
facade, and the full-feed door tile. **Placed this run:** channels.html, everywhere.html,
games.html, music.html, recovery.html + a live showcase instance on components.html.
**Already carrying a feed presence (not duplicated):** index.html (homepage river strip),
live.html (LIVE ROOMS feed room card + feed door), feed.html / scroll.html / world.html
(the rivers themselves). Refresh rule: the box rotates with the river every cycle, same
registry, same dead-source swap rule.

### THE EMBED WEAPON — other people's sites (embed.html + feed-embed.html, 23:32 MST addition)

- **feed-embed.html** — the dedicated lightweight embed view: newest verified river cards
  in the brand frame, one in-place YouTube facade, the house clip native, every other card
  dooring out to the full feed, and the credit line riding in the footer ("THE FEED by
  LOW SQUAD — free forever · no tracking added by us").
- **embed.html — PUT THE SQUAD ON YOUR SITE** — the partner page: live preview of the
  view + copy-paste snippets in THREE SIZES (river strip 100%×240, card 380×560, full
  feed 100%×760), each an iframe pointing at feed-embed.html, + the house rules printed
  plainly: **free forever; no tracking added by us (no trackers, no cookies, no ads of
  ours in the box); the credit line rides along; our content only, states honest; remove
  any time by deleting the snippet.** Honest staging line printed on the page: the snippet
  address goes fully live the day the code build serves low-squad-website.com.

### PLACEMENT AUDIT — every surface the feed box / feed door can legitimately live

WIRED INSIDE THE BUILD THIS RUN (6): channels, everywhere, games, music, recovery,
components (showcase). ALREADY PRESENT (5): index river strip, live rooms card, feed /
scroll / world rivers. NEW WEAPON (2): embed.html + feed-embed.html.

BANKED OUTSIDE PLACEMENTS (exact step each; no accounts created, no sign-ins in this run):
1. **DBMG mirror** (dbmggang.low-squad-website.com) — owner builder session: paste the
   feed-box markup as an HTML block on DBMG home + /channels; feed.html mirror page owed
   like every door.
2. **The hub** (Google Sites, www.low-squad-website.com) — Sites editor → Embed → paste
   the feed-embed snippet (card size) on home + /watch.
3. **weelevate.web.app** (Firebase) — add the box to the Firebase index at the next
   redeploy (the same redeploy that carries ads.txt).
4. **Linktree** (linktr.ee/lowsquad) — add the "📱 THE FEED — SCROLL THE SQUAD" link
   (already owed) — Linktree takes links, not embeds; the door is the placement.
5. **YouTube flagship** (@LOWSQUAD602) — Studio → Customization → Links: add the feed
   door; pin a feed-door community post the cycle community posts are verified available.
6. **TikTok** (@dequanpeee) — app → Edit profile → Website field: the feed door URL the
   day the build serves the domain.
7. **Instagram** (@dequanpee) — bio link slot → feed door; Story highlight "THE FEED"
   with the link sticker.
8. **X** (@lowkeylocco29) — profile website field → feed door.
9. **Facebook main Page** — About → website field → feed door + one pinned feed-door post
   (fan-out already carries the feed promo block in the website post queue).
10. **Spotify show** — Spotify for Podcasters → show settings → description: add the
    feed-door line (text door only; Spotify takes no embeds).
11. **Rumble** (@Dequanpee) — channel About + the standing video-description boilerplate
    gains the feed-door line.
12. **Kick / Twitch** — channel panel editors: add a "📱 THE FEED" panel with the door.
13. **Patreon** (patreon.com/c/lowsquad) — page About section: feed-door line.
14. **Locals** (lowsquad.locals.com) — community About: feed-door line.
15. **GitHub profile** (portertorrion29-wq) — profile README: feed-door badge + link.
16. **Zeffy Squad House form + GoFundMe story** — description text gains the feed-door
    line (GoFundMe edit is CEO-login work).
17. **Email links block** (~/workspace/low-squad-outreach/social-links-block.md) — add
    the "📱 THE FEED" line so every house email carries the door.
18. **House Discord** (once the server exists — cards.html door) — welcome channel
    pinned message carries the embed snippet for members' own sites.
19. **Partner sites** — the embed.html snippets themselves: every ally who pastes one
    becomes a placement; the crew's outreach lanes carry embed.html as the offer.

## WAVE 3 — ALL LIVE CARDS + FEED CARDS, AMERICA + EVERYWHERE (Dec 16, 2026, 23:29 MST order)

Torrion's order: "Do all cards in America, do cards everywhere. Do all live cards and feed
cards that you can find anywhere and everywhere and put them in there." Two scout passes
(LIVE class: 22 candidates; FEED class: 18 candidates; 38 unique new providers — Vimeo and
Bilibili were each checked in both classes) verified ONLY on the platforms' own
docs/help/pricing pages. Result: **1 wired live (Pinterest), 24 door cards, 7 OUT,
6 UNCONFIRMED.** Shelf truth across all three waves: **80 providers checked — 7 wired
live, 44 door cards, 23 rejected, 6 unconfirmed.** Wiring: feed.html card 34 (Pinterest
player), cards.html ccard-27 (Pinterest) + ccard-28 → ccard-51 (doors), live.html Wave 3
live-doors strip, world.html wcard-17.

### WAVE 3 — WIRED LIVE

| Card | Provider | Route + evidence (provider's own pages, Dec 16, 2026) |
|------|----------|--------------------------------------------------------|
| Pinterest profile widget — feed card 34 + ccard-27 | Pinterest (@lowsquadofficial) | ✅ VERIFIED $0 ALL THE WAY — Pinterest Developers' own Widgets doc: profile widget = an anchor with `data-pin-do="embedUser"` + sizing attributes + `assets.pinterest.com/js/pinit.js` ONCE per page; renders the profile's most recent Pins. No developer account, API key, pricing, trial or card anywhere in the documented pattern; board widget caps at 50 Pins (phase 2, idea #193). House profile verified standing (33 pins) |

### WAVE 3 — LIVE DOORS (official route checked; activation step on each card)

| Card | Platform | Verdict + evidence | Google door |
|------|----------|--------------------|-------------|
| ccard-28 | iHeartRadio (US) | ROUTE PASS — iHeart Help Center documents the Web Widget (share/embed icon on any station/podcast/playlist page hands the paste code; live stations included; no plan/price/card/cap stated). Code is generated on iHeart's page — never hand-typed (Google Maps rule), so it ships as a door until a station code is copied | Not verified |
| ccard-29 | TalkShopLive | ROUTE PASS WITH FEE CAVEAT — official docs: embed.js + container div with channel/show code; shows play anywhere embedded. Features page: "No fee to sign up and use the platform. Flat 10% platform fee applied only to items sold" — $0 to create/embed; the 10% bites only on a sale, and nothing sells until the CEO calls it | Not verified |
| ccard-30 | Nimo TV (HUYA, global gaming) | DOOR — no embed/player documentation exists on its official pages; its own app listing describes in-app broadcast/watch only | Not verified |
| ccard-31 | YouNow (US) | DOOR — still operating (official app listing updated Dec 2026); no embed doc on younow.com/support | Not verified |
| ccard-32 | 17LIVE (Taiwan/Japan) | DOOR — its Help Center covers in-app live/archives/QR share only; no web embed documented | Not verified |
| ccard-33 | Mixcloud | DOOR (live) — Mixcloud Help, verbatim: "It's not currently possible to embed a player for the video and/or audio content from a live stream broadcast on an external site"; published shows/tracks/playlists DO embed free via Share → Embed widget (widget.mixcloud.com) — the house route is the after-show archive player | Not verified |
| ccard-34 | SkylineWebcams | DOOR, TERMS-FLAGGED — FAQ: still-image embed (updates every 2 min) open to anyone, unmodified; live video "only by the owner of the webcam"; Terms bar commercial/journalistic use without VisioRay's written authorisation. Nothing embeds until the written OK exists | N/A — no embed until authorised |
| ccard-35 | EarthCam | DOOR — FAQ: network-cam embedding is licensing-by-conversation ("We are happy to discuss your request to license EarthCam's content"); rebroadcast without permission barred; self-serve embed exists only for your OWN My EarthCam cam | N/A — license route |
| ccard-36 | Amazon Live | DOOR — Amazon Ads' own page lists placements only inside Amazon (amazon.com/live, Brand Store tile, Fire TV, Prime Video); no external embed documented; Creator app free but gated to Brand Registry/Vendors/Influencers | N/A — Amazon account route |
| ccard-37 | Stationhead | DOOR — no embed/widget doc anywhere on stationhead.com; listening rides its own rooms with the listener's connected music account | Not verified |
| ccard-38 | Steam Broadcasting | DOOR — Steamworks doc: broadcasts are set up to appear on the game's store page / developer homepage / sale pages; complimentary partner service, NO external-site embed documented | N/A — Steam partner route |

### WAVE 3 — FEED DOORS (official route checked; activation step on each card)

| Card | Platform | Verdict + evidence | Google door |
|------|----------|--------------------|-------------|
| ccard-39 | Apple Music | ROUTE PASS — Apple for Artists doc: Marketing Tools → Preview Player → Copy Embed, iframe embed.music.apple.com for any public song/album/playlist; no house account needed; 30-sec previews for non-subscribers. Door only because players carry OUR verified releases — waits on a verified CEO LOW-KEY release ID | N/A — embed needs no account |
| ccard-40 | Deezer | ROUTE PASS — developers.deezer.com Music Plugins generator builds widget.deezer.com players for public track/album/playlist, free; same verified-release-ID rule as Apple | N/A — embed needs no account |
| ccard-41 | Threads | DOOR — Meta's official embeds (Meta Embeds plugin + graph.threads.com oEmbed) confirm tokenless embeds for public posts AND a profile card (profile card carries no post feed); waits on our newest post ID read off our public profile | Not verified |
| ccard-42 | Reddit | DOOR — Reddit Help documents post/comment embeds (Share → Embed / oEmbed, embed.reddit.com/widgets.js); NO profile feed embed documented (patterns are r/*/comments/*). House holds verified profile post 1ymubm6 (u/Wild-Interaction-100, Dec 16) — its code is generated inside Reddit, never hand-typed | Not verified |
| ccard-43 | Bluesky | DOOR — Bluesky's own oEmbed doc supports ONLY bsky.app/profile/*/post/* single posts via embed.bsky.app; profile/feed URLs expressly unsupported; waits on house account + first post | Not verified |
| ccard-44 | Mastodon | DOOR — docs.joinmastodon.org oEmbed: any public status returns an official embed iframe; single statuses only, no profile feed widget; waits on house instance account | Not verified |
| ccard-45 | Snapchat | DOOR — Snap for Developers (Snapchat for Web, Social Plugins) confirms free official embeds for Lenses, Spotlight videos, Public Stories and Public Profiles (blockquote.snapchat-embed + snapchat.com/embed.js); waits on the house public profile | Not verified |
| ccard-46 | Audiomack | DOOR — Audiomack's own oEmbed returns the official iframe (audiomack.com/embed/song/{artist}/{slug}; album variant exists), no key in the response; no standalone official embed-docs page found, free-tier terms UNCONFIRMED on an official page; waits on the house upload (the bypass drop, idea #155) | Not verified |
| ccard-47 | Bandcamp | DOOR — Bandcamp Help confirms the regular EmbeddedPlayer via Share/Embed (size/colour customisable); exclusive embeds are Pro-only, regular embeds are the free route; waits on a house release | Not verified |
| ccard-48 | Dailymotion | DOOR — developer docs + migration guide: a valid Player ID created in Dailymotion Studio is now REQUIRED (geo.dailymotion.com player); embeds without one return HTTP 403 — the legacy no-ID embed is dead. Route free once the ID exists | Not verified |
| ccard-49 | Telegram | DOOR — core.telegram.org Post Widget: public channel/group posts embed via data-telegram-post script, free, no bot needed; single-post only, no channel feed widget documented; waits on the house public channel | N/A — widget needs no account |
| ccard-50 | Flickr | DOOR — Flickr Help ("Embed your Flickr content") confirms photo/video/album embeds on free accounts; album content must be Public; embed links back per ToU; waits on house photos (the photography lane's shelf) | Not verified |
| ccard-51 | Substack | DOOR — Substack Support documents post/note embeds (Share → More → Embed) and the publication signup-form embed (Settings → Growth features); no post-feed widget; waits on the house publication | Not verified |

### WAVE 3 — CHECKED AND OUT (named with the reason — provider's own pages, Dec 16, 2026)

| Provider | Reason OUT |
|----------|-----------|
| DLive | Defunct — its own site title reads "DLive Service Discontinued" |
| Caffeine | Defunct — shut down June 26, 2024 ("still not quite profitable… sunset the service"), its own announcement as carried by Fast Company/Wikipedia; the official domain itself could not be opened this wave (noted honestly) |
| OPENREC.tv | Defunct as a free streaming stage — its own Play listing: renewed as "mellow-fan" July 1, 2026; KONAMI's official guideline (2026-06-24): OPENREC removed due to "discontinuation of its free streaming feature" |
| Restream | Web Player is paid-gated: Business $199/mo billed yearly ($2,390) / Enterprise only, capped at 1,000 website viewers (restream.io/web-player) |
| Vimeo (live + feed) | Live/virtual-event features start at Professional ($71/mo billed annually, $120/mo monthly) per its Help plan table + pricing; Free-plan embeds run against a 3 GB managed-storage cap for embeddable content + 1 TB/mo bandwidth — a cap that can kill the card |
| SomaFM | Embed expressly forbidden — its Terms of Service (updated Sep 4, 2026): "You are not allowed to Embed or restream our content without explicit and prior permission"; not approving new third-party clients. Link-back only |
| Triller | No official embed route, developer doc, or help page exists on any Triller official domain |

### WAVE 3 — UNCONFIRMED (named, NOT wired — re-check list, idea #196)

| Provider | State |
|----------|-------|
| Trovo | A player.trovo.live route is attested only by third-party summaries of a 2022 dev changelog; no official embed page could be opened this wave |
| SOOP / AfreecaTV | Official play.* player pages exist and an /embed URL surfaced in results, but no official page stating third-party embed permission or free terms was confirmed |
| Bilibili (video + live) | The player.bilibili.com pattern is attested only on third-party sites; no official Bilibili page documenting an embed route (VOD or live room) was found |
| VK Video | video_ext.php widget pattern attested in third-party docs; the official dev.vk.com widgets page was not confirmed this wave, nor whether it covers live |
| radio.net | An embedded-player microsite snippet appears on third-party station sites; no official radio.net embed doc/terms page was found |
| Tumblr | oEmbed pattern attested by the provider registry/third parties; no official Tumblr help/developer page documenting it was found |


### WAVE 4 RESOLUTION OF THE UNCONFIRMED SIX (Dec 17, 2026 — full itemization in the WAVE 4 section at the end of this registry)

| Provider | Wave 4 verdict |
|----------|-------|
| Trovo | **OUT / CLOSED** — streaming service discontinued June 30, 2026 (Trovo help-centre announcement); the embeddable player had already moved to player.trovo.live behind a domain-whitelist application (dev changelog, Mar 9, 2022). Off the re-check list; named in cards.html's rejected row. Evidence level: Trovo's own developer portal (developer.trovo.live) was unresolvable from this worker, so the closure rests on Trovo's help-centre announcement as carried by indexed sources — stated honestly, not upgraded. |
| Tumblr | **ROUTE VERIFIED → DOOR (cards.html ccard-55)** — Tumblr's own API docs (tumblr/docs, api.md) document the oEmbed endpoint https://www.tumblr.com/oembed for post URLs https://*.tumblr.com/post/*. Single posts only. Off the re-check list. |
| SOOP / AfreecaTV | **STAYS UNCONFIRMED, evidence upgraded** — the official player /embed route is attested by indexed play.afreecatv.com player URLs (e.g. play.afreecatv.com/hby0724/embed); no official help/dev page stating third-party embed permission could be opened (the help centre is a JS shell). Missing step unchanged in kind: open SOOP's official embed terms via a JS-capable route + a house station ID (no house account exists). |
| Bilibili | **STAYS UNCONFIRMED, evidence upgraded** — the embed code is issued by each video page's own Share → Embed (player.bilibili.com/player.html?bvid=…), consistently described incl. Aliyun help; no Bilibili official doc page was opened. Missing step: an official Bilibili help/terms read via a JS-capable route + a house BV ID (no house account exists). |
| VK Video | **STAYS UNCONFIRMED** — dev.vk.com is policy-blocked to this worker's fetch; the official docs URL dev.vk.com/en/widgets/video is attested via a GitHub issue quoting VK's own docs, and the video_ext.php pattern is third-party attested. Missing step: open the official widget doc via a reachable route + a house VK video ID (no house account exists). |
| radio.net | **STAYS UNCONFIRMED** — the microsite embed snippet (//www.radio.net/inc/microsite/js/full.js) is attested running on station microsite pages; no official radio.net embed doc/terms page was found. Missing step: a house station listing on radio.net hands the snippet directly (the LOW SQUAD RADIO listing is already a partner-door item). |

### WAVE 3 STAGING NOTE

Same as every wave: staging build only, and third-party widget RENDER verification in a
real browser is owed for the Pinterest widget (the Wave 1 standing caveat) — the widget is
Pinterest's own official pattern from its own developer doc, and both cards carry their
honest state until the render is checked.

## SURPRISE WAVE A — PLAYABLE GAME CARDS + QR DOORS (Dec 16, 2026, 23:34 MST)

Torrion's order Dec 16, 2026, 23:32 MST ("Do it, do it all" — the surprise wave): the
games ride the river as cards, and the street side gets printable QR doors.

- **PLAYABLE GAME CARDS (feed.html river, cards 35–37 of 37):** Elevation City (card 35)
  and Elevation Duty (card 36) are EMBEDDED PLAYERS, not doors — each card's facade swaps
  in the house's own self-contained game build from `play/` (City = the current playtest
  build, fix #4, the same build elevation-city.html names as current; Duty = the house
  space build whose version + patch notes ride inside the game, Report Bug door inside
  too). Tap-to-load, so the river stays light until a visitor plays. Elevation: After
  Dark (card 37) is an honest PLAY DOOR — no standalone house build exists for it, so no
  player is faked; it doors to the Arcade + the main-site game page, and upgrades to a
  player the cycle a house build lands. Public alpha stated plainly on every game card;
  no playability is claimed that the card does not deliver.
- **QR DOORS (qr.html):** six printable codes, generated in-house (Python qrcode lib,
  black on white) and DECODE-VERIFIED after generation with jsQR — every decoded address
  matched the printed door before the page shipped: THE FEED → weelevate.web.app (the
  umbrella door), LOW SQUAD RADIO → the Spotify show shelf (7u7QqjFqAwVIlSfOm41Xmy),
  PEER SUPPORT → DBMG /recovery, SQUAD HOUSE → the Zeffy donation form (the Linktree-
  verified door), THE HUB → www.low-squad-website.com, LINKTREE → linktr.ee/lowsquad.
  QR targets are the real public doors only — never a shortener, never a staging URL.
  Note: Zeffy bot-walls curl (403 to scripts) — the URL is the house's verified donation
  door and opens in a real browser; re-verify by phone scan when a print run happens.

## STUDIO WIRES — FREE WIRES INTO THE MUSIC + RECORDING STUDIOS (Dec 16, 2026, 23:38 MST run)

Torrion's order: "Add the free wires into all the music studios and recording things and
all that too — and advance those too." Scouted on each provider's OWN pricing/terms pages
(Dec 16, 2026) under the free law ($0 all the way, no card-on-file, no converting trial,
caps named). None of the DAWs offers an official embed — all ship as DOOR cards with the
exact activation step + ⚡ ONE-TAP ACTIVATION button; Google-door flags are printed only
where the provider's own pages confirm one (none confirmed this run — every flag below is
"not verified," re-check at activation).

### WIRED AS DOORS (verified free — studio.html#studio-wires is the hub)

| Wire | What | Free verdict + evidence (provider's own pages, Dec 16, 2026) | Caps named |
|------|------|----------------------------------------------------------------|------------|
| BandLab | Browser DAW + beats/samples + AutoPitch + mastering | ✅ Free plan $0/year on bandlab.com/membership-pricing: 16-track Studio, basic FX/instruments, free AutoPitch, Sampler/Drum Machine/Looper, weekly claims 2 beats + 20 samples from 250,000+ royalty-free library | 16 tracks (Membership = 32); inclusions vary by country/region (BandLab's own footnote) |
| Audiotool | Cloud DAW | ✅ audiotool.com's own pages: "100% free, no ads," no track limits, no feature gates, no project-length caps — the full studio is the free product | None found on its own pages |
| Soundtrap | Browser DAW + live collab (Spotify) | ✅ soundtrap.com/pricing lists Free at 0 US$: unlimited projects, 7,880+ loops, 1,480+ one-shots, 450+ instruments, 20+ vocal presets, essential FX, 150k+ SFX | Free exports MP3/OGG only; WAV + deep vocal tools paid; paid plans push a 7-day trial — stay on Free |
| Amped Studio | Browser recording studio | ✅ ampedstudio.com's own pricing copy: recording free; free plan unlimited projects, 16 tracks, 5 instruments, 10 FX, 100 MB, MP3 export | Saving a project with its audio + WAV export are paid — free sessions finish + export same day |
| Looperman | Free loop library | ✅ looperman.com/help/terms: "Use of the website is FREE of charge unless otherwise stated"; loops uploaded for commercial + non-commercial royalty-free use under its terms | Registered users only for use rights; never redistribute raw loops; ACAPELLAS are NOT auto-cleared — uploader's stated permission, item by item |
| Audacity | Desktop audio editor/recorder | ✅ audacityteam.org FAQ: "has always — and will always — remain free for everyone," GPL open source | Desktop only (no mobile/browser version — its own FAQ) |
| Suno | AI song sketch lane | ⚠️ DOOR WITH A RIGHTS LINE — suno.com/pricing: Free (Basic) $0, 50 credits/day; Suno's terms keep ownership of free-tier songs and allow NON-COMMERCIAL use only; no monthly downloads on Free. Wired on ai-studios.html as a SKETCH lane only — never a release lane (same honesty pattern as Flow Music in-house tracks) | 50 credits/day; non-commercial; no downloads |

### CHECKED AND OUT (named with the reason — provider's own pages, Dec 16, 2026)

| Provider | Reason OUT |
|----------|-----------|
| Soundation | Free plan exists, but Soundation's own FAQ puts audio export on the paid plans — a finished song cannot leave the free studio; basic use breaks |
| Splice | Sample downloads run on paid subscription credits only (splice.com/plans — Sounds from $12.99/mo); no free download lane |
| FL Studio / Ableton Live / Logic Pro | Paid licences / trials only — no standing free tier (trial-that-converts fails the free law) |

### WHERE THE WIRES LANDED (this run)

- **studio.html** — the full 🔌 FREE STUDIO WIRES section (#studio-wires, all 7 doors + OUT
  list) + THE FEED BOX (components/feed-box pattern) with the facade script + feed-engine.js,
  so the Studio floor now drinks from feed-data.json like the other engine surfaces.
- **music.html** — the official SoundCloud player (same verified facade as cards.html
  ccard-4, soundcloud.com/torrionporter) now plays inside the LISTEN card — it was a link
  only before; + a FREE STUDIO WIRES door card.
- **voice-studio.html** — the SoundCloud player now stands in the room (the 5 SoundCloud
  doors of the 13 playable, playable in-house) + a RECORD OVER THE BANK wires card.
- **ai-studios.html** — THE SINGING WIRES card: Flow Music in-house honesty restated, the
  Suno sketch-lane door with its rights line, BandLab AutoPitch door.
- **night-owl-radio.html** — THE CATALOG PLAYS IN THIS ROOM: Spotify show facade +
  SoundCloud facade (the page carried no players before) + a production-wires card.
- **beat-bank.html** — MAKE THE NEXT BEAT wires card (Audiotool / BandLab weekly claims /
  Looperman with its license cautions); the bank's own state stays 13 playable, counted true.
- **radio.html + flow-music.html** — wires door cards to #studio-wires; flow-music.html
  restates the lab's in-house-only line next to the wires.
- Beat-bank door confirmed present + current on studio.html / voice-studio.html /
  beat-bank.html (13 playable — 8 songs + 5 SoundCloud doors; road to 100 unchanged).


## WAVE 4 — EMBED CODES SOURCED HOUSE-WIDE (Dec 17, 2026, 00:00–00:10 MST orders)

Torrion's orders: "Tell them to source other codes for other feeds in other places"
(00:00 MST) + "The code you just used right here — use it everywhere as well" (00:03 MST)
+ the standing standard (00:03 MST): break down EVERY little detail — per code: platform,
exact official route, what it plays, where deployed house-wide, caps/limits, and the
expansion it unlocks. Chain order (00:05 MST): every code, wire, and skip is logged here
and reported up in full — nothing behind Squad Muse's back.

HOUSE-WIDE DEPLOYMENT DOCTRINE (this run, per the 00:03 order): every code/route sourced
below is deployed to ALL of: (1) its fitting page card (cards.html / world.html),
(2) feed-data.json — so the auto-feed engine carries the record to every feed surface
(feed.html river, feed-box minis on host pages, feed-embed.html partner view, start.html
and search.html strips), (3) the feed-box component (components/feed-box.html — a WAVE 4
door mini now rides the box), and (4) the partner embed surface (embed.html carries the
Wave 4 note; feed-embed.html carries a WAVE 4 DOORS row into the shelf). One code,
everywhere it fits. Honest limit, printed: door codes deploy as DOORS on every surface —
a surface never upgrades a door into a player the underlying platform hasn't verified.

SHELF ARITHMETIC AFTER WAVE 4 (cards registry): 83 providers checked across four waves =
7 wired live + 48 door cards + 24 out + 4 unconfirmed (SOOP/AfreecaTV, Bilibili, VK Video,
radio.net). Movement this run: +3 providers checked (Odysee, Audius, TIDAL — all new),
Tumblr unconfirmed → door (route verified), Trovo unconfirmed → OUT (platform closed),
Niconico added on the WORLD shelf (world.html wcard-18; counted on the world shelf, not
the cards registry). feed-data.json: 54 → 59 entries (river 37 + world 18 + cards 4),
generated stamp 2026-12-17.

### WAVE 4 — ATTACK LIST RESULTS (the registry's STILL TO DO, in order)

1. **Rumble — STILL BLOCKED, re-confirmed this run.**
   - Platform: Rumble (@Dequanpee, channel c-11589514).
   - Exact official route (known, unchanged): rumble.com/embed/<video-id> — the embed
     code each video page publishes.
   - What it would play: the newest verified @Dequanpee video, upgrading feed card 19 /
     feed-data entry 18 from door to player.
   - Evidence this run: browser.open on rumble.com/c-11589514 returned "Domain
     rumble.com is blocked by policy" — the same wall as the Dec 16 sweeps, re-confirmed
     by a fresh attempt, not carried forward on faith.
   - Caps/limits: none applicable — no code could be sourced.
   - Exact missing step: a channel read through the parent agent's live browser (this
     worker cannot open rumble.com), yielding one verified video ID; the embed upgrade
     lands the same cycle the ID verifies.
   - Expansion it unlocks when it lands: the Rumble door becomes a player in the river,
     the feed box, and the partner embed simultaneously (house-wide rule).

2. **Instagram — STILL A DOOR, render verdict still owed.**
   - Platform: Instagram (@dequanpee; current door reel Dg_qK5rPVyl, Dec 15, 2026, 19:40).
   - Exact official route (known, unchanged): Meta's embed — instagram.com/p/<id>/embed/
     (and the blockquote.instagram-media + embed.js pattern).
   - What it would play: reel Dg_qK5rPVyl in place, upgrading feed card 23 + world
     card 16 from doors to players.
   - Evidence this run: https://www.instagram.com/p/Dg_qK5rPVyl/embed/ answered HTTP 403
     to this worker's logged-out fetch. A 403 to a text fetcher is NOT a render verdict —
     IG embeds are known to behave differently in a real browser — so nothing was wired
     and nothing was ruled out.
   - Caps/limits: none applicable.
   - Exact missing step: a logged-out render test in a real browser (parent agent's
     browser task). If it renders, both cards upgrade the same cycle.
   - Expansion it unlocks when it lands: the last big social door in the river becomes a
     player house-wide.

3. **YouTube second channel (@LOWSQUAD-602, UCxQDyLGBGfK9o3ZpIgnpwBQ) — STILL UNVERIFIED.**
   - Platform: YouTube, second channel (public name LOWSQUAD; rename to LOW SQUAD Uncut
     still parked under Gmail-login-or-park — a separate blocker, untouched by this run).
   - Exact official route (known, unchanged): youtube.com/embed/<video-id>, or the
     self-updating uploads-playlist embed (list=UU + channel ID minus "UC").
   - What it would play: the channel's newest verified video / uploads shelf, upgrading
     feed card 33 from door to player.
   - Evidence this run — three routes tried, all inconclusive: (1) the /videos page
     extraction carried thumbnails only; a find for "videoId" returned zero hits (JS
     shell); (2) the channel RSS (feeds/videos.xml?channel_id=UCxQDyLGBGfK9o3ZpIgnpwBQ)
     answered upstream 503, same as the flagship's RSS read on Dec 16; (3) the
     uploads-playlist embed page (list=UUxQDyLGBGfK9o3ZpIgnpwBQ) fetched with no
     extractable text. INCONCLUSIVE is not a verification — the playlist embed was NOT
     wired on a pattern derivation alone.
   - Caps/limits: none applicable.
   - Exact missing step: a parent live-browser read of the channel's videos page, or a
     vidIQ channel read, yielding the newest verified video ID (or a visible uploads
     playlist render); upgrade lands the same cycle.
   - Expansion it unlocks when it lands: the Uncut shelf plays in the river instead of
     dooring out, house-wide.

### WAVE 4 — NEW CODES SOURCED + WIRED AS DOORS (route verified on the platform's own pages)

4. **Odysee — ROUTE VERIFIED → DOOR CARD cards.html#ccard-52 + feed-data entry ccard-52.**
   - Platform: Odysee (LBRY network) — open/uncensorable-leaning video, free.
   - Exact official route: LBRY's own FAQ (lbry.com/faq/embed) documents it — on any
     video: Share → the <> button → iframe src odysee.com/$/embed/<name>/<claim-id>;
     an oEmbed endpoint is also documented.
   - What it plays (once activated): any house video on Odysee, in place, with views
     counting for the content on Odysee itself (per the same FAQ).
   - Deployed house-wide: cards.html ccard-52 (door, activation steps + ⚡ ONE-TAP
     ACTIVATION to the official FAQ); feed-data.json entry ccard-52 (surface "cards");
     feed-box WAVE 4 mini; embed.html Wave 4 note; feed-embed.html WAVE 4 row.
   - Caps/limits: no embed fee and no view cap documented; embedding is free. The house
     holds NO Odysee channel yet — that absence, not any platform limit, is why it ships
     as a door.
   - Exact activation step: create the free house channel → turn on the YouTube sync
     (Odysee's own feature mirrors a YouTube channel's uploads automatically) → copy the
     newest video's Share → <> code → crew wires the player the same cycle. Never a
     hand-typed claim ID.
   - Expansion it unlocks: a second full video shelf that mirrors the flagship YouTube
     uploads on its own — every future YouTube upload gains an Odysee player twin with
     zero extra uploads, and the river gains a platform the house controls end-to-end.

5. **Audius — ROUTE VERIFIED → DOOR CARD cards.html#ccard-53 + feed-data entry ccard-53.**
   - Platform: Audius — direct-upload music streaming, free.
   - Exact official route: Audius's own blog + developer docs — embed HTML is published
     for every track, album, and playlist from its audius.co page (Share → Embed), and
     the official embed package renders on third-party sites.
   - What it plays (once activated): CEO LOW-KEY tracks/albums/playlists uploaded
     directly to Audius, in place on the music surfaces.
   - Deployed house-wide: cards.html ccard-53; feed-data.json entry ccard-53 (surface
     "cards"); feed-box WAVE 4 mini; embed.html note; feed-embed.html row.
   - Caps/limits: no embed fee documented; embeds are a standing feature of every
     content page. The house holds NO Audius account yet — door for that reason only.
   - Exact activation step: open the free house Audius account → first CEO LOW-KEY
     upload → Share → Embed → crew pastes the code here.
   - Expansion it unlocks: the direct-upload music lane — songs live on the house's own
     Audius shelf and play inside our pages with no distributor in between; sibling lane
     to the Audiomack bypass (idea #155), doubling the bypass routes around the
     RouteNote audio-upload fault.

6. **TIDAL — ROUTE VERIFIED → DOOR CARD cards.html#ccard-54 + feed-data entry ccard-54.**
   - Platform: TIDAL — hi-fi streaming shelf.
   - Exact official route: TIDAL Developer documentation
     (developer.tidal.com/documentation/embeds/embeds-overview) — TIDAL Embeds three
     ways: (a) the web player's ⋯ menu hands the embed code, (b) the official embed
     generator, (c) oEmbed link-tag discovery; player host embed.tidal.com.
   - What it plays (once activated): a verified CEO LOW-KEY TIDAL release (track/album/
     playlist) in place.
   - Deployed house-wide: cards.html ccard-54; feed-data.json entry ccard-54 (surface
     "cards"); feed-box WAVE 4 mini; embed.html note; feed-embed.html row.
   - Caps/limits (TIDAL's own Developer Terms, printed on the card): full-length
     playback for TIDAL subscribers only; non-subscribers hear 30-second previews. No
     embed fee. The house holds NO verified TIDAL release ID — door for that reason,
     same class as the Apple Music (ccard-39) and Deezer (ccard-40) doors.
   - Exact activation step: the cycle a CEO LOW-KEY release verifies live on TIDAL,
     copy its embed code from the web player → crew wires the player. Never a guessed
     release ID.
   - Expansion it unlocks: completes the streaming-shelf set (Spotify player live;
     Apple Music, Deezer, TIDAL doors proven) — whichever service a release lands on
     first, its player route is already proven and waiting.

7. **Tumblr — ROUTE VERIFIED (off the unconfirmed list) → DOOR CARD cards.html#ccard-55
   + feed-data entry ccard-55.**
   - Platform: Tumblr — the blog wire.
   - Exact official route: Tumblr's own API documentation (tumblr/docs, api.md, read
     this run) documents the oEmbed endpoint https://www.tumblr.com/oembed for post
     URLs https://*.tumblr.com/post/* — the endpoint returns the post's embed.
   - What it plays (once activated): individual house Tumblr posts, one post per card
     (Tumblr documents NO feed/profile widget — single posts only, same class as the
     Telegram and Reddit doors).
   - Deployed house-wide: cards.html ccard-55; feed-data.json entry ccard-55 (surface
     "cards"); feed-box WAVE 4 mini; embed.html note; feed-embed.html row; removed from
     the unconfirmed lists on cards.html + world.html + this registry.
   - Caps/limits: oEmbed is a documented public API route; no fee documented. The house
     holds NO Tumblr blog yet — door for that reason only.
   - Exact activation step: open the house blog → first post → crew calls the oEmbed
     endpoint for that post URL and wires the returned player here.
   - Expansion it unlocks: the written lane gains a playable wire — Guardian Realm
     chapters, recovery letters, and post drops can ride Tumblr and play inside the
     house instead of dooring out.

### WAVE 4 — WORLD SHELF ADDITION

8. **Niconico — DOOR CARD world.html#wcard-18 + feed-data entry wcard-18 (surface "world").**
   - Platform: Niconico (Japan) — the original comment-scroll video stage.
   - Exact official route (attested, not doc-verified): embed.nicovideo.jp is the
     platform's official embed host, and Niconico watch pages carry embedUrl in their
     own structured data — the route exists on the platform's own pages.
   - What it would play (once activated): a house video posted to Niconico, in place.
   - Deployed house-wide: world.html wcard-18; feed-data.json entry wcard-18; world
     shelf counts re-based 17 → 18.
   - Caps/limits: unknown — no official embed terms document has been opened; the card
     says exactly that ("one notch above unconfirmed, one below verified").
   - Exact missing step: open an official Niconico help/dev page stating third-party
     embed terms (JS-capable route), + a house Niconico video to take the code from.
   - Expansion it unlocks: the Japan door on the world shelf — the funny rail's anime/
     game lane gains a native stage, and the house gets a named foothold in the market
     that invented the scrolling-comment format our live rooms echo.

### WAVE 4 — CLOSED THIS RUN

9. **Trovo — OUT / CLOSED (moved from unconfirmed to the rejected row).**
   - What closed it: Trovo's streaming service was discontinued June 30, 2026 (Trovo
     help-centre announcement); before that, its developer changelog (Mar 9, 2022) had
     already moved the embeddable player to player.trovo.live AND required domain
     whitelisting by application — a gated player on a dead stage fails the free law
     twice over.
   - Evidence level, stated honestly: developer.trovo.live was unresolvable from this
     worker; the verdict rests on Trovo's own help-centre announcement and developer
     changelog as carried by indexed sources. It is the one Wave 4 verdict not read off
     a live first-party page from this worker, and it is labeled that way everywhere
     it appears.
   - Deployment of the verdict: cards.html rejected row (Wave 4 line) + unconfirmed
     lists updated on cards.html / world.html / this registry; feed-data wcard-17 text
     updated to match. No card was ever wired for Trovo, so nothing was unwired.

### WAVE 4 — STILL UNCONFIRMED (evidence upgraded; exact missing steps)

10. **SOOP / AfreecaTV** — official player /embed route attested by indexed
    play.afreecatv.com player URLs (e.g. play.afreecatv.com/hby0724/embed); no official
    help/dev page stating third-party embed permission could be opened (help centre is
    a JS shell). Missing: JS-capable read of SOOP's official embed terms + a house
    station ID. Expansion when it lands: the Korea live door on the world shelf.
11. **Bilibili** — embed code issued by each video page's own Share → Embed
    (player.bilibili.com/player.html?bvid=…), consistently described incl. Aliyun help;
    no Bilibili official doc page opened. Missing: official Bilibili help/terms read
    via a JS-capable route + a house BV ID. Expansion: the China video door.
12. **VK Video** — official docs URL dev.vk.com/en/widgets/video attested via a GitHub
    issue quoting VK's docs; video_ext.php pattern third-party attested; dev.vk.com is
    policy-blocked to this worker. Missing: open the official widget doc via a
    reachable route + a house VK video ID. Expansion: the VK door on the world shelf.
13. **radio.net** — microsite embed snippet (//www.radio.net/inc/microsite/js/full.js)
    attested running on station microsite pages; no official radio.net embed doc/terms
    page found. Missing: a house station listing on radio.net, which hands the snippet
    directly (LOW SQUAD RADIO listing already queued as a partner door). Expansion:
    the radio widget joins the meteoblue/timeanddate configurator class on the shelf.

### WAVE 4 — NEXT CYCLE ATTACKS (in order)

1. Parent live-browser: Rumble channel read (@Dequanpee) → verified video ID → player.
2. Parent live-browser: Instagram logged-out render test on reel Dg_qK5rPVyl → verdict.
3. Parent live-browser or vidIQ: YouTube second-channel newest video ID → player.
4. JS-capable reads: SOOP embed terms, Bilibili official help, VK widget doc
   (dev.vk.com via a reachable route), Niconico embed terms.
5. Activations the cycle accounts land: Odysee channel + YouTube sync, Audius account
   + first upload, Tumblr house blog, TIDAL release ID (release-dependent),
   radio.net station listing (partner-door sprint).

## SCOUT DEEP-DIG ADDENDUM (Dec 17, 2026, 00:05 MST run)

Full catalog: ~/workspace/low-squad-promo/bot-bank/scout-deep-dig-public-layer-2026-12-17.md
(52 finds, 22 platforms). Registry deltas from that run:
- **TikTok: blockquote embed → EMBED PLAYER, WIRED.** TikTok's Embed Videos route is
  formally deprecated; the documented Embed Player (player/v1/<id>) is what TikTok's own
  oEmbed now returns (verified live against post 7720023966198336798). The shared facade
  script builds `player/v1/<id>?rel=0&description=1&music_info=1` for video facades
  (rel=0 = end-screen stays on the creator's own videos). Profile facades keep blockquote.
- **YouTube params WIRED:** facade-activated embeds now append `autoplay=1&playsinline=1&rel=0`
  (rel=0 limits end-screen to the same channel — documented behavior since 2018).
- **Meta oEmbed is TOKENLESS again (Jun 15, 2026)** — instagram_oembed / oembed_video /
  oembed_post / Threads oEmbed (graph.threads.com/v1.0/oembed, incl. PROFILE embeds +
  theme param, Nov 2026). IG's blocker changes shape: no longer tokens — render
  verification only (this worker's oEmbed fetch got 403; endpoint documented by Meta).
- **Spotify oEmbed VERIFIED LIVE** against the show: returns current episode title + art —
  the podcast card's freshness pipe (crew pull reads it each cycle).
- **Rumble oEmbed endpoint NAMED** (rumble.com/api/Media/oembed.json; embed ID ≠ watch ID)
  — still unverified from this machine (fetch blocked); door stands.
- **Dailymotion:** embeds without a Studio Player ID now 403 (Feb 2026) — door confirmed.
- **IndexNow key file wired** in the build root (activates at live-domain serving).
- Bluesky public AppView (public.api.bsky.app) = first documented no-auth author-feed API;
  wire-ready when a house Bluesky account exists.

## TED LANE + ENGINES SHELF (Dec 17, 2026, 00:06 MST run)

Torrion's orders: "make it to where we can source [TED] and take the live feed from
there too" + "wire in all of these search engines to ours as well." Per his standing
standard (Dec 17, 00:03 MST): every code broken down in full detail, expanded on, and
reported up the chain — nothing behind Squad Muse's back.

### PART 1 — TED: ROUTE VERDICTS (both official routes verified on TED's own pages, Dec 17, 2026)

- **TED.COM NATIVE EMBED — EXISTS, VERIFIED LIVE TODAY.** TED talk pages carry an
  official embed route: the talk page's Share button hands the embed code (TED's own
  blog, ted.com/blog "TEDTalks embed swap," states the code is found on the individual
  Talk page via Share), and the player lives at `https://embed.ted.com/talks/<slug>`.
  Verified live this run: `https://embed.ted.com/talks/bryan_stevenson_we_need_to_talk_about_an_injustice`
  was opened and returned the talk's own TED Talk Embed player page (title + speaker +
  TED's embed poster). TED also runs a public oEmbed endpoint
  (`https://www.ted.com/services/v1/oembed.json?url=<talk-url>`, no auth) that returns
  the same embed.ted.com iframe. TED's license line (printed in its own channel copy):
  talks are CC BY-NC-ND — embedding the official player is the sanctioned use; the
  files are never downloaded, re-hosted, or re-edited by the house.
- **TED ON YOUTUBE — VERIFIED, AND THE CHANNEL ITSELF WELCOMES EMBEDS.** Every TED
  video description on the official channel carries TED's own line: "You're welcome
  to link to or embed these videos, forward them to others and share these ideas with
  people you know." The house wires talks through BOTH routes: one card plays TED.com's
  own player (wcard-22), the rest play TED's official YouTube embeds (house facade
  pattern, plays here / counts there) — so the registry does NOT say "ted.com offers
  no embed": it offers one, it is verified, and it is in the build.
- **CHANNEL IDS — VERIFIED BY OPENING THE CHANNEL PAGES / TED'S OWN FEED ADDRESSES:**
  - TED (main): **UCAuUUnT6oDeKwE6v1NGQxug** — the channel page was opened this run
    and returned "TED - YouTube" with the TED Talks channel description. Uploads
    playlist = **UUAuUUnT6oDeKwE6v1NGQxug**.
  - TEDx Talks: **UCsT0YIqwnpJCM-mx7-gSA4Q** — confirmed against TEDx's own public
    RSS address (youtube.com/feeds/videos.xml?channel_id=UCsT0YIqwnpJCM-mx7-gSA4Q) and
    YouTube API records naming channelId UCsT0YIqwnpJCM-mx7-gSA4Q as "TEDx Talks."
    Uploads playlist = **UUsT0YIqwnpJCM-mx7-gSA4Q**.
- **LIVE PATTERN — WIRED, HOUSE LIVE-GATE RULES APPLIED.** YouTube's channel
  live-stream embed (`https://www.youtube.com/embed/live_stream?channel=<ID>`) is the
  official route for a channel's current live event. Wired for the TED main channel
  only (wcard-19) as a tap-to-load facade: when TED streams an event, the player
  carries it; when TED is dark, YouTube's own slate says so. The card prints NO live
  claim of the house's own — the word LIVE on the card names the ROUTE, never a state;
  no "LIVE NOW" string ships on the card. TEDx gets no live card: TEDx events stream
  from thousands of local organizers, not one channel live door — the TEDx shelf
  (uploads) is its honest card.

### PART 1 — THE TED LANE AS WIRED (world.html wcard-19 → wcard-26 + feed-data.json world entries; shelf re-based 18 → 26)

| Card | What plays | Route | Verification (this run) |
|------|-----------|-------|--------------------------|
| wcard-19 | TED LIVE — the channel's live-stream embed pattern (plays only when TED is actually live) | `youtube.com/embed/live_stream?channel=UCAuUUnT6oDeKwE6v1NGQxug` | Channel page opened; live-gate copy on the card, no LIVE state printed |
| wcard-20 | TED uploads shelf — newest TED talks, self-updating | `youtube.com/embed/videoseries?list=UUAuUUnT6oDeKwE6v1NGQxug` | Channel ID verified off the opened channel page |
| wcard-21 | TEDx Talks uploads shelf — newest TEDx talks, self-updating | `youtube.com/embed/videoseries?list=UUsT0YIqwnpJCM-mx7-gSA4Q` | Channel ID verified vs TEDx's own RSS address + API records |
| wcard-22 | Bryan Stevenson — "We need to talk about an injustice" (TED2012) · PRISON REFORM | TED.com's own player: `embed.ted.com/talks/bryan_stevenson_we_need_to_talk_about_an_injustice` (poster = TED's own embed image) | Embed page opened live this run; talk page on ted.com opened (9,426,369 plays printed there) |
| wcard-23 | Johann Hari — "Everything you think you know about addiction is wrong" · RECOVERY | YouTube embed `PY9DcIMGxMs` | Watch page opened this run — title + TED channel confirmed |
| wcard-24 | Carol Dweck — "The power of believing that you can improve" · MINDSET | YouTube embed `_X0mgOOSpLU` | Watch page opened this run — title + TED channel confirmed |
| wcard-25 | Lloyd Pendleton — "The Housing First approach to homelessness" (TEDMED 2016) · HOMELESSNESS — Utah's own Housing First record (91% chronic-homelessness reduction in 10 years, per the talk) | YouTube embed `5nys6iebjHw` | Watch page opened this run — title + TED channel confirmed; ted.com talk page corroborates |
| wcard-26 | Shaka Senghor — "Why your worst deeds don't define you" (TED2014) · SECOND CHANCES | YouTube embed `GtXyGFMBWBs` | Watch page opened this run — title + TED channel confirmed |

Theme fit, stated plain: prison reform (Stevenson), recovery (Hari), mindset
(Dweck), homelessness (Pendleton — the Squad House blueprint), second chances
(Senghor). Every speaker credited by name on the card (credit law). Grown-adults
content. Nothing downloaded or re-hosted; every play counts at TED/YouTube.

### PART 2 — THE ENGINES SHELF (search.html WEB scope; probed Dec 17, 2026)

Method, same as the DDG test: each engine's own public search endpoint was requested
and its response headers read (X-Frame-Options / CSP frame-ancestors). A door = a
link carrying the visitor's query to the engine's public search URL, opened in a full
window from the tab system. Engines are wired in three places: (1) search.html's WEB
scope pane renders the shelf (one query-carrying door button per engine + the verdict
printed under it), (2) a static ENGINES SHELF card on search.html carries every
engine's door + verdict for no-JS readers, (3) every URL pattern is written into the
LOW SQUAD SEARCH spec in builder-bot-spec.md so the LOW SQUAD BROWSER inherits the
engine list at its rebuild. DuckDuckGo stays the default web door (WEB-scope submit
opens it directly, as before).

| Engine | Search URL pattern | Framing probe (Dec 17, 2026) | Verdict |
|--------|-------------------|------------------------------|---------|
| Google | `https://www.google.com/search?q={q}` | X-Frame-Options: SAMEORIGIN | DOOR — framing blocked by header |
| Bing | `https://www.bing.com/search?q={q}` | No frame-blocking header returned (no XFO; CSP carries no frame-ancestors) | DOOR BY TERMS — Microsoft's terms bar framing/mirroring its service; headers alone do not make framing honest |
| DuckDuckGo | `https://html.duckduckgo.com/html/?q={q}` | X-Frame-Options: SAMEORIGIN + CSP frame-ancestors 'self' | DOOR — blocked (tested Dec 16, re-confirmed Dec 17); house default web door |
| Brave Search | `https://search.brave.com/search?q={q}` | CSP frame-ancestors 'self' (probe also met a 429 rate-limit page; the CSP header rode it) | DOOR — framing blocked by CSP |
| Yahoo | `https://search.yahoo.com/search?p={q}` | Probe answered with Yahoo's bot-verification redirect loop (/_bv/); final headers unreadable from this worker | DOOR — unverified framing doors under the tab-system rule, never frames |
| Ecosia | `https://www.ecosia.org/search?q={q}` | X-Frame-Options: SAMEORIGIN (probe response itself was a 403 bot answer; the header rode it) | DOOR — framing blocked by header |
| Startpage | `https://www.startpage.com/sp/search?query={q}` | X-Frame-Options: SAMEORIGIN + CSP frame-ancestors 'self' | DOOR — framing blocked by header + CSP |
| Mojeek | `https://www.mojeek.com/search?q={q}` | CSP frame-ancestors 'none' | DOOR — framing blocked hardest ('none' = not even itself) |
| Yandex | `https://yandex.com/search/?text={q}` | Probe redirected (302) to Yandex's captcha page; final headers unreadable from this worker | DOOR — unverified framing doors under the tab-system rule, never frames |

**OUTS, named with the reason:** FRAMING is out for all nine engines — seven by their
own response headers, Bing by its terms, Yahoo + Yandex because their headers could
not be verified past their bot/captcha walls (the tab system never frames what it
cannot verify). NO engine is out as a door: a door is a plain link to a public search
page, no engine's terms forbid being linked to, and all nine doors ship.

### STAGING NOTE (TED + engines)

Same as every section of this registry: staging build only, nothing claimed
public-live; third-party player RENDER verification in a real browser stays owed with
the rest of the render queue (the TED/YouTube players are the platforms' own official
patterns; the tabtest harness re-runs in QA for the search page's tab system).
## WAVE 5 — THE FORGOTTEN PLATFORMS SWEEP + COCOFUN + THREADS (Dec 17, 2026, 00:07–00:08 MST orders)

Torrion's orders: "Why are MySpace — a lot of people forgot about that… use it. As well as everyone else — just update, never delete, keep updating" (00:07 MST) + the additions "CocoFun as well" + "Threads too" (00:08 MST). The sweep checked every platform on its OWN pages. Utilization means public doors and published embeds only — published code is ours to use because it is published; private code stays theirs regardless of how forgotten the platform is. The never-delete law applies to this registry too: dead platforms keep their lines, marked dead with the date.

SHELF ARITHMETIC AFTER WAVE 5 (cards registry): 96 providers checked across five waves = 7 wired live + 57 door cards + 27 out + 5 unconfirmed (SOOP/AfreecaTV, Bilibili, VK Video, radio.net, Xanga). Movement this run: +13 platforms checked (MySpace, CocoFun, Plurk, MeWe, Minds, hi5/Tagged counted once as one platform family, Skyrock, SpaceHey, LiveJournal, Fotolog, Bebo, Xanga, Friendster), +9 door cards (ccard-56 → ccard-64), +3 rejected-row lines (Fotolog, Bebo, Friendster), Xanga unconfirmed → joins the list, Threads re-verified (not a new check — a route upgrade + river representation). feed-data.json gains 10 entries this run: river 37 → 38 (Threads door, card-38) and the cards surface 4 → 13 (ccard-56 → ccard-64).

### PART 1 — MYSPACE, IN FULL (checked on myspace.com itself, Dec 17, 2026)

- **What MySpace is today:** ALIVE. The homepage (opened this run) is a music editorial magazine — featured music news, artist stories, video links — with profiles and video pages standing underneath (a live artist video page at myspace.com/gettingnailed/video/… resolved this run, carrying the join/sign-in flow). "Join the Millions of Musicians and Artists on Myspace" is the homepage's own line.
- **(a) Profiles / presence route:** artist + public profiles exist (the video page above lives on an artist profile). Joining is FREE — the join flow offers Facebook, Twitter, or email sign-up and states no price; no paid tier was encountered on MySpace's own join flow or Help Center this run. **Account creation is Torrion's tap** (house rule for every account) — the route is documented, NOT executed: myspace.com → Join → email/social → claim the CEO LOW-KEY artist profile.
- **(b) Official embeds:** ✅ ROUTE VERIFIED on MySpace's own Help Center ("How to embed media to websites and blogs," help.myspace.com, read live this run): "You can find embed links for Songs, Albums, Videos and Mixes on Myspace… Hover over the song or album you wish to embed and then click Link/Embed. Choose which type of embed you'd like to use and then copy the second link which contains the iFrame embed." Caveat, in MySpace's own words: "Embedded content will not play on other sites if the content comes from a label that has streaming restrictions" (it redirects back to MySpace). Framing test: not separately testable without a real embed code in hand — the code is generated on MySpace's pages per item, so per the Google Maps rule it is never hand-typed; MySpace ships as a DOOR whose route is verified, and upgrades to a player the cycle a house upload hands over a real code.
- **(c) Public feed / RSS:** NONE documented on the current site. The historical pattern (myspace.com/<user>/stream/atom.xml) survives only in 2007–2010 third-party write-ups; no current MySpace page documents a public RSS/Atom route, so none is claimed. Machine pipe: UNVERIFIED / not public — crew-verified pulls only, like the rest of the no-pipe class.
- **Wired:** door card cards.html#ccard-56 (full verdict + activation steps + ⚡ ONE-TAP ACTIVATION to the official Help article) + a full MySpace card on music.html (the fitting surface — MySpace is a music stage) + feed-data entry ccard-56 (surface "cards"). Caps/limits: none documented for embeds; the label-restriction redirect is the platform's own stated limit and is printed on the card.

### PART 2 — COCOFUN (addition, Dec 17, 2026, 00:08 MST order)

- **State:** ALIVE — as an APP. CocoFun (SUNGAI PTE. LTD, Singapore) — "CocoFun — Funny Videos & Memes": official Google Play listing updated Nov 10, 2026 (1M+ downloads, US), official App Store listing at v1.92.2, Nov 5, 2026. Free to install; ad-supported; in-app purchases exist (store listings).
- **What it actually is, honestly:** the current official listings describe a funny-videos / memes / GIFs community — NOT a web live-streaming stage. Torrion named it as a live-streaming platform; the platform's own pages do not back a web live route, and the registry prints the platform's own description, not the hope.
- **Embeds / public feed routes:** NONE. Its official web presence is a bare company page (icocofun.com — address, Privacy/Terms links, support emails; opened this run). No web embed, no oEmbed, no public feed is published anywhere on its own pages.
- **Presence route:** free in-app account only (CEO's tap, inside the app). **Wired:** door card cards.html#ccard-57 + feed-data entry ccard-57 — the door points at the official Play listing and the house World Feed funny rail.

### PART 3 — THREADS RE-VERIFICATION (addition, Dec 17, 2026, 00:08 MST order)

- **Route state on Meta's own published material:** ✅ CONFIRMED + UPGRADED. The Wave 3 door card (ccard-41) rested on Meta's embed documentation; this run re-verified against Meta's own published surfaces: Meta's official Meta Embeds plugin page (wordpress.org, updated Dec 10, 2026) documents that Threads embeds run on Meta's TOKENLESS oEmbed APIs — server-side request to graph.threads.com/oembed (the versioned host is graph.threads.com/v1.0/oembed) — supporting Threads post permalinks (threads.com/@{user}/post/{shortcode}), shorthand URLs (threads.com/t/{shortcode}), AND profile URLs (threads.com/@{user}) which return the profile card (name, picture, bio, follower count, Follow button — no posts in it). On threads.com itself, any public post hands its embed code via ⋯ → Get embed code (Light/Dark/Auto). Tokenless since Meta's June 15, 2026 reversal (no app, no token, no App Review for public content) — corroborated by multiple Dec 2026 reads of Meta's developer docs (Threads oEmbed reference + "Embed a Threads post," read Dec 2, 2026).
- **Evidence limit, stated:** this worker's direct call to graph.threads.com/v1.0/oembed answered HTTP 403 — the endpoint rejects this fetcher. A 403 to a text fetcher is NOT a route verdict (the Instagram pattern); the route verdict rests on Meta's own published documentation/plugin, which is unambiguous. No embed HTML was fetched, so no player was wired — the embed code is generated on threads.com / returned by the endpoint, never hand-typed.
- **House state:** the house Threads profile @dequanpee stands (threads.net/@dequanpee — the URL the house's own threads.html door carries) and Threads is in the cross-post rotation; NO house post ID has been verified by a route this worker can open, so per the refresh rule the player waits on a verified post URL read.
- **Representation after this run (per its true state — door, route verified):** cards.html ccard-41 state line rewritten with the Dec 17 re-verification; feed-data.json gains the THREADS river door entry card-38 (surface "river") so the auto-feed engine carries Threads in the river and every feed-box surface; channels.html already carries the standalone THREADS — @dequanpee card; world.html carries the Threads door in its shared nav (the world shelf itself is global platforms — Threads' feed home is the river). **Upgrade path:** the cycle a house Threads post URL verifies (parent live-browser read of the public profile), ⋯ → Get embed code turns card-38 + ccard-41 into players the same cycle.

### PART 4 — THE FORGOTTEN CLASS (each verified by opening it, Dec 17, 2026)

| Platform | Verdict | Public doors / embeds | Presence route | Wired |
|----------|---------|----------------------|--------------|-------|
| Plurk | ✅ ALIVE — homepage read live: "Your life, on the line"; free registration offered on its own front page | No official embed/feed widget published on its own pages | Free account (CEO's tap) | Door ccard-58 + feed-data |
| MeWe | ✅ ALIVE — mewe.com answers and serves its app (JS shell; this worker's reader extracted no text — the Likee evidence class, stated on the card) | No official public embed/feed widget (members-inside network by design) | Free account (CEO's tap) → house group inside | Door ccard-59 + feed-data |
| Minds | ✅ ALIVE — homepage read live ("Own your network"); its own copy claims interoperability with "ActivityPub, RSS, DNS…" | No embed widget documented; RSS/ActivityPub pipe is the named upgrade path, untested until a house channel exists | Free channel (CEO's tap) | Door ccard-60 + feed-data |
| hi5 / Tagged | ✅ ALIVE AS TAGGED — hi5.com itself serves "TAGGED — Livestreams, real people & endless connections"; tagged.com read live (profiles, chat, Live feature; "since 2004") | No official embed/feed widget published; lives run in its own app/web rooms | Free profile (CEO's tap) | Door ccard-61 + feed-data |
| Skyrock | ✅ ALIVE — skyrock.com read live as the Skyrock radio network (Radios, Podcasts, Vidéos, Actus, Chat; site runs on skyrock.fm) | No official embed/feed widget published on its pages | Account = CEO call; door needs no activation | Door ccard-62 + feed-data |
| SpaceHey | ✅ ALIVE — homepage read live: bulletins, blogs, forums, custom HTML/CSS profiles, "over 2 million" members per its own page | No embed widget — profiles accept custom HTML/CSS by design, so the profile IS the surface | Free profile (CEO's tap), dressed in house HTML/CSS | Door ccard-63 + feed-data |
| LiveJournal | ✅ ALIVE, WITH A GATE — direct fetch failed this run (worker resolver error), aliveness corroborated: independent status checks Dec 10, 2026 read livejournal.com answering normally (571 ms, 100% uptime across 30 days of checks); official status page read working in Sept 2026 checks | Journals remain publicly readable; NO embed route wired | ⚠️ FAILS THE FREE LAW for public posting: since Dec 29, 2025, public posts/uploads require a paid Professional account, a linked Sber ID, social capital ≥500, or verified status (Rambler&Co/Sber; Russian-law terms). Nov 13, 2026 trade reports say the author paid plan is being dropped as LJ folds into Rambler — the gate's other routes stand as reported | READ-SIDE door ccard-64 + feed-data; re-judge the cycle a direct read verifies AND public posting stands free again |
| Fotolog | ❌ DEAD (platform) — fotolog.com opened this run serves "FotoLog — Magazine 2025," an unrelated WordPress content magazine (assets on the lookalike fotoolog.com); the photo-blogging platform is gone | None — the domain is repurposed | None | Registry line only, marked dead Dec 17, 2026 (kept, never deleted) + rejected-row line on cards.html |
| Bebo | ❌ DEAD — bebo.com opened this run carries the founder's goodbye: "Bebo is closed." The spring 2026 revival ended too; the idea moved to a successor app (Bluebell) | None | None | Registry line only, marked dead Dec 17, 2026 (kept, never deleted) + rejected-row line on cards.html |
| Xanga | ⚠️ UNCONFIRMED — this worker's fetch of xanga.com is policy-blocked; no verdict either way, and none faked | Unknown | Unknown | Unconfirmed list (joins idea #196 re-checks) + rejected-row note on cards.html; missing step: a reachable-route read of xanga.com |
| Friendster | ❌ ORIGINAL DEAD (shut June 14, 2015; company ceased 2018; no original data survives) — name RELAUNCHED Apr 2026 by an unrelated company (Friendster Labs Inc.: iOS Apr 2026, Android Jun 2026, web Aug 2026) | NONE BY DESIGN — the relaunch is friends-only (in-person tap-to-add), no public profiles, no public feed, no embeds | App account (free; optional Premium IAP $2.99/$19.99 per store reads) — but there is no public surface to point a door at | Rejected-row line on cards.html (out on design) + this registry line |

### WAVE 5 — NEXT CYCLE ATTACKS (in order)

1. CEO tap: MySpace artist profile claim (CEO LOW-KEY) → first upload → Link/Embed code → ccard-56 + the music.html card upgrade to players the same cycle.
2. Parent live-browser: read the house Threads profile (@dequanpee) → newest verified post URL → Get embed code → card-38 + ccard-41 become players.
3. Reachable-route read of xanga.com → verdict (alive/dead) → card or dead-line.
4. Presence calls (CEO): SpaceHey profile (strongest case — house HTML on its own surface), Plurk, MeWe group, Minds channel (+ RSS/ActivityPub pipe test), Tagged profile.
5. LiveJournal watch: re-check the posting gate each cycle — the cycle public posting stands free again and a direct read verifies, ccard-64 gets re-judged.

## APPLE LANE — CATALOG CHECK + DOORS (Dec 17, 2026, 00:21 MST order)

Torrion's order: "Build Apple Music and Podcast for us and connect it to Google account."
The crew ran Apple's own catalogue and Apple's own documentation. Verdicts, itemized —
every detail broken down, per his standard. Full pack:
~/workspace/low-squad-promo/bot-bank/apple-lane-2026-12-17.md

### APPLE MUSIC — NOT LIVE (catalog checked Dec 17, 2026)
- Apple Music's own web search (music.apple.com/us/search?term=CEO LOW-KEY, opened
  Dec 17, 2026) returned other artists' songs; NO CEO LOW-KEY artist or track.
- music.apple.com-restricted searches for the artist name and for each of the four
  titles returned ZERO pages of his. The Apple artist pages named LOWKEY
  (music.apple.com/kw/artist/lowkey/1484678396), Low Key (/gb/artist/low-key/18474338)
  and Low-Key (/us/artist/low-key/1564713084) belong to OTHER artists — not claimed.
- Track-by-track: Doing My Dance (UPC 5064208683217) — NOT ON APPLE MUSIC ·
  Lotta People (5064209816942) — NOT ON APPLE MUSIC · They Ain't Gon' Die For You
  (5064208061503) — NOT ON APPLE MUSIC · Recovery Squad (5064208198247) — NOT ON
  APPLE MUSIC.
- ROOT CAUSE, named: all four RouteNote releases stand at Step 2 (Add Audio) — the
  audio upload fails at ~97–98% on RouteNote's side (8 failures; support ticket sent
  Dec 4, 2026). Album details are saved; NOTHING has been delivered to any store.
  Apple cannot list what was never delivered.
- EMBED ROUTE (verified on Apple's own page, read live Dec 17, 2026 —
  artists.apple.com/support/1117-apple-music-marketing-tools): tools.applemediaservices.com
  → search the song/album → Preview Player → Copy Embed → iframe on
  embed.music.apple.com. Listeners not signed in hear a 30-second preview; signed-in
  subscribers hear full tracks without leaving the page. No house Apple account is
  needed to embed PUBLIC catalogue — but the house embeds only OUR verified releases.
- APPLE MUSIC FOR ARTISTS CLAIM (Apple's own page: artists.apple.com/support/
  1101-claim-your-account): content must be live on Apple Music at least FIVE BUSINESS
  DAYS before a claim; only the primary artist or a manager can claim (featured artists
  cannot); sign in at artists.apple.com or the iOS app with an Apple Account → Request
  Artist Access → paste the artist page link → confirm one of your releases → choose
  role → verify identity. Gate today: no live release exists to claim.
- WIRED: cards.html ccard-39 rewritten to the Dec 17 truth (route + catalog verdict +
  blocker + activation order) · feed-data.json ccard-39 entry added (door) ·
  music.html gained the APPLE LANE card.

### APPLE PODCASTS — NOT LISTED (catalog checked Dec 17, 2026)
- Show of record: "LOW SQUAD Podcast with Torrion Porter (LOW-KEY)" (Spotify show
  7u7QqjFqAwVIlSfOm41Xmy — 334 episodes; registry source #3). No show named
  "$$LOWSQUAD!!! Podcast" was found on Apple or anywhere else searched.
- podcasts.apple.com searches return NO listing for the show. The only "LOW" podcast
  on Apple Podcasts is podcasts.apple.com/us/podcast/low/id6809689703 — a five-part
  series from the Darknet Diaries creators. NOT ours — never claimed.
- The show DOES stand in the Podcast Index ecosystem: Podash podcast 8144138 and
  PodcastDataAPI (319 episodes, feed updated Dec 15, 2026) mirror it — proof an
  RSS-carried show exists in the wild. Podcast Index presence is NOT an Apple listing.
- Verification limit, stated: the podcasts.apple.com search page itself returned no
  extractable text to this worker's fetch on Dec 17, 2026; the NOT LISTED verdict
  rests on Apple's catalogue as surfaced through web search of podcasts.apple.com
  (multiple queries, zero listing) — re-verify the cycle a live-browser read is run.
- SUBMISSION ROUTE (Apple's own pages: podcasters.apple.com/support/897-submit-a-show
  + /support/823-podcast-requirements): an Apple Podcasts Connect account is REQUIRED.
  Steps: Podcasts Connect → Add (+) → New Show → "Add a show with an RSS feed" →
  paste the RSS URL → review Show Information (feed metadata overrides Connect
  entries) → set Content Rights → contact info → Availability → Publish. All shows
  pass technical validation + Apple's review before listing.
- FEED REQUIREMENTS (Apple's own requirements page): RSS 2.0, publicly addressable
  (not password-protected), required tags present, at least one episode, artwork
  (show image 1400×1400 to 3000×3000 px via RSS), every episode a unique <enclosure>
  (URL + length + type) and a GUID that never changes, host must answer HTTP HEAD
  and byte-range requests, ASCII filenames/URLs, RFC 2822 dates.
- GATE 1 — THE RSS HOME: the submission needs the show's RSS feed URL, and the show's
  Spotify home publishes NO public RSS (registry MACHINE PIPES section). The standing
  Substack-vs-RedCircle decision is the master key — the feed Apple gets handed is
  chosen there first.
- GATE 2 — THE APPLE ACCOUNT: Podcasts Connect signs in with an Apple Account with
  two-factor authentication. Apple offers NO "Sign in with Google" for Apple Accounts
  or Podcasts Connect (see THE GOOGLE QUESTION below).
- AFTER LISTING: the listed show's own page hands out the official Apple Podcasts
  player (embed.podcasts.apple.com) via Share/embed — the cycle a listing exists,
  ccard-65 upgrades from door to player with the show's verified Apple URL/ID.
- WIRED: NEW cards.html ccard-65 (Apple Podcasts door, counts re-based /64 → /65) ·
  feed-data.json ccard-65 entry added (door) · music.html APPLE LANE card links both.

### THE GOOGLE QUESTION (Torrion's order said "connect it to Google account")
Stated plainly, once, in the pack and on the cards: APPLE DOES NOT SIGN IN WITH A
GOOGLE ACCOUNT. There is no "Sign in with Google" anywhere in the Apple lane — not
for an Apple Account, not for Apple Podcasts Connect, not for Apple Music for Artists.
An Apple Account is its own credential: email + Apple password + two-factor. It CAN
be created on his Gmail address (portertorrion29@gmail.com as the account email) —
but Google never unlocks it; the password and 2FA are Apple's, and creating the
account + accepting Apple's terms are the CEO's taps. The crew built everything up
to that door and stopped there: NO accounts created, NO sign-ins attempted.

### APPLE LANE — NEXT CYCLE ATTACKS (in order)
1. RouteNote audio step clears (or the Audius/Audiomack bypass carries a single) →
   a CEO LOW-KEY release delivers to stores → read the verified Apple release ID off
   music.apple.com → ccard-39 becomes a player; 5 business days later the for-Artists
   claim opens (CEO's tap).
2. RSS-home decision lands (Substack vs RedCircle) → feed URL in hand → Podcasts
   Connect submission steps run to the Apple Account door (CEO's tap) → listing →
   ccard-65 becomes a player.
3. Live-browser re-verify of the podcasts.apple.com search (the one fetch this worker
   could not extract) — belt-and-braces on the NOT LISTED verdict.

## WAVE 6 — FREE MOVIES, APP LAW + AFRICAN DRAMA + NETFLIX/DISNEY + ALL COUNTRIES (Dec 17, 2026, 00:18–00:22 MST orders)

Orders: "Hook up free movie apps and sites, all the time, app law, keep updating" (00:18) · "African drama movies and shows and platforms" (00:19) · "Add Netflix, Disney, Tubi" (00:21) · "All streaming services from all countries" (00:22). 58 services checked on providers' own pages/store listings/official help this run. EMBED VERDICT FOR THE WHOLE WAVE: none of the free movie/world services publishes a public third-party embed player for its catalog — every wire is a DOOR, stated honestly; streams are never ripped and players are never faked. YouTube free-movie titles are expressly NOT embeddable (YouTube Help). WIRED: cards.html ccard-66→108 (43 doors) + feed-data.json entries ccard-66→108 + cinema.html shelves (FREE MOVIES / AFRICAN DRAMA / WORLD BY REGION / PAID ROW).

### FREE MOVIES — GENERAL (16 doors, ccard-66→81)
- TUBI (ccard-66) — ALIVE; free forever, ads, no card ever, account optional (own pages). Door https://tubitv.com
- PLUTO TV (67) — ALIVE; 250+ live channels + on-demand, no account to watch; listings updated Dec 2026. https://pluto.tv
- THE ROKU CHANNEL (68) — ALIVE; free catalog in any browser, no Roku device; Premium Subscriptions sold inside (named). https://therokuchannel.roku.com
- PRIME VIDEO "WATCH FOR FREE" (69) — Freevee's successor (Freevee standalone retired Aug 2025, folded in); free for non-Prime members with an Amazon account. https://www.primevideo.com
- KANOPY (70) — ALIVE; free AND ad-free with participating library card; monthly play credits, ~48–72h windows. https://www.kanopy.com
- HOOPLA (71) — ALIVE; free with library card; monthly borrows, 72h movie window. https://www.hoopladigital.com
- PLEX (72) — ALIVE; watch.plex.tv free catalog, no account required; Plex's own FAQ: Plex Pass does NOT gate or de-ad the free catalog; rentals labeled separately. https://watch.plex.tv
- YOUTUBE FREE MOVIES & SHOWS (73) — ALIVE; youtube.com/movies + /freeshows (US/AU, YouTube Help); free titles NOT embeddable → door to the shelf. https://www.youtube.com/movies
- FILMRISE (74) — ALIVE; free, no login; listings updated Dec 2026. https://filmrise.com
- FAWESOME (75) — ALIVE; own guide: 100% free, no sign-up/card. https://fawesome.tv
- XUMO PLAY (76) — ALIVE; 350+ channels; own help center: no account/login/card. https://play.xumo.com
- SLING FREESTREAM (77) — ALIVE, read live: 600+ channels, 40,000+ on-demand, no account required. https://www.sling.com/freestream
- FANDANGO AT HOME (78) — ALIVE; Vudu rebranded 2024; "Movies On Us" free shelf; Dec 2026 note: account no longer required for free streaming. https://www.vudu.com
- PBS (79) — ALIVE; free app + pbs.org, local live + recent episodes free; Passport = paid donation benefit (named, not required). https://www.pbs.org
- DISTROTV (80) — ALIVE, WATCH: 2026 testing reports app updates stalled since late 2024, inconsistent Play availability. https://www.distro.tv
- LOCAL NOW (81) — ALIVE, expanding (BuzzFeed TV launched Dec 11, 2026); 400+ channels + on-demand. https://www.localnow.com

### AFRICAN DRAMA (5 doors, ccard-82→86)
- AFROLANDTV (82) — ALIVE on its own live pages (channel schedules incl. Nollywood/African shelves); free with ads, no sign-up; optional Premium $3.99/mo named. https://www.afrolandtv.com
- AFOREVO STAGE (83) — official YouTube @aforevostage: 2.63M subs, 3,470 videos, full Nollywood movies free; uploads current Dec 14, 2026. https://www.youtube.com/@aforevostage
- IBAKATV (84) — TWO TRACKS, stated: ibakatv.com = subscription (own homepage sells plans, €6/mo); the FREE door is its official YouTube channel @ibakatv1 (1.47M subs, verified Dec 9, 2026). https://www.youtube.com/@ibakatv1
- NOLLYWOOD PICTURES TV (85) — @nollywoodpicturestv: 2.92M subs, 10,385 videos (May 2026), free full movies; own descriptions: "100% Free streaming." https://www.youtube.com/@nollywoodpicturestv
- AFRICA MAGIC (86) — ALIVE (DStv/GOtv); free hub on dstv.com (clips/highlights/show pages); full episodes = DStv Stream subscription, stated. https://www.dstv.com/africamagic

### WORLD BY REGION (22 doors, ccard-87→108)
INDIA — JIOHOTSTAR (87): JioCinema + Disney+ Hotstar merged Feb 14, 2025 (JioStar's own release); free ad-supported tier, no card; paid from ₹149/quarter; geo India + UK/CA/SG editions. https://www.jiohotstar.com · AMAZON MX PLAYER (88): Amazon's own MX support: "All MX Player content remains free to watch with ads"; unifying into Prime Video (began Jul 16, 2026; Android app continues, web/iOS/TV retire into Prime Video's free shelf; MX Gold/Silver discontinued). https://www.mxplayer.in · ZEE5 (89): FREE5 free hub on ZEE5's own blog ("without paying for a subscription"); premium ₹399/mo named. https://www.zee5.com
CHINA (international doors; mainland services geo-restricted, stated) — IQIYI (90): iq.com free tier with ads (own App Store listing "Watch for Free… at no cost"); VIP ≈$8.99/mo US named. https://www.iq.com · WETV (91): Tencent Video's international face; free episodes without an account; VIP named. https://www.wetv.vip · YOUKU INTERNATIONAL (92): youku.tv free tier with ads + subtitles; mainland youku.com geo-restricted; VIP ≈$5.99/mo US named. https://www.youku.tv · BILIBILI: stays UNCONFIRMED (registry standing) — free tier + VIP attested in China platform guides, but no official third-party embed-permission document has been opened by a house route; no card faked.
ASIA/JAPAN — RAKUTEN VIKI (93): own support: "Viki is free!… certain videos" with ads/SD; Pass Standard $7.99 / Plus $11.99 named. https://www.viki.com · ABEMA (94): Basic ¥0, no account, 25+ channels (own help-center pricing, Apr 2026 revision); Japan-first, much plays overseas per its help pages. https://abema.tv · NICONICO video side: already standing as world door wcard-18.
MENA — MBC SHAHID (95): rebranded Jan 2026; permanent FREE ad-supported tier (live MBC channels + catch-up), free account, no card; VIP $13.99/mo on its own page named. https://shahid.mbc.net
LATAM — VIX (96): ViX Gratis permanent free tier — 100+ channels, novelas, movies, news; no payment method, registration optional; Premium $6.99/$10.99 US named. https://www.vix.com · GLOBOPLAY (97): free Conta Globo (no card) = live TV Globo simulcast + selected content, Brazil; catalog from R$22.90/mo named. https://globoplay.globo.com
EUROPE — ITVX (98): ITV help: free account streams live channels + catch-up; "kept free thanks to the ads"; Premium £5.99/mo named; UK geo (UK licence note for live). https://www.itv.com · CHANNEL 4 (99): own words "provided completely free"; 4+ £3.99/mo named; UK/IE geo. https://www.channel4.com · ARD MEDIATHEK (100): free + ad-free, no account; some titles Germany-only by rights, stated by the player. https://www.ardmediathek.de · ZDF (101): free + ad-free; ZDF's own statement: usable without registration. https://www.zdf.de · JOYN (102): free tier 100+ channels, no sign-up, ads; Joyn+ from €6.99/mo named; DE geo (joyn.ch CH). https://www.joyn.de · FRANCE.TV (103): free public-service; France-first geo (France 2 home-only). https://www.france.tv · RTVE PLAY (104): free in Spain; international selection abroad; RTVE Play+ $4.99/mo named. https://www.rtve.es/play/ · MOLOTOV (105): alive; free version ~30 DTT channels with ads, limited replay; paid plans named; FR geo. https://www.molotov.tv
OCEANIA — ABC IVIEW (106): free; Australia-only geo. https://iview.abc.net.au · TVNZ+ (107): own help centre: "TVNZ+ is free to use," no credit card; "only people in New Zealand can get TVNZ." https://www.tvnz.co.nz
CANADA — CBC GEM (108): own Play listing: "Start streaming for free with CBC Gem"; free account = 14 live CBC channels + on-demand with ads; Premium CA$5.99/mo named; Canada-only per CBC. https://gem.cbc.ca

### PAID ROW — MARKED, NEVER PRESENTED AS FREE (cinema.html paid row; registry entries)
- NETFLIX — ALIVE, PAID ONLY: US $8.99 ads / $19.99 / $26.99 (own plans pages, Dec 2026 reads); no free tier, no US trial; no official third-party embed. https://www.netflix.com
- DISNEY+ (+HULU) — ALIVE, PAID ONLY: $12.49 ads / $21.49 Premium; bundle $12.99 ads / $21.99 Premium (Disney+ Help Center, Dec 9, 2026); no free tier; no embed. https://www.disneyplus.com
- SONYLIV — PAID: own plans page lists only paid plans (₹699/yr mobile, ₹399/mo Premium; Nov 18, 2026 read); limited free-with-ads selection exists, no free plan listed. https://www.sonyliv.com
- EROS NOW — PAID + WATCH: alive (erosnow.com answering Dec 11, 2026), subscription-first (₹49/mo IN, $7.99 intl); parent Eros group under SEBI/Enforcement Directorate investigation per 2026 reporting — flagged honestly. https://erosnow.com
- TVING — PAID: cheapest tier is a paid ad plan ₩5,500/mo (own plan page, Oct 27, 2026 read); Korea geo. https://www.tving.com
- WAVVE — PAID: ₩5,500/mo up; TVING merger conditionally approved, prices frozen through 2026. https://www.wavve.com
- OSN+ — PAID: HBO's MENA home; no free trial currently; UAE Standard AED 48.99/mo (own pages via carrier guides, Dec 4, 2026). https://www.osnplus.com
- CLARO VIDEO — PAID: MXN $115/mo standalone (Profeco Nov 2026, from official pages); free only bundled with Claro telecom plans — not a standalone free service. https://www.clarovideo.com
- STAN — PAID: Basic with Ads A$9.99/mo (Stan's own help pages) — cheapest tier still costs; no free trial. https://www.stan.com.au
- CRAVE — PAID: Standard with Ads CA$11.99/mo (own pages, Dec 4, 2026 read). https://www.crave.ca

### DEAD / NOT-FREE — RECORDS KEPT (rejected row, cards.html)
- CRACKLE — DEAD Jun 2025 (parent CSSE Chapter 7, Jul 2024). · REDBOX FREE LIVE TV — DEAD Jul 2024 (same collapse). · SHOWMAX — DEAD Apr 30, 2026 (Canal+/MultiChoice closure announced Mar 5, 2026; $522M losses; originals → DStv Stream). · FREEVEE (standalone) — RETIRED Aug 2025, folded into Prime Video (successor door ccard-69). · JIOCINEMA (standalone) — MERGED into JioHotstar Feb 14, 2025 (door ccard-87). · IROKOtv — alive, SUBSCRIPTION (diaspora-only since 2023, ≈$7.99/mo US) → out of the free shelf. · SCENEONETV — alive, SUBSCRIPTION (₦600/mo) → out of the free shelf.

### STANDING RULE — FREE MOVIES + WORLD SHELVES, APP LAW (Torrion, Dec 17, 2026, 00:18–00:22 MST)
The free-movies shelf, the African drama shelf and the world shelves are STANDING SURFACES, re-verified and updated on the standing cycles (builder rounds + the 2-hour capability cycle), under ALWAYS UPDATE, NEVER DELETE: a service that dies gets MARKED dead with its date and its record kept (Crackle/Redbox/Showmax are the standing examples); a service that starts charging gets re-labeled or moved to the paid row the same cycle; a free tier that opens gets its door the same cycle. The free shelves carry only truly-free services ($0 all the way; ads fine; a required paid tier = the marked paid row, never the free shelf). Geo-restrictions are printed on the card wherever the service states them. Embeds: official routes only, as each service publishes them; no rips, no unofficial players, no faked embeds. New free services that answer in any region get checked and added the cycle they are found.

## APPLE LANE ADDENDUM — FULL CATALOG PACKED (Dec 17, 2026, 00:58 MST order)
Torrion's order: "In honor of Apple Podcast — add everything that we ever did."
Pack: ~/workspace/low-squad-promo/bot-bank/apple-podcast-full-catalog-2026-12-17.md
- CATALOG: 334 total = 322 published (264 video + 58 audio) + 12 drafts
  (dashboard Dec 14, 2026). Itemized unique in the manifest: 288 (newest 40 off
  the Podash/PodcastDataAPI mirrors read live Dec 17 + 270 house upload-record
  entries Dec 4–14 − 22 overlaps). Gap of 34 published episodes not titled in
  house records (incl. the 26 copyright-block-notice episodes) — they ride the
  feed regardless; the import report closes the title gap.
- DISCOVERY: Podcast Index (Podash 8144138) mirrors 319 episodes with
  Spotify-for-Podcasters CDN assets, feed updated Dec 15, 2026 — a public RSS
  feed for the show demonstrably exists; its exact URL is the one missing
  datum, retrieved at the submission session. Corrects the earlier registry
  line in that one detail.
- ARTWORK: show cover measured Dec 17, 2026 = 3000×3000 JPEG — PASSES Apple's
  1400–3000 px rule at the maximum.
- ROUTES (providers' own pages, Dec 17): RedCircle RECOMMENDED as RSS home
  (free Core, unlimited episodes; official Migration Guide; named redirect
  guide for Spotify for Podcasters; CAVEAT from its guide: import accepts
  mp3/m4a only → 264 video episodes need audio extraction from house masters,
  crew work). Substack mapped (Import an existing podcast → Import all
  episodes; Apple Copy URL in Distribution; 301 redirect ≥4 weeks; audio-
  centered, no move-out guide). FASTEST TO APPLE: existing feed URL straight
  to Podcasts Connect — no host move for the listing.
- FLAG: Anei Joker tribute is Spotify-only by Torrion's rule but sits inside
  the show's feed — whole-feed submission carries it; the call is Torrion's at
  submission time, never silent.
- WIRED: ccard-65 (packed state + artwork verdict + flag), ccard-39 (podcast
  packed line), music.html Apple Lane card (UPDATE block). Taps unchanged:
  RSS-home pick + Apple Account creation.

## OPEN MORE WAVE — FRESH DISCOVERY SWEEP (Dec 17, 2026, 01:13 MST order — Torrion: "Open more, open more. Do everything. Find a lot of more things.")
Four research lanes (movies · property · platforms/tools · samples/grants/directories), every find verified on the PROVIDER'S OWN pages Dec 17, 2026, deduped against Waves 1–10 property doors, cinema Waves 1–6, the force-multipliers pack, the samples ledger and the partner-doors file. Full wave record: ~/workspace/low-squad-promo/bot-bank/open-more-wave-2026-12-17.md. 86 more providers checked: **60 new door cards (ccard-109→168) · 20 out · 6 unconfirmed.** Shelf totals now: **7 LIVE · 160 DOORS · 10 PAID MARKED · 52 OUT · 11 UNCONFIRMED — 240 CHECKED.** Updated by the FREE STUDIOS wave (below): **172 DOORS — 252 CHECKED.**

### OPEN MORE — WIRED AS DOOR CARDS (cards.html ccard-109→168 + feed-data.json)
- FREE MOVIES (109–123): SABC+ (sabc-plus.com/faq — free section, free registration) · eVOD (watch.evod.co.za FAQ — 1,500+ free hours) · edimulo (edimulo.com — 12 live channels free, no sign-in/card, 21 African countries; young small catalogue, noted) · TV5MondePlus (tv5mondeplus.com — free global platform) · Samsung TV Plus (samsung.com — 100% free, device-bound) · LG Channels (lg.com — 100% free, no login, device-bound) · Filmzie (filmzie.com — free, legal) · Runtime (Runtime Media store listing — absolutely free, no IAP) · RaiPlay (RAI listing — free, live without registration) · Mediaset Infinity free tier (RTI listing — free live + on-demand; Infinity+ named) · SBS On Demand (SBS help pages — free, ad-supported) · 7plus (Seven listing — free streaming) · 9Now (Nine listing — "it is free") · ThreeNow (provider listing — completely free) · ARTE (arte.tv boilerplate — entirely free, no account).
- PROPERTY DOORS (124–140): Oregon DAS Surplus Land Clearinghouse (oregon.gov/das — nonprofits a named priority class, email interest) · Infrastructure Ontario (infrastructureontario.ca — free property alerts; nonprofits get pre-market circulation) · Canada Public Land Bank (canada.ca — free browse; discounted long-term lease calls for housing providers) · HUD Home Store (hudhomestore.gov — free browse; FHA nonprofit discount door) · Fannie Mae HomePath (homepath.fanniemae.com + nonprofit guide — free browse; registration + email notifications; First Look) · Freddie Mac HomeSteps (homesteps.com — free browse; First Look) · Arizona State Land Dept (land.az.gov — public auction tables) · Texas GLO (glo.texas.gov — public land-sale list) · Montana DNRC (trustlandscatalog.dnrc.mt.gov — land banking parcels) · Idaho Dept of Lands (idl.idaho.gov — sale hub) · UK Government Property Finder (gov.uk — free search + community-use proposals) · BImA (immobilienportal.bundesimmobilien.de — federal portal) · Colorado State Land Board (slb.colorado.gov — public bids) · Nevada Division of State Lands (lands.nv.gov — auction notices) · GovDeals (govdeals.com — free buyer registration; account = TAP LIST) · Ireland LDA Register (lda.ie — free browse, intelligence only) · USDA REO (properties.sc.egov.usda.gov — free browse).
- PLATFORMS / WIDGETS / TOOLS (141–153): Wistia (wistia.com — Free plan, no card; TAP) · DLive (help.dlive.tv — free go-live route; TAP) · Elfsight (elfsight.com/pricing — free forever, 200 views/mo; TAP) · POWR (powr.io — free per app; TAP) · Common Ninja (commoninja.com/pricing — free forever; TAP) · Restream (restream.io — $0 forever, 2 channels; TAP) · Streamlabs (streamlabs.com + Talk Studio pricing — free core, no trial; TAP) · Mistral Vibe (mistral.ai/pricing — Free plan, no card; TAP) · Perplexity (perplexity.ai pricing + help — Free $0, signed-out basic search) · Recraft (recraft.ai — 100 credits/mo; free art NOT commercially licensed, named on card; TAP) · CapCut (capcut.com pricing — Free $0; TAP for web/cloud) · Clipchamp (clipchamp.com/pricing — free 1080p exports, no watermark; TAP) · Runway (help.runwayml.com — 125 one-time non-expiring credits, watermark; TAP).
- SAMPLES / GRANTS / DIRECTORIES (154–168): Home Tester Club (hometesterclub.com FAQ — completely free; TAP) · Daily Goodie Box (dailygoodiebox.com — no card EVER; TAP) · BzzAgent (bzzagent.com — free campaign products; TAP) · Influenster VoxBox (developer listing — products free; buy-first cashback excluded on card; TAP) · Awesome Foundation (awesomefoundation.org FAQ — $1,000, no strings, open to all, no fee) · Pollination Project (thepollinationproject.org/apply — free application; gates named; RE-OPENS JAN 1, 2027; TAP) · Hello Alice (helloalice.com — free to join, no application fees; TAP) · Verizon Digital Ready (digitalready.verizonwireless.com — 100% free, $10K rounds; business side only; TAP) · Candid/GuideStar (candid.org — free profile + Seal; TAP) · Taproot Plus (taprootfoundation.org — zero cost; FUTURE — 501(c)(3)/fiscal-sponsor gate) · Catchafire (help.catchafire.org — no cost; free-membership application; TAP) · Benevity Causes (benevity.com support — free registration; banking info step = CEO only; TAP) · TechSoup (page.techsoup.org — Core $0; product admin fees named on card; TAP) · Pocket Casts (support.pocketcasts.com — "listing it is free"; rides the RSS-home decision) · Google Ad Grants (google.com/nonprofits — $10K/mo in-kind; FUTURE — opens with the 501(c)(3) stamp).

### OPEN MORE — CHECKED AND OUT (20, records kept)
FlixOlé (subscription only) · Yanga TV (no current free-streaming proof) · ScreenHits Africa (telco-gated, not standalone $0) · New Mexico SLO ($100 fee door) · Wyoming OSLI (no sale door) · Hawaii DLNR (lease auctions + deposits only) · Washington DNR (bid deposits) · North Dakota Trust Lands (leases only) · South Africa DPWI (no public free route) · Homes England/ePIMS (public-sector only — public route = UK Property Finder, wired) · Canada Lands Co. direct (no standalone door — route = Canada Public Land Bank, wired) · BC Auction (registration cost unstated) · Public Surplus (free claim only on third-party pages) · Municibid (buyer's fees) · Ideogram (zero free credits for new accounts) · Pika (free plan holds 0 credits) · SOOP (no official free-tier/embed proof this pass) · CHZZK (Korean ID-verification hurdles) · The Insiders (buy-first campaigns) · Charity Navigator profile (no free-claim proof; revisit post-stamp).

### OPEN MORE — UNCONFIRMED (6, named, NOT wired — re-check list)
SVT Play + NRK TV (genuinely free per secondary sources; provider-page proof not captured) · TuneIn podcast submission (route exists; no $0 statement on TuneIn's own pages) · Castbox claim (directory route real; no fee statement published) · Amazon Music for Podcasters (RSS submit/claim real; FAQ states no price either way — Lane C counted it, Lane D's stricter read governs: UNCONFIRMED) · Ripple Street (free per third parties only).

### OPEN MORE STAGING NOTE
Staging only — the 60 new cards ride cards.html gap #4 / CARDS WALL gap #26 to the builder side; cinema.html shelf placements for the 15 movie doors ride the cinema mirror (gap #5). QA PASS local (see MANIFEST entry): cards.html + all build pages serve 200, feed-data.json valid at 184 entries, 0 phone-number patterns, no unverified LIVE.

## FREE STUDIOS + FREE STREAMING STACK — DEC 17, 2026 (Torrion order 01:22 MST: "add the free Froot Loops studio, the free Rumble Studio… add all free things that we can have, all free streaming platforms")

Every term below read on the PROVIDER'S OWN pages Dec 17, 2026; deduped vs tools.html force multipliers, the force-multipliers pack, and OPEN MORE (Restream ccard-146 / Streamlabs ccard-147 / CapCut ccard-151 / Clipchamp ccard-152 NOT duplicated — Restream + Streamlabs DEEPENED with our-account setup steps on tools.html). Wired: cards.html ccard-169→180 (+ feed-data.json entries, 196 total) · tools.html section "🎛️ FREE STUDIOS + FREE STREAMING STACK". Full record: ~/workspace/low-squad-promo/bot-bank/free-studios-streaming-2026-12-17.md.

- FL STUDIO (image-line.com/fl-studio/download + support.image-line.com ans=296/94): trial = full program (All Plugins-level), time-unlimited, no watermarks, save + export WAV/MP3 at full quality — CANNOT re-open saved projects until an edition is purchased. NOT free-forever; card states it plain (ccard-169).
- RUMBLE STUDIO (rumble.support help center, updated Dec 6, 2025): studio.rumble.com — Studio stream / Schedule / Premiere, template or skip, channel select, destinations confirmed at Go live; multistream + guests + clips per Rumble's own product pages; streaming free, Premium/Pro is a separate Creator-Program subscription. Rides existing @Dequanpee account (ccard-170).
- OBS STUDIO (obsproject.com): free + open source (GPL v2+), no account/watermark/paid tier; official download only (ccard-171).
- STREAMYARD FREE (streamyard.com/pricing): $0 — 1 destination, 6 on-screen, logo, monthly hours cap, 2 hrs/mo local recording, no free-recording downloads, 5 hrs storage. The post-lapse floor when Core ends Dec 19 (ccard-172).
- MELON → STREAMLABS TALK STUDIO (streamlabs.com): Melon acquired/rebranded; accounts still work; permanent free plan (small guest count + watermark); deepens ccard-147 (ccard-173).
- PRISM LIVE STUDIO (prismlive.com/en_us/plus.html + guide.prismlive.com): PRISM Basic FREE — 1 channel, dual output 2, free effects/templates, 30-min VTuber tracking; ads/watermarks/outros displayed; charges only if Plus is chosen; Plus trial NOT started (ccard-174).
- CAKEWALK SONAR (help.cakewalk.com FAQ): "Yes, Sonar is free to use" — free tier, Windows, free BandLab account activation, Membership = premium unlock; Cakewalk by BandLab ceased after Aug 1, 2025 (ccard-175).
- WAVEFORM FREE (tracktion.com/products/waveform-free): "completely unlimited free DAW" — no track limits, no trial expiry, projects reopen; free Tracktion account to download (ccard-176).
- SOUNDTRAP (soundtrap.com/pricing): Free $0 — unlimited projects, 7,800+ loops, 450+ instruments, essential effects, MP3/OGG export; WAV = paid tier, named (ccard-177).
- BANDLAB STUDIO (bandlab.com): core online studio free; same free account activates Sonar's free tier (ccard-178).
- YOUTUBE LIVE: free on the flagship channel already run; enable step = channel owner (ccard-179).
- KICK: free streaming; house door armed (kick.html); reachable via OBS RTMP or Rumble Studio custom RTMP (ccard-180).
- OUT: TWITCH STUDIO — discontinued; Twitch ended support May 30, 2024; successors per Twitch: OBS / Streamlabs. No card (a dead door gets no door).
- TAP LIST (account creation / sign-in / install = CEO only): FL Studio download (trial; any edition purchase is money — never without him) · Rumble Studio first sign-in on @Dequanpee (+ phone verification if asked) · StreamYard sign-in (standing rescue order) · Streamlabs account (Desktop + Talk Studio) · Restream account · Tracktion account (Waveform) · BandLab account (BandLab Studio + Sonar activation) · Soundtrap account · PRISM app install (Basic only) · YouTube Live one-time enable in YouTube Studio. OBS needs NO tap (no account).


## CREATORS WALL — DEC 17, 2026 (Torrion order 01:25 MST: "Grab a whole bunch of random content creators and add them in — everybody can be added in — so we can view them")

35 real creators wired on creators.html (new page) + cards.html ccard-181→215 + feed-data.json (232 entries). Every YouTube channel ID below was verified live Dec 17, 2026 the same way: the channel's vidIQ stats page resolved, and its "YouTube source" link landed on the canonical youtube.com/channel/UC… URL recorded here. Players are YouTube's official uploads-shelf embed (youtube.com/embed/videoseries?list=UU<channel id minus UC>) — the same self-updating pattern as the flagship shelf (feed card-28) and the TED lane (world.html wcard-20). All content stays credited to its creator; nothing is re-hosted.

- MUSIC (7): Tom MacDonald (@TomMacDonaldOfficial, UCElGBUWDCa05jRzc2PfmGqQ) · Oliver Anthony Music (@OliverAnthonyMusic, UC5caRbGN5SukgJnj2ecK_wA) · Ren (@RenMakesMusic, UCqq3VcwPGseErHUa0-xLInQ) · Dax (@thatsdax, UCvvVOIyaYu2l4jiH9L8_eRw) · Jelly Roll (@JellyRoll, UCtyzzW6rIQiGP7gfGTXkhDw) · NF (@NFrealmusic, UCoRR6OLuIZ2-5VxtnQIaN2w) · Strange Music Inc (@StrangeMusicInc, UC87iZ03xDe8csLCjWyV2E0A).
- GAMING (7): Markiplier (@markiplier, UC7_YxT-KID8kRbqZo7MyscQ) · jacksepticeye (@jacksepticeye, UCYzPXprvl5Y-Sf0g4vX-m6g) · CoryxKenshin (@CoryxKenshin, UCiYcA0gJzg855iSKMrX3oHg) · DashieGames (@DashieGames, UCERUmrDh9hmqEXBsnYFNTIA) · theRadBrad (@theRadBrad, UCpqXJOEqGS-TCnazcHCo0rA) · berleezy (@Berleezy, UCp1VWSTrt2cUBInkn4dUmDA) · Ninja (@Ninja, UCAW-NpUFkMyCNrvRSSGIvDQ).
- COMEDY (6): RDCworld1 (@RDCworld1, UC4G10tk3AHFuyMIuD3rHOBA) · Druski (@Druski, UC4PQqjGczpgmqbpicKjkwvw) · Kountry Wayne (@kountrywayneofficial, UCiz19rgacvujLo0-FH8u5xA) · Desi Banks (@desibanks4real, UC4JoLGDc4qhyP5p6Vgs8qXQ) · Funny Marco (@funnymarco4307, UCzs7ZW1Car1DctJK3_Xo-2Q) · Theo Von (@TheoVon, UC5AQEUAwCh1sGDvkQtkDWUQ).
- REACTION (3): NoLifeShaq (@nolifeshaq, UCKUCm3FepRrl-VKhq0Wwajg) · FlightReacts (@FlightReacts, UC_k0qgMNIW2VmTQKjFsbXDw) · CashNasty (@CashNastyGaming, UCvyTdLw8SkVmUcHYXSDEGwA).
- RECOVERY & COMMUNITY (3): Rich Roll (@richroll, UCpjlh0e319ksmoOD7bQFSiw) · Steve-O (@steveo, UCt54Hzhj7RpCWOYpoFJLKAQ) · Russell Brand (@RussellBrand, UCswH8ovgUp5Bdg-0_JTYFNw).
- PODCASTS & PANELS (5): Club Shay Shay (@ClubShayShay, UCQoxJOkwaCgyzQtiuAIDcuw) · The Pivot Podcast (@thepivotpodcast, UCUnxiP7q4RDDyeioZFZLnXA) · Digital Social Hour (@DigitalSocialHour, UCe9PesyMmm3KWmIzsE4zkxA) · Ilkan Ali (@ilkanali, UClzJO4_r4nUMCiY2dw61Cog — house collaborator) · The Joe Rogan Experience on Spotify (show 4rOoJ6Egrf8K2IrywzwOMk — verified through Spotify's own oEmbed endpoint, which returned the show's current episode; wired via Spotify's official show embed).
- STREAM DOORS (4): TimTheTatman (twitch.tv/timthetatman — Twitch Helix data Dec 17, 2026: 7.6M followers, last broadcast Dec 15) · Kai Cenat (twitch.tv/kaicenat — Helix: 22.26M followers, last broadcast Dec 16) · Pokimane (twitch.tv/pokimane — Helix: 9.42M followers, channel since 2013) · xQc (kick.com/xqc — verified on Kick's own page Dec 17, 2026: 2M followers). Doors only — the wall never prints a live badge it has not verified.
- DROPPED, NOT WIRED: ZIAS — the handle @ZIAS resolved to an unrelated Shorts-comedy channel (UCUrPd8i6UfYQmoDn1taPVmQ), NOT Zias & B. Lou; dropped rather than feature the wrong channel. Handle lookups that 404'd on vidIQ (guesses, not retried): @AdamCalhoun, @AdamCalhounOfficial, @MerkulesMusic, @MerkulesOfficial, @ImDontai, @ImStillDontai, @MillionDollazWorthOfGame — re-verify from a known-good handle before any future add.
- Full roster record: ~/workspace/low-squad-promo/bot-bank/creators-wall-2026-12-17.md.

## FORGOTTEN WAVE 6 — BROWSERS, SOURCES + THE KEEPABLE WEB (Dec 17, 2026, ~20:20–20:22 MST orders)

Torrion's orders: "Find everything that everybody forgot about and add it to the website" + the sharpening (internet sources, browsers, keepable things that enhance the website) + the standing rule **BOTH WAYS, FOR EVERYTHING** — every door gets the platform door AND a house-side presence with weight (card + the route home), never a bare link. Full record: ~/workspace/low-squad-promo/bot-bank/forgotten-sweep-wave6-2026-12-17.md. Nothing on the Wave 5 / Global Sweep shelves was re-checked; every verdict below was read Dec 17, 2026 on the service's own site/repo/LICENSE.

**WAVE 6 ARITHMETIC: 34 new items checked = 24 door cards (ccard-216 → ccard-239; cards wall 215 → 239, counts normalized house-wide to /239) + 1 dead (ICQ) + 1 out (ReverbNation) + 8 unconfirmed/license-pending (NetSurf, Friendica, Newgrounds, Wiby, The Old Reader, Marginalia, ListenBrainz, CEF).**

### FORGOTTEN WAVE 6 — DOOR CARDS on cards.html (all ALIVE + FREE, verified on their own pages; house route printed on each card)

| Card | Find | Official destination | House route home | Verdict |
|---|---|---|---|---|
| ccard-216 | Chromium (browser base) | https://www.chromium.org | browser.html | OPEN — BSD read at source tree · KEEP |
| ccard-217 | WebKit (engine) | https://webkit.org | browser.html | OPEN — LGPL + BSD portions · KEEP |
| ccard-218 | Servo (embeddable engine) | https://servo.org | browser.html | OPEN — MPL-2.0 · KEEP |
| ccard-219 | Ladybird (independent browser) | https://ladybird.org | browser.html | OPEN — BSD-2-Clause · KEEP |
| ccard-220 | Dillo (small browser) | https://dillo-browser.org | browser.html | OPEN — GPLv3 · KEEP (old dillo.org domain is NOT the project's — its own warning) |
| ccard-221 | Pale Moon (open browser) | https://www.palemoon.org | browser.html | Open source + free per its site · license re-read queued ⚠️ |
| ccard-222 | Falkon (KDE browser) | https://www.falkon.org | browser.html | Open source per its site · repo license read pending ⚠️ |
| ccard-223 | Curlie (DMOZ-successor directory) | https://curlie.org | search.html | Free directory door |
| ccard-224 | Common Crawl (web corpus) | https://commoncrawl.org | search.html | Free + open per its site |
| ccard-225 | Standard Ebooks (PD books) | https://standardebooks.org | book.html | Free · public domain per its site |
| ccard-226 | Wikisource (free library) | https://en.wikisource.org | book.html | Free library door |
| ccard-227 | Open Library (open catalog) | https://openlibrary.org | book.html | Free · every record free to download per its site |
| ccard-228 | Openverse (open media) | https://openverse.org | cover-maker.html | Free · CC / public domain per its site |
| ccard-229 | NASA Image and Video Library | https://images.nasa.gov | cover-maker.html | Free to explore · NASA guidelines per item |
| ccard-230 | Smithsonian Open Access | https://www.si.edu/openaccess | cover-maker.html | Free · reuse without asking per its site |
| ccard-231 | Radio Browser (station DB + API) | https://www.radio-browser.info | radio.html | Free · public API documented on its site |
| ccard-232 | Radio Garden (world radio globe) | https://radio.garden | radio.html | Free listening, no account |
| ccard-233 | Freesound (CC sound library) | https://freesound.org | studio.html | Free account · CC terms per sound |
| ccard-234 | Jamendo (free music) | https://www.jamendo.com | music.html | Free music per its headline · per-track terms |
| ccard-235 | Free Music Archive | https://freemusicarchive.org | music.html | Free downloads · per-track terms |
| ccard-236 | Libre.fm (open scrobbling) | https://libre.fm | music.html | Free · 100% open source per its site · fork license read queued ⚠️ |
| ccard-237 | diaspora* (federated social) | https://diasporafoundation.org | communities.html | OPEN — AGPL-3.0 · KEEP |
| ccard-238 | Lemmy (federated forums) | https://join-lemmy.org | communities.html | OPEN — AGPL-3.0 · KEEP (built-in RSS = future river source) |
| ccard-239 | BookWyrm (social reading) | https://joinbookwyrm.com | book-club.html | Free instances · software license NOT read (moved to Codeberg) — door only, no keep claim ⚠️ |

### FORGOTTEN WAVE 6 — DEAD / OUT / UNCONFIRMED (named, never wired)

- **ICQ — DEAD:** icq.com itself reads "Service stopped working" (read this run). Line kept.
- **ReverbNation — OUT:** alive, but its homepage is a paid-services storefront; no $0 route verified on its own pages.
- **UNCONFIRMED (re-check list):** NetSurf (fetch failed at resolution), Friendica (no readable text), Newgrounds (fetch policy-blocked), Wiby (fetch policy-blocked), The Old Reader (root fetch returned its 404 page), Marginalia Search (own page last crawled Feb 2025 — stale), ListenBrainz (JS-gated read; data terms not re-read), CEF (Bitbucket project page errored; BSD not read at source — no keep verdict until read).

### FORGOTTEN WAVE 6 STAGING NOTE

Code build only — nothing published to the live domain this run; DBMG mirror owed like every door. QA: cards.html HTTP 200 locally; Team OS consistency gates PASS on all 24 new cards (0 failures); 10 pre-existing older cards carry standing gate flags (unchanged, not edited). cards.html MD5 6006edfc61f52401a6aeb2972d96c97d.

- Scoopz re-read Dec 19, 2026, 19:35 MST (builder-capability-expansion-2h, 19:34 run): profile thescoopz.com/@dequanpee4dfa9 — 146 posts, 689 followers, 508 following; newest post still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed.
- Scoopz re-read Dec 19, 2026, 23:36-23:38 MST (builder-capability-expansion-2h, 23:34 run): profile thescoopz.com/@dequanpee4dfa9 — 146 posts, 689 followers, 508 following; newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed.
- Scoopz re-read Dec 20, 2026, 11:35-11:37 MST (builder-capability-expansion-2h, 11:34 run): profile thescoopz.com/@dequanpee4dfa9 — 146 posts, 689 followers, 508 following; newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed.
| 12c | Scoopz re-read — Dec 20, 2026, 17:34 MST builder-capability-expansion-2h run (live browser 17:36–17:39 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following; newest post tile on the profile links to /v/5034284980087 (PEER SUPPORT IS LIVED EXPERIENCE, caption verified live this run) — the profile links the numeric ID, NOT /v/01KCRSKB7DFG6J4S48C1C6WQKZ. Second consecutive profile-link confirmation of the numeric ID (15:34 + 17:34 runs), so the river was swapped BACK this run: 11 instances of the alternate ID replaced with /v/5034284980087 across feed.html, feed-data.json, feed-embed.html, world.html and components.html (0 of the alternate ID remain; feed-data.json re-validated as JSON). Both IDs appear to resolve to the same post; the river now carries the ID the profile itself links — river verified-current on /v/5034284980087 |

- Scoopz re-read ATTEMPT Dec 20, 2026, 23:35–23:43 MST (builder-capability-expansion-2h, 23:34 run): live browser — www.scoopz.com/@dequanpee redirected to instagram.com/scoopz; thescoopz.com/@dequanpee loaded a blank Posts panel logged-out (a known creator profile rendered the same blank way), so counts were NOT re-verified this run and are NOT treated as absence. River stands on the last verified read (146 posts, 689 followers, 508 following; newest /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE) — no swap needed, no change made.

- Scoopz re-read Dec 21, 2026, 07:35 MST (builder-capability-expansion-2h run, live browser 07:35–07:36 MST): profile thescoopz.com/@dequanpee4dfa9 — 146 posts, 689 followers, 508 following; newest post opened and confirmed still /v/5034284980087 PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed.

- Scoopz re-read Dec 21, 2026, 15:35 MST (builder-capability-expansion-2h run, page fetch 15:35 MST): profile thescoopz.com/@dequanpee4dfa9 — 146 posts, 689 followers, 508 following, 36 Circles; newest post still PEER SUPPORT IS LIVED EXPERIENCE (caption verified in fetched text; numeric link ID not exposed in this run's fetched text, no ID change claimed) — river verified-current, no swap needed.
- Feed rail filter — Dec 22, 2026, 05:34 MST builder-capability-expansion-2h run (entry 12r): NEW component components/feed-rail-filter/ banked — the registry grouped by the rail each entry's own badge names (segment before the badge's em dash): CREATORS WALL 35 / HOUSE LIBRARY 10 / YOUTUBE 10 / TIKTOK 7 / TED 7 / SCOOPZ 2 / INSTAGRAM 2 / KICK 2 / PLAYABLE IN THIS CARD 2, single-entry rails grouped as OTHER 156, of 233. Working instances on feed.html (frail-) and components.html (librail-) with the FEED RAIL FILTER POSTER atop both. Queued feed-status-filter checked again first and deferred honestly: registry status still uniform (233/233 verified) — it lands the first run the registry carries a second status.
- Scoopz re-read Dec 22, 2026, 05:34 MST (builder-capability-expansion-2h run, page fetch): profile thescoopz.com/@dequanpee4dfa9 — 146 posts, 689 followers, 508 following, 36 Circles; newest post still PEER SUPPORT IS LIVED EXPERIENCE — river verified-current, no swap needed.
| 12s | Scoopz re-read — Dec 22, 2026, 07:34 MST builder-capability-expansion-2h run (page fetch 07:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following (36 Circles also shown); newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — seventeenth consecutive confirmation of that newest post; the post's numeric link ID was not exposed in this run's fetched text, so no ID change is claimed and none is needed — river verified-current, no swap needed. This run's live-feed capability gain: FEED-SORT-ORDER (components/feed-sort-order/) — the whole registry re-orders in place (AS SHIPPED / NEWEST VERIFIED / OLDEST VERIFIED / TITLE A-Z / CREATOR A-Z), drops nothing; instances on feed.html (fsort-) + components.html (libsort-) |
| 12t | Scoopz re-read — Dec 22, 2026, 09:34 MST builder-capability-expansion-2h run (page fetch 09:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following (36 Circles also shown); newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — eighteenth consecutive confirmation of that newest post; the post's numeric link ID was not exposed in this run's fetched text, so no ID change is claimed and none is needed — river verified-current, no swap needed. This run's live-feed capability gain: FEED-TIMELINE (components/feed-timeline/) — the whole registry grouped by each entry's own verified date (newest first, per-date true count + platform mix, first 8 listed per date), drops nothing; instances on feed.html (ftimeline-) + components.html (libtimeline-) |
| 12u | Scoopz re-read — Dec 22, 2026, 13:34 MST builder-capability-expansion-2h run (page fetch 13:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following (36 Circles also shown); newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — nineteenth consecutive confirmation of that newest post; the post's numeric link ID was not exposed in this run's fetched text, so no ID change is claimed and none is needed — river verified-current, no swap needed. This run's live-feed capability gain: FEED SURFACE-TYPE BOARD (components/feed-surface-type-board/) — the whole registry cross-tabbed by each entry's own surface x type (RIVER 76: player 45 / door 18 / native 12 / widget 1; CARDS 130: door 130; WORLD 27: player 14 / door 13), drops nothing; instances on feed.html (fsurfacetypeboard-) + components.html (libsurfacetypeboard-) |
| 12v | Scoopz re-read — Dec 22, 2026, 15:34 MST builder-capability-expansion-2h run (page fetch 15:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, 36 Circles; newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — the post's numeric link ID was not exposed in this run's fetched text, so no ID change is claimed and none is needed — river verified-current, no swap needed. This run's live-feed capability gain: SPOTIFY ROUTING RECEIPT (Idea #3453) — Torrion's Dec 22 routing law printed as a house receipt: all scheduled/queued Spotify uploads go to the NEW show LOW SQUAD Podcast (the 42, 4GZAhuYLv8QeDcfXKBlwFL, 51 eps at law time); old show backup only, never deleted; registry Spotify entries re-counted true (2 of 233, house old-show player 1) |
| 12w | Scoopz re-read — Dec 22, 2026, 17:34 MST builder-capability-expansion-2h run (page fetch 17:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, 36 Circles; newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — the post's numeric link ID was not exposed in this run's fetched text, so no ID change is claimed and none is needed — river verified-current, no swap needed. This run's live-feed capability gain: LINKTREE 48-DOORS RECEIPT (components/linktree-48-doors-receipt/, Idea #3496) — the house hub printed as a receipt exactly as banked Dec 22 (48 doors, owner the 42, new YouTube/Spotify/Kick at positions 7–9), printed AS BANKED not re-counted live; instances on feed.html (flinktreerc-) + components.html (liblinktreerc-) |
| 12x | Scoopz re-read — Dec 22, 2026, 19:34 MST builder-capability-expansion-2h run (page fetch 19:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, 36 Circles; newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — the post's numeric link ID was not exposed in this run's fetched text, so no ID change is claimed and none is needed — river verified-current, no swap needed. This run's live-feed capability gain: FEED BACKUP COVERAGE BOARD (components/feed-backup-coverage-board/) — the registry audited for banked backup coverage (0 of 233 entries carry a verified backupId; uncovered by type door 161 / player 59 / native 12 / widget 1), a backup counts only when the registry records it; instances on feed.html (fbackupcoverageboard-) + components.html (libbackupcoverageboard-) |
| 12y | Scoopz re-read — Dec 23, 2026, 15:34 MST builder-capability-expansion-2h run (page fetch 15:35 MST) | thescoopz.com/@dequanpee4dfa9-2129033 — still 146 posts, 689 followers, 508 following, 36 Circles; newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — river verified-current, no swap needed. This run's live-feed capability gain: FEED EMBED-HOST BOARD (components/feed-embed-host-board/, Idea #3749) — the registry grouped by the host of each entry's own embedSrc (NO EMBED — DOOR ONLY 191 / www.youtube.com 45 / open.spotify.com 2 / www.facebook.com 1 / player.kick.com 1 / embed.ted.com 1; 50 play in place), a door-only entry stated plainly and never upgraded; instances on feed.html (fembedhost-) + components.html (libembedhost-) |
| 12aa | Scoopz re-read — Dec 23, 2026, 21:34 MST builder-capability-expansion-2h run (page fetch 21:35 MST) | thescoopz.com/@dequanpee4dfa9 — still 146 posts, 689 followers, 508 following, 36 Circles; newest post is the PEER SUPPORT IS LIVED EXPERIENCE post (caption verified this run) — river verified-current, no swap needed. This run's live-feed capability gain: FEED FALLBACK SWAP (components/feed-fallback-swap/) — a runtime swapper, not a board: player entries carrying both embedSrc and a verified sourceUrl (46 of 52 player entries; 241 registry entries) load their official embed muted, and if the iframe has not fired load within 9s or fires error, the player area is replaced in place by a door card linking that entry's own sourceUrl, with an honest swap count in the status line and a TEST SWAP button; instances on feed.html (ffswap-) + components.html (libffswap-) |
