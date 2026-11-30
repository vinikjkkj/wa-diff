__d(
  "AdsIntelligentComponentsTimerStopAction",
  [
    "AdsIntelligentComponentsTimerProvider",
    "AdsIntelligentComponentsTimerStopReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsIntelligentComponentsTimerStopReducerPlugin"),
            n("AdsIntelligentComponentsTimerProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsIntelligentComponents.STOP_TIMER",
      "laminar",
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
