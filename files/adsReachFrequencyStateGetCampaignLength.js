__d(
  "adsReachFrequencyStateGetCampaignLength",
  [
    "AdsReachFrequencyUtils",
    "adsReachFrequencyStateGetAdjustedEndDate",
    "adsReachFrequencyStateGetAdjustedStartDate",
    "adsReservationAdFrictionExperimentsGKUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = r("adsReachFrequencyStateGetAdjustedStartDate")(e),
        n = r("adsReachFrequencyStateGetAdjustedEndDate")(e),
        a = o("AdsReachFrequencyUtils").getDaysBetween(t, n);
      return a === 0 &&
        (o(
          "adsReservationAdFrictionExperimentsGKUtils",
        ).isAccountEligibleForM4ShortBurstReservationAdsBuying() ||
          e.isHp1 === !0)
        ? 1
        : a;
    }
    l.default = e;
  },
  98,
);
