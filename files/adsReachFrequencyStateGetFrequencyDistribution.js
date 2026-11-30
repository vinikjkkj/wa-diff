__d(
  "adsReachFrequencyStateGetFrequencyDistribution",
  [
    "AdsReachFrequencyMetricUtils",
    "adsReachFrequencyStateGetDistributionByReachValue",
    "getByPath",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = r("getByPath")(e, [
          "previous_prediction",
          "frequency_distribution_map",
        ]),
        n = o("AdsReachFrequencyMetricUtils").getEffectiveReach(e);
      return n && t && t.length > 0
        ? r("adsReachFrequencyStateGetDistributionByReachValue")(n, t, !0)
        : [];
    }
    l.default = e;
  },
  98,
);
