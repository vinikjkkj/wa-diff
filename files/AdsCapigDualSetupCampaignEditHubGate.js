__d(
  "AdsCapigDualSetupCampaignEditHubGate",
  ["AdsPreflightRecommendationHubCapiEventCoverageApplied", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e ? r("qex")._("1615") : r("qex")._("1680");
      return t === !0;
    }
    function s(e) {
      return (e == null ? void 0 : e.isAccountOwnedPixel) === !0
        ? e.canOnboardAccountPixel === !0 &&
            !o(
              "AdsPreflightRecommendationHubCapiEventCoverageApplied",
            ).isCapiEventCoverageUpsellApplied("pixel:" + String(e.pixelId))
        : (e == null ? void 0 : e.isCapigDualSetupEligible) === !0 &&
            !o(
              "AdsPreflightRecommendationHubCapiEventCoverageApplied",
            ).isCapiEventCoverageUpsellApplied(String(e.businessId));
    }
    function u(t) {
      return s(t) && e(!0);
    }
    ((l.isInCapigDualSetupCampaignEditTreatment = e),
      (l.isCapigDualSetupCampaignEditCandidate = s),
      (l.isCapigDualSetupCampaignEditRecommendationInHub = u));
  },
  98,
);
