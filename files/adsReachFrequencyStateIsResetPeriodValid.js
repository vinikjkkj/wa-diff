__d(
  "adsReachFrequencyStateIsResetPeriodValid",
  [
    "AdsReachFrequencyFrequencyConstants",
    "adsReachFrequencyStateGetHasInstagramPlacementOnly",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a) {
      if (r("adsReachFrequencyStateGetHasInstagramPlacementOnly")(e)) {
        var i =
          (n - 1) *
            o("AdsReachFrequencyFrequencyConstants")
              .MIN_INSTAGRAM_RESET_PERIOD_PER_IMPRESSION +
          1;
        return t >= i && t <= a;
      } else return t <= a;
    }
    l.default = e;
  },
  98,
);
