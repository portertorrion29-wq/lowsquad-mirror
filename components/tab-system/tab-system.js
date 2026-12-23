/* ===== TAB SYSTEM (components/tab-system) =====
   Browser-style tabs: many open at once, each holding its own state
   (a search, a house page in a lazy frame, or an honest door card).
   State persists in sessionStorage — the visitor's own browser session only.
   HONESTY RULE: third-party pages that block framing never get a frame —
   they get a door tab ("opens in a full window") with a button. */
(function(){
  var strip = document.getElementById('lstabStrip');
  var panes = document.getElementById('lstabPanes');
  if(!strip || !panes) return;
  var KEY = 'lowsquad-search-tabs-v1';
  var INDEX = window.LS_INDEX || [];
  var seq = 0, tabs = [], activeId = null;

  function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function byId(id){ for(var i=0;i<tabs.length;i++) if(tabs[i].id===id) return tabs[i]; return null; }
  function save(){ try{ sessionStorage.setItem(KEY, JSON.stringify({tabs:tabs, activeId:activeId})); }catch(e){} }
  function load(){ try{ var raw = sessionStorage.getItem(KEY); if(!raw) return false; var d = JSON.parse(raw); if(!d.tabs || !d.tabs.length) return false; tabs = d.tabs; activeId = d.activeId; for(var i=0;i<tabs.length;i++) if(tabs[i].id>seq) seq = tabs[i].id; return true; }catch(e){ return false; } }
  function paneEl(id){ return panes.querySelector('[data-pane="' + id + '"]'); }

  function renderStrip(){
    strip.innerHTML = '';
    tabs.forEach(function(t){
      var chip = document.createElement('div');
      chip.className = 'lstab-chip' + (t.id === activeId ? ' on' : '');
      chip.innerHTML = '<span class="lstab-mark">L</span><span class="lstab-title"></span><button type="button" class="lstab-close" aria-label="Close tab">&times;</button>';
      chip.querySelector('.lstab-title').textContent = t.title;
      chip.addEventListener('click', function(){ activate(t.id); });
      chip.querySelector('.lstab-close').addEventListener('click', function(ev){ ev.stopPropagation(); closeTab(t.id); });
      strip.appendChild(chip);
    });
    var on = strip.querySelector('.lstab-chip.on');
    if(on && on.scrollIntoView) on.scrollIntoView({inline:'nearest'});
  }

  function resultCard(item){
    return '<div class="srch-card" data-href="' + esc(item.h) + '" data-title="' + esc(item.t) + '">' +
      '<h3>' + esc(item.t) + '</h3><p>' + esc(item.d) + '</p>' +
      '<button type="button" class="srch-open">+ OPEN IN A TAB</button>' +
      '<a class="srch-full" href="' + esc(item.h) + '" target="_blank" rel="noopener">full window &#8599;</a></div>';
  }
  function wireCards(pane){
    var cards = pane.querySelectorAll('.srch-card');
    Array.prototype.forEach.call(cards, function(c){
      c.addEventListener('click', function(){ spawnPageTab(c.getAttribute('data-href'), c.getAttribute('data-title')); });
      var a = c.querySelector('.srch-full');
      if(a) a.addEventListener('click', function(ev){ ev.stopPropagation(); });
    });
  }
  function matchIdx(list, q){
    if(!q) return list.slice();
    var toks = q.toLowerCase().split(/\s+/);
    return list.filter(function(it){
      var hay = (it.t + ' ' + it.d + ' ' + it.h).toLowerCase();
      return toks.every(function(tok){ return hay.indexOf(tok) !== -1; });
    });
  }
  var VIDEO_HREFS = {'feed.html':1,'scroll.html':1,'cinema.html':1,'youtube.html':1,'shorts.html':1,'tv.html':1,'live.html':1,'watch-party.html':1,'drops.html':1,'tiktok.html':1};
  var MUSIC_HREFS = {'music.html':1,'radio.html':1,'night-owl-radio.html':1,'spotify.html':1,'sound.html':1,'squad-mac.html':1,'flow-music.html':1,'beat-bank.html':1,'voice-studio.html':1,'label.html':1};
  function ddg(q){ return 'https://html.duckduckgo.com/html/?q=' + encodeURIComponent(q); }

  function fillSearch(pane, tab){
    var q = tab.query || '';
    var html = '';
    if(tab.scope === 'house'){
      var m = matchIdx(INDEX, q);
      html = '<p class="srch-results-head">' + m.length + ' house door' + (m.length === 1 ? '' : 's') + (q ? ' match &quot;' + esc(q) + '&quot;' : ' in the house') + ' — tap a card and it opens as its own tab, right here.</p><div class="srch-grid">' + m.map(resultCard).join('') + '</div>';
    } else if(tab.scope === 'videos'){
      var vids = matchIdx(INDEX.filter(function(it){ return VIDEO_HREFS[it.h]; }), q);
      var yt = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q || 'LOW SQUAD');
      var ytc = 'https://www.youtube.com/@LOWSQUAD602/search?query=' + encodeURIComponent(q || 'LOW SQUAD');
      html = '<div class="srch-doorbox"><h3>&#9654;&#65038; VIDEO SEARCH DOORS</h3><p>YouTube search opens in a full window — YouTube blocks framing, so we door it honestly instead of faking a player.</p>' +
        '<p><a class="btn" href="' + yt + '" target="_blank" rel="noopener">SEARCH YOUTUBE — ' + esc(q || 'LOW SQUAD') + '</a> <a class="btn dark" href="' + ytc + '" target="_blank" rel="noopener">SEARCH OUR CHANNEL @LOWSQUAD602</a></p></div>' +
        '<p class="srch-results-head">' + vids.length + ' house video door' + (vids.length === 1 ? '' : 's') + ' — these open INSIDE a tab:</p><div class="srch-grid">' + vids.map(resultCard).join('') + '</div>';
    } else if(tab.scope === 'music'){
      var mus = matchIdx(INDEX.filter(function(it){ return MUSIC_HREFS[it.h]; }), q);
      var sc = 'https://soundcloud.com/search?q=' + encodeURIComponent(q || 'CEO LOW-KEY');
      var sp = 'https://open.spotify.com/search/' + encodeURIComponent(q || 'LOW SQUAD');
      html = '<div class="srch-doorbox"><h3>&#127911; MUSIC SEARCH DOORS</h3><p>SoundCloud and Spotify search open in a full window — their search pages block framing, so they ride as honest doors.</p>' +
        '<p><a class="btn" href="' + sc + '" target="_blank" rel="noopener">SEARCH SOUNDCLOUD — ' + esc(q || 'CEO LOW-KEY') + '</a> <a class="btn dark" href="' + sp + '" target="_blank" rel="noopener">SEARCH SPOTIFY — ' + esc(q || 'LOW SQUAD') + '</a></p></div>' +
        '<p class="srch-results-head">' + mus.length + ' house music door' + (mus.length === 1 ? '' : 's') + ' — these open INSIDE a tab:</p><div class="srch-grid">' + mus.map(resultCard).join('') + '</div>';
    } else { /* web */
      html = '<div class="lstab-door"><h3>&#127760; WEB — ' + esc(q || 'LOW SQUAD') + '</h3>' +
        '<p>Web results opened in a full window. The no-key web endpoint (DuckDuckGo HTML) sends frame-blocking headers (X-Frame-Options: SAMEORIGIN — crew-tested Dec 16, 2026), so it can never be faked into a frame here. The house stays one tap back.</p>' +
        '<p><a class="btn" href="' + ddg(q || 'LOW SQUAD') + '" target="_blank" rel="noopener">OPEN THE WEB RESULTS AGAIN &#8599;</a></p></div>';
    }
    pane.innerHTML = html;
    wireCards(pane);
  }

  function createPane(tab){
    var pane = document.createElement('div');
    pane.className = 'lstab-pane';
    pane.setAttribute('data-pane', tab.id);
    if(tab.kind === 'page'){
      pane.innerHTML = '<div class="lstab-toolbar"><span class="lstab-t"></span><a href="' + esc(tab.href) + '" target="_blank" rel="noopener">OPEN FULL WINDOW &#8599;</a><span style="color:#888;font-size:.85em">a house page, living inside this tab</span></div>' +
        '<iframe class="lstab-frame" data-src="' + esc(tab.href) + '" title=""></iframe>';
      pane.querySelector('.lstab-t').textContent = tab.title;
      pane.querySelector('iframe').setAttribute('title', tab.title);
    } else if(tab.kind === 'door'){
      pane.innerHTML = '<div class="lstab-door"><h3></h3><p></p><p><a class="btn" target="_blank" rel="noopener">OPEN IN A FULL WINDOW &#8599;</a></p><p style="font-size:.85em">This site blocks framing — the door is the honest way in. Nothing here is a faked frame.</p></div>';
      pane.querySelector('h3').textContent = tab.title;
      pane.querySelector('p').textContent = tab.note || '';
      var a = pane.querySelector('a.btn'); a.setAttribute('href', tab.url);
    } else {
      fillSearch(pane, tab);
    }
    panes.appendChild(pane);
  }

  function activate(id){
    if(!byId(id)) return;
    activeId = id;
    tabs.forEach(function(t){
      var p = paneEl(t.id);
      if(p) p.className = 'lstab-pane' + (t.id === id ? ' on' : '');
    });
    var pane = paneEl(id);
    if(pane){
      var f = pane.querySelector('iframe.lst-frame, iframe.lstab-frame');
      if(f && !f.getAttribute('src')) f.setAttribute('src', f.getAttribute('data-src')); /* lazy: frame loads only when its tab is first opened */
    }
    renderStrip(); save();
  }
  function addTab(tab){
    tab.id = ++seq;
    tabs.push(tab);
    createPane(tab);
    activate(tab.id);
    return tab;
  }
  function closeTab(id){
    var i = tabs.findIndex(function(t){ return t.id === id; });
    if(i === -1) return;
    tabs.splice(i, 1);
    var p = paneEl(id); if(p) p.parentNode.removeChild(p);
    if(!tabs.length){ addTab({kind:'search', scope:'house', query:'', title:'SEARCH'}); return; }
    if(activeId === id) activate(tabs[Math.min(i, tabs.length - 1)].id);
    else { renderStrip(); save(); }
  }
  function spawnPageTab(href, title){ return addTab({kind:'page', href:href, title:title || href}); }
  function spawnDoorTab(title, url, note){ return addTab({kind:'door', title:title, url:url, note:note || ''}); }
  function applySearch(scope, query){
    if(scope === 'web' && query){ window.open(ddg(query), '_blank'); }
    var t = byId(activeId);
    if(t && t.kind === 'search'){
      t.scope = scope; t.query = query;
      t.title = query ? query.slice(0, 20) : (scope === 'house' ? 'SEARCH' : scope.toUpperCase());
      var p = paneEl(t.id); if(p) fillSearch(p, t);
      renderStrip(); save();
    } else {
      addTab({kind:'search', scope:scope, query:query, title: query ? query.slice(0, 20) : 'SEARCH'});
    }
  }

  /* init: restore the visitor's session tabs, or open one fresh search tab */
  var restored = load();
  if(restored){ tabs.forEach(createPane); if(!byId(activeId)) activeId = tabs[0].id; activate(activeId); }
  else { tabs = []; addTab({kind:'search', scope:'house', query:'', title:'SEARCH'}); }

  var addBtn = document.getElementById('lstabAdd');
  if(addBtn) addBtn.addEventListener('click', function(){ addTab({kind:'search', scope:'house', query:'', title:'NEW SEARCH'}); });

  window.LSTABS = { applySearch: applySearch, spawnPageTab: spawnPageTab, spawnDoorTab: spawnDoorTab,
    newSearchTab: function(){ return addTab({kind:'search', scope:'house', query:'', title:'NEW SEARCH'}); },
    count: function(){ return tabs.length; }, active: function(){ return byId(activeId); } };

  /* QA hook: #tabtest exercises create / switch / close / many-tabs in a real browser */
  if(location.hash.indexOf('tabtest') !== -1){
    var start = tabs.length;
    for(var i = 0; i < 12 && i < INDEX.length; i++) spawnPageTab(INDEX[i].h, INDEX[i].t);
    spawnDoorTab('DOOR TEST', 'https://example.com/', 'test door');
    var before = tabs.length;
    activate(tabs[2].id);
    var actOk = !!(window.LSTABS.active() && window.LSTABS.active().id === tabs[2].id);
    closeTab(tabs[tabs.length - 1].id); closeTab(tabs[tabs.length - 1].id); closeTab(tabs[tabs.length - 1].id);
    var pass = (before === start + 13) && (tabs.length === before - 3) && actOk;
    var out = document.getElementById('tabtestResult');
    if(out) out.textContent = 'TABTEST ' + (pass ? 'PASS' : 'FAIL') + ' — started ' + start + ', opened to ' + before + ' tabs at once, closed 3, now ' + tabs.length + ', switch ' + (actOk ? 'ok' : 'FAILED');
  }
})();
