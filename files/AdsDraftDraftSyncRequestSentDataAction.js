__d(
  "AdsDraftDraftSyncRequestSentDataAction",
  [
    "AdsPreflightRecommendationHubDraftSyncRequestIDProvider",
    "AdsPreflightRecommendationHubDraftSyncStartedReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsPreflightRecommendationHubDraftSyncStartedReducerPlugin"),
            n("AdsPreflightRecommendationHubDraftSyncRequestIDProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsDraft.DRAFT.SYNC_REQUEST_SENT",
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
