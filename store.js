/*
 * The one App Store switch for the whole site (index.html, press.html, invite.html, predict/).
 *
 * Every App Store button or link carries a data-store attribute. LIVE is true since launch
 * (7 Dec 2026): every data-store element links to the App Store and reads "Get Axiom on the
 * App Store", or its data-store-live text. The pages carry the same link and text in their
 * HTML too, for crawlers and readers without JavaScript. For campaign tracking later, use
 * https://apps.apple.com/app/apple-store/id6795968100?pt=<provider id>&ct=site&mt=8 here and
 * in the pages (the provider id is in App Store Connect, Analytics > Acquisition > Campaigns).
 */
(function () {
  'use strict';
  var LIVE = true;
  var STORE_URL = 'https://apps.apple.com/app/id6795968100';
  var LIVE_TEXT = 'Get Axiom on the App Store';

  if (!LIVE) return;
  function flip() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-store]'), function (a) {
      a.href = STORE_URL;
      a.textContent = a.getAttribute('data-store-live') || LIVE_TEXT;
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', flip);
  else flip();
})();
