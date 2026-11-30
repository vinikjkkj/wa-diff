__d(
  "adsUEditorPlacementCustomizationDescriptionAssetSelector",
  [
    "AdsAdgroupRecordAccessors",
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
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec
                .descriptions.get,
            ),
            null,
          ),
        ],
        function (t) {
          var e;
          if (
            t != null &&
            t.size === 1 &&
            ((e = t.get(0)) == null ? void 0 : e.get("adlabels")) == null
          ) {
            var n,
              a = (n = t.get(0)) == null ? void 0 : n.get("text");
            if (typeof a == "string")
              return r("immutable")
                .Map()
                .set(o("AdsPlacementCustomizationConstants").NO_ADLABEL, {
                  adlabel: null,
                  value: a,
                  isCustomized: !1,
                });
          }
        },
        { name: i.id + ".noAdlabelsDescriptionAssetsSelector" },
      ),
      u = r("adsCreateSelector")(
        [s],
        function (n) {
          return n != null && n.size > 0 ? n : e;
        },
        {
          name:
            i.id + ".adsUEditorPlacementCustomizationDescriptionAssetSelector",
        },
      ),
      c = u;
    l.default = c;
  },
  98,
);
