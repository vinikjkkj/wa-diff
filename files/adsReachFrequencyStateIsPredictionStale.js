__d(
  "adsReachFrequencyStateIsPredictionStale",
  [
    "AdsReservationIMSOrderStatusConstant",
    "adsReachFrequencyStateAreCurveParametersStale",
    "adsReachFrequencyStateHasPredictionTimeExpired",
    "getByPath",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = r("getByPath")(e, ["previous_prediction", "id"]),
        n = r("getByPath")(e, ["prediction", "id"]),
        a = r("getByPath")(e, ["buyingType"]),
        i = !n;
      if (i) {
        var l = r("getByPath")(e, ["reservationStatus"]),
          s = o(
            "AdsReservationIMSOrderStatusConstant",
          ).IMSBookedOrderStatusSet.has(l);
        return s
          ? !1
          : r("adsReachFrequencyStateHasPredictionTimeExpired")(e, Date.now());
      }
      return t === n
        ? !1
        : r("adsReachFrequencyStateAreCurveParametersStale")(e);
    }
    l.default = e;
  },
  98,
);
