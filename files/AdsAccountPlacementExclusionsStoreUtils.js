__d(
  "AdsAccountPlacementExclusionsStoreUtils",
  ["AdsAccountStore", "AdsBusinessConstraintsAccountControlInfoDataProvider"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e,
        t = r("AdsAccountStore").getSelectedAccountID();
      if (t != null) {
        var n =
          (e = r("AdsBusinessConstraintsAccountControlInfoDataProvider")
            .toFluxStore()
            .getState()
            .getLoadedValue(t)) == null || (e = e.placement_controls) == null
            ? void 0
            : e.placement_exclusions;
        if (!(n == null || n.length === 0)) return n;
      }
    }
    l.getAccountPlacementExclusions = e;
  },
  98,
);
