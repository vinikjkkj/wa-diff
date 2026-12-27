__d(
  "WhatsAppBusinessApiBusinessLoginStateLogFunnelAction",
  [
    "Laminar",
    "WhatsAppBusinessApiBusinessLoginStateLogFunnelReducerPlugin",
    "WhatsAppBusinessApiBusinessLoginStateProvider",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("WhatsAppBusinessApiBusinessLoginStateLogFunnelReducerPlugin"),
            n("WhatsAppBusinessApiBusinessLoginStateProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "WhatsAppBusinessApiBusinessLoginStateLogFunnelActionPlugin",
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
