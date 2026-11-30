__d(
  "AdsTargetFrequencyBulkEditSetPredictionIdAction",
  [
    "AdsTargetFrequencyBulkEditPredictionIdProvider",
    "AdsTargetFrequencyBulkEditSetPredictionIdReducerPlugin",
    "Laminar",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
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
      function () {
        return r("vulture")("hhnoOBSD3xfqwGZng-a31u65vqU=");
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
