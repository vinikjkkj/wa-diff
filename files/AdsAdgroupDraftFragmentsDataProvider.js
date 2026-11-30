__d(
  "AdsAdgroupDraftFragmentsDataProvider",
  ["AdsAdgroupDraftFragmentsDataProviderPlugin", "Laminar"],
  function (t, n, r, o, a, i) {
    "use strict";
    a.exports = n("Laminar").__createProvider(
      n("AdsAdgroupDraftFragmentsDataProviderPlugin"),
      "AdsAdgroupDraftFragmentsDataProviderPlugin",
      function () {
        return [];
      },
      ["AdsAdgroupDraftFragmentsRegistry"],
      function (e) {
        return function (n, r) {
          e(n, r);
        };
      },
    );
  },
  null,
);
