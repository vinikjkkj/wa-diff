__d(
  "AdsFrequencyControlGKUtils",
  ["gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("gkx")("2963");
    }
    function s() {
      return r("gkx")("9743");
    }
    function u() {
      return r("gkx")("25033") || c();
    }
    function c() {
      return r("gkx")("25037");
    }
    function d() {
      return r("gkx")("5177");
    }
    function m() {
      return r("gkx")("4669");
    }
    function p() {
      return r("qex")._("1882") === !0;
    }
    function _(e) {
      return (
        e === void 0 && (e = !0),
        e ? r("gkx")("14383") : r("gkx")("26649")
      );
    }
    function f() {
      return r("gkx")("2672");
    }
    function g() {
      return r("gkx")("1649");
    }
    ((l.isAccountEligibleForIncreasedTargetFrequencyCaps = e),
      (l.isAccountEligibleForReachAtTargetFrequencyMetric__Auction = s),
      (l.isAccountEligibleForTargetFrequencyAuctionCBO = u),
      (l.isAccountEligibleForTargetFrequencyAuctionCBOWriteExperience = c),
      (l.isAccountEligibleForTargetFrequencyAuctionWithARL = d),
      (l.isAccountEligibleForTargetFrequencyAuctionWithAVT = m),
      (l.isAccountEligibleForAggregatedPlayTimePerReachMetric = p),
      (l.isAccountEligibleForTargetFrequencyAuctionDefaulting = _),
      (l.isAccountEligibleForTargetFrequencyDaypartingFrictionMediumRock = f),
      (l.isAccountEligibleForTargetFrequencyLookalikeFrictionMediumRock = g));
  },
  98,
);
