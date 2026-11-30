__d(
  "adsUEditorSelectedAdgroupIDToDefaultRulePlacementsMapSelector",
  [
    "AdsPlacementAssetTargetingRuleUtils",
    "adsCreateSelector",
    "adsUEditorAdObjectsForSelectedAdgroupsSelector",
    "adsUEditorAdObjectsForSelectedCampaignsSelector",
    "adsUEditorPlacementCustomizationPACAdgroupForPostAdSelector",
    "first",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("adsUEditorAdObjectsForSelectedCampaignsSelector"),
          r("adsUEditorAdObjectsForSelectedAdgroupsSelector"),
          r("adsUEditorPlacementCustomizationPACAdgroupForPostAdSelector"),
        ],
        function (t, n, a) {
          if (
            t == null ||
            t.length === 0 ||
            n == null ||
            n.length === 0 ||
            t.length !== 1
          )
            return r("immutable").Map();
          var e = r("first")(t);
          return e == null || a.isLoading()
            ? r("immutable").Map()
            : n.reduce(function (e, t) {
                var n = o(
                  "AdsPlacementAssetTargetingRuleUtils",
                ).computeDefaultRulePlacementsSet(t, a);
                return n != null ? e.set(t.adgroup.id, n) : e;
              }, r("immutable").Map());
        },
        {
          name:
            i.id +
            ".adsUEditorSelectedAdgroupIDToDefaultRulePlacementsMapSelector",
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
