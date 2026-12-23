/* CREW HOSTS wall wiring — pairs with crew-hosts.html.
   When the house chat service is reachable at CREW_CHAT_BASE (our own
   chat-server, e.g. served same-origin at /crew-chat), the slot becomes the
   live room. Until that public door is wired, the slot keeps the honest
   door line from the HTML — this script never fakes a chat. */
(function () {
  var CREW_CHAT_BASE = ""; // e.g. "/crew-chat" when the house proxies our chat service
  var slot = document.querySelector("[data-crew-chat-slot]");
  if (!slot || !CREW_CHAT_BASE) return;
  fetch(CREW_CHAT_BASE + "/api/health").then(function (r) {
    if (!r.ok) throw new Error("chat down");
    return r.json();
  }).then(function () {
    var f = document.createElement("iframe");
    f.src = CREW_CHAT_BASE + "/?room=lobby";
    f.title = "LOW SQUAD — HOUSE CHAT (the crew is hosting)";
    f.style.cssText = "width:100%;height:520px;border:2px solid #9AFF2B;border-radius:12px;background:#0a0a0a";
    f.loading = "lazy";
    slot.textContent = "";
    slot.appendChild(f);
  }).catch(function () { /* health check failed — honest door line stays */ });
})();
