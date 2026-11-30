__d(
  "AdsReachFrequencySavePreviousPointAction",
  [
    "AdsReachFrequencySavePreviousPointDataProvider",
    "AdsReachFrequencySavePreviousPointReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsReachFrequencySavePreviousPointReducerPlugin"),
            n("AdsReachFrequencySavePreviousPointDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_REACH_FREQUENCY_SAVE_PREVIOUS_POINT",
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
