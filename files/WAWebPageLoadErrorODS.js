__d(
  "WAWebPageLoadErrorODS",
  ["WAWebODS"],
  function (t, n, r, o, a, i, l) {
    var e = !1;
    function s() {
      e || ((e = !0), r("WAWebODS").incr("web.page_load.error"));
    }
    function u() {
      (s(), r("WAWebODS").incr("web.page_load.error.forced_logout"));
    }
    function c() {
      r("WAWebODS").incr("web.session.forced_logout");
    }
    ((l.logPageLoadError = s),
      (l.logPageLoadErrorForcedLogout = u),
      (l.logSessionForcedLogout = c));
  },
  98,
);
