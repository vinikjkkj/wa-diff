__d(
  "AdsEventsManagerConversionsAPIGatewaySetupFocusedModalStateAction",
  [
    "AdsEventsManagerConversionsAPIGatewaySetupFocusedModalDataProvider",
    "AdsEventsManagerConversionsAPIGatewaySetupFocusedModalStateReducerPlugins",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n(
              "AdsEventsManagerConversionsAPIGatewaySetupFocusedModalStateReducerPlugins",
            ).onLoaded,
            n(
              "AdsEventsManagerConversionsAPIGatewaySetupFocusedModalDataProvider",
            ),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsEventsManagerConversionsAPIGatewaySetupFocusedModalStateActionPlugin",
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
