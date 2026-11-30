__d(
  "adsCFGetCampaignPlugin",
  [
    "AdsAPICampaignRecordUtils",
    "AdsCFCampaignPluginResolver",
    "AdsODAXUtils",
    "AdsPCAUnificationUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n,
        a = o("AdsAPICampaignRecordUtils").getPromotedObjectType(
          e.objective,
          t,
        ),
        i = (n = t.promoted_object) == null ? void 0 : n.full_funnel_objective;
      return r("AdsCFCampaignPluginResolver").resolve({
        objective: o("AdsODAXUtils").maybeTranslateObjective(
          i || e.objective,
          a,
          t.optimization_goal,
        ),
        promotedObjectType: a,
        isODAXSalesCatalog:
          !o("AdsPCAUnificationUtils").isPcaUnificationEnabled(e) &&
          o("AdsODAXUtils").isODAXSalesCatalogCampaignGroup(e),
      });
    }
    l.default = e;
  },
  98,
);
