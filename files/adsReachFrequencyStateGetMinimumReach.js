__d(
  "adsReachFrequencyStateGetMinimumReach",
  ["AdsTargetingCountryUtils", "adsReachFrequencyStateGetMergedRFSpec"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n = (t = e.accountInfo) == null ? void 0 : t.rf_spec;
      if (n) {
        var r, a;
        return o("adsReachFrequencyStateGetMergedRFSpec").getMergedRFSpec(
          o("AdsTargetingCountryUtils").getUniqueCountriesSorted(
            (r = (a = e.targetingMetaInfo) != null ? a : e.targeting) != null
              ? r
              : {},
          ),
          n,
        ).minReachLimits;
      }
      return o("adsReachFrequencyStateGetMergedRFSpec").MIN_REACH;
    }
    l.default = e;
  },
  98,
);
