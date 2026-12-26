__d(
  "adsMgmtRecentCustomLabelWrite",
  [
    "AdsManagerRelayClientPreloadedData",
    "AdsManagerRelayClientPreloaderEventsConsoleLogger",
    "GraphAPIPreloadedData",
    "cachedGraphAPI",
    "performanceNow",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 12e4,
      u = null,
      c = new Set();
    function d() {
      ((u = (e || (e = r("performanceNow")))()),
        (c = new Set()),
        o("GraphAPIPreloadedData").clearAll(),
        o("AdsManagerRelayClientPreloadedData").clearAll(
          r("AdsManagerRelayClientPreloaderEventsConsoleLogger"),
        ));
    }
    function m(t, n) {
      var o = u;
      if (o == null || (e || (e = r("performanceNow")))() - o >= s) return !1;
      var a = r("cachedGraphAPI").createCacheKey(
        t.name,
        t.path,
        babelHelpers.extends({}, t.params, n),
        ["am_call_tags"],
      );
      return c.has(a) ? !1 : (c.add(a), !0);
    }
    ((l.recordCustomLabelWrite = d),
      (l.shouldSkipCacheAfterCustomLabelWrite = m));
  },
  98,
);
