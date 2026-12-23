/* ============================================================================
   LOW SQUAD — sw.js (MERGED, Dec 22, 2026)
   ONE worker, TWO jobs, neither one allowed to kill the other:
   1) MONETAG PUSH (original, zoneId 12529937) — kept below, with its
      importScripts wrapped in try/catch so a Monetag outage or blocked
      script can NEVER take the house PWA worker down with it.
   2) LOW SQUAD PWA LAYER — app-shell precache, network-first pages with a
      cache fallback, cache-first ONLY for small /feed/ + /podcast/ clips,
      and a hard NETWORK-ONLY bypass for every live surface (live.html,
      embed-live.html, chat.html, auto-stage + live-status JSON) so the
      stage NEVER serves a stale "live" state out of cache.
   ========================================================================== */

/* ---- 1) MONETAG PUSH WORKER (original lines, failure-isolated) ---- */
self.options = {
    "domain": "3nbf4.com",
    "zoneId": 12529937
}
self.lary = ""
try {
    importScripts('https://3nbf4.com/act/files/service-worker.min.js?r=sw');
} catch (monetagErr) {
    /* Monetag failed to load — the house worker keeps standing. */
}

/* ---- 2) LOW SQUAD PWA LAYER ---- */
var LS_CACHE_VERSION = 'lowsquad-pwa-v1';
var LS_SHELL_CACHE = LS_CACHE_VERSION + '-shell';
var LS_PAGE_CACHE = LS_CACHE_VERSION + '-pages';
var LS_MEDIA_CACHE = LS_CACHE_VERSION + '-media';

var LS_APP_SHELL = [
    '/',
    '/index.html',
    '/style.css',
    '/manifest.json',
    '/icons/icon-192.png',
    '/offline.html'
];

/* Live surfaces: NETWORK-ONLY, no cache read, no cache write, ever. */
function lsIsNetworkOnly(url) {
    var p = url.pathname;
    if (p === '/live.html' || p === '/embed-live.html' || p === '/chat.html') return true;
    if (p.indexOf('auto-stage') !== -1) return true;
    if (p.indexOf('live-status') !== -1) return true;
    if (/\.json$/.test(p) && (p.indexOf('live') !== -1 || p.indexOf('stage') !== -1 || p.indexOf('status') !== -1)) return true;
    return false;
}

/* Small house clips only: cache-first media lane. */
function lsIsCacheableMedia(url) {
    var p = url.pathname;
    if (!/\.(mp4|mp3)$/i.test(p)) return false;
    return p.indexOf('/feed/') === 0 || p.indexOf('/podcast/') === 0;
}

self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(LS_SHELL_CACHE)
            .then(function (cache) { return cache.addAll(LS_APP_SHELL); })
            .then(function () { return self.skipWaiting(); })
    );
});

self.addEventListener('activate', function (event) {
    event.waitUntil(
        caches.keys().then(function (keys) {
            return Promise.all(keys.map(function (key) {
                if (key.indexOf('lowsquad-pwa-') === 0 && key.indexOf(LS_CACHE_VERSION) !== 0) {
                    return caches.delete(key);
                }
                return null;
            }));
        }).then(function () { return self.clients.claim(); })
    );
});

self.addEventListener('fetch', function (event) {
    var request = event.request;
    if (request.method !== 'GET') return;

    var url;
    try { url = new URL(request.url); } catch (e) { return; }
    if (url.origin !== self.location.origin) return; /* cross-origin: browser default (incl. Monetag) */

    /* LIVE = NETWORK-ONLY. No cache, no stale stage — the truth or nothing. */
    if (lsIsNetworkOnly(url)) return;

    /* Navigations: network-first, cache fallback, offline.html last stand. */
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request).then(function (response) {
                var copy = response.clone();
                caches.open(LS_PAGE_CACHE).then(function (cache) { cache.put(request, copy); });
                return response;
            }).catch(function () {
                return caches.match(request).then(function (cached) {
                    return cached || caches.match('/offline.html');
                });
            })
        );
        return;
    }

    /* House clips under /feed/ + /podcast/: cache-first, then network+fill. */
    if (lsIsCacheableMedia(url)) {
        event.respondWith(
            caches.match(request).then(function (cached) {
                if (cached) return cached;
                return fetch(request).then(function (response) {
                    if (response && (response.status === 200 || response.status === 206)) {
                        var copy = response.clone();
                        caches.open(LS_MEDIA_CACHE).then(function (cache) { cache.put(request, copy); });
                    }
                    return response;
                });
            })
        );
        return;
    }

    /* Everything else same-origin: network-first, cache fallback. */
    event.respondWith(
        fetch(request).then(function (response) {
            if (response && response.status === 200) {
                var copy = response.clone();
                caches.open(LS_PAGE_CACHE).then(function (cache) { cache.put(request, copy); });
            }
            return response;
        }).catch(function () {
            return caches.match(request);
        })
    );
});
