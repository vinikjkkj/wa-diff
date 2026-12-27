__d(
  "SignalsS2SSetupFlowSelectedPixelIDAction",
  [
    "Laminar",
    "SignalsS2SSetupFlowSelectedPixelIDDataProvider",
    "SignalsS2SSetupFlowSelectedPixelIDReducerPlugin",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("SignalsS2SSetupFlowSelectedPixelIDReducerPlugin"),
            n("SignalsS2SSetupFlowSelectedPixelIDDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "SIGNALS_S2S_SETUP.SELECT_PIXEL",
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
