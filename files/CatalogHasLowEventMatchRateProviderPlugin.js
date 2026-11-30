__d(
  "CatalogHasLowEventMatchRateProviderPlugin",
  [
    "AsyncTypedRequest",
    "XSignalsCatalogEventMatchRateControllerRouteBuilder",
    "loadObjectMapProvider",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        initialState: r("loadObjectMapProvider").keyed(
          function (e) {
            return new (r("AsyncTypedRequest"))(
              r("XSignalsCatalogEventMatchRateControllerRouteBuilder").buildURL(
                { catalog_id: e.catalog_id },
              ),
            ).promisePayload();
          },
          function (e) {
            return JSON.stringify(e);
          },
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
