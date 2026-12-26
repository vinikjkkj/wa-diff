__d(
  "AdsInsightsFrontierReportingUtils",
  ["gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function () {
      return r("gkx")("20784");
    };
    function s(t) {
      var n, o;
      return e()
        ? !0
        : t
          ? (n = r("qex")._("2487")) != null
            ? n
            : !1
          : (o = r("qex")._("2491")) != null
            ? o
            : !1;
    }
    var u = function () {
        return s(!0);
      },
      c = function () {
        return s(!1);
      },
      d = function () {
        return e() ? !0 : r("qex")._("2509") === !0;
      },
      m = function () {
        return c();
      };
    ((l.isFrontierBenchmarkingEnabled = u),
      (l.isFrontierBenchmarkingEnabledWithoutExposure = c),
      (l.isFrontierBenchmarkingAllocated = d),
      (l.isFrontierReportingEnabled = m));
  },
  98,
);
