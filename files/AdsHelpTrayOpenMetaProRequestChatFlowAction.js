__d(
  "AdsHelpTrayOpenMetaProRequestChatFlowAction",
  [
    "AdsHelpTrayOpenMetaProRequestChatFlowReducerPlugin",
    "AdsHelpTrayUIProvider",
    "AdsOsmipCloseProactivePromptUponCTAClickReducerPlugin",
    "AdsOsmipProvider",
    "Laminar",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsHelpTrayOpenMetaProRequestChatFlowReducerPlugin"),
            n("AdsHelpTrayUIProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsOsmipCloseProactivePromptUponCTAClickReducerPlugin"),
            n("AdsOsmipProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_HELP_TRAY_OPEN_MAETA_PRO_REQUEST_CHAT",
      void 0,
      function () {
        return r("vulture")("Yk8DcbS6x_ET9i2aOVYzakULs90=");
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
