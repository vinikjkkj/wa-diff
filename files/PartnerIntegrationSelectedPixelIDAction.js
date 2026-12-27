__d(
  "PartnerIntegrationSelectedPixelIDAction",
  [
    "AdsPixelPartnerIntegrationSelectedPixelIDReducerPlugin",
    "AdsPixelProvider",
    "Laminar",
    "PartnerIntegrationSelectedPixelIDDataProvider",
    "PartnerIntegrationSelectedPixelIDReducerPlugin",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsPixelPartnerIntegrationSelectedPixelIDReducerPlugin"),
            n("AdsPixelProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("PartnerIntegrationSelectedPixelIDReducerPlugin"),
            n("PartnerIntegrationSelectedPixelIDDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "SIGNALS_PARTNER_INTEGRATIONS_PIXEL.SELECTED",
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
