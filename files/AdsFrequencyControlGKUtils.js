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
      return !0;
    }
    function c() {
      return r("gkx")("25033") || d();
    }
    function d() {
      return r("gkx")("25037");
    }
    function m() {
      return r("gkx")("5177");
    }
    function p() {
      return r("gkx")("4669");
    }
    function _() {
      return r("qex")._("1882") === !0;
    }
    function f(e) {
      return (
        e === void 0 && (e = !0),
        e ? r("gkx")("14383") : r("gkx")("26649")
      );
    }
    function g() {
      return r("gkx")("2672");
    }
    function h() {
      return r("gkx")("1649");
    }
    ((l.isAccountEligibleForIncreasedTargetFrequencyCaps = e),
      (l.isAccountEligibleForReachAtTargetFrequencyMetric__Auction = s),
      (l.isAccountEligibleForTargetFrequencyAuctionMidFlightEdits = u),
      (l.isAccountEligibleForTargetFrequencyAuctionCBO = c),
      (l.isAccountEligibleForTargetFrequencyAuctionCBOWriteExperience = d),
      (l.isAccountEligibleForTargetFrequencyAuctionWithARL = m),
      (l.isAccountEligibleForTargetFrequencyAuctionWithAVT = p),
      (l.isAccountEligibleForAggregatedPlayTimePerReachMetric = _),
      (l.isAccountEligibleForTargetFrequencyAuctionDefaulting = f),
      (l.isAccountEligibleForTargetFrequencyDaypartingFrictionMediumRock = g),
      (l.isAccountEligibleForTargetFrequencyLookalikeFrictionMediumRock = h));
  },
  98,
);
