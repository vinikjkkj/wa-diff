__d(
  "AdsTargetFrequencyBulkEditSetPredictionIdAction",
  [
    "AdsTargetFrequencyBulkEditPredictionIdProvider",
    "AdsTargetFrequencyBulkEditSetPredictionIdReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsTargetFrequencyBulkEditSetPredictionIdReducerPlugin"),
            n("AdsTargetFrequencyBulkEditPredictionIdProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsTargetFrequencyBulkEditSetPredictionIdActionPlugin",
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
