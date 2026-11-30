__d(
  "adsUEditorRegularAdgroupMediaSelector",
  [
    "AdsCarouselPlacementAssetSelectorSelectors",
    "AdsImagePlacementAssetCustomizationSelectors",
    "AdsPlacementAssetCustomizationTypes",
    "AdsVideoPlacementAssetSelectorSelectors",
    "adsCreateSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var r = t.get(e);
      return n != null && r != null && r.format === "image"
        ? babelHelpers.extends({}, r, { crops: n.get(e) })
        : r;
    }
    var s = r("adsCreateSelector")(
        [
          o("AdsImagePlacementAssetCustomizationSelectors")
            .placementAssetSelectorImageAssetsSelector,
          o("AdsImagePlacementAssetCustomizationSelectors")
            .cropsByAssetSelector,
          o("AdsVideoPlacementAssetSelectorSelectors")
            .adsUEditorAdgroupVideosSelector,
          o("AdsCarouselPlacementAssetSelectorSelectors")
            .adsUEditorAdgroupCarouselPACNonAssetFeedSelector,
        ],
        function (n, r, a, i) {
          if (i != null) return i;
          var t = n.getValue();
          if (t != null) {
            var l;
            return (l = e(
              o("AdsPlacementAssetCustomizationTypes").AdsPlacementAssetGroups
                .FACEBOOK,
              t,
              r,
            )) != null
              ? l
              : e(
                  o("AdsPlacementAssetCustomizationTypes")
                    .AdsPlacementAssetGroups.INSTAGRAM,
                  t,
                  r,
                );
          }
          var s = a.getValue();
          if (s != null) return s.baseVideo;
        },
        { name: i.id + ".adsUEditorRegularAdgroupMediaSelector" },
      ),
      u = s;
    l.default = u;
  },
  98,
);
