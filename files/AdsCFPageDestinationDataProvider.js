__d(
  "AdsCFPageDestinationDataProvider",
  ["AdsCFPageDestinationDataProviderPlugin", "Laminar"],
  function (t, n, r, o, a, i) {
    "use strict";
    a.exports = n("Laminar").__createProvider(
      n("AdsCFPageDestinationDataProviderPlugin"),
      "AdsCFPageDestinationDataProviderPlugin",
      function () {
        return [];
      },
      ["AdsCFPageDestinationRegistry"],
      function (e) {
        return function (n, r) {
          e(n, r);
        };
      },
    );
  },
  null,
);
