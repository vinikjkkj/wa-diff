__d(
  "AdsAssetFeedVideoAssetsUtils",
  [
    "AdsAssetFeedFieldUtils",
    "AdsLoadState_LEGACY",
    "FBLogger",
    "LoadObject",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [];
    function s(e) {
      return e
        ? e
            .map(function (e) {
              return o("AdsAssetFeedFieldUtils").getAssetFieldStringValue(
                e,
                "video_id",
              );
            })
            .toArray()
            .filter(Boolean)
        : [];
    }
    function u(e) {
      var t = new Map();
      return (
        e &&
          e.forEach(function (e) {
            var n = o("AdsAssetFeedFieldUtils").getAssetFieldStringValue(
              e,
              "video_id",
            );
            n != null &&
              t.set(
                n,
                o("AdsAssetFeedFieldUtils").getAssetFieldStringValue(
                  e,
                  "thumbnail_url",
                ),
              );
          }),
        t
      );
    }
    function c(e) {
      var t = e.get("thumbnail_source");
      if (t == null) return null;
      switch (t) {
        case "custom":
        case "generated_default":
        case "generated_selected":
        case "scrubber_selected":
        case "smart_selected":
        case "unknown":
          return t;
      }
      return (
        r("FBLogger")("am_feature_pac").mustfix(
          "Unexpected video thumbnail source %s",
          String(t),
        ),
        null
      );
    }
    function d(e) {
      var t = new Map();
      return (
        e &&
          e.forEach(function (e) {
            var n = o("AdsAssetFeedFieldUtils").getAssetFieldStringValue(
              e,
              "video_id",
            );
            if (n != null) {
              var r = c(e);
              t.set(n, r);
            }
          }),
        t
      );
    }
    function m(t) {
      var n = new Map();
      return (
        t &&
          t.forEach(function (t) {
            var a = o("AdsAssetFeedFieldUtils").getAssetFieldStringValue(
              t,
              "video_id",
            );
            if (a != null) {
              var i = t.get("caption_ids");
              (i instanceof r("immutable").List &&
                (i = i.map(String).toArray()),
                Array.isArray(i) || (i = e),
                n.set(a, i));
            }
          }),
        n
      );
    }
    function p(e, t, n, o, a) {
      if (!(e instanceof Array))
        throw r("FBLogger")("am_feature_pac").mustfixThrow(
          "video ids should be an array",
        );
      if (e.length === 0)
        return r("LoadObject").empty({ creatorModuleID: i.id });
      if (
        t.some(function (e) {
          return (
            e &&
            e.loadState !== r("AdsLoadState_LEGACY").LOADED &&
            e.loadState !== r("AdsLoadState_LEGACY").ERROR
          );
        })
      )
        return r("LoadObject").loading({ creatorModuleID: i.id });
      var l = e.reduce(function (e, r) {
        var i = t.get(r);
        return (
          i &&
            (e[r] = {
              captionIDs: a.get(r) || [],
              format: "video",
              thumbnailUrl: n.get(r),
              thumbnailSource: o.get(r),
              video: i,
            }),
          e
        );
      }, {});
      return r("LoadObject").withValue(r("immutable").Map(l), {
        creatorModuleID: i.id,
      });
    }
    ((l.getVideoAssetIDs = s),
      (l.getVideoThumbnailUrlMap = u),
      (l.getVideoThumbnailSource = c),
      (l.getVideoThumbnailSourceMap = d),
      (l.getVideoCaptionIDsMap = m),
      (l.getVideoAssetsSelect = p));
  },
  98,
);
