__d(
  "isCampaignGroupBudgetRecoveryEligible",
  ["gkx", "isInCampaignGroupBudgetRecoveryHBT", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e = r("qex")._("179") === !0,
        t = r("isInCampaignGroupBudgetRecoveryHBT")() && r("gkx")("30240");
      return e || t;
    }
    l.default = e;
  },
  98,
);
