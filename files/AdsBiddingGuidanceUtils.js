__d(
  "AdsBiddingGuidanceUtils",
  [
    "AdsAPIBidStrategies",
    "AdsAPIOptimizationGoals",
    "AdsBidConstraintsStrings",
    "AdsCurrencyFormatter",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 0.8,
      s = 1.25;
    function u(e) {
      return (
        e === void 0 && (e = !1),
        e === !0 ? r("qex")._("2380") === !0 : r("qex")._("2493") === !0
      );
    }
    function c(t, n, a, i, l) {
      if (
        t !== !0 ||
        n !== r("AdsAPIBidStrategies").COST_CAP ||
        a == null ||
        i == null
      )
        return null;
      var s = Math.round(i * e);
      return a < s
        ? o(
            "AdsBidConstraintsStrings",
          ).getLowCostPerResultGoalWarningDescription(
            r("AdsCurrencyFormatter").formatCurrency(l, s),
            r("AdsCurrencyFormatter").formatCurrency(l, i),
          )
        : null;
    }
    function d(e) {
      return e != null ? e * s : null;
    }
    function m(e, t, n) {
      return (
        n === void 0 && (n = !1),
        e !== !0
          ? !1
          : t === r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS || u(n)
      );
    }
    ((l.isBiddingGuidanceEnabled = u),
      (l.getCostCapWarningMessage = c),
      (l.getROASWarningLimit = d),
      (l.shouldShowROASGuidanceWarning = m));
  },
  98,
);
