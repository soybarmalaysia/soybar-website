/* Meta Pixel "Soy Bar Website" (Soybar Ads Account).
   Counts page views, and one "Lead" when the enquiry form on the Contact page is sent.
   It never sends what people type in the form: automatic matching is off in Meta Events Manager
   (21/12/26, Jermie), and autoConfig is off here so buttons and page content aren't read either. */
(function (w, d) {
  if (!/(^|\.)soybar\.com\.my$/.test(location.hostname)) return; // not on test copies of the site
  var ID = "2797879130494517";
  if (!w.fbq) {
    var n = w.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!w._fbq) w._fbq = n;
    n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
    var s = d.createElement("script");
    s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js";
    d.head.appendChild(s);
  }
  w.fbq("set", "autoConfig", false, ID);
  w.fbq("init", ID);
  w.fbq("track", "PageView");

  // Called by the enquiry form. Counts one Lead per visit, then runs next(). When the pixel is
  // ready it waits a moment first, so the count gets out before WhatsApp opens.
  var sent = false, waiting = false;
  w.soybarLead = function (next) {
    if (waiting) return; // double tap
    if (sent) { next(); return; }
    sent = true;
    try { w.fbq("track", "Lead"); } catch (e) {}
    if (!w.fbq.callMethod) { next(); return; } // blocked or still loading
    waiting = true;
    setTimeout(function () { waiting = false; next(); }, 300);
  };
})(window, document);
