__d(
  "adsReachFrequencyStateDoesStoryEventTypeDiffer",
  ["AdsReachFrequencyCreativeFormatUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return !o("AdsReachFrequencyCreativeFormatUtils").areVectorsEqual(
        e.lastStoryEventType || 0,
        e.storyEventType || 0,
        e.objective,
        e.optimizationGoal,
      );
    }
    l.default = e;
  },
  98,
);
