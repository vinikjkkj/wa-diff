__d(
  "ShopsAdsAdapterCampaignRulePlugins",
  [
    "AdsPluginProbes",
    "ShopsAdsAdapterCampaignAudienceRulePlugin",
    "ShopsAdsAdapterCampaignConversionOptimizationRulePlugin",
    "ShopsAdsAdapterCampaignDestinationTypeRulePlugin",
    "ShopsAdsAdapterCampaignPlacementsRulePlugin",
    "ShopsAdsAdapterCampaignPromotedObjectRulePlugin",
    "ShopsAdsAdapterCampaignShopLevelActivationBudgetAndDurationRulePlugin",
    "ShopsAdsAdapterConversionCampaignPromotedObjectRulePlugin",
    "ShopsAdsAdapterPCSCampaignPromotedObjectRulePlugin",
    "adsPluginsFactory",
    "vulture",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("AdsPluginProbes").probePlugin,
      l = n("adsPluginsFactory")(function () {
        return [
          n("ShopsAdsAdapterCampaignAudienceRulePlugin"),
          n(
            "ShopsAdsAdapterCampaignShopLevelActivationBudgetAndDurationRulePlugin",
          ),
          n("ShopsAdsAdapterConversionCampaignPromotedObjectRulePlugin"),
          n("ShopsAdsAdapterCampaignDestinationTypeRulePlugin"),
          n("ShopsAdsAdapterPCSCampaignPromotedObjectRulePlugin"),
          e(n("ShopsAdsAdapterCampaignPlacementsRulePlugin"), function () {
            return n("vulture")("jVd-FF3ezDG42DT8VGuuXoRD3Nk=");
          }),
          n("ShopsAdsAdapterCampaignPromotedObjectRulePlugin"),
          n("ShopsAdsAdapterCampaignConversionOptimizationRulePlugin"),
        ];
      });
    a.exports = l;
  },
  null,
);
