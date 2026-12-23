/* Include (coordinator wires centrally): <link rel="stylesheet" href="app-install.css"><script src="app-install.js" defer></script> */
/* ============================================================================
   LOW SQUAD — APP INSTALL BANNER (app-install.js, Dec 22, 2026)
   - Registers /sw.js if nothing registered it yet (house PWA worker).
   - Android/Chrome: captures beforeinstallprompt, holds it, and shows the
     house banner — INSTALL fires the real prompt, NOT NOW dismisses for
     14 days (localStorage).
   - iOS Safari (no beforeinstallprompt): banner shows the manual route —
     Tap Share -> Add to Home Screen.
   - Already installed / standalone: banner never shows. $0, no account.
   ========================================================================== */
(function () {
    'use strict';

    var DISMISS_KEY = 'ls-app-install-dismissed';
    var DISMISS_DAYS = 14;

    /* Register the house service worker if not already registered. */
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistration('/').then(function (reg) {
            if (!reg) {
                navigator.serviceWorker.register('/sw.js').catch(function () {});
            }
        }).catch(function () {});
    }

    function isStandalone() {
        return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
            window.navigator.standalone === true;
    }
    if (isStandalone()) return;

    function dismissedRecently() {
        try {
            var t = parseInt(localStorage.getItem(DISMISS_KEY) || '0', 10);
            return t > 0 && (Date.now() - t) < DISMISS_DAYS * 24 * 60 * 60 * 1000;
        } catch (e) { return false; }
    }
    function rememberDismissal() {
        try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch (e) {}
    }

    function buildBanner(mode) {
        if (document.querySelector('.ls-install-banner')) return null;
        var banner = document.createElement('div');
        banner.className = 'ls-install-banner';
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-label', 'Get the LOW SQUAD app');
        var sub = mode === 'ios'
            ? 'No app store, no charge — put the house on your home screen: tap the <b>Share</b> button, then <b>Add to Home Screen</b>. One pack, one tap away.'
            : 'The whole house — feed, lives, music, games, recovery — full screen on your phone or desktop, one tap off your home screen. Free. WE BUILT DIFFERENT.';
        banner.innerHTML =
            '<p class="ls-install-kicker">📱 LOW SQUAD · THE APP</p>' +
            '<p class="ls-install-title">GET THE APP — PUT <span>LOW SQUAD</span> ON YOUR HOME SCREEN</p>' +
            '<p class="ls-install-sub">' + sub + '</p>' +
            '<div class="ls-install-actions">' +
            (mode === 'prompt' ? '<button type="button" class="ls-install-btn" data-ls-install>INSTALL</button>' : '') +
            '<button type="button" class="ls-install-btn ls-ghost" data-ls-dismiss>' + (mode === 'ios' ? 'GOT IT' : 'NOT NOW') + '</button>' +
            '</div>';
        document.body.appendChild(banner);
        banner.querySelector('[data-ls-dismiss]').addEventListener('click', function () {
            rememberDismissal();
            hideBanner(banner);
        });
        return banner;
    }
    function showBanner(banner) {
        requestAnimationFrame(function () {
            requestAnimationFrame(function () { banner.classList.add('ls-show'); });
        });
    }
    function hideBanner(banner) {
        banner.classList.remove('ls-show');
        setTimeout(function () { if (banner.parentNode) banner.parentNode.removeChild(banner); }, 400);
    }

    /* --- Android / Chrome / desktop Chromium: the real install prompt --- */
    var deferredPrompt = null;
    window.addEventListener('beforeinstallprompt', function (event) {
        event.preventDefault();
        deferredPrompt = event;
        if (dismissedRecently()) return;
        var banner = buildBanner('prompt');
        if (!banner) return;
        banner.querySelector('[data-ls-install]').addEventListener('click', function () {
            hideBanner(banner);
            if (!deferredPrompt) return;
            deferredPrompt.prompt();
            deferredPrompt.userChoice.then(function () { deferredPrompt = null; }).catch(function () {});
        });
        showBanner(banner);
    });
    window.addEventListener('appinstalled', function () {
        deferredPrompt = null;
        var banner = document.querySelector('.ls-install-banner');
        if (banner) hideBanner(banner);
    });

    /* --- iOS Safari: no prompt event, show the manual route --- */
    var ua = window.navigator.userAgent || '';
    var isIOS = /iphone|ipad|ipod/i.test(ua) ||
        (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
    var isSafari = /safari/i.test(ua) && !/crios|fxios|edgios/i.test(ua);
    if (isIOS && isSafari && !dismissedRecently()) {
        window.addEventListener('load', function () {
            var banner = buildBanner('ios');
            if (banner) showBanner(banner);
        });
    }
})();
