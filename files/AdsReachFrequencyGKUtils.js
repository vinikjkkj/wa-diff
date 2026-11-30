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
        T()
      );
    }
    function u(e, t, n) {
      return (
        e === o("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
        t === r("AdCampaignDestination").ON_POST &&
        n === r("AdsAPIOptimizationGoals").REACH &&
        T()
      );
    }
    function c() {
      return !o("igAccessAdsManagerUtils").isIGAccessParityEnabled();
    }
    function d(e) {
      return (e === void 0 && (e = !1), !1);
    }
    function m() {
      return r("gkx")("16329");
    }
    function p() {
      return r("gkx")("1790");
    }
    function _() {
      return r("gkx")("11889");
    }
    function f() {
      return r("gkx")("14387");
    }
    function g() {
      return r("gkx")("14392");
    }
    function h() {
      return r("gkx")("15433");
    }
    function y() {
      return r("gkx")("18098");
    }
    function C() {
      return r("gkx")("29575");
    }
    function b() {
      return r("gkx")("29576");
    }
    function v() {
      return r("gkx")("18108");
    }
    function S() {
      return r("gkx")("18109");
    }
    function R() {
      return r("gkx")("28067");
    }
    function L() {
      return r("gkx")("21640");
    }
    function E() {
      return r("gkx")("17534");
    }
    function k() {
      return r("gkx")("17549");
    }
    function I() {
      return r("gkx")("28225");
    }
    function T() {
      var e = o("AdsReachImpressionPEHBTUtils").getReachImpressionPEHBTResult();
      return e != null ? e : r("gkx")("21410");
    }
    function D() {
      return r("gkx")("2655");
    }
    function x() {
      return r("gkx")("23831");
    }
    function $() {
      return r("gkx")("11740");
    }
    ((l.isAccountEligibleFor6sVVReservation = e),
      (l.isAccountEligibleForImpressionsDeprecationOnPost = s),
      (l.isAccountEligibleForReachDeprecationOnPost = u),
      (l.isAccountEligibleForProfileAndPageEngagement = c),
      (l.isAccountEligibleForPostEngagementEnhancements2025 = d),
      (l.isAccountEligibleForIncreasedCampaignReachLimit = m),
      (l.isBusinessEligibleForIncreasedCampaignReachLimit = p),
      (l.isAccountEligibleForRTATentpoleTargetEditing = _),
      (l.isAccountEligibleForRTATentpoleAgeGenderEditing = f),
      (l.isAccountEligibleForRTATentpoleLocationEditing = g),
      (l.isAccountEligibleForRTATentpoleScheduleChange = h),
      (l.isAccountEligibleForRTADMATargeting = y),
      (l.isAccountEligibleForRTATentpoleDMATargeting = C),
      (l.isAccountEligibleForRTAComscoreInclusionAllCampaigns = b),
      (l.isAccountEligibleForRTAAgeBreakdown = v),
      (l.isAccountEligibleForRTAOSTargeting = S),
      (l.isAccountEligibleForRTA21Plus = R),
      (l.isRTATentpoleNewUIEnabled = L),
      (l.isAccountEligibleForRTAHomeParentingTopics = E),
      (l.isAccountEligibleForRTASpanishTopic = k),
      (l.isAccountEligibleForRTAVideoGamingTopic = I),
      (l.isReachImpressionDisabledUnderPostEngagement = T),
      (l.isPostEngagementDefaultCTAUpdateEnabled = D),
      (l.isAccountEligibleForExtendedTentpoleDates = x),
      (l.isAccountEligibleForRTACustomAudienceExclusion = $));
  },
  98,
);
