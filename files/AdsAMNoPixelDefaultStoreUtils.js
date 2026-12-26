__d(
  "AdsAMNoPixelDefaultStoreUtils",
  ["AdsAMLPVDefaultStoreUtils", "AdsSignalChallengedSalesQEUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "am_no_pixel_default";
    function s(t, n, r) {
      return o("AdsAMLPVDefaultStoreUtils").isAMLPVDefaultEligible(
        t,
        n,
        r,
        e,
        o("AdsSignalChallengedSalesQEUtils")
          .shouldDefaultOptimizationGoalForNoPixel,
      );
    }
    l.isNoPixelLPVDefaultEligible = s;
  },
  98,
);
