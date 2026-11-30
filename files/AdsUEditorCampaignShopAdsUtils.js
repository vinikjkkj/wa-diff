__d(
  "AdsUEditorCampaignShopAdsUtils",
  ["AdsAPIObjectives", "AdsODAXUtils", "AdsPromotedObjectTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = o("AdsODAXUtils").maybeTranslateObjective(
        e.objective,
        r("AdsPromotedObjectTypes").WEB_AND_SHOP,
      );
      switch (t) {
        case o("AdsAPIObjectives").CONVERSIONS:
        case o("AdsAPIObjectives").PRODUCT_CATALOG_SALES:
          return !0;
        default:
          return !1;
      }
    }
    l.isShopsAdsIncentiveProgramEligible = e;
  },
  98,
);
