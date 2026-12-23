/*
 * Loads Cloudflare Web Analytics unless the visitor has turned it off on /cookies/
 * or their browser sends a Do Not Track or Global Privacy Control signal.
 * Cloudflare Web Analytics sets no cookies and uses no browser storage. The only thing
 * this file ever stores is the visitor's own choice to opt out.
 */
(function () {
  'use strict';

  var OPT_OUT_KEY = 'cn_analytics_off';
  var TOKEN = '89dcce674b964164918bc4d4f2c774d1';

  function optedOut() {
    try { return localStorage.getItem(OPT_OUT_KEY) === '1'; } catch (e) { return false; }
  }

  function browserSignal() {
    return navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  }

  function setOptOut(off) {
    try {
      if (off) localStorage.setItem(OPT_OUT_KEY, '1');
      else localStorage.removeItem(OPT_OUT_KEY);
      return true;
    } catch (e) {
      return false;
    }
  }

  // Clear what earlier versions of the site left behind, including a copy of the quiz email.
  try {
    localStorage.removeItem('callenomad_last_lead');
    localStorage.removeItem('callenomad_tool_tab');
    sessionStorage.removeItem('cn_src');
  } catch (e) {}

  window.cnAnalytics = { optedOut: optedOut, browserSignal: browserSignal, setOptOut: setOptOut };

  if (optedOut() || browserSignal()) return;

  var beacon = document.createElement('script');
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.defer = true;
  beacon.setAttribute('data-cf-beacon', JSON.stringify({ token: TOKEN }));
  document.head.appendChild(beacon);
})();
