__d(
  "AdsOptimizationUtils",
  [
    "AdsBulkValueUtils",
    "AdsBuyingTypes",
    "AdsMixedValue",
    "Currency",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "USD";
    function s(e) {
      return e !== r("AdsBuyingTypes").RESERVED;
    }
    function u() {
      return 1;
    }
    function c(e, t, n, a, i, l) {
      var s = o("AdsBulkValueUtils").getUniformValue(t),
        u = o("AdsBulkValueUtils").getUniformValue(n);
      return !s || !u || a instanceof r("AdsMixedValue")
        ? !1
        : e.getCanUseConversionWindow(u, i, l);
    }
    function d(t, n, a) {
      var i = (t / o("Currency").getOffset(e)) * (r("isTruthy")(n) ? n : 1),
        l = Math.pow(10, Math.floor(Math.log10(i)));
      return (
        Math.max(1, Math.round(i / l) * l) *
        o("Currency").getOffset(r("isTruthy")(a) ? a : e)
      );
    }
    ((l.supportsOptimizationFields = s),
      (l.getDefaultAttributionWindowDays = u),
      (l.canSeeAttributionWindowOnUI = c),
      (l.changeUSDCentToLocalCurrency = d));
  },
  98,
);
