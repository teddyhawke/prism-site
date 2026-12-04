/* Advertising and analytics tags: Meta Pixel and Google Analytics 4.
   Loaded on every page. Visitors whose browser sends Global Privacy Control (GPC)
   get no Meta Pixel, and GA4 runs with Google advertising signals turned off.
   Conversions are sent from site.js (window.prismTrackLead) only after HubSpot
   confirms an inquiry. */
(function () {
  var META_PIXEL_ID = "29588861224083661";
  var GA4_ID = ""; // G-XXXXXXXXXX

  var optOut = false;
  try { optOut = navigator.globalPrivacyControl === true; } catch (e) {}

  // Meta Pixel (standard loader)
  if (META_PIXEL_ID && !optOut) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", META_PIXEL_ID);
    window.fbq("track", "PageView");
  }

  // Google Analytics 4 (gtag.js)
  if (GA4_ID) {
    var g = document.createElement("script");
    g.async = true;
    g.src = "https://www.googletagmanager.com/gtag/js?id=" + GA4_ID;
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    if (optOut) window.gtag("set", { allow_google_signals: false, allow_ad_personalization_signals: false });
    window.gtag("config", GA4_ID);
  }

  // Called by site.js after a successful inquiry. Sends no form contents.
  window.prismTrackLead = function (projectType) {
    try { if (window.fbq) window.fbq("track", "Lead", { content_category: projectType || "" }); } catch (e) {}
    try { if (window.gtag) window.gtag("event", "generate_lead", { project_type: projectType || "" }); } catch (e) {}
  };
})();
