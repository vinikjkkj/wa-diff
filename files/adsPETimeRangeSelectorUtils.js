__d(
  "adsPETimeRangeSelectorUtils",
  [
    "invariant",
    "AdsInsightsTimeRange",
    "LocalDateInterval",
    "isFalsey",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t) {
      var n;
      if (r("isFalsey")(e) && t) {
        var o = r("LocalDateInterval").fromStrings(t.start, t.end);
        n = r("AdsInsightsTimeRange").interval(o);
      } else
        r("isTruthy")(e)
          ? (n = r("AdsInsightsTimeRange").preset(e))
          : s(0, 3880);
      return n;
    }
    l.adsPETimeRange = e;
  },
  98,
);
