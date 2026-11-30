__d(
  "AdsWebAndAppSpendersDefaultingUtils",
  ["AdsAPIObjectives", "SharedSmartDefaultVariables", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("qex")._("4572") === !0;
    }
    function s() {
      r("qex")._("4627");
    }
    function u(e) {
      var t = e.createdInCF,
        n = e.objective;
      !t ||
        !o(
          "SharedSmartDefaultVariables",
        ).getEligibleSalesWebAndAppSpendersDefaulting() ||
        (o(
          "SharedSmartDefaultVariables",
        ).setEligibleSalesWebAndAppSpendersDefaulting(!1),
        n === r("AdsAPIObjectives").OUTCOME_SALES && s());
    }
    ((l.isWebAndAppSpendersDefaultingEnabled = e),
      (l.logWebAndAppSpendersDefaultingExposure = s),
      (l.maybeLogExposureForWebAndAppSpendersDefaulting = u));
  },
  98,
);
