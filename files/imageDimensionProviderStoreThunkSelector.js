__d(
  "imageDimensionProviderStoreThunkSelector",
  ["AdsImageDimensionProvider", "adsCreateStoreThunkSelector"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("AdsImageDimensionProvider").toFluxStore(),
      s = r("adsCreateStoreThunkSelector")(e, function (t) {
        return e.getState().get(t);
      });
    l.default = s;
  },
  98,
);
