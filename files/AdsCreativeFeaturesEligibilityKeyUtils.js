__d(
  "AdsCreativeFeaturesEligibilityKeyUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t = e.accountID,
        n = e.campaignGroupID,
        r = e.specialAdCategories,
        o = r != null && r.length > 0 ? r.slice().sort().join(",") : "";
      return t + "_" + (n != null ? n : "") + "_" + o;
    }
    i.creativeFeaturesEligibilityKeyToHash = e;
  },
  66,
);
