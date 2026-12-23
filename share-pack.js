/* LOW SQUAD — SHARE PACK (virality pass, Dec 20 2026)
   One shared share row + follow strip for the house surfaces.
   Every share carries the chant + hashtag pool + Linktree out the door.
   Native share (navigator.share) first, copy-link fallback always works. */
(function () {
  "use strict";
  var CHANT = "LOW SQUAD! Watch, react, go live \u2014 TOGETHER! WE BUILT DIFFERENT! One pack \u2014 nobody gets left behind!";
  var TAGS = "#LowSquad #WeBuildDifferent #LowSquadFiles #FYP #viral";
  var LINKTREE = "https://linktr.ee/lowsquad";

  function shareText(title, url) {
    return title + " \u2014 " + CHANT + "\n" + url + "\nEvery door: " + LINKTREE + "\n" + TAGS;
  }

  function flash(btn, msg) {
    var old = btn.textContent;
    btn.textContent = msg;
    setTimeout(function () { btn.textContent = old; }, 2200);
  }

  function copyPayload(btn, text) {
    function done() { flash(btn, "\u2705 COPIED \u2014 SEND IT OUT"); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { legacy(); });
    } else { legacy(); }
    function legacy() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { flash(btn, "COPY: " + text.slice(0, 40) + "\u2026"); }
      document.body.removeChild(ta);
    }
  }

  var BTN = "display:inline-block;margin:4px;padding:10px 16px;border-radius:10px;border:2px solid #9AFF2B;background:#111;color:#9AFF2B;font-weight:800;text-decoration:none;cursor:pointer;font-size:15px;letter-spacing:.02em";
  var BTND = "display:inline-block;margin:4px;padding:10px 16px;border-radius:10px;border:2px solid #444;background:#1a1a1a;color:#eee;font-weight:700;text-decoration:none;cursor:pointer;font-size:15px";

  function buildShare(el) {
    var url = el.getAttribute("data-url") || window.location.href.split("#")[0];
    var title = el.getAttribute("data-title") || document.title.replace(/\s+/g, " ").trim();
    var text = shareText(title, url);
    var encT = encodeURIComponent(text), encU = encodeURIComponent(url);
    el.innerHTML =
      '<div style="border:3px solid #9AFF2B;border-radius:14px;padding:14px;margin:18px auto;max-width:860px;background:#0d0d0d;text-align:center">' +
      '<div style="color:#9AFF2B;font-weight:900;font-size:19px;margin-bottom:4px">\uD83D\uDCE3 SEND IT OUT \u2014 SHARE THE SQUAD</div>' +
      '<div style="color:#ccc;font-size:14px;margin-bottom:10px">Every share carries the chant: ' + CHANT + "</div>" +
      '<button type="button" class="ls-share-btn" style="' + BTN + '">\uD83D\uDCE4 SHARE</button>' +
      '<button type="button" class="ls-copy-btn" style="' + BTND + '">\uD83D\uDD17 COPY LINK + CHANT</button>' +
      '<a target="_blank" rel="noopener" style="' + BTND + '" href="https://twitter.com/intent/tweet?text=' + encT + '">\uD835\uDD4F POST IT</a>' +
      '<a target="_blank" rel="noopener" style="' + BTND + '" href="https://www.facebook.com/sharer/sharer.php?u=' + encU + '">f FACEBOOK</a>' +
      '<a target="_blank" rel="noopener" style="' + BTND + '" href="https://wa.me/?text=' + encT + '">\uD83D\uDCAC WHATSAPP</a>' +
      "</div>";
    var sb = el.querySelector(".ls-share-btn");
    sb.addEventListener("click", function () {
      if (navigator.share) {
        navigator.share({ title: title, text: text, url: url }).catch(function () {});
      } else {
        copyPayload(sb, text);
      }
    });
    var cb = el.querySelector(".ls-copy-btn");
    cb.addEventListener("click", function () { copyPayload(cb, text); });
  }

  function buildFollow(el) {
    var doors = [
      ["\u25B6\uFE0F SUBSCRIBE \u2014 YOUTUBE @LOWSQUAD602", "https://www.youtube.com/@LOWSQUAD602?sub_confirmation=1"],
      ["\uD83C\uDFAC FOLLOW \u2014 RUMBLE @Dequanpee", "https://rumble.com/user/Dequanpee"],
      ["\uD83D\uDFE2 FOLLOW \u2014 KICK @torrion29", "https://kick.com/torrion29"],
      ["\uD83C\uDFB5 FOLLOW \u2014 TIKTOK @dequanpeee", "https://www.tiktok.com/@dequanpeee"],
      ["\uD83C\uDF10 LINKTREE \u2014 EVERY DOOR", LINKTREE]
    ];
    var html = '<div style="border:3px solid #9AFF2B;border-radius:14px;padding:14px;margin:18px auto;max-width:860px;background:#0d0d0d;text-align:center">' +
      '<div style="color:#9AFF2B;font-weight:900;font-size:19px;margin-bottom:4px">\uD83D\uDD14 FOLLOW THE PACK \u2014 NEVER MISS A NIGHT</div>' +
      '<div style="color:#ccc;font-size:14px;margin-bottom:10px">One tap on any door and the squad comes to you \u2014 new lives, new drops, no hunting. Night Owl Sessions nightly, 9 PM CT.</div>';
    doors.forEach(function (d) {
      html += '<a target="_blank" rel="noopener" style="' + BTN + '" href="' + d[1] + '">' + d[0] + "</a>";
    });
    html += "</div>";
    el.innerHTML = html;
  }

  function init() {
    var shares = document.querySelectorAll("[data-ls-share]");
    for (var i = 0; i < shares.length; i++) buildShare(shares[i]);
    var follows = document.querySelectorAll("[data-ls-follow]");
    for (var j = 0; j < follows.length; j++) buildFollow(follows[j]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
