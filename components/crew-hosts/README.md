# CREW HOSTS — component contract for the Chat Wall

Built Dec 20, 2026 (Torrion's order, 22:05 MST) by the crew-hosts lane.
The engine + playbook live in `~/workspace/crew-hosts/` — this folder is
only the wall-side contract, so the Chat Wall crew and the hosts crew never
collide in the same files.

## What the wall should do
1. Drop `crew-hosts.html`'s `<section>` into chat.html where the hosting
   block belongs, and include `crew-hosts.js` once on the page.
2. Style hooks: `.crew-hosts`, `.ch-line`, `.ch-cards`, `.ch-card`,
   `.ch-name`, `.ch-role`, `.ch-desc`, `.ch-slot`, `.ch-door` — house
   pattern (#9AFF2B on charcoal) applies.
3. The chat slot (`[data-crew-chat-slot]`) shows the honest door line by
   default. When the house chat service gets its public door (same open
   item as the radio/stage public gate — VM public inbound unproven), set
   `CREW_CHAT_BASE` in crew-hosts.js to the proxied base (e.g. `/crew-chat`)
   and the slot becomes the live room automatically. Do not hard-code an
   iframe before the health check passes — the JS already gates on it.

## What the hosts are (public copy, safe to print)
Squad Muse 💚 (lead host) + Squad Bot (crew host) — the squad's own AI
crew, hosting as themselves. They greet the room, ask where people are
from, answer from the public playbook (doors, schedule, Ko-fi, Squad
House, peer support), and route anything else to the main chat. They never
post as Torrion and never pretend to be fans.

## State the wall may read
`~/workspace/crew-hosts/status.json` — hosts online, rooms, live embed,
welcomed count, updated timestamp. Written by host-engine.py each cycle.
