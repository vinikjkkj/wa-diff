__d(
  "AdsUEditorCampaignDeliveryChangeOptimizationGoalAction",
  [
    "AdsAuctionFrequencyControlProvider",
    "AdsAuctionFrequencyControlReducerPlugins",
    "AdsCFCampaignProvider",
    "AdsDeliveryZeroConversionStatusNoticeCardStatusProvider",
    "AdsPreventativeGuidanceChangeOptimizationGoalChangeStatusNoticeCardStatusReducerPlugin",
    "AdsTargetFrequencyInAuctionPredictionStatusProvider",
    "AdsUEditorCampaignDeliveryChangeOptimizationGoalReducerPlugin",
    "AdsUEditorCampaignTargetFrequencyInAuctionClearPredictionStatusReducerPlugin",
    "Laminar",
    "ifRequired_FOR_LAMINAR_CODEGEN",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsAuctionFrequencyControlReducerPlugins").selectFrequencyOption,
            n("AdsAuctionFrequencyControlProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n(
              "AdsPreventativeGuidanceChangeOptimizationGoalChangeStatusNoticeCardStatusReducerPlugin",
            ),
            n("AdsDeliveryZeroConversionStatusNoticeCardStatusProvider"),
            {},
            "",
          ),
          n("ifRequired_FOR_LAMINAR_CODEGEN")(
            "AdsUEditorAdgroupCampaignUpdateDeliveryOptimizationGoalReducerPlugin",
            function (e) {
              return n("ifRequired_FOR_LAMINAR_CODEGEN")(
                "AdsCFAdgroupDataProvider",
                function (t) {
                  return n("Laminar").__createReducer(e, t, {}, "");
                },
              );
            },
          ),
          n("Laminar").__createReducer(
            n("AdsUEditorCampaignDeliveryChangeOptimizationGoalReducerPlugin"),
            n("AdsCFCampaignProvider"),
            {},
            "",
          ),
          n("ifRequired_FOR_LAMINAR_CODEGEN")(
            "AdsUEditorCampaignGroupDisabledBudgetFlexOnOptimizationGoalChangeReducerPlugin",
            function (e) {
              return n("ifRequired_FOR_LAMINAR_CODEGEN")(
                "AdsCFCampaignGroupRecordProvider",
                function (t) {
                  return n("Laminar").__createReducer(e, t, {}, "");
                },
              );
            },
          ),
          n("Laminar").__createReducer(
            n(
              "AdsUEditorCampaignTargetFrequencyInAuctionClearPredictionStatusReducerPlugin",
            ),
            n("AdsTargetFrequencyInAuctionPredictionStatusProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsUEditorCampaignDeliveryChangeOptimizationGoalActionPlugin",
      void 0,
      void 0,
      function (e) {
        return function (n, r) {
          e(n, r);
        };
      },
    );
    a.exports = e;
  },
  null,
);
