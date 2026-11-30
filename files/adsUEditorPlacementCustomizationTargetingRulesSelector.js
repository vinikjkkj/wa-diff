__d(
  "adsUEditorPlacementCustomizationTargetingRulesSelector",
  [
    "AdsAdgroupRecordAccessors",
    "AdsUEditorSelectors",
    "adsCreateSelector",
    "adsGetUniformValueSelector",
    "adsIsPACSupportedForAdWithExistingPostSelector",
    "adsUEditorPlacementCustomizationPACAdgroupForPostAdThunkSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          o("adsIsPACSupportedForAdWithExistingPostSelector")
            .adsIsPACSupportedForAdWithExistingPostSelector,
          r("adsUEditorPlacementCustomizationPACAdgroupForPostAdThunkSelector"),
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").adgroup.bulkByAccessor(
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec
                .asset_customization_rules.get,
            ),
            null,
          ),
        ],
        function (t, n, r) {
          var e;
          if (!t) return r;
          var o = n(),
            a = o.hasValue() ? o.getValue() : null;
          return a != null
            ? (e = a.creative) == null || (e = e.asset_feed_spec) == null
              ? void 0
              : e.asset_customization_rules
            : null;
        },
        {
          name:
            i.id + ".adsUEditorPlacementCustomizationTargetingRulesSelector",
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
