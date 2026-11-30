__d(
  "AdsReachFrequencyOptimizationUtils",
  [
    "AdsReachFrequencyOptimizationEvents",
    "AdsReachFrequencyVideoViewLengthConstraint",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      switch (e) {
        case r("AdsReachFrequencyOptimizationEvents").IMPRESSION_15_SECONDS:
        case r("AdsReachFrequencyOptimizationEvents").VIDEO_VIEW_15_SECONDS:
          return r("AdsReachFrequencyVideoViewLengthConstraint").VIDEO_VIEW_15S;
        case r("AdsReachFrequencyOptimizationEvents").VIDEO_VIEW_2_SECONDS:
          return r("AdsReachFrequencyVideoViewLengthConstraint").MRC_2S;
        case r("AdsReachFrequencyOptimizationEvents").IMPRESSION_10_SECONDS:
          return r("AdsReachFrequencyVideoViewLengthConstraint").VIDEO_VIEW_10S;
      }
    }
    l.getOptimizationFromEvent = e;
  },
  98,
);
