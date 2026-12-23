# COMPONENT — form-card

**What:** A reusable honest form card for any house form: labelled fields, client-side validation, a draft saved only on the visitor's own device, and one honest delivery route chosen by the page. Banked Dec 17, 2026 (builder-capability-expansion-2h run #4) — attacks replacement-meter gap #3 (hosted form handling).

**Files:** `form-card.html` (tokenized snippet + gate script) · `form-card.css` (reference extract — live rules are the `.form-card*` section in shared `style.css`).

**Usage:**
1. Paste the snippet, replace every `{{TOKEN}}` (see the snippet header for the full token list). Give every instance its own `{{PREFIX}}` + `{{STORAGE_KEY}}`.
2. **Delivery law:** this part has NO server backend and never claims one. Pick ONE route and print it plainly in `{{ROUTE_LABEL}}`:
   - **Route A — mailto:** the send button composes the visitor's own mail app (address supplied by the page from a verified house door). Nothing is sent until the visitor sends it there.
   - **Route B — hosted endpoint:** a page may point a form at a verified official hosted-form endpoint for this house only (e.g. the house's own Tally/Zeffy form, verified the same cycle it ships). No guessed endpoints.
   - **Route C — local-only:** draft saves to the visitor's device only; the status line says so, never dressed as a submission.
3. **Never** print "submitted / received / we'll get back to you" for a route that did not fire. Never collect passwords, codes, bank or identity numbers, or phone numbers in a house form.
4. Validation is on-device; an empty required field fires no route and the status line names it.

**Used by:** components.html (working LIVE ALERT instance, prefix `alert-`, Route A mailto to the house's Muse Mail door + local draft — banked and used in the same run, Dec 17, 2026). Queued: care-desk / call-in / guest-door forms pull this part instead of hand-built forms; a verified hosted endpoint (Route B) upgrades an instance the cycle its signup lands.

**Meter note (honest):** this closes the form front-end + delivery-route pattern. A server-side inbox of our own (form posts landing on our own server) is still owed and stays on the replacement meter until our own backend serves the live domain.
