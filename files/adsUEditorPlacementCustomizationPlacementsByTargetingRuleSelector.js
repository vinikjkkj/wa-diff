__d(
  "adsUEditorPlacementCustomizationPlacementsByTargetingRuleSelector",
  [
    "AdsCreationMediaConfigDataStore",
    "AdsPlacementAssetEligibilityUtils",
    "AdsPlacementAssetTargetingRuleUtils",
    "AdsThreadsPACCarouselStoreUtils",
    "adsAdgroupCanvasEnabledSelector",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsUEditorAccountSelector",
    "adsUEditorPlacementCustomizationTargetingRulesSelector",
    "adsUEditorSelectedAdgroupIDToDefaultRulePlacementsMapSelector",
    "adsUEditorSelectedAdgroupIDsSelector",
    "first",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("immutable").Map(),
      s = r("adsCreateStoreSelector")(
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
      u = r("adsCreateSelector")(
        [
          r("adsUEditorPlacementCustomizationTargetingRulesSelector"),
          r("adsUEditorSelectedAdgroupIDsSelector"),
          r("adsUEditorSelectedAdgroupIDToDefaultRulePlacementsMapSelector"),
          r("adsAdgroupCanvasEnabledSelector"),
          r("adsUEditorAccountSelector"),
          s,
        ],
        function (n, a, i, l, s, u) {
          if (n == null || a == null) return e;
          var t = r("first")(a);
          if (t == null) return e;
          var c = i.get(t);
          return n.reduce(function (e, t) {
            var n = o(
              "AdsPlacementAssetTargetingRuleUtils",
            ).convertTargetingRuleToPlacementList(t);
            return (
              n.isEmpty() &&
                c != null &&
                ((n = c.toList()),
                (n = n.filter(function (e) {
                  return o(
                    "AdsPlacementAssetEligibilityUtils",
                  ).isEligiblePlacementForPlacementAssetCustomizationPhase2(
                    e,
                    s.capabilities,
                  );
                })),
                t.has("carousel_label") &&
                  (n = n.filter(function (e) {
                    return o(
                      "AdsPlacementAssetEligibilityUtils",
                    ).isEligiblePlacementForCarouselPlacementAssetCustomization(
                      e,
                      s.capabilities,
                      u,
                    );
                  }))),
              l &&
                (n = n.filter(function (e) {
                  return o(
                    "AdsPlacementAssetEligibilityUtils",
                  ).isEligiblePlacementForIXPlacementAssetCustomization(e);
                })),
              e.set(t, n)
            );
          }, e);
        },
        {
          name:
            i.id +
            ".adsUEditorPlacementCustomizationPlacementsByTargetingRuleSelector",
        },
      ),
      c = u;
    l.default = c;
  },
  98,
);
