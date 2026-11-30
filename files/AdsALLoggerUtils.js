__d(
  "AdsALLoggerUtils",
  ["getAdsALPerformanceMemory", "performance", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = null;
    function u(e) {
      return e == null || e === "" ? null : parseInt(e, 10);
    }
    function c(e) {
      var t = {};
      return (
        Object.entries(e).forEach(function (e) {
          var n = e[0],
            r = e[1],
            o =
              typeof r == "string" && r.trim() !== ""
                ? r
                : JSON.stringify(r, function (e, t) {
                    return t == null ||
                      (typeof t == "string" && t.trim() === "")
                      ? void 0
                      : t;
                  });
          o != null && (t[n] = o);
        }),
        t
      );
    }
    function d() {
      return r("qex")._("16") === !0;
    }
    function m(t) {
      var n, o, a, i;
      if (d()) {
        var l = r("getAdsALPerformanceMemory")();
        return c(
          babelHelpers.extends({}, t, {
            heap_size_delta:
              s != null ? (l == null ? void 0 : l.usedJSHeapSize) - s : null,
            js_heap_size_limit: l == null ? void 0 : l.jsHeapSizeLimit,
            used_js_heap_size: l == null ? void 0 : l.usedJSHeapSize,
            total_js_heap_size: l == null ? void 0 : l.totalJSHeapSize,
          }),
        );
      }
      return c(
        babelHelpers.extends({}, t, {
          heap_size_delta:
            s != null
              ? ((e || (e = r("performance"))) == null ||
                (n = (e || (e = r("performance"))).memory) == null
                  ? void 0
                  : n.usedJSHeapSize) - s
              : null,
          js_heap_size_limit:
            (e || (e = r("performance"))) == null ||
            (o = (e || (e = r("performance"))).memory) == null
              ? void 0
              : o.jsHeapSizeLimit,
          used_js_heap_size:
            (e || (e = r("performance"))) == null ||
            (a = (e || (e = r("performance"))).memory) == null
              ? void 0
              : a.usedJSHeapSize,
          total_js_heap_size:
            (e || (e = r("performance"))) == null ||
            (i = (e || (e = r("performance"))).memory) == null
              ? void 0
              : i.totalJSHeapSize,
        }),
      );
    }
    function p(e) {
      s = e;
    }
    ((l.fragmentVersionToNumber = u),
      (l.stringifyObjectValues = c),
      (l.stringifyObjectValuesWithHeapSizeDelta = m),
      (l.setNewPreviousHeapSize = p));
  },
  98,
);
