__d(
  "adsReachFrequencyStateIsVideoView15SecondsBuying",
  [
    "AdsAPIObjectives",
    "AdsReachFrequencyOptimizationEvents",
    "adsReachFrequencyStateGetEvent",
    "adsReachFrequencyStateGetNullableObjective",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        r("adsReachFrequencyStateGetNullableObjective")(e) ===
          r("AdsAPIObjectives").VIDEO_VIEWS &&
        r("adsReachFrequencyStateGetEvent")(e) ===
          r("AdsReachFrequencyOptimizationEvents").VIDEO_VIEW_15_SECONDS
      );
    }
    l.default = e;
  },
  98,
);
