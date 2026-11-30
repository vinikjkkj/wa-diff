__d(
  "AdsSeasonalityAutomaticDefaultBudgets",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Map();
    function l(e, t) {
      return String(e) + ":" + (t ? "L3" : "L2");
    }
    function s(t, n, r) {
      e.set(l(t, n), r);
    }
    function u(t, n) {
      return e.get(l(t, n));
    }
    ((i.recordAutomaticDefaultDailyBudget = s),
      (i.getAutomaticDefaultDailyBudget = u));
  },
  66,
);
