__d(
  "AdsCarouselPlacementAssetSelectorSelectorsUtils",
  ["AdsAssetFeedUtils", "AdsBulkValueUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.map(o("AdsAssetFeedUtils").getIsAudiosAdgroupEnabled);
      return o("AdsBulkValueUtils").aggregate(t);
    }
    l.musicOnReels = e;
  },
  98,
);
