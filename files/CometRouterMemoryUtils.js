__d(
  "CometRouterMemoryUtils",
  ["MaintainedRouteConfig", "cr:1813330", "gkx", "performance"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      var n, a;
      if (
        t === "home" &&
        ((e || (e = r("performance"))) == null ||
        (n = (e || (e = r("performance"))).memory) == null
          ? void 0
          : n.usedJSHeapSize) == null &&
        r("gkx")("26387")
      )
        return !0;
      var i = o("MaintainedRouteConfig").getMaintainedRouteConfig(t),
        l = i == null ? void 0 : i.maintainRouteWhenJSHeapBelow;
      return (
        l == null ||
        l <= 0 ||
        ((e || (e = r("performance"))) == null ||
        (a = (e || (e = r("performance"))).memory) == null
          ? void 0
          : a.usedJSHeapSize) <= l
      );
    }
    function u(e) {
      if (n("cr:1813330") != null) {
        var t;
        (t = n("cr:1813330")).setPreviousUri(document.URL);
        var r = t.getCurrentUsedJSHeapSize();
        (t.setPreviousUsedJSHeapSize(r), t.setNavigationCount(e));
      }
    }
    var c = { hasNoMemoryConcern: s, logNavigationCount: u };
    l.default = c;
  },
  98,
);
