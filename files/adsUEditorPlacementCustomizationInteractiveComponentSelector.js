__d(
  "adsUEditorPlacementCustomizationInteractiveComponentSelector",
  [
    "AdsAdgroupRecordAccessors",
    "AdsAssetFeedFieldUtils",
    "AdsPlacementCustomizationConstants",
    "AdsUEditorSelectors",
    "adsCreateSelector",
    "adsGetUniformValueSelector",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").adgroup.bulkByAccessor(
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.images
                .get,
            ),
            null,
          ),
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").adgroup.bulkByAccessor(
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.videos
                .get,
            ),
            null,
          ),
        ],
        function (t, n) {
          var e = r("immutable").List();
          (t != null && (e = e.concat(t)), n != null && (e = e.concat(n)));
          var a = r("immutable").fromJS(e);
          return a.reduce(function (e, t) {
            var n = o("AdsAssetFeedFieldUtils").getAssetInteractiveComponents(
              r("immutable").Map(t),
            );
            if (n != null) {
              var a = t.get("adlabels");
              return a != null
                ? a.reduce(function (e, t) {
                    return e.set(t.get("name"), n);
                  }, e)
                : e.set(o("AdsPlacementCustomizationConstants").NO_ADLABEL, n);
            }
            return e;
          }, r("immutable").Map());
        },
        {
          name:
            i.id +
            ".adsUEditorPlacementCustomizationInteractiveComponentSelector",
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
