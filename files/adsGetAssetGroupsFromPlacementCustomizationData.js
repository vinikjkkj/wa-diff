__d(
  "adsGetAssetGroupsFromPlacementCustomizationData",
  [
    "AdsPlacementAssetCustomizationTypes",
    "AdsPlacementAssetUtils",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a, i, l, s) {
      var u = t.reduce(function (e, t) {
          return e.concat(t.placements);
        }, r("immutable").Set()),
        c = o("AdsPlacementAssetUtils")
          .getAssetGroupsFromPlacements(u.toList())
          .toArray(),
        d = c;
      return (
        n === "image"
          ? (d = o(
              "AdsPlacementAssetUtils",
            ).getFilteredImageSupportedAssetGroups(d, a))
          : n === "video"
            ? (d = o(
                "AdsPlacementAssetUtils",
              ).getFilteredVideoSupportedAssetGroups(d, a))
            : n === "carousel" &&
              (d = o(
                "AdsPlacementAssetUtils",
              ).getFilteredCarouselSupportedAssetGroups(d, l, s)),
        i &&
          (d = o("AdsPlacementAssetUtils").getFilteredIXSupportedAssetGroups(
            d,
          )),
        r("immutable").List(
          o(
            "AdsPlacementAssetCustomizationTypes",
          ).sortAssetGroupsByPreferredOrder(d),
        )
      );
    }
    l.default = e;
  },
  98,
);
