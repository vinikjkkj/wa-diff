__d(
  "AdsHelpTrayOpenGuidedFixRestrictionInfoAction",
  [
    "AdsHelpTrayOpenGuidedFixRestrictionInfoReducerPlugin",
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
            n("AdsHelpTrayOpenGuidedFixRestrictionInfoReducerPlugin"),
            n("AdsHelpTrayUIProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_HELP_TRAY_OPEN_GUIDED_FIX_RESTRICTION_INFO",
      void 0,
      function () {
        return r("vulture")("TcKsFRoZTA57bV6uLD232QFuLB0=");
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
