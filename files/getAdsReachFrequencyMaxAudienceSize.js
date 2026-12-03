__d(
  "getAdsReachFrequencyMaxAudienceSize",
  ["AdsReachFrequencyConfig", "justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e === "IN" ? r("justknobx")._("1897") : null;
    }
    function s(t) {
      var n = t.length === 1 ? e(t[0]) : null,
        o = n != null ? n : r("justknobx")._("2367");
      return o > 0 ? o : r("AdsReachFrequencyConfig").max_reach;
    }
    l.default = s;
  },
  98,
);
