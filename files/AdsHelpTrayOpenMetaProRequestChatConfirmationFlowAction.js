__d(
  "AdsHelpTrayOpenMetaProRequestChatConfirmationFlowAction",
  [
    "AdsHelpTrayOpenMetaProRequestChatConfirmationFlowReducerPlugin",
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
            n("AdsHelpTrayOpenMetaProRequestChatConfirmationFlowReducerPlugin"),
            n("AdsHelpTrayUIProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_HELP_TRAY_OPEN_MAETA_PRO_REQUEST_CHAT_CONFIRMATION",
      void 0,
      function () {
        return r("vulture")("RlI3Jfcc-FgegIYhUNUY4c604GM=");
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
