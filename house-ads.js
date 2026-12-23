// LOW SQUAD HOUSE ADS — our own personal ads, built by the house, running on our own pages.
// Dec 20, 2026 rebuild (Torrion's order: "build our own personal ads so I get paid through Stripe";
// sharpening 21:45 MST: "Add Ko-fi to ALL" — Ko-fi LEADS this rotation).
// Every destination is a door already live on this site. Slots are labeled HOUSE AD — these are
// OUR ads, no fake third-party look. No popunders, ever. Nothing here pauses or covers a video.
(function () {
  "use strict";
  var ADS = [
    {
      tag: "TIP THE SQUAD",
      icon: "💚",
      big: "TIP THE SQUAD — KO-FI IS THE ONE TIP DOOR",
      sub: "Every tip lands through Stripe and keeps the house lit. One pack, one tip door.",
      cta: "TIP ON KO-FI",
      href: "https://ko-fi.com/lowsquad",
      ext: true
    },
    {
      tag: "THE MERCH DOOR",
      icon: "👕",
      big: "LOW SQUAD MERCH — 46 PRODUCTS IN THE SHOP",
      sub: "Hoodies, tees, the house uniform — the Fourthwall store is live. Wear the house.",
      cta: "SHOP THE DROP",
      href: "https://lowsquad-shop.fourthwall.com",
      ext: true
    },
    {
      tag: "SQUAD HOUSE RESIDENCE",
      icon: "🏠",
      big: "ONE LOT. TRAILERS. NOBODY LEFT BEHIND.",
      sub: "The Squad House Residence fund — $65K puts 1–2 trailers on one lot for the people still out there. $0 raised so far — be the first brick.",
      cta: "FEED THE FUND",
      href: "https://gofundme.com/f/squad-house-residence-trailer-homes-for-people-vcxs6",
      ext: true
    },
    {
      tag: "CEO LOW-KEY — MUSIC + THE SHOW",
      icon: "🎧",
      big: "CEO LOW-KEY — 334 EPISODES ON SPOTIFY",
      sub: "The music and the show, one door: Street Files, the story, the songs. Press play and run it up.",
      cta: "LISTEN ON SPOTIFY",
      href: "https://open.spotify.com/show/7u7QqjFqAwVIlSfOm41Xmy",
      ext: true
    },
    {
      tag: "ELEVATION PILL RECOVERY",
      icon: "💚",
      big: "FREE PEER SUPPORT — FROM SOMEBODY WHO LIVED IT",
      sub: "Certified peer support, free, from the streets to the other side. Nobody gets left behind means NOBODY.",
      cta: "GET SUPPORT — FREE",
      href: "recovery.html",
      ext: false
    },
    {
      tag: "GO LIVE WITH US",
      icon: "🔴",
      big: "NIGHT OWL SESSIONS — LIVE NIGHTLY, 9 PM CT",
      sub: "The live is the front door of the house. Watch, react, go live. Together.",
      cta: "ENTER THE LIVE",
      href: "live.html",
      ext: false
    },
    {
      tag: "DIAJ HOUSE",
      icon: "👑",
      big: "DIAJ HOUSE — YOUR PRESENCE. YOUR STYLE.",
      sub: "The fashion brand of Torrion's wife — the reason this brand was built. Fashion, beauty and lifestyle from Salt Lake City, in her own purple and gold.",
      cta: "ENTER DIAJHOUSE.COM",
      href: "https://diajhouse.com",
      ext: true,
      vars: "--ha-border:#c9a227;--ha-accent:#ffe39a;--ha-bg:#150a1c;--ha-btnbg:#c9a227;--ha-btncolor:#1d0b26"
    }
  ];

  function render(slot, idx) {
    var a = ADS[idx];
    var card = document.createElement("a");
    card.className = "ha-card";
    card.href = a.href;
    if (a.ext) { card.target = "_blank"; card.rel = "noopener"; }
    if (a.vars) card.setAttribute("style", a.vars);
    card.setAttribute("aria-label", a.tag + " — house ad");

    var icon = document.createElement("span");
    icon.className = "ha-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = a.icon;

    var body = document.createElement("span");
    body.className = "ha-body";
    var big = document.createElement("span");
    big.className = "ha-big";
    big.textContent = a.big;
    var sub = document.createElement("span");
    sub.className = "ha-sub";
    sub.textContent = a.sub;
    body.appendChild(big);
    body.appendChild(sub);

    var cta = document.createElement("span");
    cta.className = "ha-cta";
    cta.textContent = a.cta + " →";

    card.appendChild(icon);
    card.appendChild(body);
    card.appendChild(cta);

    var dots = document.createElement("span");
    dots.className = "ha-dots";
    dots.setAttribute("aria-hidden", "true");
    for (var i = 0; i < ADS.length; i++) {
      var d = document.createElement("i");
      if (i === idx) d.className = "on";
      dots.appendChild(d);
    }

    slot.innerHTML = "";
    var tag = document.createElement("span");
    tag.className = "ha-tag";
    tag.textContent = "🏠 HOUSE AD · " + a.tag;
    slot.appendChild(tag);
    slot.appendChild(card);
    slot.appendChild(dots);
  }

  function init() {
    var slots = document.querySelectorAll(".house-ad, .house-ad-slot");
    if (!slots.length) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (var s = 0; s < slots.length; s++) {
      (function (slot, sIdx) {
        var cur = 0; // Ko-fi leads every rotation (Torrion, 21:45 MST)
        render(slot, cur);
        if (reduce || ADS.length < 2) return;
        var timer = null;
        function step() {
          slot.classList.add("ha-fade");
          setTimeout(function () {
            cur = (cur + 1) % ADS.length;
            render(slot, cur);
            slot.classList.remove("ha-fade");
          }, 350);
        }
        function play() { if (!timer) timer = setInterval(step, 9000 + sIdx * 1700); }
        function stop() { if (timer) { clearInterval(timer); timer = null; } }
        play();
        document.addEventListener("visibilitychange", function () {
          if (document.hidden) stop(); else play();
        });
      })(slots[s], s);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
