__d(
  "AdsDraftDraftSyncCompletedDataAction",
  [
    "AdsDraftDraftSyncCompletedDataReducerPlugin",
    "AdsPEEditorPaneSyncStateUIProvider",
    "AdsPreFlightRecommendationHubRequestIDProvider",
    "AdsPreFlightRecommendationHubRequestIDReducerPlugin",
    "AdsPreflightRecommendationHubDraftSyncCompletedReducerPlugin",
    "AdsPreflightRecommendationHubDraftSyncRequestIDProvider",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsDraftDraftSyncCompletedDataReducerPlugin"),
            n("AdsPEEditorPaneSyncStateUIProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsPreFlightRecommendationHubRequestIDReducerPlugin"),
            n("AdsPreFlightRecommendationHubRequestIDProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsPreflightRecommendationHubDraftSyncCompletedReducerPlugin"),
            n("AdsPreflightRecommendationHubDraftSyncRequestIDProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsDraft.DRAFT.SYNC_COMPLETED",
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
