__d(
  "AdsReachFrequencyFlowSetPredictionPendingAction",
  [
    "AdsReachFrequencyHideMetricsComparisonOnPendingPredictionReducerPlugin",
    "AdsReachFrequencyToggleMetricsComparisonDataProvider",
    "AdsReservationPendingPredictionCampaignIDsProvider",
    "AdsReservationPendingPredictionCampaignIDsReducerPlugin",
    "AdsReservationPredictionPendingStatusProvider",
    "AdsReservationPredictionPendingStatusReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n(
              "AdsReachFrequencyHideMetricsComparisonOnPendingPredictionReducerPlugin",
            ),
            n("AdsReachFrequencyToggleMetricsComparisonDataProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsReservationPendingPredictionCampaignIDsReducerPlugin"),
            n("AdsReservationPendingPredictionCampaignIDsProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsReservationPredictionPendingStatusReducerPlugin"),
            n("AdsReservationPredictionPendingStatusProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsReachFrequencyFlow.SET_PREDICTION_PENDING",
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
