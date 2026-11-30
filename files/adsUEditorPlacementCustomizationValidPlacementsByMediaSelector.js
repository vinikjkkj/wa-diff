__d(
  "adsUEditorPlacementCustomizationValidPlacementsByMediaSelector",
  [
    "AdsImagePlacementAssetCustomizationSelectors",
    "AdsPlacementAssetUtils",
    "AdsVideoPlacementAssetCustomizationSelectors",
    "adsAdgroupCanvasEnabledSelector",
    "adsCreateSelector",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          o("AdsImagePlacementAssetCustomizationSelectors")
            .validAssetGroupsByAssetSelector,
          o("AdsVideoPlacementAssetCustomizationSelectors")
            .validAssetGroupsByAssetSelector,
          r("adsAdgroupCanvasEnabledSelector"),
        ],
        function (t, n, a) {
          var e = r("immutable").Map(),
            i = t != null ? e.concat(t) : e;
          return (
            (e = n != null ? i.concat(n) : i),
            a &&
              (e = e.map(function (e) {
                return r("immutable").List(
                  o("AdsPlacementAssetUtils").getFilteredIXSupportedAssetGroups(
                    e,
                  ),
                );
              })),
            e.map(function (e) {
              return o("AdsPlacementAssetUtils").getPlacementsFromAssetGroups(
                e,
              );
            })
          );
        },
        {
          name:
            i.id +
            ".adsUEditorPlacementCustomizationValidPlacementsByMediaSelector",
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
