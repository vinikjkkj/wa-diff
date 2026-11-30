__d(
  "adsUEditorRegularAdgroupPlacementsSelector",
  [
    "AdsCreationMediaConfigDataStore",
    "AdsPlacementAssetCustomizationSelectors",
    "AdsPlacementAssetUtils",
    "AdsThreadsPACCarouselStoreUtils",
    "adsAdgroupCanvasEnabledSelector",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsUEditorAccountSelector",
    "adsUEditorPlacementCustomizationCanUseMixedFormatsSelector",
    "adsUEditorRegularAdgroupMediaSelector",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateStoreSelector")(
        [r("AdsCreationMediaConfigDataStore")],
        function () {
          return o(
            "AdsThreadsPACCarouselStoreUtils",
          ).isThreadsPACCarouselMenuEnabled(
            r("AdsCreationMediaConfigDataStore").get("data").getValue(),
          );
        },
        { name: i.id + ".threadsPACCarouselEnabledSelector" },
      ),
      s = r("adsCreateSelector")(
        [
          o("AdsPlacementAssetCustomizationSelectors")
            .candidateAssetGroupSelector,
          r("adsUEditorRegularAdgroupMediaSelector"),
          r("adsUEditorPlacementCustomizationCanUseMixedFormatsSelector"),
          r("adsAdgroupCanvasEnabledSelector"),
          r("adsUEditorAccountSelector"),
          e,
        ],
        function (t, n, a, i, l, s) {
          if (t == null || n == null) return r("immutable").List();
          var e = t.assetGroups,
            u;
          return (
            n.format === "carousel"
              ? (u = o(
                  "AdsPlacementAssetUtils",
                ).getFilteredCarouselSupportedAssetGroups(e, l.capabilities, s))
              : (u =
                  n.format === "video"
                    ? o(
                        "AdsPlacementAssetUtils",
                      ).getFilteredVideoSupportedAssetGroups(e, a)
                    : o(
                        "AdsPlacementAssetUtils",
                      ).getFilteredImageSupportedAssetGroups(e, a)),
            i &&
              (u = o(
                "AdsPlacementAssetUtils",
              ).getFilteredIXSupportedAssetGroups(u)),
            o("AdsPlacementAssetUtils").getPlacementsFromAssetGroups(u)
          );
        },
        { name: i.id + ".adsUEditorRegularAdgroupPlacementsSelector" },
      ),
      u = s;
    l.default = u;
  },
  98,
);
