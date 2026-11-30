__d(
  "adsUEditorPlacementCustomizationUrlAssetSelector",
  [
    "AdsAdgroupRecordAccessors",
    "AdsAssetFeedFieldUtils",
    "AdsPlacementAssetTargetingRuleUtils",
    "AdsPlacementAssetUtils",
    "AdsPlacementCustomizationConstants",
    "AdsUEditorSelectors",
    "adsCreateSelector",
    "adsGetUniformValueSelector",
    "first",
    "immutable",
    "mixedToString",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("immutable").Map(),
      s = r("adsCreateSelector")(
        [
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").adgroup.bulkByAccessor(
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.link_urls
                .get,
            ),
            null,
          ),
        ],
        function (t) {
          if (t != null && t.size === 1 && t.get(0).get("adlabels") == null) {
            var e = r("first")(t),
              n = e == null ? void 0 : e.get("website_url");
            if (e != null && typeof n == "string")
              return r("immutable")
                .Map()
                .set(o("AdsPlacementCustomizationConstants").NO_ADLABEL, {
                  adlabel: null,
                  value: {
                    websiteUrl: n,
                    displayUrl: r("mixedToString")(e.get("display_url")),
                  },
                  isCustomized: !1,
                });
          }
        },
        { name: i.id + ".noAdlabelsUrlAssetsSelector" },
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
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.link_urls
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
            "link_url_label",
          );
          return n.reduce(function (e, n) {
            if (
              !o("AdsPlacementAssetTargetingRuleUtils").hasLabelFieldInRule(
                n,
                "link_url_label",
              )
            )
              return e;
            var a = o(
                "AdsPlacementAssetTargetingRuleUtils",
              ).getLabelNameFromTargetingRule(n, "link_url_label"),
              i = o("AdsAssetFeedFieldUtils").getAssetEntryForLabel(
                r,
                a,
                "website_url",
              ).fieldValue,
              l = o("AdsAssetFeedFieldUtils").getAssetEntryForLabel(
                r,
                a,
                "display_url",
              ).fieldValue;
            return i != null
              ? e.set(a, {
                  adlabel: a,
                  value: { displayUrl: l, websiteUrl: i },
                  isCustomized: t.includes(a),
                })
              : e;
          }, e);
        },
        { name: i.id + ".adsUEditorPlacementCustomizationUrlAssetSelector" },
      ),
      c = u;
    l.default = c;
  },
  98,
);
