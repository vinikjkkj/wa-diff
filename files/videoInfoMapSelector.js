__d(
  "videoInfoMapSelector",
  [
    "AdsAssetFeedVideoAssetsUtils",
    "AdsVideoStore",
    "adsCreateMapSelector",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsUEditorPlacementCustomizationPACAdgroupForPostAdSelector",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [r("adsUEditorPlacementCustomizationPACAdgroupForPostAdSelector")],
        function (t) {
          return t.match({
            loaded: function (t) {
              var e,
                n =
                  t != null
                    ? (e = t.creative) == null ||
                      (e = e.asset_feed_spec) == null
                      ? void 0
                      : e.videos
                    : null;
              return n != null ? n : r("immutable").List();
            },
            loading: function () {
              return r("immutable").List();
            },
            error: function () {
              return r("immutable").List();
            },
          });
        },
        { name: i.id + ".assetFeedVideoListSelector" },
      ),
      s = r("adsCreateSelector")(
        [e],
        o("AdsAssetFeedVideoAssetsUtils").getVideoAssetIDs,
        { name: i.id + ".videoAssetIDsSelector" },
      ),
      u = r("adsCreateStoreSelector")(
        [r("AdsVideoStore")],
        function (t) {
          return r("AdsVideoStore").get(t);
        },
        { name: i.id + ".videoInfoStoreSelector" },
      ),
      c = r("adsCreateMapSelector")(s, u, i.id);
    l.default = c;
  },
  98,
);
