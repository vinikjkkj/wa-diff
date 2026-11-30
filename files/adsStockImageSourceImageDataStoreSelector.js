__d(
  "adsStockImageSourceImageDataStoreSelector",
  ["AdsStockImageSourceImageDataStore", "adsCreateStoreThunkSelector"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateStoreThunkSelector")(
      r("AdsStockImageSourceImageDataStore"),
      r("AdsStockImageSourceImageDataStore").getWithFullSizeURL.bind(
        r("AdsStockImageSourceImageDataStore"),
      ),
    );
    l.default = e;
  },
  98,
);
