__d(
  "AdsPlacementCustomizationMediaUtils",
  [
    "AdsAssetFeedFieldUtils",
    "AdsPlacementAssetTargetingRuleUtils",
    "AdsPlacementAssetUtils",
    "adsPlacementCustomizationGetDefaultMediaAdlabel",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n = e.customizationData,
        r = n.find(function (e) {
          return e.isDefault;
        });
      return r == null || (t = r.assets) == null ? void 0 : t.media;
    }
    function s(e) {
      return e.reduce(function (e, t) {
        var n = t.assets.media,
          r = n.validPlacements;
        return n.adlabel != null && r != null
          ? e.set(
              n.adlabel,
              o("AdsPlacementAssetUtils").getAssetGroupsFromPlacements(r),
            )
          : e;
      }, r("immutable").Map());
    }
    function u(e, t) {
      var n = e.customizationData,
        r = n.find(function (e) {
          var n;
          return (
            ((n = e.assets) == null || (n = n.media) == null
              ? void 0
              : n.adlabel) === t
          );
        });
      return r != null ? r.assets.media : null;
    }
    function c(e) {
      return e.reduce(function (t, n) {
        var o,
          a = r("adsPlacementCustomizationGetDefaultMediaAdlabel")(e),
          i = n == null || (o = n.assets) == null ? void 0 : o.media;
        if (i != null) {
          var l;
          return t.set((l = i.adlabel) != null ? l : a, i.value);
        }
        return t;
      }, r("immutable").Map());
    }
    function d(e) {
      return e
        .reduce(function (t, n) {
          var o = r("adsPlacementCustomizationGetDefaultMediaAdlabel")(e),
            a = n.assets.media;
          if (!n.isDefault) {
            var i,
              l = (i = a.adlabel) != null ? i : o;
            return t.add(l);
          }
          return t;
        }, r("immutable").Set())
        .toList();
    }
    function m(e, t) {
      var n,
        r = e.find(function (e) {
          return o("AdsPlacementAssetUtils")
            .getAssetGroupsFromPlacements(e.placements)
            .includes(t);
        });
      return r == null || (n = r.assets) == null ? void 0 : n.media;
    }
    function p(e, t) {
      var n = o(
          "AdsPlacementAssetTargetingRuleUtils",
        ).getLabelNameFromAssetCustomizationPlacement(e, t, "image_label"),
        r = o(
          "AdsPlacementAssetTargetingRuleUtils",
        ).getLabelNameFromAssetCustomizationPlacement(e, t, "video_label");
      if (n != null) {
        var a,
          i = o("AdsAssetFeedFieldUtils").getAssetEntryObjectForLabel(
            (a = e.creative) == null || (a = a.asset_feed_spec) == null
              ? void 0
              : a.images,
            n,
          ),
          l = i == null ? void 0 : i.get("hash");
        if (typeof l == "string")
          return {
            imageHash: l,
            imageUrl: null,
            videoID: null,
            videoThumbnailUrl: null,
          };
        var s = i == null ? void 0 : i.get("url");
        return {
          imageHash: null,
          imageUrl: typeof s == "string" ? s : null,
          videoID: null,
          videoThumbnailUrl: null,
        };
      } else if (r != null) {
        var u,
          c,
          d = o("AdsAssetFeedFieldUtils").getAssetEntryForLabel(
            (u = e.creative) == null || (u = u.asset_feed_spec) == null
              ? void 0
              : u.videos,
            r,
            "video_id",
          ).fieldValue,
          m = o("AdsAssetFeedFieldUtils").getAssetEntryForLabel(
            (c = e.creative) == null || (c = c.asset_feed_spec) == null
              ? void 0
              : c.videos,
            r,
            "thumbnail_url",
          ).fieldValue;
        return {
          imageHash: null,
          imageUrl: null,
          videoID: d,
          videoThumbnailUrl: m,
        };
      } else
        return {
          imageHash: null,
          imageUrl: null,
          videoID: null,
          videoThumbnailUrl: null,
        };
    }
    ((l.getMediaForDefaultRule = e),
      (l.getValidAssetGroupsByMediaAsset = s),
      (l.getMediaByAssetLabel = u),
      (l.getMediaAssetValues = c),
      (l.getMediaAssetAdlabelsForCustomizedPlacements = d),
      (l.getMediaAssetForAssetGroup = m),
      (l.getMediaHavingPlacementsFromAdgroup = p));
  },
  98,
);
