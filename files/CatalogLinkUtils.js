__d(
  "CatalogLinkUtils",
  ["AdsHelpTrayUIActions", "CatalogBusinessEventsLoggerHelper"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return e.metaKey || e.ctrlKey || t === "_blank";
    }
    function s(e) {
      var t = e.match(/\/business\/help\/([0-9]+)/i);
      return t == null ? null : t[1];
    }
    function u(t, n, a, i) {
      var l = typeof t == "string" ? t : String(t),
        u = s(l);
      (r("CatalogBusinessEventsLoggerHelper")
        .getExternalURILogger()
        .setEvent("external_uri_click")
        .setExternalURI(l)
        .setActionData({ from: window.location.pathname })
        .log(),
        u != null &&
          !e(a, i) &&
          (a.preventDefault(),
          a.stopPropagation(),
          o("AdsHelpTrayUIActions").pushCMSIDToHistory(u)),
        n != null && n(a));
    }
    l.handleLinkClick = u;
  },
  98,
);
