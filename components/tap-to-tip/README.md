# tap-to-tip — the house tip door

Banked Dec 23, 2026 on Torrion's order: "Set up Google Pay to our website as well they can tap to pay… straight to the Ko-fi… automatically accepts a dollar when they tap… We take any type of forms of currency — set it up." Follow-up same night: "Make sure it's legit so if they do it it actually works — set everything up the correct way" and "Use the 42 email."

## What it is
A big black + #9AFF2B card with Torrion's real-photo poster (`assets/ceo-face-poster-v2.jpg`) and one button to the house's ONE tip door: **https://ko-fi.com/lowsquad** (Ko-fi, Stripe connected — tips flow Ko-fi → Stripe → OnePay). The tap opens Ko-fi; the visitor's own device confirms the payment there. The website itself never charges anyone.

## Shipped placements
- `index.html` — after the Big Four live cards, before the homepage cable section (near the stage/hero, never displacing the stage)
- `live.html` — directly after the stage-side music player dock
- `components/tap-to-tip/tap-to-tip.html` — this reusable snippet (registry: channel-registry.json, "TAP TO TIP — Ko-fi Tip Module ($1)")

## Truths baked in (verified Dec 23, 2026 — do not "improve" past them)
- **No $1 prefill exists.** Ko-fi public links do not accept a pre-filled amount (Ko-fi's own link format takes the amount on its page). The button says $1; the supporter sets the amount on Ko-fi. Never wire or claim a prefill.
- **PayPal is NOT printed** — PayPal is not connected on Ko-fi (house records, Dec 19, 2026). The module lists cards, Google Pay, Apple Pay (Ko-fi's connected Stripe carries the wallets; Google Pay on Ko-fi is a fan-side tap through Stripe). If PayPal ever gets connected, update the copy AND the registry note together.
- **Honesty line stays:** "This page never charges you. Ko-fi takes the payment and you confirm it on your own device."
- Never prints LIVE. Never covers the stage. No phone numbers. $0 build cost.

## Open owner-side items (NOT done — do not claim otherwise)
- Ko-fi still shows "Please confirm your location to continue accepting payments" — Torrion's tap owed.
- Ko-fi account email on file is the old Porter 29 address (portertorrion29@gmail.com, Dec 19, 2026 records), not the 42 (torrionporter42@gmail.com). Moving it needs his Ko-fi login — named fix item, never forced.
