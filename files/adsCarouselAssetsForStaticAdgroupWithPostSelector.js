__d(
  "adsCarouselAssetsForStaticAdgroupWithPostSelector",
  [
    "AdsAPIChildAttachmentPaths",
    "AdsPlacementAssetCustomizationTypes",
    "AdsPlacementCustomizationConstants",
    "AdsUEditorPlacementCustomizationCarouselAssetSelectors",
    "ApiObjectStorySpecLinkChildFields",
    "LoadObject",
    "adsCreateSelector",
    "adsPlacementAssetGetChildAttachmentFromLabelMap",
    "adsUEditorPlacementCustomizationPACAdgroupForPostAdSelector",
    "first",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("immutable").Map(),
      s = r("adsCreateSelector")(
        [
          r("adsUEditorPlacementCustomizationPACAdgroupForPostAdSelector"),
          o("AdsUEditorPlacementCustomizationCarouselAssetSelectors")
            .shouldHideLinkSelector,
        ],
        function (n, a) {
          var t,
            l = n.hasValue() ? n.getValueEnforcing() : null;
          if (l == null) return e;
          var s =
              (t = l.creative) == null || (t = t.asset_feed_spec) == null
                ? void 0
                : t.carousels,
            u = s != null ? r("first")(s) : null;
          if (u == null) return e;
          var c = u.get("child_attachments");
          if (!(c instanceof r("immutable").List)) return e;
          var d = c.map(function (e) {
              return r("adsPlacementAssetGetChildAttachmentFromLabelMap")(e, l);
            }),
            m = o(
              "AdsUEditorPlacementCustomizationCarouselAssetSelectors",
            ).getMediaLoadObjectList(c, e),
            p = d
              .map(function (e, t) {
                var n,
                  o = e.get(r("ApiObjectStorySpecLinkChildFields").LINK);
                return {
                  media:
                    (n = m.get(t)) != null
                      ? n
                      : r("LoadObject").loading({ creatorModuleID: i.id }),
                  description: e.get(
                    r("ApiObjectStorySpecLinkChildFields").DESCRIPTION,
                  ),
                  link: a ? "" : o,
                  headline: e.get(r("ApiObjectStorySpecLinkChildFields").NAME),
                  deeplink: e.getIn(
                    r("AdsAPIChildAttachmentPaths").CALL_TO_ACTION.VALUE
                      .APP_LINK,
                  ),
                };
              })
              .toArray(),
            _ = !!u.get("multi_share_end_card"),
            f = !!u.get("multi_share_optimized"),
            g = o("AdsPlacementCustomizationConstants").NO_ADLABEL,
            h = {
              adlabel: g,
              format: o("AdsPlacementAssetCustomizationTypes")
                .AdsPlacementCustomizationMediaFormatCarousel,
              isCustomized: !1,
              validPlacements: r("immutable").List(),
              value: {
                cards: p,
                format: o("AdsPlacementAssetCustomizationTypes")
                  .AdsPlacementCustomizationMediaFormatCarousel,
                multiShareEndCard: _,
                multiShareOptimized: f,
              },
            };
          return e.set(g, h);
        },
        { name: i.id + ".adsCarouselAssetsForStaticAdgroupWithPostSelector" },
      ),
      u = s;
    l.default = u;
  },
  98,
);
