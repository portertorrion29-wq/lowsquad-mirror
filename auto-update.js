/* =====================================================================
   LOW SQUAD — AUTO-UPDATE ENGINE (imported Dec 22, 2026)
   Source: Google AI Studio Build (free tier, the 42) — "LOW SQUAD Live
   Feed" self-updating module
   https://aistudio.google.com/apps/6a4a8e97-5d3c-443c-814c-1d4119792fad
   Torrion's order: "grab it for automatic updating coding, that way our
   website automatically updates on its own. And import it to this website."

   What was imported from the module: the 60-second poll cycle with
   cache-busted no-store fetches + timeout, the id-keyed merge/diff that
   prepends ONLY new entries (no reload, no duplicates), the live-stage
   expand/collapse driver (16:9 frame, clean unload), and its URL safety
   utilities (sanitize / YouTube+Vimeo embed normalization / direct-video
   detection).

   House adapter (written here, the module's CONFIG mapped onto the
   house's real data):
   - FEED: the module's scaffold live-status.json / sample feed shape is
     NOT used. The feed target is the house's own feed-data.json
     ({entries:[{id,title,sub,src,type,kind,embedSrc,thumb,badge,
     hashtags,buttons,surface,...}]} — 240 entries). House entries are
     normalized in (sub -> body, thumb -> image) and rendered with the
     house's own river-card markup (mirrors feed-engine.js
     renderRiverCard), so a card this engine prepends looks and behaves
     exactly like a baked house card.
   - GATE: there is no public live-status.json in the house — the public
     source of truth is the baked gate inside live.html:
       var LOW_SQUAD_LIVE = { confirmed: true|false, embedUrl: "..." };
     plus its label "LIVE NOW — CONFIRMED ON <PLATFORM>". The adapter
     fetches live.html (cache-busted, no-store), parses the gate with
     the same pattern live-banner.js and the homepage spotlight use,
     and maps it onto the module's status shape:
       { live: confirmed && !!embedUrl, streamUrl: embedUrl,
         title: "LOW SQUAD — LIVE ON <PLATFORM>", platform }
     Unknown/unreadable gate = NOT live. LIVE is never printed from
     anything but a confirmed gate read.
   - STAGE OWNERSHIP: on index.html the baked SPOTLIGHT already owns
     the stage (it polls the same gate every 60s). When #spotlight is
     present this engine does NOT drive a stage — spotlight behavior
     stays byte-identical — it only runs the feed watcher and exposes
     the gate state. On pages without a spotlight (feed.html), this
     engine drives its own stage section (#ls-auto-stage, the module's
     stage markup/styles) off the same gate adapter.
   - FALLBACK LAW (house): if a fetch fails, nothing on the page is
     touched — baked cards and the standing stage stay exactly as
     shipped. This engine only ever ADDS.
   ===================================================================== */
(function () {
  'use strict';
  function lsFixParent(u){ try{ if(!u||u.indexOf('player.twitch.tv')===-1) return u; var x=new URL(u); x.searchParams.delete('parent'); x.searchParams.append('parent', window.location.hostname); return x.toString(); }catch(e){ return u; } }
  if (window.__LSAutoUpdate) { return; }
  window.__LSAutoUpdate = 1;

  var CONFIG = {
    feedUrl: 'feed-data.json',
    gateUrl: 'https://www.low-squad-website.com/live.html',
    pollIntervalMs: 60 * 1000,
    fetchTimeoutMs: 12 * 1000
  };

  /* ---------------- utilities (from the AI Studio module) ---------------- */
  function buildCacheBustedUrl(rawUrl) {
    var url = new URL(rawUrl, window.location.href);
    url.searchParams.set('_t', String(Date.now()));
    return url.toString();
  }
  function sanitizeHttpUrl(rawUrl) {
    if (typeof rawUrl !== 'string') return null;
    var trimmed = rawUrl.trim();
    if (!trimmed) return null;
    try {
      var parsed = new URL(trimmed, window.location.href);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.toString();
      return null;
    } catch (e) { return null; }
  }
  function normalizeStreamEmbedUrl(safeUrl) {
    try {
      var u = new URL(safeUrl);
      var host = u.hostname.replace(/^www\./, '').toLowerCase();
      if (host === 'youtube.com' || host === 'm.youtube.com') {
        if (u.pathname === '/watch' && u.searchParams.get('v')) {
          return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(u.searchParams.get('v')) + '?autoplay=1&mute=1&rel=0';
        }
        if (u.pathname.indexOf('/live/') === 0) {
          var vid = u.pathname.slice('/live/'.length).split('/')[0];
          if (vid) return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(vid) + '?autoplay=1&mute=1&rel=0';
        }
      }
      if (host === 'youtu.be') {
        var vid2 = u.pathname.slice(1).split('/')[0];
        if (vid2) return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(vid2) + '?autoplay=1&mute=1&rel=0';
      }
      if (host === 'vimeo.com' && /^\/\d+$/.test(u.pathname)) {
        return 'https://player.vimeo.com/video/' + encodeURIComponent(u.pathname.slice(1)) + '?autoplay=1&muted=1';
      }
      return safeUrl;
    } catch (e) { return safeUrl; }
  }
  function isDirectVideoUrl(safeUrl) {
    try {
      var u = new URL(safeUrl);
      return /\.(mp4|webm|ogg|ogv|m4v|mov)(\?|$)/i.test(u.pathname);
    } catch (e) { return false; }
  }
  function fetchWithTimeout(rawUrl, asText) {
    var controller = (typeof AbortController === 'function') ? new AbortController() : null;
    var timeoutId = controller ? window.setTimeout(function () { controller.abort(); }, CONFIG.fetchTimeoutMs) : null;
    return fetch(buildCacheBustedUrl(rawUrl), {
      method: 'GET', cache: 'no-store',
      headers: { Accept: asText ? 'text/html' : 'application/json' },
      signal: controller ? controller.signal : undefined
    }).then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status + ' loading ' + rawUrl);
      return asText ? response.text() : response.json();
    }).then(function (value) {
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      return value;
    }, function (err) {
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      throw err;
    });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ---------------- the gate adapter: live.html -> module status shape ---------------- */
  var GATE_RE = /var LOW_SQUAD_LIVE = \{\s*confirmed:\s*(true|false)\s*,\s*embedUrl:\s*"([^"]*)"\s*\};/;
  var LABEL_RE = /LIVE NOW — CONFIRMED ON ([A-Z][A-Z ]*[A-Z]|[A-Z]+)/;
  function parseGate(text) {
    var unknown = { live: false, streamUrl: null, title: '', platform: null };
    if (!text || typeof text !== 'string') return unknown;
    var m = text.match(GATE_RE);
    if (!m) return unknown;
    var live = m[1] === 'true' && !!m[2];
    if (!live) return unknown;
    var platform = null;
    var label = text.match(LABEL_RE);
    if (label) platform = label[1].trim();
    if (!platform) {
      var u = m[2].toLowerCase();
      if (u.indexOf('twitch') !== -1) platform = 'TWITCH';
      else if (u.indexOf('kick') !== -1) platform = 'KICK';
      else if (u.indexOf('rumble') !== -1) platform = 'RUMBLE';
      else if (u.indexOf('youtube') !== -1 || u.indexOf('youtu.be') !== -1) platform = 'YOUTUBE';
    }
    return {
      live: true,
      streamUrl: lsFixParent(m[2]),
      title: platform ? ('LOW SQUAD — LIVE ON ' + platform) : 'LOW SQUAD Live Broadcast',
      platform: platform
    };
  }

  /* ---------------- live stage driver (module's, for pages with no spotlight) ---------------- */
  var stage = { section: null, titleEl: null, frame: null, active: false, streamUrl: null };
  function ensureStage() {
    if (document.getElementById('spotlight')) return null; /* homepage spotlight owns the stage */
    var existing = document.getElementById('ls-auto-stage');
    if (existing) {
      stage.section = existing;
      stage.titleEl = existing.querySelector('.ls-stage-title');
      stage.frame = existing.querySelector('.ls-player-frame');
      return stage;
    }
    var section = document.createElement('section');
    section.id = 'ls-auto-stage';
    section.className = 'ls-stage-wrapper';
    section.setAttribute('aria-label', 'Live broadcast stage');
    section.setAttribute('aria-hidden', 'true');
    section.innerHTML =
      '<div class="ls-stage-inner"><div class="ls-stage-card">' +
      '<div class="ls-stage-bar"><div class="ls-stage-meta">' +
      '<span class="ls-live-badge"><span class="ls-live-dot" aria-hidden="true"></span>Live</span>' +
      '<h2 class="ls-stage-title">LOW SQUAD Live Broadcast</h2></div>' +
      '<span class="ls-stage-note">Streaming now</span></div>' +
      '<div class="ls-player-frame"></div>' +
      '</div></div>';
    var anchor = document.querySelector('main') || document.body;
    anchor.insertBefore(section, anchor.firstChild);
    stage.section = section;
    stage.titleEl = section.querySelector('.ls-stage-title');
    stage.frame = section.querySelector('.ls-player-frame');
    return stage;
  }
  function unloadStagePlayer() {
    if (!stage.frame) return;
    while (stage.frame.firstChild) {
      var child = stage.frame.firstChild;
      if (child.tagName === 'VIDEO') {
        try { child.pause(); child.removeAttribute('src'); child.load(); } catch (e) {}
      } else if (child.tagName === 'IFRAME') {
        child.removeAttribute('src');
      }
      stage.frame.removeChild(child);
    }
  }
  function applyLiveStatus(status) {
    window.LowSquadFeed.gate = status;
    if (document.getElementById('spotlight')) return; /* spotlight drives the homepage stage */
    var s = ensureStage();
    if (!s || !s.frame) return;
    var safeUrl = status.live ? sanitizeHttpUrl(status.streamUrl) : null;
    if (status.live && safeUrl) {
      var sameLoaded = stage.active && stage.streamUrl === safeUrl && s.frame.childElementCount > 0;
      if (s.titleEl) s.titleEl.textContent = status.title || 'LOW SQUAD Live Broadcast';
      if (!sameLoaded) {
        unloadStagePlayer();
        if (isDirectVideoUrl(safeUrl)) {
          var video = document.createElement('video');
          video.controls = true; video.playsInline = true;
          video.autoplay = true; video.muted = true; video.preload = 'auto';
          video.setAttribute('aria-label', status.title || 'LOW SQUAD Live Broadcast');
          video.src = safeUrl;
          s.frame.appendChild(video);
        } else {
          var iframe = document.createElement('iframe');
          iframe.src = normalizeStreamEmbedUrl(safeUrl);
          iframe.title = status.title || 'LOW SQUAD Live Broadcast';
          iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
          iframe.allowFullscreen = true;
          iframe.loading = 'eager';
          iframe.referrerPolicy = 'strict-origin-when-cross-origin';
          s.frame.appendChild(iframe);
        }
        stage.active = true;
        stage.streamUrl = safeUrl;
      }
      s.section.classList.add('is-live');
      s.section.setAttribute('aria-hidden', 'false');
    } else {
      if (stage.active || s.frame.childElementCount > 0) {
        s.section.classList.remove('is-live');
        s.section.setAttribute('aria-hidden', 'true');
        stage.active = false;
        stage.streamUrl = null;
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) { unloadStagePlayer(); }
        else { window.setTimeout(function () { if (!stage.active) unloadStagePlayer(); }, 360); }
      }
    }
  }

  /* ---------------- feed watcher: house feed-data.json, house card markup ---------------- */
  var FUNNEL = '<p class="feed-funnel">🏠 <a href="index.html">HOME BASE</a> · DBMG — the business side · <a href="https://linktr.ee/lowsquad">LINKTREE HUB</a></p>';
  function tagsLine(e) { return (e.hashtags || []).join(' '); }
  function bottomBar(e) {
    return '<div class="feed-bottombar"><p class="feed-cap">' + esc(e.title) + '</p>' +
      (e.sub ? '<p class="feed-sub">' + esc(e.sub) + '</p>' : '') +
      '<p class="feed-tags">' + esc(tagsLine(e)) + '</p>' + FUNNEL +
      '<p class="feed-shareline"><a class="feed-share" href="#' + esc(e.id) + '" data-card="' + esc(e.id) + '">🔗 SHARE THIS CARD</a></p></div>';
  }
  /* Mirrors feed-engine.js renderRiverCard so prepended cards are house cards. */
  function renderHouseCard(e) {
    var count = '<span class="feed-count">💚 NEW</span>';
    var inner = '';
    if (e.type === 'native' && e.src) {
      inner = '<div class="feed-framebox"><video src="' + esc(e.src) + '" autoplay muted loop playsinline preload="metadata"></video>' +
        '<button class="feed-mute" type="button">🔇 TAP FOR SOUND</button>' + count +
        '<div class="feed-scrollhint">⬆ SCROLL ⬇</div><div class="feed-overlay"><p class="feed-cap">' + esc(e.title) + '</p>' +
        (e.sub ? '<p class="feed-sub">' + esc(e.sub) + '</p>' : '') +
        '<p class="feed-tags">' + esc(tagsLine(e)) + '</p>' + FUNNEL +
        '<p class="feed-shareline"><a class="feed-share" href="#' + esc(e.id) + '" data-card="' + esc(e.id) + '">🔗 SHARE THIS CARD</a></p></div></div>';
      return '<section class="feed-card2 ls-autonew" id="' + esc(e.id) + '">' + inner + '</section>';
    }
    var body = '';
    if (e.type === 'player' && e.kind === 'tiktok' && e.tkId) {
      body = '<div class="embed-facade tk-facade" data-tk-cite="' + esc(e.tkCite || '') + '" data-tk-id="' + esc(e.tkId) + '" data-tk-label="' + esc(e.creator || '') + ' on TikTok" role="button" tabindex="0" aria-label="Load TikTok embed: ' + esc(e.creator || '') + ' on TikTok"><span class="facade-badge">' + esc(e.badge || '') + '</span><span class="facade-play" aria-hidden="true">▶</span><span class="facade-label">PLAYS IN VIEW — TIKTOK</span></div>';
    } else if (e.type === 'player' && e.embedSrc) {
      body = '<div class="embed-facade" data-embed-src="' + esc(e.embedSrc) + '" data-embed-title="' + esc(e.embedTitle || e.title) + '"' +
        (e.embedAllow ? ' data-embed-allow="' + esc(e.embedAllow) + '"' : '') +
        ' role="button" tabindex="0" aria-label="Load player: ' + esc(e.embedTitle || e.title) + '">' +
        (e.thumb ? '<img src="' + esc(e.thumb) + '" alt="" loading="lazy" decoding="async">' : '') +
        '<span class="facade-badge">' + esc(e.badge || '') + '</span><span class="facade-play" aria-hidden="true">▶</span><span class="facade-label">PLAYS IN VIEW</span></div>';
    } else {
      /* door + widget + any player without a direct embed: the house door card,
         which always lands somewhere real — the full feed owns the deep card. */
      var btns = (e.buttons || []).map(function (b) { return '<a class="btn" href="' + esc(b.href) + '">' + esc(b.label) + '</a>'; }).join(' ');
      if (!btns) btns = '<a class="btn" href="feed.html#' + esc(e.id) + '">OPEN IN THE FEED</a>';
      body = '<div class="feed-door"><p class="fd-big">' + esc(e.doorTitle || e.title) + '</p>' +
        (e.creator ? '<p class="fd-handle">' + esc(e.creator) + '</p>' : '') +
        '<p class="fd-desc">' + esc(e.doorDesc || e.sub || '') + '</p>' +
        (e.doorStatus ? '<p><span class="room-status">' + esc(e.doorStatus) + '</span></p>' : '') +
        '<p>' + btns + '</p></div>';
    }
    var wrapCls = 'feed-embedwrap' + (e.aspect ? ' ' + esc(e.aspect) : '');
    inner = '<div class="feed-framebox embedbox"><span class="feed-badge">' + esc(e.badge || '') + '</span>' + count +
      '<div class="' + wrapCls + '">' + body + '</div>' + bottomBar(e) + '</div>';
    return '<section class="feed-card2 ls-autonew" id="' + esc(e.id) + '">' + inner + '</section>';
  }

  var feedState = { knownIds: {}, baselineDone: false, shell: null, riverOnly: false };
  function findShell() {
    var river = document.getElementById('riverShell');
    if (river) { feedState.riverOnly = true; return river; }
    var feed = document.getElementById('feedShell');
    if (feed) { feedState.riverOnly = false; return feed; }
    return null;
  }
  function entryFitsShell(e) {
    if (!feedState.riverOnly) return true;
    return e.surface === 'river';
  }
  function mergeFeedPayload(payload) {
    var list = null;
    if (Array.isArray(payload)) list = payload;
    else if (payload && Array.isArray(payload.entries)) list = payload.entries;
    if (!list) return;
    var shell = feedState.shell;
    var fresh = [];
    for (var i = 0; i < list.length; i++) {
      var e = list[i];
      if (!e || e.id == null || String(e.id).trim() === '') continue;
      var id = String(e.id);
      if (feedState.knownIds[id]) continue;
      feedState.knownIds[id] = 1;
      if (feedState.baselineDone && shell && entryFitsShell(e) && !document.getElementById(id)) {
        fresh.push(e);
      }
    }
    if (!feedState.baselineDone) {
      /* First successful read is the baseline: everything in it is already
         on the page (baked or engine-rendered). Nothing is prepended. */
      feedState.baselineDone = true;
      return;
    }
    if (!fresh.length || !shell) return;
    /* feed-data.json is newest-first: prepend in reverse so the newest
       entry lands on top, in the file's own order. */
    var html = '';
    for (var j = 0; j < fresh.length; j++) html += renderHouseCard(fresh[j]);
    var holder = document.createElement('div');
    holder.innerHTML = html;
    var nodes = [];
    while (holder.firstChild) nodes.push(holder.removeChild(holder.firstChild));
    for (var k = nodes.length - 1; k >= 0; k--) {
      shell.insertBefore(nodes[k], shell.firstChild);
    }
  }

  /* ---------------- poll cycle (the module's 60-second heartbeat) ---------------- */
  var refreshing = false;
  function refreshAll() {
    if (refreshing) return;
    refreshing = true;
    var feedDone = fetchWithTimeout(CONFIG.feedUrl, false).then(function (payload) {
      try { mergeFeedPayload(payload); } catch (e) {}
    }, function () { /* fallback law: leave the page exactly as shipped */ });
    var gateDone = fetchWithTimeout(CONFIG.gateUrl, true).then(function (text) {
      try { applyLiveStatus(parseGate(text)); } catch (e) {}
    }, function () { /* unreadable gate = never live; stage untouched */ });
    Promise.all([feedDone, gateDone]).then(function () { refreshing = false; });
  }

  window.LowSquadFeed = { refresh: refreshAll, config: CONFIG, gate: null };

  function start() {
    feedState.shell = findShell();
    if (feedState.shell) {
      var baked = feedState.shell.querySelectorAll('section.feed-card2[id]');
      for (var i = 0; i < baked.length; i++) feedState.knownIds[baked[i].id] = 1;
    }
    refreshAll();
    window.setInterval(refreshAll, CONFIG.pollIntervalMs);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
