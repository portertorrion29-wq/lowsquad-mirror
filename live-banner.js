/* LOW SQUAD — LIVE BANNER (drop-in, Feature 2: Live Alerts We Own)
 * Coordinator include snippet (add ONCE per page, before </body>):
 *   <script src="live-banner.js" defer></script>
 *
 * What it does — and ONLY this:
 * - If localStorage 'lowsquad-alerts' is exactly 'on', it polls the SAME
 *   published live-state source the house stage itself uses: the baked
 *   gate in the published live.html page —
 *     var LOW_SQUAD_LIVE = { confirmed: true|false, embedUrl: "..." };
 *   plus live.html's stage label "LIVE NOW — CONFIRMED ON <PLATFORM>".
 *   That gate is rewritten + republished by the house auto-stage watcher
 *   (~/workspace/rtmp-server/auto-stage-all.py, state mirrored in
 *   auto-stage-state.json server-side, which is NOT public — live.html is
 *   the public source of truth). There is no public state JSON today.
 * - Poll interval: 60 seconds, cache: 'no-store'.
 * - On a flip it OBSERVED from not-live -> live, it slides down a lime
 *   banner: "🔴 LOW SQUAD IS LIVE — <PLATFORM>" + WATCH (live.html) + X.
 * - Anti-spam: the state seen on the FIRST poll is the baseline. If the
 *   house was already live on first load, NO banner fires for that live —
 *   only a later not-live -> live flip fires one. Dismissing the banner
 *   silences that same live (same platform + embed) for this session.
 * - OFF is absolute: any other localStorage value (or none) = no polling,
 *   no banner, no notification. The toggle is re-read on every poll, so
 *   turning alerts OFF mid-session stops the watcher at the next cycle.
 * - If the visitor granted Notification permission (only ever requested
 *   from the alerts.html toggle click — never from this script), a flip
 *   also fires a browser Notification while a site page is open.
 *   This is NOT closed-site phone push. See alerts.html / PUSH-STATUS.md.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'lowsquad-alerts';
  var POLL_MS = 60000;
  var STATE_PAGE = 'https://www.low-squad-website.com/live.html';
  var STATE_PAGE_ABS = 'https://www.low-squad-website.com/live.html';
  var WATCH_URL = 'live.html';

  function alertsOn() {
    try { return window.localStorage.getItem(STORAGE_KEY) === 'on'; }
    catch (e) { return false; }
  }

  // Parse the published live.html gate. Returns
  // { live: bool, platform: string|null, embedUrl: string } or null
  // when the page text carries no readable gate (unknown — never live).
  function parseLiveState(text) {
    if (!text || typeof text !== 'string') return null;
    var m = text.match(/var LOW_SQUAD_LIVE = \{\s*confirmed:\s*(true|false)\s*,\s*embedUrl:\s*"([^"]*)"\s*\};/);
    if (!m) return null;
    var live = m[1] === 'true' && !!m[2];
    var platform = null;
    if (live) {
      var label = text.match(/LIVE NOW \u2014 CONFIRMED ON ([A-Z][A-Z ]*[A-Z]|[A-Z]+)/);
      if (label) platform = label[1].trim();
      if (!platform) {
        var u = m[2].toLowerCase();
        if (u.indexOf('twitch') !== -1) platform = 'TWITCH';
        else if (u.indexOf('youtube') !== -1 || u.indexOf('youtu.be') !== -1) platform = 'YOUTUBE';
        else if (u.indexOf('kick') !== -1) platform = 'KICK';
        else if (u.indexOf('rumble') !== -1) platform = 'RUMBLE';
        else platform = 'THE HOUSE STAGE';
      }
    }
    return { live: live, platform: platform, embedUrl: m[2] || '' };
  }

  function fetchState() {
    var bust = (STATE_PAGE.indexOf('?') === -1 ? '?' : '&') + 'alerts_poll=' + Date.now();
    return window.fetch(STATE_PAGE + bust, { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('state page ' + r.status); return r.text(); })
      .catch(function () {
        return window.fetch(STATE_PAGE_ABS + '?alerts_poll=' + Date.now(), { cache: 'no-store' })
          .then(function (r) { if (!r.ok) throw new Error('state page ' + r.status); return r.text(); });
      })
      .then(parseLiveState);
  }

  var bannerEl = null;
  var dyingEl = null;
  function dismissKey(state) { return 'lowsquad-alerts-dismissed:' + (state.platform || '') + ':' + state.embedUrl; }

  function hideBanner() {
    if (!bannerEl) return;
    bannerEl.style.transform = 'translateY(-110%)';
    var el = bannerEl;
    dyingEl = el;
    window.setTimeout(function () {
      if (el && el.parentNode) el.parentNode.removeChild(el);
      if (dyingEl === el) dyingEl = null;
    }, 350);
    if (bannerEl === el) bannerEl = null;
  }

  function showBanner(state) {
    if (typeof document === 'undefined' || !document.body) return;
    try {
      if (window.sessionStorage.getItem(dismissKey(state)) === '1') return;
    } catch (e) {}
    // Replace any existing/dying banner immediately (no 350ms overlap stack).
    if (bannerEl && bannerEl.parentNode) bannerEl.parentNode.removeChild(bannerEl);
    if (dyingEl && dyingEl.parentNode) dyingEl.parentNode.removeChild(dyingEl);
    bannerEl = null; dyingEl = null;
    var bar = document.createElement('div');
    bar.id = 'lowsquad-live-banner';
    bar.setAttribute('role', 'alert');
    bar.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99999;background:#9AFF2B;color:#000;' +
      'font-family:inherit;font-weight:900;letter-spacing:.03em;display:flex;gap:12px;align-items:center;' +
      'justify-content:center;flex-wrap:wrap;padding:12px 44px 12px 14px;border-bottom:4px solid #000;' +
      'box-shadow:0 4px 24px rgba(0,0,0,.55);transform:translateY(-110%);transition:transform .35s ease';
    var msg = document.createElement('span');
    msg.textContent = '\uD83D\uDD34 LOW SQUAD IS LIVE \u2014 ' + (state.platform || 'THE HOUSE STAGE');
    bar.appendChild(msg);
    var watch = document.createElement('a');
    watch.href = WATCH_URL;
    watch.textContent = 'WATCH';
    watch.style.cssText = 'background:#000;color:#9AFF2B;font-weight:900;text-decoration:none;padding:8px 18px;border-radius:999px';
    bar.appendChild(watch);
    var x = document.createElement('button');
    x.type = 'button';
    x.setAttribute('aria-label', 'Dismiss live alert');
    x.textContent = '\u00D7';
    x.style.cssText = 'position:absolute;top:6px;right:10px;background:transparent;border:0;color:#000;font-size:26px;font-weight:900;cursor:pointer;line-height:1;padding:4px 8px';
    x.addEventListener('click', function () {
      try { window.sessionStorage.setItem(dismissKey(state), '1'); } catch (e) {}
      hideBanner();
    });
    bar.appendChild(x);
    document.body.appendChild(bar);
    bannerEl = bar;
    // Next frame so the slide-down transition actually plays.
    window.setTimeout(function () { bar.style.transform = 'translateY(0)'; }, 20);
  }

  function fireNotification(state) {
    try {
      if (!('Notification' in window)) return;
      if (window.Notification.permission !== 'granted') return;
      var n = new window.Notification('LOW SQUAD IS LIVE \u2014 ' + (state.platform || 'THE HOUSE STAGE'), {
        body: 'The house is live right now. Tap to watch on the stage.',
        tag: 'lowsquad-live-alert'
      });
      n.onclick = function () { try { window.focus(); window.location.href = WATCH_URL; } catch (e) {} };
    } catch (e) {}
  }

  // Watcher state: baseline is the FIRST successfully parsed poll.
  // A banner fires only on an observed not-live -> live transition.
  var baselineSet = false;
  var wasLive = false;

  function checkOnce() {
    if (!alertsOn()) return Promise.resolve(null);
    return fetchState().then(function (state) {
      if (!state) return null; // unreadable = unknown, never a live claim
      if (!baselineSet) { baselineSet = true; wasLive = state.live; return state; }
      if (!wasLive && state.live) { showBanner(state); fireNotification(state); }
      if (wasLive && !state.live) hideBanner();
      wasLive = state.live;
      return state;
    }).catch(function () { return null; });
  }

  var timer = null;
  function start() {
    if (!alertsOn()) return;
    checkOnce();
    timer = window.setInterval(checkOnce, POLL_MS);
  }

  if (typeof document !== 'undefined' && document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  // Test / integration surface (used by the local node stub verification).
  window.LowSquadLiveBanner = {
    parseLiveState: parseLiveState,
    checkOnce: checkOnce,
    showBanner: showBanner,
    hideBanner: hideBanner,
    _resetBaseline: function () { baselineSet = false; wasLive = false; }
  };
})();
