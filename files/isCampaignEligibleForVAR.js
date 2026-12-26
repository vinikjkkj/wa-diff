__d(
  "isCampaignEligibleForVAR",
  ["isCampaignBidStrategyEligibleForVAR", "shouldShowVARFieldOnCampaign"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, r, a, i, l, s) {
      return o(
        "isCampaignBidStrategyEligibleForVAR",
      ).isCampaignBidStrategyEligibleForVAR(a, l, s)
        ? o("shouldShowVARFieldOnCampaign").shouldShowVARFieldOnCampaign(
            e,
            t,
            n,
            r,
            i,
          )
        : !1;
    }
    l.isCampaignEligibleForVAR = e;
  },
  98,
);
