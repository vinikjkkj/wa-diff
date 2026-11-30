__d(
  "ProductCatalogOldestProductSetDataProviderPlugin",
  [
    "LoadObjectMap",
    "LoadObjectOperation",
    "ProductCatalogAPIClient",
    "ProductCatalogOldestProductSetLoadedAction",
    "promiseDone",
    "promiseLoadObjectsFromKeys",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      e(function (e) {
        return e.merge(
          Array.from(t.catalogOldestProductSetKeys).map(function (n) {
            return [n, e.get(n).setOperation(t.operation)];
          }),
        );
      });
    }
    var s = {
        initialState: function (n) {
          return r("LoadObjectMap").createKeyed(
            function (t) {
              (e(n, {
                catalogOldestProductSetKeys: t,
                operation: r("LoadObjectOperation").LOADING,
              }),
                r("promiseDone")(
                  r("promiseLoadObjectsFromKeys")(t, function (e) {
                    var t;
                    return r("ProductCatalogAPIClient").fetchOldestProductSet(
                      e.catalogID,
                      (t = e.getNonEmptyIfExists) != null ? t : !1,
                      e.filterBwPSets,
                      e.partner,
                    );
                  }),
                  function (e) {
                    r("ProductCatalogOldestProductSetLoadedAction").dispatch(
                      { productSets: e },
                      {
                        line: "79",
                        module:
                          "ProductCatalogOldestProductSetDataProviderPlugin.js",
                        moduleID: i.id,
                      },
                    );
                  },
                ));
            },
            function (e) {
              return (
                e.catalogID +
                ":" +
                (e.getNonEmptyIfExists === !0 ? "true" : "false") +
                ":" +
                (e.filterBwPSets === !0 ? "true" : "false")
              );
            },
          );
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
