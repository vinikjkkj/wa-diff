__d(
  "imageNameMapSelector",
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
        o("AdsImageAssetSelectors").imageNameSelector,
        i.id + ".imageNameMapSelector",
      ),
      u = s;
    l.default = u;
  },
  98,
);
