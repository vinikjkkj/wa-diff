__d(
  "adsUEditorRegularAdgroupAdlabelSelector",
  [
    "AdsPlacementAssetCustomizationTypes",
    "adsCreateSelector",
    "adsUEditorRegularAdgroupPlacementsSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [r("adsUEditorRegularAdgroupPlacementsSelector")],
        function (t) {
          return t.some(function (e) {
            return e.platform === "facebook";
          })
            ? o("AdsPlacementAssetCustomizationTypes").AdsPlacementAssetGroups
                .FACEBOOK
            : o("AdsPlacementAssetCustomizationTypes").AdsPlacementAssetGroups
                .INSTAGRAM;
        },
        { name: i.id + ".adsUEditorRegularAdgroupAdlabelSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
