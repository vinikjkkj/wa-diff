__d(
  "ProductCatalogOldestProductSetLoadedAction",
  [
    "Laminar",
    "ProductCatalogOldestProductSetDataProvider",
    "ProductCatalogOldestProductSetLoadedReducerPlugin",
    "ProductSetDataProvider",
    "ProductSetOldestProductSetLoadedDataReducerPlugin",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("ProductCatalogOldestProductSetLoadedReducerPlugin"),
            n("ProductCatalogOldestProductSetDataProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("ProductSetOldestProductSetLoadedDataReducerPlugin"),
            n("ProductSetDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "LOADED_OLDEST_PRODUCT_SET",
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
