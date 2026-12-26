__d(
  "AdsReachFrequencyGKUtils",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsReachImpressionPEHBTUtils",
    "gkx",
    "igAccessAdsManagerUtils",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      return (
        e === o("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
        t === r("AdCampaignDestination").ON_POST &&
        n === r("AdsAPIOptimizationGoals").IMPRESSIONS &&
        S()
      );
    }
    function s(e, t, n) {
      return (
        e === o("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
        t === r("AdCampaignDestination").ON_POST &&
        n === r("AdsAPIOptimizationGoals").REACH &&
        S()
      );
    }
    function u() {
      return !o("igAccessAdsManagerUtils").isIGAccessParityEnabled();
    }
    function c(e) {
      return (e === void 0 && (e = !1), !1);
    }
    function d() {
      return r("gkx")("18098");
    }
    function m() {
      return r("gkx")("29576");
    }
    function p() {
      return r("justknobx")._("9142");
    }
    function _() {
      return r("gkx")("30303");
    }
    function f() {
      return r("gkx")("18108");
    }
    function g() {
      return r("gkx")("18109");
    }
    function h() {
      return r("gkx")("28067");
    }
    function y() {
      return r("gkx")("21640");
    }
    function C() {
      return r("gkx")("17534");
    }
    function b() {
      return r("gkx")("17549");
    }
    function v() {
      return r("gkx")("28225");
    }
    function S() {
      var e = o("AdsReachImpressionPEHBTUtils").getReachImpressionPEHBTResult();
      return e != null ? e : r("gkx")("21410");
    }
    function R() {
      return r("gkx")("2655");
    }
    function L() {
      return r("gkx")("23831");
    }
    function E() {
      return r("gkx")("11740");
    }
    function k() {
      return r("gkx")("5973");
    }
    function I() {
      return r("gkx")("3680");
    }
    ((l.isAccountEligibleForImpressionsDeprecationOnPost = e),
      (l.isAccountEligibleForReachDeprecationOnPost = s),
      (l.isAccountEligibleForProfileAndPageEngagement = u),
      (l.isAccountEligibleForPostEngagementEnhancements2025 = c),
      (l.isAccountEligibleForRTADMATargeting = d),
      (l.isAccountEligibleForRTAComscoreInclusionAllCampaigns = m),
      (l.isRTALocationPickerV2Enabled = p),
      (l.isAccountEligibleForRTALocationListsInAdsManager = _),
      (l.isAccountEligibleForRTAAgeBreakdown = f),
      (l.isAccountEligibleForRTAOSTargeting = g),
      (l.isAccountEligibleForRTA21Plus = h),
      (l.isRTATentpoleNewUIEnabled = y),
      (l.isAccountEligibleForRTAHomeParentingTopics = C),
      (l.isAccountEligibleForRTASpanishTopic = b),
      (l.isAccountEligibleForRTAVideoGamingTopic = v),
      (l.isReachImpressionDisabledUnderPostEngagement = S),
      (l.isPostEngagementDefaultCTAUpdateEnabled = R),
      (l.isAccountEligibleForExtendedTentpoleDates = L),
      (l.isAccountEligibleForRTACustomAudienceExclusion = E),
      (l.isAccountEligibleForSuperBurstPreflightEdits = k),
      (l.isAccountEligibleForRTAPublisherStandardBrandSafety = I));
  },
  98,
);
