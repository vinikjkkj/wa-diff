__d(
  "adsUEditorPlacementCustomizationHeadlineAssetSelector",
  [
    "AdsAdgroupRecordAccessors",
    "AdsAssetFeedFieldUtils",
    "AdsPlacementAssetTargetingRuleUtils",
    "AdsPlacementAssetUtils",
    "AdsPlacementCustomizationConstants",
    "AdsUEditorSelectors",
    "adsCreateSelector",
    "adsGetUniformValueSelector",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("immutable").Map(),
      s = r("adsCreateSelector")(
        [
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").adgroup.bulkByAccessor(
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.titles
                .get,
            ),
            null,
          ),
        ],
        function (t) {
          if (t != null && t.size === 1 && t.get(0).get("adlabels") == null) {
            var e = t.get(0).get("text");
            if (typeof e == "string")
              return r("immutable")
                .Map()
                .set(o("AdsPlacementCustomizationConstants").NO_ADLABEL, {
                  adlabel: null,
                  value: e,
                  isCustomized: !1,
                });
          }
        },
        { name: i.id + ".noAdlabelsHeadlineAssetsSelector" },
      ),
      u = r("adsCreateSelector")(
        [
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").adgroup.bulkByAccessor(
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec
                .asset_customization_rules.get,
            ),
            null,
          ),
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").adgroup.bulkByAccessor(
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.titles
                .get,
            ),
            null,
          ),
          s,
        ],
        function (n, r, a) {
          if (n == null || r == null || r.size === 0) return e;
          if (a != null && a.size > 0) return a;
          var t = o("AdsPlacementAssetUtils").getCustomizedAssetLabelList(
            n,
            r,
            "title_label",
          );
          return n.reduce(function (e, n) {
            if (
              !o("AdsPlacementAssetTargetingRuleUtils").hasLabelFieldInRule(
                n,
                "title_label",
              )
            )
              return e;
            var a = o(
                "AdsPlacementAssetTargetingRuleUtils",
              ).getLabelNameFromTargetingRule(n, "title_label"),
              i = o("AdsAssetFeedFieldUtils").getAssetEntryForLabel(
                r,
                a,
                "text",
              ).fieldValue;
            return i != null
              ? e.set(a, { adlabel: a, value: i, isCustomized: t.includes(a) })
              : e;
          }, e);
        },
        {
          name: i.id + ".adsUEditorPlacementCustomizationHeadlineAssetSelector",
        },
      ),
      c = u;
    l.default = c;
  },
  98,
);
