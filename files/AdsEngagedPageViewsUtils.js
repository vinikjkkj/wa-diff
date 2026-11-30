__d(
  "AdsEngagedPageViewsUtils",
  ["AdsAPIObjectives", "AdsPromotedObjectTypes", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([r("AdsPromotedObjectTypes").WEBSITE]);
    function s(t, n) {
      return n === r("AdsAPIObjectives").LINK_CLICKS && u() && e.has(t);
    }
    function u() {
      return r("gkx")("12510");
    }
    ((l.canSeeOptimizationGoalInDropdown = s),
      (l.canSeeEngagedPageViewOptimizationGoal = u));
  },
  98,
);
