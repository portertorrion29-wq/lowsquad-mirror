# ADSENSE-READY — checklist
Created Dec 16, 2026 (Torrion's order 23:13 MST: "Get AdSense ready. Do everything, fix it.")
Publisher: ca-pub-5049020913329187 (public ID). Earnings state at last verified check (Dec 16, 01:50 MST): $0.00, both sites "Getting ready."

## The ads.txt line (exact)
`google.com, pub-5049020913329187, DIRECT, f08c47fec0942fa0`

## DONE on our side (Dec 16, 2026)
- [x] ads.txt created at the code build root: `~/workspace/home-base-build/ads.txt` with the exact line above. It ships with the house build the moment the build is deployed to a root we serve.
- [x] Verified by grep: the code build (`home-base-build`) carries NO AdSense script tag on any page — the publisher script lives on weelevate.web.app only (per the build's own MANIFEST record). No script was invented or added to the code build.
- [x] Local Firebase source hunt: NO `firebase.json` and NO `.firebaserc` exist anywhere in the workspace's deployable areas (targeted find across own-domain, home-base-build, home-base-mirror, goals, low-squad-promo, spaces, ts-spaces to depth 6). The Firebase CLI is NOT installed on this machine (`command -v firebase` = not on PATH).

## weelevate.web.app (Firebase project weelevate-7d0af)
- Records (Dec 15, 2026) say the site was redeployed browser-side with ads.txt live and the AdSense + GA4 tags preserved on the page.
- BUT the Dec 16 AdSense check reported ads.txt **"Not found"** on weelevate.web.app — so what is live now does not satisfy the checker.
- BLOCKED from this machine: no local Firebase project source, no firebase CLI, and a redeploy needs a signed-in Google/Firebase session (browser-side step, parent agent's route). A redeploy must carry BOTH the AdSense script tag in the page head AND `/ads.txt` at the hosting root, then be verified at https://weelevate.web.app/ads.txt before re-checking in the console.

## low-squad-website.com (Google Sites hub) — honest answer on ads.txt
- Google Sites **cannot serve a root ads.txt**. Sites offers no way to place an arbitrary file at the domain root (`/ads.txt`); there is no file-upload-to-root route inside Google Sites. No fix was invented for this.
- Official alternative for a Google Sites property: verify/confirm the site in AdSense via the **AdSense code snippet or the `google-adsense-account` meta tag** route and Google Search Console ownership — the verification path Google provides for hosted platforms — while the ads.txt requirement is satisfied on the Firebase property (weelevate.web.app), which does support root files. If full ads.txt control is ever required on the main domain, the domain has to be served from a host that allows root files (the standing IONOS-exit / own-hosting decision — Torrion's call, not made here).

## Still needed in the AdSense console (signed-in session)
1. Sites list: confirm status of weelevate.web.app and low-squad-website.com (both "Getting ready" at last check).
2. After the Firebase redeploy: re-run the ads.txt check for weelevate.web.app until it reads found/authorized.
3. Confirm the AdSense code snippet is present in the weelevate.web.app page head (records say preserved Dec 15 — verify, don't assume).
4. Request/confirm site review once code + ads.txt verify; approval is Google's timeline after that.

## Torrion's hands ONLY (never Muse's — no values recorded anywhere)
- AdSense Payments: identity verification, tax information, and bank/payment method setup (his intended payout destination is his OnePay account — the routing/account numbers are entered by him alone, in the console).
- Any Google sign-in or approval prompt the console throws during the steps above.
