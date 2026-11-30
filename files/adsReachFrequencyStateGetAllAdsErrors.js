__d(
  "adsReachFrequencyStateGetAllAdsErrors",
  [
    "AdsError",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyErrorValidators",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      for (
        var t = (e.errors || []).filter(function (e) {
            return e.active;
          }),
          n = [],
          a = 0;
        a < t.length;
        a++
      ) {
        var i = t[a];
        if (
          i.id ===
          o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
            .PREDICTION_BACKEND_FAILED
        )
          n.push(new (r("AdsError"))(i.code, i.message));
        else {
          var l = o("AdsReachFrequencyErrorValidators").getErrorByID(e, i.id);
          l != null && n.push(l);
        }
      }
      return n;
    }
    l.default = e;
  },
  98,
);
