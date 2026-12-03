/*
 * The one App Store switch for the whole site (index.html, press.html, invite.html, predict/).
 *
 * Every App Store button or link carries a data-store attribute. While LIVE is false this file
 * changes nothing: each one keeps the "Coming soon" text and the link written in its page.
 * At release, set LIVE to true and replace PROVIDER_ID below with the provider id from
 * App Store Connect (Analytics > Acquisition > Campaigns). Every data-store element then
 * links to the App Store and reads "Get Axiom on the App Store", or its data-store-live text.
 */
(function () {
  'use strict';
  var LIVE = false;
  var STORE_URL = 'https://apps.apple.com/app/apple-store/id6795968100?pt=PROVIDER_ID&ct=site&mt=8';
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
