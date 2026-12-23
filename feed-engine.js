/* LOW SQUAD — THE AUTO-FEED ENGINE (built Dec 16, 2026, Torrion's 23:35 MST order:
   "make it to where auto feeds, just like every other platform — and everything else add on").
   ONE DATA SOURCE: feed-data.json (extracted from the registry-verified cards; FEED-SOURCES.md
   is the source record). Every surface drinks from it:
     - feed.html ......... ENDLESS RIVER: batch reveal on scroll + native auto-advance + self-refresh
     - .feedbox-shell .... THE FEED BOX minis on host pages (channels/everywhere/games/music/
                           recovery/components/start/search) — rebuilt from the data on load + cycle
     - feed-embed.html ... the partner embed view — rows rebuilt from the data on load + cycle
   FALLBACK LAW: if the fetch fails, the baked-in static cards stay exactly as shipped —
   no surface ever renders empty. LIVE-ON-ARRIVAL (Dec 17, 2026, Torrion's 00:11 MST
   order — "live feeds, as soon as you get on you just start scrolling"): the Arrival
   manager below swaps each poster's facade for the platform's REAL player as the card
   scrolls into view — muted autoplay where the platform documents it (YouTube, TikTok),
   pause on scroll-out via the players' official postMessage routes, unload back to the
   poster outside the live window (in-view + next card only). Facades survive ONLY for
   the playable games (interactive — a start tap by design; registry names every
   platform's arrival behavior + reason). Native clips: metadata preload, play only in
   view (the page's own observer), advance ONLY at a clip's natural end. */
(function(){
  if(window.__LSFeedEngine){ return; } window.__LSFeedEngine = 1;
  var DATA_URL = 'feed-data.json';
  var REFRESH_MS = 10 * 60 * 1000; /* matches feed-data.json refreshMinutes */
  var BATCH = 6;

  function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function fetchData(cb){
    var u = DATA_URL + '?v=' + Date.now();
    if(window.fetch){
      fetch(u, {cache:'no-store'}).then(function(r){ return r.json(); }).then(function(d){ cb(d); }).catch(function(){ cb(null); });
    } else { cb(null); }
  }
  function tagsLine(e){ return (e.hashtags || []).join(' '); }
  var FUNNEL = '<p class="feed-funnel">🏠 <a href="index.html">HOME BASE</a> · DBMG — the business side · <a href="https://linktr.ee/lowsquad">LINKTREE HUB</a></p>';

  /* ---------- river card rendering (mirrors the static feed.html card patterns) ---------- */
  function bottomBar(e, total, idx){
    return '<div class="feed-bottombar"><p class="feed-cap">' + esc(e.title) + '</p>' +
      (e.sub ? '<p class="feed-sub">' + esc(e.sub) + '</p>' : '') +
      '<p class="feed-tags">' + esc(tagsLine(e)) + '</p>' + FUNNEL +
      '<p class="feed-shareline"><a class="feed-share" href="#' + esc(e.id) + '" data-card="' + esc(e.id) + '">🔗 SHARE THIS CARD</a></p></div>';
  }
  function renderRiverCard(e, total, idx){
    var count = '<span class="feed-count">' + (idx != null ? (idx + 1) : 'NEW') + ' / ' + total + '</span>';
    var inner = '';
    if(e.type === 'native'){
      inner = '<div class="feed-framebox"><video src="' + esc(e.src) + '" autoplay muted playsinline preload="metadata"></video>' +
        '<button class="feed-mute" type="button">🔇 TAP FOR SOUND</button>' + count +
        '<div class="feed-scrollhint">⬆ SCROLL ⬇</div><div class="feed-overlay"><p class="feed-cap">' + esc(e.title) + '</p>' +
        (e.sub ? '<p class="feed-sub">' + esc(e.sub) + '</p>' : '') +
        '<p class="feed-tags">' + esc(tagsLine(e)) + '</p>' + FUNNEL +
        '<p class="feed-shareline"><a class="feed-share" href="#' + esc(e.id) + '" data-card="' + esc(e.id) + '">🔗 SHARE THIS CARD</a></p></div></div>';
      return '<section class="feed-card2" id="' + esc(e.id) + '">' + inner + '</section>';
    }
    var body = '';
    if(e.type === 'player' && e.kind === 'tiktok'){
      body = '<div class="embed-facade tk-facade" data-tk-cite="' + esc(e.tkCite) + '" data-tk-id="' + esc(e.tkId) + '" data-tk-label="' + esc(e.creator) + ' on TikTok" role="button" tabindex="0" aria-label="Load TikTok embed: ' + esc(e.creator) + ' on TikTok"><span class="facade-badge">' + esc(e.badge) + '</span><span class="facade-play" aria-hidden="true">▶</span><span class="facade-label">PLAYS IN VIEW — TIKTOK</span></div>';
    } else if(e.type === 'player'){
      body = '<div class="embed-facade" data-embed-src="' + esc(e.embedSrc) + '" data-embed-title="' + esc(e.embedTitle || e.title) + '"' +
        (e.embedAllow ? ' data-embed-allow="' + esc(e.embedAllow) + '"' : '') +
        ' role="button" tabindex="0" aria-label="Load player: ' + esc(e.embedTitle || e.title) + '">' +
        (e.thumb ? '<img src="' + esc(e.thumb) + '" alt="" loading="lazy" decoding="async">' : '') +
        '<span class="facade-badge">' + esc(e.badge) + '</span><span class="facade-play" aria-hidden="true">▶</span><span class="facade-label">PLAYS IN VIEW</span></div>';
    } else if(e.type === 'widget' && e.kind === 'pinterest'){
      body = '<a href="' + esc(e.profileUrl) + '" data-pin-do="embedUser" data-pin-board-width="400" data-pin-scale-height="320" data-pin-scale-width="80"></a>';
    } else { /* door */
      var btns = (e.buttons || []).map(function(b){ return '<a class="btn" href="' + esc(b.href) + '">' + esc(b.label) + '</a>'; }).join(' ');
      body = '<div class="feed-door"><p class="fd-big">' + esc(e.doorTitle || e.title) + '</p>' +
        (e.creator ? '<p class="fd-handle">' + esc(e.creator) + '</p>' : '') +
        '<p class="fd-desc">' + esc(e.doorDesc || e.sub || '') + '</p>' +
        (e.doorStatus ? '<p><span class="room-status">' + esc(e.doorStatus) + '</span></p>' : '') +
        (btns ? '<p>' + btns + '</p>' : '') + '</div>';
    }
    var wrapCls = 'feed-embedwrap' + (e.aspect ? ' ' + esc(e.aspect) : '');
    inner = '<div class="feed-framebox embedbox"><span class="feed-badge">' + esc(e.badge) + '</span>' + count +
      '<div class="' + wrapCls + '">' + body + '</div>' + bottomBar(e, total, idx) + '</div>';
    return '<section class="feed-card2" id="' + esc(e.id) + '">' + inner + '</section>';
  }

  /* ---------- LIVE-ON-ARRIVAL — the Arrival manager ----------
     Per-platform arrival behavior (full table + reasons: FEED-SOURCES.md):
       youtube / youtube-playlist — swap in on view-entry; in-view = muted autoplay
         (autoplay=1&mute=1&playsinline=1&rel=0&enablejsapi=1); next card = cued
         (loaded, paused); pause/play/mute via the IFrame API postMessage protocol;
         onStateChange info 0 (natural end) glides the river to the next card —
         EXCEPT the uploads-playlist card, which advances inside itself.
       tiktok — TikTok Embed Player (/player/v1/<id>, developers.tiktok.com/docs/en/
         embed-player): in-view = autoplay=1 (the player manages mute state under
         browser policy; force_muted is NEVER used, so sound stays one tap away);
         next card = cued (player loaded, no autoplay); play/pause/mute/unMute via
         the documented x-tiktok-player postMessage; onStateChange value 0 (ended)
         glides the river. Promotion cue->play sends the documented play message,
         with an autoplay-reload fallback if the player does not answer.
       kick — official live player loads on view-entry; in-view rewrites its own
         documented autoplay=false -> autoplay=true (muted=true already rides the
         URL); off-air it holds Kick's own channel slate — no LIVE is ever printed
         by us. No host pause route is documented, so scroll-out = unload.
       facebook — the plugins/video.php player loads on view-entry as-is; Meta
         documents no autoplay/mute parameter for the iframe plugin, so first
         playback is one tap inside Facebook's own chrome. Our poster does NOT
         survive — the real FB player replaces it on arrival.
       spotify — Spotify's embed documents no autoplay route at all; the real
         Spotify player loads on view-entry and playback starts from Spotify's
         own play control. Our poster does NOT survive.
       game — TAP-REQUIRED, the facade survives: Elevation City / Elevation Duty
         are interactive software, not clips — there is no playback to autoplay,
         a start tap is the design, and a multi-MB WebGL boot is never spent on a
         scroll-past. Once a visitor starts a game it is never auto-unloaded.
       generic — any future official iframe embed: loads on view-entry as-is. */
  var Arrival = (function(){
    var LOG = [];
    function log(s){ LOG.push(s); if(LOG.length > 500){ LOG.shift(); } }
    var YT_ORIGIN = 'https://www.youtube.com';
    var TK_ORIGIN = 'https://www.tiktok.com';
    var recs = [];
    var recByCard = new Map();   /* river: section element -> rec */
    var recByYtId = {};          /* youtube iframe id -> rec */
    var river = null;            /* {shell, glide, io, ratioMap, current} */
    var surfIO = null;
    var surfRatios = new Map();  /* surface: mini/wrap element -> ratio */

    function classify(f){
      if(!f){ return null; }
      if(f.hasAttribute('data-tk-id')){ return 'tiktok'; }
      if(f.hasAttribute('data-tk-creator')){ return null; } /* profile embeds keep the legacy route */
      var src = f.getAttribute('data-embed-src') || '';
      if(/youtube\.com\/embed/.test(src)){ return (/videoseries/.test(src) || /[?&]list=/.test(src)) ? 'youtube-playlist' : 'youtube'; }
      if(/player\.kick\.com/.test(src)){ return 'kick'; }
      if(/facebook\.com\/plugins/.test(src)){ return 'facebook'; }
      if(/open\.spotify\.com\/embed/.test(src)){ return 'spotify'; }
      if(/^play\//.test(src)){ return 'game'; }
      if(src){ return 'generic'; }
      return null;
    }

    function buildIframe(rec, mode){
      var f = rec.facade, p = rec.platform;
      var ifr = document.createElement('iframe');
      ifr.className = 'ls-player';
      ifr.title = f.getAttribute('data-embed-title') || f.getAttribute('data-tk-label') || 'LOW SQUAD player';
      var al = f.getAttribute('data-embed-allow');
      if(p === 'tiktok'){
        var q = '?rel=0&description=1&music_info=1';
        if(mode !== 'cue'){ q += '&autoplay=1'; }
        ifr.src = 'https://www.tiktok.com/player/v1/' + f.getAttribute('data-tk-id') + q;
        ifr.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share');
        ifr.setAttribute('allowfullscreen', '');
        ifr.style.cssText = (rec.scope === 'river')
          ? 'width:100%;height:100%;min-height:560px;border:0;'
          : 'width:100%;height:100%;min-height:150px;border:0;';
      } else {
        var src = f.getAttribute('data-embed-src');
        if(p === 'youtube' || p === 'youtube-playlist'){
          var params = 'playsinline=1&rel=0&enablejsapi=1';
          if(mode === 'play'){ params += '&autoplay=1&mute=1'; }
          if(mode === 'click'){ params += '&autoplay=1'; }
          ifr.src = src.split('?')[0] + '?' + params;
          ifr.id = 'lsyt-' + String(rec.cardId || 'x').replace(/[^a-zA-Z0-9-]/g, '');
          if(al && al.indexOf('autoplay') < 0){ al += '; autoplay'; }
        } else if(p === 'kick'){
          ifr.src = (mode === 'play') ? src.replace('autoplay=false', 'autoplay=true') : src;
        } else {
          ifr.src = src;
        }
        if(al){ ifr.setAttribute('allow', al); }
        var w = f.getAttribute('data-embed-w'), h = f.getAttribute('data-embed-h');
        if(w){ ifr.setAttribute('width', w); } if(h){ ifr.setAttribute('height', h); }
        ifr.setAttribute('allowfullscreen', '');
      }
      return ifr;
    }

    function ytSend(rec, func, args){
      if(!rec.iframe || !rec.iframe.contentWindow){ return; }
      try{ rec.iframe.contentWindow.postMessage(JSON.stringify({event:'command', func:func, args:args || []}), YT_ORIGIN); }catch(e){}
      log('yt-cmd:' + func + ':' + rec.cardId);
    }
    function ytListen(rec){
      if(!rec.iframe || !rec.iframe.contentWindow){ return; }
      try{ rec.iframe.contentWindow.postMessage(JSON.stringify({event:'listening', id:rec.iframe.id}), YT_ORIGIN); }catch(e){}
    }
    function tkSend(rec, type, value){
      if(!rec.iframe || !rec.iframe.contentWindow){ return; }
      var msg = {type:type, 'x-tiktok-player':true};
      if(value !== undefined){ msg.value = value; }
      try{ rec.iframe.contentWindow.postMessage(msg, TK_ORIGIN); }catch(e){}
      log('tk-cmd:' + type + ':' + rec.cardId);
    }
    function tkPlayWithFallback(rec){
      tkSend(rec, 'play');
      clearTimeout(rec.tkTimer);
      rec.tkTimer = setTimeout(function(){
        if(rec.state === 'on' && rec.mode === 'play' && rec.lastState !== 1 && rec.iframe){
          rec.iframe.src = 'https://www.tiktok.com/player/v1/' + rec.facade.getAttribute('data-tk-id') + '?rel=0&description=1&music_info=1&autoplay=1';
          log('tk-autoplay-reload:' + rec.cardId);
        }
      }, 1100);
    }

    function addChip(rec){
      if(rec.scope !== 'river'){ return; }
      if(rec.platform !== 'youtube' && rec.platform !== 'youtube-playlist' && rec.platform !== 'tiktok'){ return; }
      var box = rec.card ? rec.card.querySelector('.feed-framebox') : null;
      if(!box || box.querySelector('.ls-snd')){ return; }
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'feed-mute ls-snd';
      b.textContent = '🔇 TAP FOR SOUND';
      b.addEventListener('click', function(ev){
        ev.stopPropagation();
        rec.sound = !rec.sound;
        if(rec.platform === 'tiktok'){ tkSend(rec, rec.sound ? 'unMute' : 'mute'); }
        else if(rec.sound){ ytSend(rec, 'unMute'); ytSend(rec, 'setVolume', [100]); }
        else { ytSend(rec, 'mute'); }
        b.textContent = rec.sound ? '🔊 SOUND ON — TAP TO MUTE' : '🔇 TAP FOR SOUND';
        log('sound:' + rec.cardId + ':' + (rec.sound ? 'on' : 'off'));
      });
      box.appendChild(b);
      rec.chip = b;
    }
    function removeChip(rec){
      if(rec.chip && rec.chip.parentNode){ rec.chip.parentNode.removeChild(rec.chip); }
      rec.chip = null;
    }

    function activate(rec, mode){
      if(rec.state === 'on'){
        if(mode === 'click'){
          if(rec.platform === 'youtube' || rec.platform === 'youtube-playlist'){ rec.sound = true; ytSend(rec, 'unMute'); ytSend(rec, 'setVolume', [100]); }
          setMode(rec, 'play');
        } else { setMode(rec, mode); }
        return;
      }
      if(!rec.facade.isConnected){ return; }
      var ifr = buildIframe(rec, mode);
      rec.iframe = ifr;
      rec.mode = (mode === 'click') ? 'play' : mode;
      if(mode === 'click' && (rec.platform === 'youtube' || rec.platform === 'youtube-playlist')){ rec.sound = true; }
      rec.state = 'on';
      rec.facade.replaceWith(ifr);
      if(ifr.id){ recByYtId[ifr.id] = rec; }
      log('activate:' + rec.cardId + ':' + rec.platform + ':' + mode);
      if(rec.platform === 'youtube' || rec.platform === 'youtube-playlist'){
        ifr.addEventListener('load', function(){ ytListen(rec); setTimeout(function(){ ytListen(rec); }, 900); });
        /* the handshake must land even if the load event raced past the listener:
           scheduled retries while this exact iframe stays live (a player ignores
           a duplicate 'listening' — it simply re-announces its state) */
        [1200, 2600].forEach(function(ms){
          setTimeout(function(){ if(rec.state === 'on' && rec.iframe === ifr){ ytListen(rec); } }, ms);
        });
      }
      addChip(rec);
    }

    function setMode(rec, mode){
      if(rec.state !== 'on' || rec.mode === mode){ return; }
      var from = rec.mode;
      rec.mode = mode;
      log('mode:' + rec.cardId + ':' + from + '->' + mode);
      if(rec.platform === 'youtube' || rec.platform === 'youtube-playlist'){
        if(mode === 'play'){
          if(rec.iframe && rec.iframe.src.indexOf('autoplay=1') < 0){
            /* promoted from cued: rebuild with the documented muted-autoplay
               parameter set so the in-view build is identical to a fresh
               arrival build — the play command below rides as backup */
            rec.iframe.src = rec.facade.getAttribute('data-embed-src').split('?')[0] +
              '?playsinline=1&rel=0&enablejsapi=1&autoplay=1&mute=1';
            log('yt-autoplay-rebuild:' + rec.cardId);
          }
          if(!rec.sound){ ytSend(rec, 'mute'); }
          ytSend(rec, 'playVideo');
        }
        else { ytSend(rec, 'pauseVideo'); }
      } else if(rec.platform === 'tiktok'){
        if(mode === 'play'){ tkPlayWithFallback(rec); } else { tkSend(rec, 'pause'); }
      } else if(rec.platform === 'kick'){
        if(mode === 'play' && rec.iframe && rec.iframe.src.indexOf('autoplay=false') > -1){
          rec.iframe.src = rec.iframe.src.replace('autoplay=false', 'autoplay=true');
        }
      }
      /* facebook / spotify / generic: no documented host control route — bookkeeping only */
    }

    function deactivate(rec, reason){
      if(rec.state !== 'on'){ return; }
      if(rec.platform === 'youtube' || rec.platform === 'youtube-playlist'){ ytSend(rec, 'pauseVideo'); }
      if(rec.platform === 'tiktok'){ tkSend(rec, 'pause'); }
      clearTimeout(rec.tkTimer);
      removeChip(rec);
      if(rec.iframe){
        if(rec.iframe.id && recByYtId[rec.iframe.id] === rec){ delete recByYtId[rec.iframe.id]; }
        if(rec.iframe.isConnected){ rec.iframe.replaceWith(rec.facade); }
      }
      rec.iframe = null; rec.mode = null; rec.state = 'off'; rec.lastState = null;
      log('unload:' + rec.cardId + ':' + (reason || 'window'));
    }

    function onEnded(rec){
      log('ended:' + rec.cardId);
      if(rec.platform === 'youtube-playlist'){ return; } /* the playlist advances inside itself */
      if(rec.scope === 'river' && river && river.current === rec.card && river.glide){ river.glide(rec.card); }
    }

    window.addEventListener('message', function(ev){
      if(!ev.origin){ return; }
      if(ev.origin === YT_ORIGIN){
        var d = ev.data;
        if(typeof d === 'string'){ try{ d = JSON.parse(d); }catch(e){ return; } }
        if(!d || d.event !== 'onStateChange'){ return; }
        var rec = recByYtId[d.id];
        if(!rec){ return; }
        rec.lastState = d.info;
        log('yt-state:' + rec.cardId + ':' + d.info);
        if(d.info === 0){ onEnded(rec); }
      } else if(ev.origin === TK_ORIGIN){
        var m = ev.data;
        if(!m || m['x-tiktok-player'] !== true){ return; }
        var trec = null;
        for(var i = 0; i < recs.length; i++){
          if(recs[i].platform === 'tiktok' && recs[i].iframe && recs[i].iframe.contentWindow && ev.source === recs[i].iframe.contentWindow){ trec = recs[i]; break; }
        }
        if(!trec && river && river.current){ trec = recByCard.get(river.current); if(trec && trec.platform !== 'tiktok'){ trec = null; } }
        if(!trec){ return; }
        if(m.type === 'onStateChange'){
          trec.lastState = m.value;
          log('tk-state:' + trec.cardId + ':' + m.value);
          if(m.value === 1 && trec.tkTimer){ clearTimeout(trec.tkTimer); trec.tkTimer = 0; }
          if(m.value === 0){ onEnded(trec); }
        }
      }
    });

    /* click / keyboard activation inside managed scopes only — unmanaged facades
       (other pages' own cards) keep their page scripts; first replacement wins and
       every activation is guarded on the facade still being connected. */
    function managedRec(f){
      var rec = f.__lsRec || null;
      if(rec){ return rec; }
      var sec = f.closest ? f.closest('section.feed-card2') : null;
      if(sec && recByCard.has(sec)){ return recByCard.get(sec); }
      return null;
    }
    document.addEventListener('click', function(ev){
      var f = ev.target.closest ? ev.target.closest('.embed-facade') : null;
      if(!f){ return; }
      var rec = managedRec(f);
      if(rec){ activate(rec, 'click'); }
    });
    document.addEventListener('keydown', function(ev){
      if(ev.key !== 'Enter' && ev.key !== ' '){ return; }
      var f = ev.target.closest ? ev.target.closest('.embed-facade') : null;
      if(!f){ return; }
      var rec = managedRec(f);
      if(rec){ ev.preventDefault(); activate(rec, 'click'); }
    });

    /* ----- river scope: in-view plays, next is cued, everything else unloads ----- */
    function registerCard(sec){
      if(recByCard.has(sec)){ return recByCard.get(sec); }
      var f = sec.querySelector('.embed-facade');
      if(!f){ return null; }
      var p = classify(f);
      if(!p){ return null; }
      var rec = {facade:f, platform:p, card:sec, cardId:sec.id || 'river', scope:'river',
        state:'off', iframe:null, mode:null, sound:false, chip:null, lastState:null, tkTimer:0};
      f.__lsRec = rec;
      recs.push(rec);
      recByCard.set(sec, rec);
      return rec;
    }
    function scheduleRecompute(){
      if(!river || river.raf){ return; }
      river.raf = requestAnimationFrame(function(){ river.raf = 0; recomputeRiver(); });
    }
    function recomputeRiver(){
      if(!river){ return; }
      var secs = Array.prototype.slice.call(river.shell.querySelectorAll('section.feed-card2'));
      var cur = null, curR = 0;
      secs.forEach(function(sec){
        var r = river.ratioMap.get(sec) || 0;
        if(r > curR){ curR = r; cur = sec; }
      });
      if(curR < 0.35){ cur = river.current; } /* between snaps: hold the last current */
      var want = new Map();
      if(cur){
        var crec = recByCard.get(cur);
        if(crec && crec.platform !== 'game'){ want.set(crec, 'play'); }
        for(var i = secs.indexOf(cur) + 1; i < secs.length; i++){
          var nrec = recByCard.get(secs[i]);
          if(nrec){ if(nrec.platform !== 'game'){ want.set(nrec, 'cue'); } break; }
        }
      }
      recs.forEach(function(rec){
        if(rec.scope !== 'river' || rec.platform === 'game'){ return; }
        if(rec.card && !rec.card.isConnected){
          if(rec.state === 'on'){ rec.iframe = null; rec.state = 'off'; rec.mode = null; }
          return;
        }
        if(want.has(rec)){
          if(rec.state === 'on'){ setMode(rec, want.get(rec)); } else { activate(rec, want.get(rec)); }
        } else if(rec.state === 'on'){ deactivate(rec, 'window'); }
      });
      river.current = cur;
    }
    function watchRiver(shell, glide){
      river = {shell:shell, glide:glide, ratioMap:new Map(), current:null, raf:0, io:null};
      shell.querySelectorAll('section.feed-card2').forEach(registerCard);
      if('IntersectionObserver' in window){
        river.io = new IntersectionObserver(function(entries){
          entries.forEach(function(en){ river.ratioMap.set(en.target, en.intersectionRatio); });
          scheduleRecompute();
        }, {root:shell, threshold:[0, 0.3, 0.55, 0.8, 1]});
        shell.querySelectorAll('section.feed-card2').forEach(function(sec){ river.io.observe(sec); });
      }
    }
    function notifyCard(sec){
      if(!river || !sec){ return; }
      var rec = registerCard(sec);
      if(river.io){ river.io.observe(sec); }
      scheduleRecompute();
      return rec;
    }

    /* ----- surface scope: feed-box minis + the partner embed view ----- */
    function watchSurface(rootEl){
      if(!rootEl || !('IntersectionObserver' in window)){ return; }
      if(!surfIO){
        surfIO = new IntersectionObserver(function(entries){
          entries.forEach(function(en){ surfRatios.set(en.target, en.intersectionRatio); });
          recomputeSurfaces();
        }, {threshold:[0, 0.15, 0.5, 1]});
      }
      rootEl.querySelectorAll('.embed-facade').forEach(function(f){
        if(f.__lsRec){ return; }
        var p = classify(f);
        if(!p){ return; }
        var host = f.closest('.feedbox-mini') || f.closest('.fx-player') || f.parentElement;
        var rec = {facade:f, platform:p, card:host,
          cardId:(f.getAttribute('data-tk-id') ? 'tk-' + f.getAttribute('data-tk-id') : (f.getAttribute('data-embed-title') || 'surface')),
          scope:'surface', state:'off', iframe:null, mode:null, sound:false, chip:null, lastState:null, tkTimer:0};
        f.__lsRec = rec;
        recs.push(rec);
        surfIO.observe(host);
      });
    }
    function recomputeSurfaces(){
      var byBox = new Map();
      recs.forEach(function(rec){
        if(rec.scope !== 'surface'){ return; }
        var box = rec.card && rec.card.closest ? (rec.card.closest('.feedbox-shell') || rec.card.closest('.fx')) : null;
        var key = box || rec.card;
        if(!byBox.has(key)){ byBox.set(key, []); }
        byBox.get(key).push(rec);
      });
      byBox.forEach(function(list){
        var active = 0;
        list.forEach(function(rec){
          var r = surfRatios.get(rec.card) || 0;
          if(r >= 0.5 && rec.platform !== 'game' && active < 2){
            if(rec.state === 'on'){ setMode(rec, 'play'); } else { activate(rec, 'play'); }
            if(rec.state === 'on'){ active++; }
          } else if(rec.state === 'on'){
            deactivate(rec, 'surface-window');
          } else if(!rec.facade.isConnected && r < 0.15 && rec.card){
            /* a page script tap-activated this mini while it was off-screen —
               restore our poster once it leaves view (the window rule holds) */
            var ifr = rec.card.querySelector('iframe');
            if(ifr){ ifr.replaceWith(rec.facade); log('restore-foreign:' + rec.cardId); }
          }
        });
      });
    }

    return {
      log: LOG,
      watchRiver: watchRiver,
      watchSurface: watchSurface,
      notifyCard: notifyCard,
      activate: activate,
      state: function(){
        return recs.map(function(r){ return {card:r.cardId, platform:r.platform, scope:r.scope, state:r.state, mode:r.mode, lastState:r.lastState}; });
      }
    };
  })();
  window.__LSArrival = Arrival;

  /* ---------- THE ENDLESS RIVER (feed.html) ---------- */
  var riverAPI = null;
  function initRiver(shell){
    var style = document.createElement('style');
    style.textContent = '.ls-batch-hide{display:none!important}';
    document.head.appendChild(style);
    var cards = Array.prototype.slice.call(shell.querySelectorAll(':scope > section.feed-card2'));
    var shown = 0;
    cards.forEach(function(c){ c.classList.add('ls-batch-hide'); });
    var sentinel = document.createElement('div');
    sentinel.id = 'lsFeedSentinel';
    sentinel.style.cssText = 'height:2px';
    shell.appendChild(sentinel); /* inside the scroll container — it must travel with the river */
    function revealNext(){
      var n = 0;
      while(shown < cards.length && n < BATCH){ cards[shown].classList.remove('ls-batch-hide'); shown++; n++; }
      if(shown >= cards.length){ sentinel.style.display = 'none'; }
      return shown;
    }
    if('IntersectionObserver' in window){
      var so = new IntersectionObserver(function(en){
        if(en[0].isIntersecting){ revealNext(); }
      }, {root: shell, rootMargin: '600px 0px'});
      so.observe(sentinel);
    }
    revealNext();

    /* auto-advance: a clip plays through IN FULL; only at its natural end does
       the river glide to the next card (let-it-play-through law) — one glide,
       shared by native clips and by the platform players' ended events. */
    function glideNext(card){
      var next = card ? card.nextElementSibling : null;
      while(next && next.tagName !== 'SECTION'){ next = next.nextElementSibling; }
      if(next){
        if(next.classList.contains('ls-batch-hide')){ revealNext(); }
        next.scrollIntoView({behavior:'smooth', block:'start'});
      }
    }
    function wireVideo(v){
      v.removeAttribute('loop');
      v.addEventListener('ended', function(){
        glideNext(v.closest ? v.closest('section.feed-card2') : null);
      });
    }
    shell.querySelectorAll('video').forEach(wireVideo);

    /* LIVE-ON-ARRIVAL: platform players wake as their card scrolls into view */
    Arrival.watchRiver(shell, glideNext);

    /* mute toggle for engine-added cards (the page script binds the static ones) */
    shell.addEventListener('click', function(ev){
      var b = ev.target.closest ? ev.target.closest('.feed-mute') : null;
      if(!b || b.__lsBound || b.classList.contains('ls-snd')){ return; }
      var box = b.closest('.feed-framebox'); var v = box ? box.querySelector('video') : null;
      if(v){ v.muted = !v.muted; b.textContent = v.muted ? '🔇 TAP FOR SOUND' : '🔊 SOUND ON — TAP TO MUTE'; }
    });

    function ingest(data){
      if(!data || !data.entries){ return {added:0, swapped:0}; }
      var added = 0, swapped = 0;
      var byId = {};
      data.entries.forEach(function(e){ byId[e.id] = e; });
      /* dead-source swap: a card marked dead is replaced by its registry backup */
      data.entries.forEach(function(e){
        if(e.status === 'dead' && e.backupId){
          var old = document.getElementById(e.id);
          var bak = byId[e.backupId];
          if(old && bak && !document.getElementById(bak.id)){
            var tmp = document.createElement('div');
            tmp.innerHTML = renderRiverCard(bak, data.entries.length, null);
            var el = tmp.firstElementChild;
            var wasHidden = old.classList.contains('ls-batch-hide');
            old.replaceWith(el);
            var ix = cards.indexOf(old); if(ix > -1){ cards[ix] = el; }
            if(wasHidden){ el.classList.add('ls-batch-hide'); }
            el.querySelectorAll('video').forEach(wireVideo);
            Arrival.notifyCard(el);
            swapped++;
          }
        }
      });
      /* new verified entries prepend quietly — newest first, nothing dropped */
      var fresh = data.entries.filter(function(e){
        return e.surface === 'river' && e.status !== 'dead' && !document.getElementById(e.id);
      });
      fresh.slice().reverse().forEach(function(e){
        var tmp = document.createElement('div');
        tmp.innerHTML = renderRiverCard(e, data.entries.length, null);
        var el = tmp.firstElementChild;
        shell.insertBefore(el, shell.firstElementChild);
        el.querySelectorAll('video').forEach(wireVideo);
        Arrival.notifyCard(el);
        cards.unshift(el); shown++;
        added++;
      });
      return {added:added, swapped:swapped};
    }
    function refresh(){ fetchData(ingest); }
    setInterval(refresh, REFRESH_MS);
    refresh(); /* catch anything the crew published after this page was built */
    riverAPI = {revealNext:revealNext, ingest:ingest, refresh:refresh, renderRiverCard:renderRiverCard,
      shownCount:function(){ return shown; }, totalCount:function(){ return cards.length; }};
    window.LSFeed = riverAPI;
  }

  /* ---------- THE FEED BOX (host-page minis) ---------- */
  function miniHTML(e){
    if(e.type === 'native'){
      return '<div class="feedbox-mini"><video src="' + esc(e.src) + '" autoplay muted loop playsinline preload="metadata"></video><span class="fb-badge">' + esc(e.badge) + '</span><span class="fb-cap">' + esc(e.title) + '</span><span class="fb-sub">' + esc(e.sub || '') + '</span><span class="fb-go">PLAYING HERE — FULL CLIP IN THE FEED</span></div>';
    }
    if(e.type === 'player' && e.kind === 'tiktok'){
      return '<div class="feedbox-mini"><span class="fb-badge">' + esc(e.badge) + '</span><div class="embed-facade tk-facade" data-tk-cite="' + esc(e.tkCite) + '" data-tk-id="' + esc(e.tkId) + '" data-tk-label="' + esc(e.creator) + ' on TikTok" role="button" tabindex="0" aria-label="TikTok player: ' + esc(e.creator) + ' on TikTok"><span class="facade-badge">' + esc(e.badge) + '</span><span class="facade-play" aria-hidden="true">▶</span><span class="facade-label">PLAYS IN VIEW — TIKTOK</span></div><span class="fb-go">PLAYS RIGHT HERE</span></div>';
    }
    if(e.type === 'player' && e.kind === 'iframe'){
      return '<div class="feedbox-mini"><span class="fb-badge">' + esc(e.badge) + '</span><div class="embed-facade" data-embed-src="' + esc(e.embedSrc) + '" data-embed-title="' + esc(e.embedTitle || e.title) + '"' + (e.embedAllow ? ' data-embed-allow="' + esc(e.embedAllow) + '"' : '') + ' role="button" tabindex="0" aria-label="Load player: ' + esc(e.embedTitle || e.title) + '">' + (e.thumb ? '<img src="' + esc(e.thumb) + '" alt="" loading="lazy" decoding="async">' : '') + '<span class="facade-badge">' + esc(e.badge) + '</span><span class="facade-play" aria-hidden="true">▶</span><span class="facade-label">PLAYS IN VIEW</span></div><span class="fb-go">PLAYS RIGHT HERE</span></div>';
    }
    return '<a class="feedbox-mini" href="feed.html#' + esc(e.id) + '"><span class="fb-badge">' + esc(e.badge) + '</span><span class="fb-cap">' + esc(e.title) + '</span><span class="fb-sub">' + esc(e.sub || '') + '</span><span class="fb-go">WATCH IN THE FEED →</span></a>';
  }
  function paintBoxes(data){
    if(!data || !data.entries){ return; }
    var river = data.entries.filter(function(e){ return e.surface === 'river' && e.status !== 'dead'; }).slice(0, 4);
    if(!river.length){ return; }
    var html = river.map(miniHTML).join('') +
      '<a class="feedbox-mini fb-door" href="feed.html"><span class="fb-cap">📱 OPEN THE FULL FEED</span><span class="fb-sub">Every platform, one scroll — TikTok, YouTube, Spotify, the live rooms and the whole river.</span><span class="fb-go">ENTER THE FEED →</span></a>';
    document.querySelectorAll('.feedbox-shell[data-feedbox]').forEach(function(sh){ sh.innerHTML = html; Arrival.watchSurface(sh); });
  }

  /* ---------- THE PARTNER EMBED VIEW (feed-embed.html) ---------- */
  function paintEmbed(data){
    var fx = document.querySelector('.fx[data-fx-feed]');
    if(!fx || !data || !data.entries){ return; }
    var river = data.entries.filter(function(e){ return e.surface === 'river' && e.status !== 'dead'; }).slice(0, 5);
    if(!river.length){ return; }
    fx.querySelectorAll('.fx-row, .fx-vid, .fx-player').forEach(function(n){ n.remove(); });
    var foot = fx.querySelector('.fx-foot');
    river.forEach(function(e){
      var wrap = document.createElement('div');
      if(e.type === 'native'){
        wrap.innerHTML = '<div class="fx-vid"><video src="' + esc(e.src) + '" autoplay muted loop playsinline preload="metadata"></video><div class="fx-capline">' + esc(e.title) + ' — FROM THE HOUSE LIBRARY</div></div>';
      } else if(e.type === 'player' && e.kind === 'tiktok'){
        wrap.innerHTML = '<div class="fx-player"><div class="embed-facade tk-facade" data-tk-cite="' + esc(e.tkCite) + '" data-tk-id="' + esc(e.tkId) + '" data-tk-label="' + esc(e.creator) + ' on TikTok" role="button" tabindex="0" aria-label="TikTok player: ' + esc(e.creator) + ' on TikTok" style="aspect-ratio:9/16;max-height:420px"><span class="facade-badge">' + esc(e.badge) + '</span><span class="facade-play" aria-hidden="true">▶</span><span class="facade-label">PLAYS IN VIEW — ' + esc(e.title) + '</span></div></div>';
      } else if(e.type === 'player' && e.kind === 'iframe'){
        wrap.innerHTML = '<div class="fx-player"><div class="embed-facade" data-embed-src="' + esc(e.embedSrc) + '" data-embed-title="' + esc(e.embedTitle || e.title) + '"' + (e.embedAllow ? ' data-embed-allow="' + esc(e.embedAllow) + '"' : '') + ' role="button" tabindex="0" aria-label="Load player: ' + esc(e.embedTitle || e.title) + '" style="aspect-ratio:16/9">' + (e.thumb ? '<img src="' + esc(e.thumb) + '" alt="" loading="lazy" decoding="async">' : '') + '<span class="facade-badge">' + esc(e.badge) + '</span><span class="facade-play" aria-hidden="true">▶</span><span class="facade-label">PLAYS IN VIEW — ' + esc(e.title) + '</span></div></div>';
      } else {
        var href = (e.type === 'door' && e.buttons && e.buttons.length) ? e.buttons[0].href : ('feed.html#' + e.id);
        var abs = /^https?:\/\//.test(href) ? href : href;
        wrap.innerHTML = '<a class="fx-row" href="' + esc(abs) + '" target="_blank" rel="noopener"><span class="fb-badge">' + esc(e.badge.split('—')[0].trim()) + '</span><span><span class="fx-cap">' + esc(e.title) + '</span><br><span class="fx-sub">' + esc(e.sub || '') + '</span></span><span class="fx-go">WATCH →</span></a>';
      }
      fx.insertBefore(wrap.firstElementChild, foot);
    });
    var door = document.createElement('a');
    door.className = 'fx-row'; door.href = 'feed.html'; door.target = '_blank'; door.rel = 'noopener';
    door.style.cssText = 'background:#9AFF2B;color:#000';
    door.innerHTML = '<span><span class="fx-cap">📱 OPEN THE FULL FEED</span><br><span class="fx-sub" style="color:#111">Every platform, one scroll — the river never stops.</span></span><span class="fx-go" style="color:#000">ENTER →</span>';
    fx.insertBefore(door, foot);
    Arrival.watchSurface(fx);
  }

  /* ---------- boot ---------- */
  var shell = document.getElementById('feedShell');
  if(shell){ initRiver(shell); }
  var hasBox = document.querySelector('.feedbox-shell[data-feedbox]');
  var hasFx = document.querySelector('.fx[data-fx-feed]');
  if(hasBox || hasFx){
    var paint = function(){ fetchData(function(d){ paintBoxes(d); paintEmbed(d); }); };
    paint();
    setInterval(paint, REFRESH_MS);
  }
  if(!window.LSFeed){ window.LSFeed = {renderRiverCard:renderRiverCard}; }
})();

/* RIVER PULSE (#201, built Dec 17, 2026) — freshness strip fed by feed-data.json:
   last-pull time (the data file's generated date) + a NEW marker on cards that
   arrived since the visitor's last visit. The visitor's own device remembers
   (localStorage lowsquad-river-pulse-v1: seen entry ids + last visit time) —
   no account, nothing uploaded. First visit sets the baseline and marks
   nothing NEW, so the count is always true. */
(function(){
  var KEY='lowsquad-river-pulse-v1';
  function load(){ try{ return JSON.parse(localStorage.getItem(KEY)||'null'); }catch(e){ return null; } }
  function save(v){ try{ localStorage.setItem(KEY, JSON.stringify(v)); }catch(e){} }
  function mark(newIds){
    newIds.forEach(function(id){
      var el=document.getElementById(id);
      if(el && !el.querySelector('.pulse-new')){
        var b=document.createElement('span'); b.className='pulse-new'; b.textContent='💚 NEW SINCE YOUR LAST VISIT';
        el.insertBefore(b, el.firstChild);
      }
    });
  }
  function run(){
    if(!window.fetch) return;
    fetch('feed-data.json?v='+Date.now(),{cache:'no-store'}).then(function(r){return r.json();}).then(function(d){
      var entries=(d.entries||[]).filter(function(e){return e.surface==='river' && e.status!=='dead';});
      var prev=load();
      var first=!prev || !prev.seen;
      var seen= first? {} : (prev.seen||{});
      var newIds= first? [] : entries.filter(function(e){return !seen[e.id];}).map(function(e){return e.id;});
      var line=document.getElementById('river-pulse-line');
      if(line){
        line.textContent= first
          ? 'RIVER PULSE — Last pull: '+(d.generated||'today')+' · '+entries.length+' cards in the river · First visit on this device — your pulse baseline is set; cards that land from here on get marked NEW.'
          : 'RIVER PULSE — Last pull: '+(d.generated||'today')+' · '+entries.length+' cards in the river · '+newIds.length+' NEW since your last visit'+(prev.lastVisit? ' ('+prev.lastVisit+')':'')+'.';
      }
      mark(newIds);
      var now={}; entries.forEach(function(e){ now[e.id]=1; });
      save({seen:now, lastVisit:new Date().toISOString().slice(0,10)});
      /* engine renders more cards as you scroll — re-mark briefly */
      var n=0, iv=setInterval(function(){ mark(newIds); if(++n>10) clearInterval(iv); },1500);
    }).catch(function(){});
  }
  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded',run); } else { run(); }
})();
