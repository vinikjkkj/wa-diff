__d(
  "adsGetIsSocialEngagementOptimizationEligible",
  ["AdsAPIObjectives", "AdsAPIOptimizationGoals", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return (
        e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
        t === r("AdsAPIOptimizationGoals").PROFILE_AND_PAGE_ENGAGEMENT &&
        r("qex")._("2941") === !0
      );
    }
    l.default = e;
  },
  98,
);
