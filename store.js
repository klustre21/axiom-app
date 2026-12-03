/*
 * The one App Store switch for the whole site (index.html, press.html, invite.html, predict/).
 *
 * Every App Store button or link carries a data-store attribute. LIVE is true since launch
 * (7 Dec 2026): every data-store element reads "Get Axiom on the App Store", or its data-store-live
 * text, and links to the App Store. The pages write their own campaign link into the HTML (also for
 * crawlers and readers without JavaScript): ct=site, press, invite or predict, with pt=129234132,
 * the AGL Labs provider id. STORE_URL is only used where a page has no App Store link of its own.
 */
(function () {
  'use strict';
  var LIVE = true;
  var STORE_URL = 'https://apps.apple.com/app/apple-store/id6795968100?pt=129234132&ct=site&mt=8';
  var LIVE_TEXT = 'Get Axiom on the App Store';

  if (!LIVE) return;
  function flip() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-store]'), function (a) {
      // Keep a page's own App Store link (its campaign tag says which page the install came from).
      if (!/^https:\/\/apps\.apple\.com\//.test(a.getAttribute('href') || '')) a.href = STORE_URL;
      a.textContent = a.getAttribute('data-store-live') || LIVE_TEXT;
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', flip);
  else flip();
})();
