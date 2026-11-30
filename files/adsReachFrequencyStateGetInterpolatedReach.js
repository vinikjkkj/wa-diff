__d(
  "adsReachFrequencyStateGetInterpolatedReach",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t = e.curve_budget_reach;
      return t.interpolated_reach != null && t.interpolated_reach !== 0
        ? t.interpolated_reach
        : e.external_reach;
    }
    i.default = e;
  },
  66,
);
