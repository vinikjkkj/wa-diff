__d(
  "AdsDraftDraftPublishDataAction",
  [
    "AdsBudgetScalingPublishLoggerPlugin",
    "AdsDraftDraftPublishDataReducerPlugin",
    "AdsDraftDraftPublishReducerPlugin",
    "AdsDraftPublishAdsDraftDraftPublishDataReducerPlugin",
    "AdsDraftPublishDataProvider",
    "AdsDraftPublishProvider",
    "AdsDraftPublishReducerPlugins",
    "AdsDraftPublishingManagerProvider",
    "AdsDraftPublishingManagerPublishInitReducerPlugin",
    "AdsExperimentsInitLightweightTestCreationOnPublishReducerPlugin",
    "AdsExperimentsLightweightTestCreationProvider",
    "AdsPECreationUIProvider",
    "AdsPELazyDialogDataProvider",
    "AdsPEOnCloseDialogReducerPlugin",
    "AdsPEReminderDialogProvider",
    "AdsPreviewConsistencyLoggerPlugin",
    "AdsPreviewHubCreativeVariantsPublishContextLoggerPlugin",
    "AdsPromoAdsStickySettingOnPublishLoggerPlugin",
    "AdsReachFrequencyCreationFlowProvider",
    "AdsReachFrequencyRevampCreationFlowReducerPlugins",
    "AdsSABRCTACreationSessionLifecycleLoggerPlugins",
    "AdsToastCardDataProvider",
    "AdsVideoToastCardsDraftPublishReducerPlugin",
    "Laminar",
    "ifRequired_FOR_LAMINAR_CODEGEN",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsDraftDraftPublishDataReducerPlugin"),
            n("AdsPECreationUIProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsDraftDraftPublishReducerPlugin"),
            n("AdsPELazyDialogDataProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsDraftPublishAdsDraftDraftPublishDataReducerPlugin"),
            n("AdsDraftPublishProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsDraftPublishReducerPlugins").PublishRequestedReducerPlugin,
            n("AdsDraftPublishDataProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsDraftPublishingManagerPublishInitReducerPlugin"),
            n("AdsDraftPublishingManagerProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n(
              "AdsExperimentsInitLightweightTestCreationOnPublishReducerPlugin",
            ),
            n("AdsExperimentsLightweightTestCreationProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsPEOnCloseDialogReducerPlugin"),
            n("AdsPEReminderDialogProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsReachFrequencyRevampCreationFlowReducerPlugins")
              .adsDraftDraftPublishFlow,
            n("AdsReachFrequencyCreationFlowProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsVideoToastCardsDraftPublishReducerPlugin"),
            n("AdsToastCardDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        var e;
        return [
          (e = n("Laminar")).__createLogger(
            "AdsBudgetScalingPublishLoggerPlugin",
            n("AdsBudgetScalingPublishLoggerPlugin"),
            {},
          ),
          n("ifRequired_FOR_LAMINAR_CODEGEN")(
            "AdsMgmtStartPublishAnalyticsEventLoggerPlugin",
            function (e) {
              return n("Laminar").__createLogger(
                "AdsMgmtStartPublishAnalyticsEventLoggerPlugin",
                e,
                {},
                ["AdsMgmtRegistry"],
              );
            },
          ),
          e.__createLogger(
            "AdsPreviewConsistencyLoggerPlugin",
            n("AdsPreviewConsistencyLoggerPlugin"),
            {},
          ),
          e.__createLogger(
            "AdsPreviewHubCreativeVariantsPublishContextLoggerPlugin",
            n("AdsPreviewHubCreativeVariantsPublishContextLoggerPlugin"),
            {},
          ),
          e.__createLogger(
            "AdsPromoAdsStickySettingOnPublishLoggerPlugin",
            n("AdsPromoAdsStickySettingOnPublishLoggerPlugin"),
            {},
          ),
          e.__createLogger(
            "AdsSABRCTACreationSessionLifecycleLoggerPlugins.onPublishAttempt",
            n("AdsSABRCTACreationSessionLifecycleLoggerPlugins")
              .onPublishAttempt,
            {},
          ),
        ];
      },
      "AdsDraft.DRAFT.PUBLISH",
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
