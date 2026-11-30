__d(
  "adsReachFrequencyStateGetRestrictedFormatsVector",
  [
    "AdsReachFrequencyCreativeFormatUtils",
    "adsReachFrequencyStateGetObjective",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return o("AdsReachFrequencyCreativeFormatUtils").getEffectiveVector(
        e.storyEventType || 0,
        r("adsReachFrequencyStateGetObjective")(e),
        e.optimizationGoal,
      );
    }
    l.default = e;
  },
  98,
);
