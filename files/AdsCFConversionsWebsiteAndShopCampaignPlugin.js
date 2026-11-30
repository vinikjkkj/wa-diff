__d(
  "AdsCFConversionsWebsiteAndShopCampaignPlugin",
  [
    "AdsAPIObjectives",
    "AdsCFCampaignUtils",
    "AdsCFConversionsCampaignPlugin",
    "AdsCFDefaultCampaignPlugin",
    "AdsPromotedObjectTypes",
    "AdsTargetingAccountControlInfoUtils",
    "AdsTargetingPGDIndividualSettingUtils",
    "maybeApplyConversionLocations",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends(
        {},
        r("AdsCFDefaultCampaignPlugin"),
        r("AdsCFConversionsCampaignPlugin"),
        {
          type: "campaign",
          key: "conversions-website-and-shop",
          pivots: {
            objective: r("AdsAPIObjectives").CONVERSIONS,
            promotedObjectType: r("AdsPromotedObjectTypes").WEB_AND_SHOP,
          },
          mergeDependenciesToCampaign: function (t, n) {
            var e = r(
              "AdsCFConversionsCampaignPlugin",
            ).mergeDependenciesToCampaign(t, n);
            return (
              (e = o(
                "AdsCFCampaignUtils",
              ).maybeApplyAdvantageAudienceCampaignMutations(
                e,
                n.regulatedCategories,
                n.buyingType,
              )),
              (e = o(
                "AdsTargetingAccountControlInfoUtils",
              ).maybeApplyDefaultBusinessConstraints(
                n.account,
                e,
                n == null ? void 0 : n.regulatedCategories,
              )),
              (e = o(
                "AdsTargetingPGDIndividualSettingUtils",
              ).maybeApplyTargetingAutomationIndividualSetting(
                n.account,
                e,
                n == null ? void 0 : n.objective,
                n == null ? void 0 : n.regulatedCategories,
              )),
              (e = o(
                "maybeApplyConversionLocations",
              ).maybeApplyConversionLocations(
                e,
                r("AdsPromotedObjectTypes").WEB_AND_SHOP,
              )),
              e
            );
          },
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
