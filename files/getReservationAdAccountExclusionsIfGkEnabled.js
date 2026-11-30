__d(
  "getReservationAdAccountExclusionsIfGkEnabled",
  ["AdsAccountPlacementExclusionsStoreUtils", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e = o(
        "AdsAccountPlacementExclusionsStoreUtils",
      ).getAccountPlacementExclusions();
      if (e != null) return r("gkx")("19756") ? e : void 0;
    }
    l.default = e;
  },
  98,
);
