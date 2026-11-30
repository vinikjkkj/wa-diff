__d(
  "adsUEditorAdgroupVideoAssetsForStaticAdgroupWithPostSelector",
  [
    "AdsAdAssetSelectorTypes",
    "AdsAssetFeedFieldUtils",
    "AdsAssetFeedVideoAssetsUtils",
    "AdsPlacementAssetCustomizationTypes",
    "AdsPlacementCustomizationConstants",
    "LoadObject",
    "adsCreateSelector",
    "adsUEditorPlacementCustomizationPACAdgroupForPostAdSelector",
    "immutable",
    "videoInfoMapSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = (s = r("adsCreateSelector"))(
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
      c = s([u], (e = o("AdsAssetFeedVideoAssetsUtils")).getVideoAssetIDs, {
        name: i.id + ".videoAssetIDsSelector",
      }),
      d = s([u], e.getVideoThumbnailUrlMap, {
        name: i.id + ".videoThumbnailUrlMapSelector",
      }),
      m = s([u], e.getVideoThumbnailSourceMap, {
        name: i.id + ".videoThumbnailSourceMapSelector",
      }),
      p = s([u], e.getVideoCaptionIDsMap, {
        name: i.id + ".videoCaptionIDsMapSelector",
      });
    function _(e) {
      return e
        ? e.reduce(function (e, t) {
            var n = o("AdsAssetFeedFieldUtils").getAssetFieldStringValue(
              t,
              "video_id",
            );
            if (n != null) {
              var a = t.get("adlabels"),
                i = o("AdsPlacementCustomizationConstants").NO_ADLABEL;
              if (a instanceof r("immutable").List && a.size) {
                var l = a.first();
                i =
                  l != null && l instanceof r("immutable").Map
                    ? l.get("name")
                    : o("AdsPlacementCustomizationConstants").NO_ADLABEL;
              }
              return e.set(n, i);
            }
            return e;
          }, r("immutable").Map())
        : r("immutable").Map();
    }
    var f = s([u], _, { name: i.id + ".videoAdLabelsIDsMapSelector" }),
      g = s([c, r("videoInfoMapSelector"), d, m, p], e.getVideoAssetsSelect, {
        name: i.id + ".videoAssetsSelector",
      }),
      h = s(
        [g, f],
        function (t, n) {
          return t.match({
            loaded: function (t) {
              if (t == null)
                return r("LoadObject").withValue(r("immutable").Map(), {
                  creatorModuleID: i.id,
                });
              var e = t.reduce(function (e, t, a) {
                if (
                  t.format ===
                  o("AdsAdAssetSelectorTypes").AdsAssetSelectorFormat.video
                ) {
                  var i,
                    l = babelHelpers.extends({}, t, {
                      backgroundColor: null,
                      pollComponentSpec: null,
                    }),
                    s =
                      (i = n.get(a)) != null
                        ? i
                        : o("AdsPlacementCustomizationConstants").NO_ADLABEL;
                  return e.set(s, {
                    adlabel: s,
                    format: o("AdsPlacementAssetCustomizationTypes")
                      .AdsPlacementCustomizationMediaFormatVideo,
                    isCustomized: !1,
                    validPlacements: r("immutable").List(),
                    value: l,
                  });
                }
                return e;
              }, r("immutable").Map());
              return r("LoadObject").withValue(e, { creatorModuleID: i.id });
            },
            loading: function () {
              return r("LoadObject").loading({ creatorModuleID: i.id });
            },
            error: function () {
              return r("LoadObject").withValue(r("immutable").Map(), {
                creatorModuleID: i.id,
              });
            },
          });
        },
        {
          name:
            i.id +
            ".adsUEditorAdgroupVideoAssetsForStaticAdgroupWithPostSelector",
        },
      ),
      y = h;
    l.default = y;
  },
  98,
);
