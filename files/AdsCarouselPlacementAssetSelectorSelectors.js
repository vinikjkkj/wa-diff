__d(
  "AdsCarouselPlacementAssetSelectorSelectors",
  [
    "AdsAdgroupChildAttachmentsFields",
    "AdsAdgroupSemanticFields",
    "AdsAssetFeedUtils",
    "AdsCarouselPlacementAssetSelectorSelectorsUtils",
    "AdsEditorMPAConstants",
    "AdsImageIDClasses",
    "AdsImageIDUtils",
    "AdsImageInfoStore",
    "AdsLoadObjectUtils",
    "AdsUEditorAdgroupBulkSelectors",
    "AdsUEditorAdgroupSpecPathPluginAdObjectsUtils",
    "AdsVideoStore",
    "LoadObject",
    "adsCreateSelector",
    "adsGetMultiShareFieldValueForPACCarousel",
    "adsMemoizeAdgroupRecordCreation",
    "adsUEditorAccountSelector",
    "adsUEditorAdPlainObjectsForSelectedAdgroupsSelector",
    "adsUEditorSelectedAdgroupPlainObjectsSelector",
    "imageDimensionProviderStoreThunkSelector",
    "immutable",
    "mixedToString",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a, l, s, u, c) {
      var d = r("mixedToString")(t.get("video_id")),
        m = r("mixedToString")(t.get("image_hash"));
      if (
        d != null &&
        d !==
          o("AdsEditorMPAConstants").AdsEditorMPAConstants
            .MPA_PLACEHOLDER_VIDEO_ID
      ) {
        var p = n(d);
        return r("LoadObject").withValue(
          { captionIDs: [], format: "video", thumbnailUrl: null, video: p },
          { creatorModuleID: i.id },
        );
      } else {
        var _ = o("AdsImageIDUtils").getImageID({
          accountID: e.account_id,
          hash: m,
          url: c,
        });
        if (_ != null) {
          if (_ instanceof o("AdsImageIDClasses").AdsAccountImageID)
            return o("AdsLoadObjectUtils")
              .all([
                a(_),
                l(_),
                s(_).mapValue(function (e) {
                  var t = e.url;
                  return t;
                }),
              ])
              .mapValue(function (e) {
                var t = e[0],
                  n = e[1],
                  r = e[2];
                return {
                  format: "image",
                  hash: m,
                  height: t.getTyped().height,
                  name: n,
                  thumbnailURL: r,
                  url: t.getTyped().url,
                  width: t.getTyped().width,
                };
              });
          if (_ instanceof o("AdsImageIDClasses").AdsExternalImageID) {
            var f = _.getUrl(),
              g = u(f);
            return g.hasValueWithoutError()
              ? g.map(function (e) {
                  var t = e.height,
                    n = e.width;
                  return {
                    format: "image",
                    hash: null,
                    name: null,
                    url: f,
                    width: n,
                    height: t,
                  };
                })
              : null;
          }
        }
      }
    }
    var s = r("adsCreateSelector")(
        [
          r("adsUEditorAccountSelector"),
          r("adsUEditorAdPlainObjectsForSelectedAdgroupsSelector"),
          r("AdsVideoStore").getSelector,
          r("AdsImageInfoStore").getFullSizeSelector,
          r("AdsImageInfoStore").getNameSelector,
          r("AdsImageInfoStore").getThumbnailURLSelector,
          r("imageDimensionProviderStoreThunkSelector"),
        ],
        function (n, a, i, l, s, u, c) {
          var t,
            d = a[0];
          if (d == null) return null;
          var m = r("adsMemoizeAdgroupRecordCreation")(d.adgroup),
            p = o(
              "AdsUEditorAdgroupSpecPathPluginAdObjectsUtils",
            ).getAdgroupSpecPathPlugin(d),
            _ =
              (t = r("AdsAdgroupSemanticFields").childAttachments.get(p, m)) !=
              null
                ? t
                : r("immutable").List();
          if (_.size === 0) return null;
          var f = _.map(function (t, a) {
            var p,
              _,
              f,
              g = r("AdsAdgroupChildAttachmentsFields").imageURL.get(
                m,
                o(
                  "AdsUEditorAdgroupSpecPathPluginAdObjectsUtils",
                ).getAdgroupSpecPathPlugin(d),
                a,
              ),
              h = g.supported ? g.value : null;
            return {
              description:
                (p = r("mixedToString")(t.get("description"))) != null ? p : "",
              headline:
                (_ = r("mixedToString")(t.get("name"))) != null ? _ : "",
              link: (f = r("mixedToString")(t.get("link"))) != null ? f : "",
              media: e(n, t, i, l, s, u, c, h),
            };
          });
          return {
            cards: f.toArray(),
            format: "carousel",
            multiShareEndCard: !!r(
              "AdsAdgroupSemanticFields",
            ).multiShareEndCard.get(p, m),
            multiShareOptimized: !!r(
              "AdsAdgroupSemanticFields",
            ).multiShareOptimized.get(p, m),
          };
        },
        { name: i.id + ".adsUEditorAdgroupCarouselPACNonAssetFeedSelector" },
      ),
      u = o("AdsUEditorAdgroupBulkSelectors").selectorByAdgroupFn(
        function (e, t) {
          return o("AdsAssetFeedUtils").isPACAdgroupFromRecord(e)
            ? r("adsGetMultiShareFieldValueForPACCarousel")(
                e,
                "multi_share_optimized",
              )
            : !!r("AdsAdgroupSemanticFields").multiShareOptimized.get(t, e);
        },
      ),
      c = o("AdsUEditorAdgroupBulkSelectors").selectorByAdgroupFn(
        function (e, t) {
          return o("AdsAssetFeedUtils").isPACAdgroupFromRecord(e)
            ? r("adsGetMultiShareFieldValueForPACCarousel")(
                e,
                "multi_share_end_card",
              )
            : !!r("AdsAdgroupSemanticFields").multiShareEndCard.get(t, e);
        },
      ),
      d = r("adsCreateSelector")(
        [r("adsUEditorSelectedAdgroupPlainObjectsSelector")],
        function (t) {
          return o(
            "AdsCarouselPlacementAssetSelectorSelectorsUtils",
          ).musicOnReels(t);
        },
        { name: i.id + ".musicOnReelsSelector" },
      );
    ((l.adsUEditorAdgroupCarouselPACNonAssetFeedSelector = s),
      (l.multiShareOptimizedSelector = u),
      (l.multiShareShowEndCardSelector = c),
      (l.musicOnReelsSelector = d));
  },
  98,
);
