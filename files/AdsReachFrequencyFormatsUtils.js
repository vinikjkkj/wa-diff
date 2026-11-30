__d(
  "AdsReachFrequencyFormatsUtils",
  ["ads-lib-formatters", "intlSummarizeNumber"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("ads-lib-formatters").createIntlNumberFormatter(0),
      s = o("ads-lib-formatters").createIntlNumberFormatter(2),
      u = o("ads-lib-formatters").createIntlPercentFormatter(0);
    function c(t, n) {
      return (n === void 0 && (n = !0), n ? r("intlSummarizeNumber")(t) : e(t));
    }
    function d(e) {
      return s(e);
    }
    function m(e) {
      return u(e);
    }
    ((l.formatLargeNumber = c),
      (l.formatSmallNumberTwoDecimalPlaces = d),
      (l.formatPercent = m));
  },
  98,
);
