__d(
  "SignalsS2SSetUpSetScreenAction",
  [
    "Laminar",
    "SignalsS2SSetUpScreenDataProvider",
    "SignalsS2SSetUpSetScreenReducerPlugin",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("SignalsS2SSetUpSetScreenReducerPlugin"),
            n("SignalsS2SSetUpScreenDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "SIGNALS_SSAPI_SETUP_SCREEN",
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
