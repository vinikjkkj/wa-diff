__d(
  "adsUEditorPlacementCustomizationDefaultCoverageSelector",
  [
    "AdsAdgroupRecordAccessors",
    "AdsBulkValueUtils",
    "AdsMixedValue",
    "AdsPlacementAssetCustomizationSelectors",
    "AdsPlacementAssetTargetingRuleUtils",
    "AdsPlacementAssetUtils",
    "AdsUEditorSelectors",
    "adsCreateSelector",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("AdsUEditorSelectors").adgroup.bulkByAccessor(
        r("AdsAdgroupRecordAccessors").creative.asset_feed_spec
          .asset_customization_rules.get,
      ),
      s = r("adsCreateSelector")(
        [
          e,
          o("AdsPlacementAssetCustomizationSelectors")
            .candidateAssetGroupSelector,
        ],
        function (t, n) {
          if (t == null || t instanceof r("AdsMixedValue") || n == null)
            return null;
          var e = o("AdsBulkValueUtils").getUniformValue(
            t,
            r("immutable").List(),
          );
          if (e == null) return null;
          var a = o(
            "AdsPlacementAssetTargetingRuleUtils",
          ).getDefaultRuleOrRuleWithMostPlacements(e);
          if (a == null) return null;
          var i = o(
            "AdsPlacementAssetTargetingRuleUtils",
          ).convertTargetingRuleToPlacementList(a);
          if (!i.isEmpty())
            return o("AdsPlacementAssetUtils")
              .getAssetGroupsFromPlacements(i)
              .toArray();
          var l = e
            .map(function (e) {
              return o(
                "AdsPlacementAssetTargetingRuleUtils",
              ).convertTargetingRuleToPlacementList(e);
            })
            .map(o("AdsPlacementAssetUtils").getAssetGroupsFromPlacements)
            .filter(Boolean)
            .flatten()
            .toSet();
          return n.assetGroups.filter(function (e) {
            return !l.has(e);
          });
        },
        {
          name:
            i.id + ".adsUEditorPlacementCustomizationDefaultCoverageSelector",
        },
      ),
      u = s;
    l.default = u;
  },
  98,
);
