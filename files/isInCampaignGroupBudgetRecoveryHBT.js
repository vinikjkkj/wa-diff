__d(
  "isInCampaignGroupBudgetRecoveryHBT",
  ["AdsAccountStore", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e;
      return (
        r("gkx")("8288") &&
        !r("gkx")("30242") &&
        ((e = r("AdsAccountStore").getSelectedAccount().getValue()) == null
          ? void 0
          : e.cas_segment) === "Tail"
      );
    }
    l.default = e;
  },
  98,
);
