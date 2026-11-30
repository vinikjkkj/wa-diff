__d(
  "AdsCFCampaignGroupRecordProvider",
  ["AdsCFCampaignGroupRecordProviderPlugin", "Laminar"],
  function (t, n, r, o, a, i) {
    "use strict";
    a.exports = n("Laminar").__createProvider(
      n("AdsCFCampaignGroupRecordProviderPlugin"),
      "AdsCFCampaignGroupRecordProviderPlugin",
      function () {
        return [];
      },
      ["AdsCFCampaignGroupRecordRegistry"],
      function (e) {
        return function (n, r) {
          e(n, r);
        };
      },
    );
  },
  null,
);
