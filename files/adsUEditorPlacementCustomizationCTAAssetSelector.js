__d(
  "adsUEditorPlacementCustomizationCTAAssetSelector",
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
                .call_to_action_types.get,
            ),
          ),
        ],
        function (n) {
          if (n != null && r("immutable").List.isList(n)) {
            var t = n.get(0);
            if (typeof t == "string") {
              var a;
              return r("immutable").Map(
                ((a = {}),
                (a[o("AdsPlacementCustomizationConstants").NO_ADLABEL] = {
                  adlabel: null,
                  value: t,
                  isCustomized: !1,
                }),
                a),
              );
            }
          }
          return e;
        },
        { name: i.id + ".adsUEditorPlacementCustomizationCTAAssetSelector" },
      ),
      u = s;
    l.default = u;
  },
  98,
);
