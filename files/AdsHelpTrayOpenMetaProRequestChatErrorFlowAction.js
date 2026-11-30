__d(
  "AdsHelpTrayOpenMetaProRequestChatErrorFlowAction",
  [
    "AdsHelpTrayOpenMetaProRequestChatErrorFlowReducerPlugin",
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
            n("AdsHelpTrayOpenMetaProRequestChatErrorFlowReducerPlugin"),
            n("AdsHelpTrayUIProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_HELP_TRAY_OPEN_MAETA_PRO_REQUEST_CHAT_ERROR",
      void 0,
      function () {
        return r("vulture")("wJ07X9izC79U04ll_FXwCXspUeY=");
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
