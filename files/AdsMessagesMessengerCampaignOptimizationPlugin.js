__d(
  "AdsMessagesMessengerCampaignOptimizationPlugin",
  [
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsMessagesCampaignOptimizationPlugin",
    "AdsPromotedObjectTypes",
    "CTMAdsOptimizationStoreUtils",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends(
        {},
        r("AdsMessagesCampaignOptimizationPlugin"),
        {
          type: "campaign/optimization",
          key: "messages/messenger",
          pivots: {
            objective: r("AdsAPIObjectives").MESSAGES,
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
                  "AdsMessagesCampaignOptimizationPlugin",
                ).getDefaultConversionWindowLength(t, n, a);
          },
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
