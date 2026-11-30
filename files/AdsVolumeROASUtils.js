__d(
  "AdsVolumeROASUtils",
  ["AdsAPIOptimizationGoals", "AdsBiddingGuidanceUtils", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e === !0 ? r("gkx")("20959") : r("gkx")("20994");
    }
    function s() {
      return e() || o("AdsBiddingGuidanceUtils").isBiddingGuidanceEnabled();
    }
    function u(e) {
      return (
        e === r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS ||
        o("AdsBiddingGuidanceUtils").isBiddingGuidanceEnabled(!0)
      );
    }
    ((l.isVolumeROASEnabled = e),
      (l.showNewBidStrategyDropdownUI = s),
      (l.isROASGuidanceEnabled = u));
  },
  98,
);
