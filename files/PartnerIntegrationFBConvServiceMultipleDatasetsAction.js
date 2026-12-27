__d(
  "PartnerIntegrationFBConvServiceMultipleDatasetsAction",
  [
    "Laminar",
    "PartnerIntegrationFBConvServiceAWSConfigProvider",
    "PartnerIntegrationFBConvServiceAWSReducerPlugins",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("PartnerIntegrationFBConvServiceAWSReducerPlugins")
              .onUpdateAutoConfigDatasetIds,
            n("PartnerIntegrationFBConvServiceAWSConfigProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "PartnerIntegrationFBConvServiceMultipleDatasetsActionPlugin",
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
