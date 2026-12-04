__d(
  "AdsReachFrequencyGKUtils",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsReachImpressionPEHBTUtils",
    "gkx",
    "igAccessAdsManagerUtils",
    "isSixSecondVideoViewsEnabledForAccount",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("gkx")("10947") && r("isSixSecondVideoViewsEnabledForAccount")();
    }
    function s(e, t, n) {
      return (
        e === o("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
        t === r("AdCampaignDestination").ON_POST &&
        n === r("AdsAPIOptimizationGoals").IMPRESSIONS &&
        I()
      );
    }
    function u(e, t, n) {
      return (
        e === o("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
        t === r("AdCampaignDestination").ON_POST &&
        n === r("AdsAPIOptimizationGoals").REACH &&
        I()
      );
    }
    function c() {
      return !o("igAccessAdsManagerUtils").isIGAccessParityEnabled();
    }
    function d(e) {
      return (e === void 0 && (e = !1), !1);
    }
    function m() {
      return r("gkx")("11889");
    }
    function p() {
      return r("gkx")("14387");
    }
    function _() {
      return r("gkx")("14392");
    }
    function f() {
      return r("gkx")("5580");
    }
    function g() {
      return r("gkx")("15433");
    }
    function h() {
      return r("gkx")("18098");
    }
    function y() {
      return r("gkx")("29575");
    }
    function C() {
      return r("gkx")("29576");
    }
    function b() {
      return r("gkx")("18108");
    }
    function v() {
      return r("gkx")("18109");
    }
    function S() {
      return r("gkx")("28067");
    }
    function R() {
      return r("gkx")("21640");
    }
    function L() {
      return r("gkx")("17534");
    }
    function E() {
      return r("gkx")("17549");
    }
    function k() {
      return r("gkx")("28225");
    }
    function I() {
      var e = o("AdsReachImpressionPEHBTUtils").getReachImpressionPEHBTResult();
      return e != null ? e : r("gkx")("21410");
    }
    function T() {
      return r("gkx")("2655");
    }
    function D() {
      return r("gkx")("23831");
    }
    function x() {
      return r("gkx")("11740");
    }
    function $() {
      return r("gkx")("5973");
    }
    ((l.isAccountEligibleFor6sVVReservation = e),
      (l.isAccountEligibleForImpressionsDeprecationOnPost = s),
      (l.isAccountEligibleForReachDeprecationOnPost = u),
      (l.isAccountEligibleForProfileAndPageEngagement = c),
      (l.isAccountEligibleForPostEngagementEnhancements2025 = d),
      (l.isAccountEligibleForRTATentpoleTargetEditing = m),
      (l.isAccountEligibleForRTATentpoleAgeGenderEditing = p),
      (l.isAccountEligibleForRTATentpoleLocationEditing = _),
      (l.isAccountEligibleForRTATentpoleRegionTargeting = f),
      (l.isAccountEligibleForRTATentpoleScheduleChange = g),
      (l.isAccountEligibleForRTADMATargeting = h),
      (l.isAccountEligibleForRTATentpoleDMATargeting = y),
      (l.isAccountEligibleForRTAComscoreInclusionAllCampaigns = C),
      (l.isAccountEligibleForRTAAgeBreakdown = b),
      (l.isAccountEligibleForRTAOSTargeting = v),
      (l.isAccountEligibleForRTA21Plus = S),
      (l.isRTATentpoleNewUIEnabled = R),
      (l.isAccountEligibleForRTAHomeParentingTopics = L),
      (l.isAccountEligibleForRTASpanishTopic = E),
      (l.isAccountEligibleForRTAVideoGamingTopic = k),
      (l.isReachImpressionDisabledUnderPostEngagement = I),
      (l.isPostEngagementDefaultCTAUpdateEnabled = T),
      (l.isAccountEligibleForExtendedTentpoleDates = D),
      (l.isAccountEligibleForRTACustomAudienceExclusion = x),
      (l.isAccountEligibleForSuperBurstPreflightEdits = $));
  },
  98,
);
