__d(
  "AdsUEditorCampaignRFChangeDestinationAction",
  [
    "AdsCFCampaignProvider",
    "AdsReservationPredictionObjectStorySpecProvider",
    "AdsReservationPredictionObjectStorySpecReducerPlugin",
    "AdsUEditorCampaignRFChangeDestinationReducerPlugin",
    "Laminar",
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
          n("Laminar").__createReducer(
            n("AdsUEditorCampaignRFChangeDestinationReducerPlugin"),
            n("AdsCFCampaignProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsReachFrequencyFlow.CHANGE_DESTINATION",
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
