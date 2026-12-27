__d(
  "SignalsS2SSetupFlowAccessTokenResetAction",
  [
    "Laminar",
    "SignalsS2SSetupFlowAccessTokenDataProvider",
    "SignalsS2SSetupFlowAccessTokenResetReducerPlugin",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("SignalsS2SSetupFlowAccessTokenResetReducerPlugin"),
            n("SignalsS2SSetupFlowAccessTokenDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "SIGNALS_S2S_SETUP_FLOW.ACCESS_TOKEN_RESET",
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
