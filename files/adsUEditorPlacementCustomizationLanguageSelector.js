__d(
  "adsUEditorPlacementCustomizationLanguageSelector",
  [
    "AdsAPITargetFields",
    "AdsAdgroupRecordAccessors",
    "AdsAssetFeedLanguageMappingsStatic",
    "AdsDLOLanguageUtils",
    "AdsUEditorSelectors",
    "adsCreateSelector",
    "adsGetUniformValueSelector",
    "adsUEditorSelectedAdgroupsSelector",
    "first",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("adsUEditorSelectedAdgroupsSelector"),
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").adgroup.bulkByAccessor(
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec
                .asset_customization_rules.get,
            ),
            null,
          ),
        ],
        function (t, n) {
          if (!(t == null || n == null)) {
            var e = r("first")(t);
            if (e != null) {
              var a = n.reduce(function (e, t) {
                  var n = t.getIn([
                    "customization_spec",
                    r("AdsAPITargetFields").LOCALES,
                  ]);
                  if (n == null) return e.set(t, null);
                  var o = r("first")(n),
                    a =
                      o != null
                        ? r("AdsAssetFeedLanguageMappingsStatic")
                            .locales_to_language_codes[o]
                        : null;
                  return e.set(t, a != null ? r("immutable").List([a]) : null);
                }, r("immutable").Map()),
                i = o("AdsDLOLanguageUtils").getPrimaryLanguageFromAdgroup(e);
              return { primaryLanguage: i, targetingRuleToLanguageMap: a };
            }
          }
        },
        { name: i.id + ".adsUEditorPlacementCustomizationLanguageSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
