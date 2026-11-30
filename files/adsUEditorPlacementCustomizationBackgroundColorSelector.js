__d(
  "adsUEditorPlacementCustomizationBackgroundColorSelector",
  [
    "AdsAdgroupRecordAccessors",
    "AdsAssetFeedConstant",
    "AdsAssetFeedFieldUtils",
    "AdsUEditorSelectors",
    "adsCreateSelector",
    "adsGetUniformValueSelector",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("immutable").List(),
      s = r("immutable").Map(),
      u = r("adsCreateSelector")(
        [
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").adgroup.bulkByAccessor(
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.images
                .get,
            ),
            e,
          ),
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").adgroup.bulkByAccessor(
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.videos
                .get,
            ),
            e,
          ),
        ],
        function (n, a) {
          var t = e.concat(n).concat(a);
          return t.reduce(function (e, t) {
            var n = o("AdsAssetFeedFieldUtils").getAssetBackgroundColor(t),
              a = t.get(o("AdsAssetFeedConstant").ADLABELS);
            return n != null && a instanceof r("immutable").List
              ? a.reduce(function (e, t) {
                  return e.set(t.get("name"), n);
                }, e)
              : e;
          }, s);
        },
        {
          name:
            i.id + ".adsUEditorPlacementCustomizationBackgroundColorSelector",
        },
      ),
      c = u;
    l.default = c;
  },
  98,
);
