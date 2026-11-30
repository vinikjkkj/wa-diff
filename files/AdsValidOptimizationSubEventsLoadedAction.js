__d(
  "AdsValidOptimizationSubEventsLoadedAction",
  [
    "AdsValidOptimizationSubEventsDataProvider",
    "AdsValidOptimizationSubEventsLoadedReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsValidOptimizationSubEventsLoadedReducerPlugin"),
            n("AdsValidOptimizationSubEventsDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_VALID_OPTIMIZATION_SUB_EVENTS_LOADED",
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
