__d(
  "adsReachFrequencyStateGetCountryOrNull",
  ["AdsTargetingCountryUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.targetingMetaInfo || e.targeting || {},
        n = o("AdsTargetingCountryUtils").getUniqueCountriesSorted(t);
      return n.length === 1 ? n[0] : null;
    }
    l.default = e;
  },
  98,
);
