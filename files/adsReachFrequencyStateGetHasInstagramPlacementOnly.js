__d(
  "adsReachFrequencyStateGetHasInstagramPlacementOnly",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t = (e.placement && e.placement.publisher_platforms) || [];
      return t.length === 1 && t[0] === "instagram";
    }
    i.default = e;
  },
  66,
);
