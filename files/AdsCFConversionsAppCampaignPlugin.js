__d(
  "AdsCFConversionsAppCampaignPlugin",
  [
    "AdsAPIObjectives",
    "AdsCFCampaignUtils",
    "AdsCFConversionsCampaignPlugin",
    "AdsCFDefaultCampaignPlugin",
    "AdsCampaignRecordAccessors",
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
          key: "conversions-app",
          pivots: {
            objective: r("AdsAPIObjectives").CONVERSIONS,
            promotedObjectType: r("AdsPromotedObjectTypes").MOBILE_APP,
          },
          mergeDependenciesToCampaign: function (t, n) {
            var e,
              a = n.account,
              i = n.buyingType,
              l = n.customConversionID,
              s = n.customEventType,
              u = n.isMultiAdsDefaultOptInEligibleLoadObject,
              c = n.objective,
              d = n.pixelID,
              m = n.pixelRule,
              p = n.regulatedCategories,
              _ = n.shopAdsIsEligibleForDefaultOptIn,
              f = n.validOptimizationSubEventsByObjective,
              g = r(
                "AdsCFConversionsCampaignPlugin",
              ).mergeDependenciesToCampaign(t, {
                buyingType: i,
                customConversionID: l,
                pixelID: d,
                customEventType: s,
                isMultiAdsDefaultOptInEligibleLoadObject: u,
                pixelRule: m,
                validOptimizationSubEventsByObjective: f,
                shopAdsIsEligibleForDefaultOptIn: _,
              });
            return (
              (g = (e = r("AdsCampaignRecordAccessors")).promoted_object.delete(
                g,
              )),
              (g = e.promoted_object.application_id.set(null, g)),
              (g = e.promoted_object.object_store_url.set(null, g)),
              (g = e.targeting.app_install_state.set("installed", g)),
              (g = o(
                "AdsCFCampaignUtils",
              ).maybeApplyAdvantageAudienceCampaignMutations(g, p, i)),
              (g = o(
                "AdsTargetingAccountControlInfoUtils",
              ).maybeApplyDefaultBusinessConstraints(a, g, p)),
              (g = o(
                "AdsTargetingPGDIndividualSettingUtils",
              ).maybeApplyTargetingAutomationIndividualSetting(a, g, c, p)),
              (g = o(
                "maybeApplyConversionLocations",
              ).maybeApplyConversionLocations(
                g,
                r("AdsPromotedObjectTypes").MOBILE_APP,
              )),
              g
            );
          },
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
