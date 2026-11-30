__d(
  "adsReachFrequencyStateHasPredictionTimeExpired",
  [
    "AdsReachFrequencyConstants",
    "DateConsts",
    "adsReachFrequencyStateGetPrediction",
    "adsReachFrequencyStateHasInitialPredictionRun",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n;
      if (!r("adsReachFrequencyStateHasInitialPredictionRun")(e)) return !1;
      var a = r("adsReachFrequencyStateGetPrediction")(e),
        i = t != null ? t : Date.now(),
        l = i > 1e12 ? o("DateConsts").MS_PER_SEC : 1,
        s = i - ((n = a.time_created) != null ? n : 0) * l;
      return (
        s >=
        o("AdsReachFrequencyConstants").PREDICTION_EXPIRATION_TIME_QE_14_DAY_VAL
      );
    }
    l.default = e;
  },
  98,
);
