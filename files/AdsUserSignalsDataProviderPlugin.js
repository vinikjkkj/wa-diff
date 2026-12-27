__d(
  "AdsUserSignalsDataProviderPlugin",
  ["SignalsLaminarHelpers", "adsEventsManagerLoadUserSignals", "immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("immutable").Record({
        appCursor: null,
        businessAssetGroupID: null,
        businessID: null,
        customConversionCursor: null,
        dataSetCursor: null,
        pixelCursor: null,
        queryString: null,
      }),
      s = {
        initialState: o("SignalsLaminarHelpers").createLoadObjectMap(
          r("adsEventsManagerLoadUserSignals"),
          function (t) {
            return e(t);
          },
        ),
      },
      u = s;
    l.default = u;
  },
  98,
);
