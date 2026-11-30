__d(
  "adsReachFrequencyStateGetAuctionEntryFrequencyStaticOptions",
  [
    "adsReachFrequencyStateGetCampaignLength",
    "adsReachFrequencyStateGetStaticOptionsFromCampaignLength",
    "adsReachFrequencyStateIsConversionGoal",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = r("adsReachFrequencyStateGetCampaignLength")(e),
        n = r("adsReachFrequencyStateIsConversionGoal")(e);
      return r("adsReachFrequencyStateGetStaticOptionsFromCampaignLength")(
        t,
        !1,
        n,
      );
    }
    l.default = e;
  },
  98,
);
