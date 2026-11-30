__d(
  "AdsHelpTrayOpenGuidedFixPolicyDetailAction",
  [
    "AdsHelpTrayOpenGuidedFixPolicyDetailReducerPlugin",
    "AdsHelpTrayUIProvider",
    "Laminar",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsHelpTrayOpenGuidedFixPolicyDetailReducerPlugin"),
            n("AdsHelpTrayUIProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_HELP_TRAY_OPEN_GUIDED_FIX_POLICY_DETAIL",
      void 0,
      function () {
        return r("vulture")("HUcXGl6JnU2ier2eZ1d6m1gcoM0=");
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
