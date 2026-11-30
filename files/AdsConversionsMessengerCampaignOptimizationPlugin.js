__d(
  "AdsConversionsMessengerCampaignOptimizationPlugin",
  [
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsConversionsCampaignOptimizationPlugin",
    "AdsPromotedObjectTypes",
    "CTMAdsOptimizationStoreUtils",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends(
        {},
        r("AdsConversionsCampaignOptimizationPlugin"),
        {
          type: "campaign/optimization",
          key: "conversions/messenger",
          pivots: {
            objective: r("AdsAPIObjectives").CONVERSIONS,
            promotedObjectType: r("AdsPromotedObjectTypes").MESSENGER,
          },
          getDefaultConversionWindowLength: function (t, n, a) {
            return t ===
              r("AdsAPIOptimizationGoals").MESSAGING_PURCHASE_CONVERSION &&
              o(
                "CTMAdsOptimizationStoreUtils",
              ).getIsEligibleForCTMPOLAWDefaulting(a) &&
              r("qex")._("4020") === !0
              ? 7
              : r(
                  "AdsConversionsCampaignOptimizationPlugin",
                ).getDefaultConversionWindowLength(t, n, a);
          },
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
