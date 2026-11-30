__d(
  "AdsInteractiveCTAStickerInteractiveComponentSelector",
  [
    "AdsAdgroupRecordAccessors",
    "AdsInteractiveCTAStickerInteractiveComponentSelectorUtils",
    "AdsUEditorSelectors",
    "adsCreateSelector",
    "adsGetUniformValueSelector",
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
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").adgroup.bulkByAccessor(
              r("AdsAdgroupRecordAccessors").creative
                .interactive_components_spec.components.get,
            ),
            null,
          ),
        ],
        function (t, n, r) {
          return o(
            "AdsInteractiveCTAStickerInteractiveComponentSelectorUtils",
          ).AdsInteractiveCTAStickerInteractiveComponentFn(t, n, r);
        },
        {
          name: i.id + ".AdsInteractiveCTAStickerInteractiveComponentSelector",
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
