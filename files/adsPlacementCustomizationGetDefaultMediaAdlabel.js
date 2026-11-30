__d(
  "adsPlacementCustomizationGetDefaultMediaAdlabel",
  ["AdsPlacementAssetCustomizationTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e.some(function (e) {
        var t = e.placements;
        return t.some(function (e) {
          return e.platform === "facebook";
        });
      })
        ? o("AdsPlacementAssetCustomizationTypes").AdsPlacementAssetGroups
            .FACEBOOK
        : o("AdsPlacementAssetCustomizationTypes").AdsPlacementAssetGroups
            .INSTAGRAM;
    }
    l.default = e;
  },
  98,
);
