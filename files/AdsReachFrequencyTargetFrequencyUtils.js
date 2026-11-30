__d(
  "AdsReachFrequencyTargetFrequencyUtils",
  ["AdsAPIOptimizationGoals"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function (t) {
      var e,
        n = [
          (e = r("AdsAPIOptimizationGoals")).IMPRESSIONS,
          e.AD_RECALL_LIFT,
          e.THRUPLAY,
          e.SIX_SECOND_VIDEO_VIEWS,
        ];
      return n.includes(t);
    };
    l.isOptimizationGoalSupportedForTargetFrequency = e;
  },
  98,
);
