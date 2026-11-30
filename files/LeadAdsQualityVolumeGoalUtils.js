__d(
  "LeadAdsQualityVolumeGoalUtils",
  ["AdsAPIOptimizationGoals"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e === "max_volume"
        ? r("AdsAPIOptimizationGoals").LEAD_GENERATION
        : r("AdsAPIOptimizationGoals").QUALITY_LEAD;
    }
    function s(e) {
      return e === r("AdsAPIOptimizationGoals").QUALITY_LEAD
        ? "max_quality"
        : "max_volume";
    }
    ((l.getOptimizationGoalForQualityVolumeSetting = e),
      (l.getDefaultQVPSettingForOptimizationGoal = s));
  },
  98,
);
