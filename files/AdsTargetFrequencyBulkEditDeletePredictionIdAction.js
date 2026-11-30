__d(
  "AdsTargetFrequencyBulkEditDeletePredictionIdAction",
  [
    "AdsTargetFrequencyBulkEditDeletePredictionIdReducerPlugin",
    "AdsTargetFrequencyBulkEditPredictionIdProvider",
    "Laminar",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsTargetFrequencyBulkEditDeletePredictionIdReducerPlugin"),
            n("AdsTargetFrequencyBulkEditPredictionIdProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsTargetFrequencyBulkEditDeletePredictionIdActionPlugin",
      void 0,
      function () {
        return r("vulture")("C_iGw9YkwIyyMnVETGRSzQTImJs=");
      },
      function (e) {
        return function (n, r) {
          e(n, r);
        };
      },
    );
    i.exports = e;
  },
  34,
);
