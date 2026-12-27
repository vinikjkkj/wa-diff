__d(
  "PartnerIntegrationSetupIntegrationTypeAction",
  [
    "Laminar",
    "PartnerIntegrationSetupIntegrationTypeDataProvider",
    "PartnerIntegrationSetupIntegrationTypeReducerPlugin",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("PartnerIntegrationSetupIntegrationTypeReducerPlugin"),
            n("PartnerIntegrationSetupIntegrationTypeDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "PARTNER_INTEGRATION.SETUP.INTEGRATION_TYPE",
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
