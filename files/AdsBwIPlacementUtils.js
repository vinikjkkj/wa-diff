__d(
  "AdsBwIPlacementUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t,
        n = (t = e.buyWithIntegrationPartner) != null ? t : "NONE",
        r = n !== "NONE";
      return r ? { type: "BWI" } : null;
    }
    i.getIneligibilityReason = e;
  },
  66,
);
