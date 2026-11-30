__d(
  "ProductCatalogAllProductsProductSetDataProviderPlugin",
  ["ProductCatalogAPIClient", "loadObjectMapProvider"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        initialState: r(
          "loadObjectMapProvider",
        ).withSingleKeyLoader_USE_SPARINGLY(function (e) {
          return r(
            "ProductCatalogAPIClient",
          ).fetchAllProductsProductSetWithEdge(e);
        }),
      },
      s = e;
    l.default = s;
  },
  98,
);
