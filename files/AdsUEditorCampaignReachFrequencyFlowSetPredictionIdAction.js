__d(
  "AdsUEditorCampaignReachFrequencyFlowSetPredictionIdAction",
  [
    "AdsCFCampaignProvider",
    "AdsReservationPredictionObjectStorySpecProvider",
    "AdsReservationPredictionObjectStorySpecReducerPlugin",
    "AdsUEditorCampaignReachFrequencyFlowSetPredictionIdReducerPlugin",
    "Laminar",
    "ifRequired_FOR_LAMINAR_CODEGEN",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsReservationPredictionObjectStorySpecReducerPlugin"),
            n("AdsReservationPredictionObjectStorySpecProvider"),
            {},
            "",
          ),
          n("ifRequired_FOR_LAMINAR_CODEGEN")(
            "AdsUEditorAdgroupReservationFlowSetObjectStorySpecReducerPlugin",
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
            n(
              "AdsUEditorCampaignReachFrequencyFlowSetPredictionIdReducerPlugin",
            ),
            n("AdsCFCampaignProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsReachFrequencyFlow.SET_PREDICTION_ID",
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
