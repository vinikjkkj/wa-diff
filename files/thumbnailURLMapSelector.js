__d(
  "thumbnailURLMapSelector",
  [
    "AdsImageAssetSelectors",
    "adsCreateMapSelector",
    "adsCreateSelector",
    "adsImageIDForStaticAdgroupWithPostSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [r("adsImageIDForStaticAdgroupWithPostSelector")],
        function (t) {
          return t != null ? Array.from(t.values()) : [];
        },
        { name: i.id + ".imageAssetImageIDSelector" },
      ),
      s = r("adsCreateMapSelector")(
        e,
        o("AdsImageAssetSelectors").thumbnailURLSelector,
        i.id,
      );
    l.default = s;
  },
  98,
);
