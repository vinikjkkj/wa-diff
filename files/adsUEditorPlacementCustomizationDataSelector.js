__d(
  "adsUEditorPlacementCustomizationDataSelector",
  [
    "adsCreateSelector",
    "adsCreateThunkSelector",
    "adsIsPACSupportedForAdWithExistingPostSelector",
    "adsUEditorAssetFeedOptimizationTypeSelector",
    "adsUEditorPlacementCustomizationDataSelectors",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = r("adsCreateSelector")(
        [
          r("adsUEditorAssetFeedOptimizationTypeSelector"),
          o("adsIsPACSupportedForAdWithExistingPostSelector")
            .adsIsPACSupportedForAdWithExistingPostSelector,
          (s = r("adsCreateThunkSelector"))(
            (e = o("adsUEditorPlacementCustomizationDataSelectors"))
              .assetFeedAdgroupPlacementCustomizationDataSelector,
          ),
          s(
            e.assetFeedAdgroupPlacementCustomizationDataWithPrimaryLanguageSelector,
          ),
          s(e.adsUEditorRegularAdgroupPlacementCustomizationDataSelector),
          s(
            e.adsUEditorRegularAdgroupWithPostPlacementCustomizationDataSelector,
          ),
        ],
        function (t, n, r, a, i, l) {
          return o(
            "adsUEditorPlacementCustomizationDataSelectors",
          ).adsUEditorPlacementCustomizationData(t, n, r, a, i, l);
        },
        { name: i.id + ".adsUEditorPlacementCustomizationDataSelector" },
      ),
      c = u;
    l.default = c;
  },
  98,
);
