__d(
  "AdsVideoAssetSelectors",
  [
    "invariant",
    "AdsAdgroupRecordAccessors",
    "AdsAssetFeedVideoAssetsUtils",
    "AdsBulkValueUtils",
    "AdsMixedValue",
    "AdsUEditorSelectors",
    "AdsVideoStore",
    "adsCreateMapSelector",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsCreativeAssetGroupsSpecSelector",
    "adsUEditorAdgroupIsFlexibleFormatSelector",
    "immutable",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = o("AdsUEditorSelectors").adgroup.bulkByAccessor(
        r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.videos.get,
      ),
      d = (u = r("adsCreateSelector"))(
        [c],
        function (t) {
          if (!t || t instanceof r("AdsMixedValue")) return null;
          var e = o("AdsBulkValueUtils").getUniformValue(t, null);
          return (typeof e != "string" || s(0, 6123), e);
        },
        { name: i.id + ".assetFeedVideoListSelector" },
      ),
      m = u(
        [
          r("adsUEditorAdgroupIsFlexibleFormatSelector"),
          d,
          o("adsCreativeAssetGroupsSpecSelector")
            .adsCreativeAssetGroupsSelector,
        ],
        function (t, n, o) {
          if (t) {
            var e, a;
            return (e = r("immutable").List).of.apply(
              e,
              ((a = o.at(0)) == null ||
              (a = a.videos) == null ||
              (a = a.map(function (e) {
                var t;
                return r("immutable")
                  .Map(
                    ((t = {}),
                    (t.video_id = e.video_id),
                    (t.thumbnail_url = e.image_url),
                    (t.thumbnail_source = e.thumbnail_source),
                    (t.thumbnail_id = e.thumbnail_id),
                    t),
                  )
                  .filter(Boolean);
              })) == null
                ? void 0
                : a.filter(Boolean)) || [],
            );
          } else return n;
        },
        { name: i.id + ".assetFeedOrCagVideoAssetsSelector" },
      ),
      p = u([m], (e = o("AdsAssetFeedVideoAssetsUtils")).getVideoAssetIDs, {
        name: i.id + ".videoAssetIDsSelector",
      }),
      _ = r("adsCreateStoreSelector")(
        [r("AdsVideoStore")],
        function (t) {
          return r("AdsVideoStore").get(t);
        },
        { name: i.id + ".videoInfoStoreSelector" },
      ),
      f = r("adsCreateMapSelector")(p, _, i.id + ".videoInfoMapSelector"),
      g = u([m], e.getVideoThumbnailUrlMap, {
        name: i.id + ".videoThumbnailUrlMapSelector",
      }),
      h = u([m], e.getVideoThumbnailSourceMap, {
        name: i.id + ".videoThumbnailSourceMapSelector",
      }),
      y = u([m], e.getVideoCaptionIDsMap, {
        name: i.id + ".videoCaptionIDsMapSelector",
      }),
      C = u([p, f, g, h, y], e.getVideoAssetsSelect, {
        name: i.id + ".videoAssetsSelector",
      });
    ((l.assetFeedVideoListSelector = d),
      (l.videoAssetIDsSelector = p),
      (l.videoInfoMapSelector = f),
      (l.videoAssetsSelector = C));
  },
  98,
);
