__d(
  "adsBudgetFlexGKUtils",
  [
    "AMUsabilityHBTCatchAllUtils",
    "ARXUsabilityHoldoutUtils",
    "AdCampaignDestination",
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPIObjectives",
    "AdsBuyingTypes",
    "AdsCampaignLiveVideoAdsUtils",
    "AdsFrequencyControlGKUtils",
    "gkx",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        e.some(function (e) {
          var t = e.destination_type;
          return (
            t === r("AdCampaignDestination").INSTAGRAM_LIVE ||
            t === r("AdCampaignDestination").FACEBOOK_AND_INSTAGRAM_LIVE
          );
        }) && o("AdsCampaignLiveVideoAdsUtils").getIsInstagramLiveVideoEnabled()
      );
    }
    function s(e, t) {
      return u(e) && c(e, t) == null;
    }
    function u(e) {
      var t = o("AdsAPICampaignGroupRecordUtils").isNewCampaignGroup(e),
        n = e.buying_type === r("AdsBuyingTypes").AUCTION,
        a = e.daily_budget == null && e.lifetime_budget == null;
      return t && n && a;
    }
    function c(t, n) {
      var r = n.every(function (e) {
        var t = e.lifetime_budget;
        return Number(t) === 0 || t == null;
      });
      return r
        ? e(n)
          ? "ig_live"
          : o("AdsCampaignLiveVideoAdsUtils").getIsLVAAdAccountL28d()
            ? "live_boosting_account"
            : S(t.objective)
        : "lifetime_budget";
    }
    function d(e) {
      return e === !0
        ? r("gkx")("10592") && !r("gkx")("23739")
        : r("gkx")("8623") && !r("gkx")("9414");
    }
    function m(e) {
      if (e === r("AdsAPIObjectives").OUTCOME_AWARENESS) {
        var t,
          n = r("gkx")("23739"),
          o = (t = r("qex")._("2201")) != null ? t : !1;
        return o ? !1 : n;
      }
      return p(e);
    }
    function p(e) {
      return e === r("AdsAPIObjectives").OUTCOME_AWARENESS;
    }
    function _() {
      var e = r("gkx")("19431");
      if (e) return !0;
      var t = r("qex")._("4122");
      return t != null ? t : !1;
    }
    function f() {
      return r("gkx")("8474");
    }
    function g() {
      return !1;
    }
    function h(e) {
      return e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT;
    }
    function y() {
      var e;
      return (e = r("qex")._("4778")) != null ? e : !1;
    }
    function C() {
      var e;
      return (e = r("qex")._("4779")) != null ? e : !1;
    }
    function b() {
      var e,
        t = r("gkx")("17632"),
        n = (e = r("qex")._("4123")) != null ? e : !1;
      return t || n;
    }
    function v() {
      var e,
        t = r("gkx")("17193"),
        n = (e = r("qex")._("4886")) != null ? e : !1;
      return t || n;
    }
    function S(e) {
      if (e == null) return "objective";
      var t =
        e === r("AdsAPIObjectives").OUTCOME_AWARENESS && !r("gkx")("22504");
      if (t) {
        var n = !r("gkx")("23739"),
          a = r("qex")._("2201") === !0;
        return !n && !a
          ? "holdout"
          : o(
                "AdsFrequencyControlGKUtils",
              ).isAccountEligibleForTargetFrequencyAuctionDefaulting()
            ? "target_frequency"
            : null;
      }
      return e === r("AdsAPIObjectives").LINK_CLICKS ||
        e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT
        ? null
        : "objective";
    }
    function R() {
      return o(
        "ARXUsabilityHoldoutUtils",
      ).isAccountIn2026H1UsabilityHBTHoldout() && !r("justknobx")._("4522")
        ? (L(),
          o(
            "AMUsabilityHBTCatchAllUtils",
          ).isAccountInUsabilityH1HBTCatchAllTest())
        : r("gkx")("8956");
    }
    function L() {
      r("gkx")("7597");
    }
    ((l.hasInstagramLiveVideoCampaign = e),
      (l.isEligibleForDefaultFlex = s),
      (l.isNewAuctionCampaignGroupWithL2Budget = u),
      (l.getDefaultFlexSkipReason = c),
      (l.isInFlexDU1Treatment = d),
      (l.isUsingUnsupportedBudgetFlexObjectiveForLegacyBudgetCard = m),
      (l.isUsingUnsupportedBudgetFlexObjective = p),
      (l.isEligibleForCampaignBudgetLearningPhaseGuidanceWithoutLogging = _),
      (l.isEligibleToSeeBudgetFlexGAM1Content = f),
      (l.isReachEstimateEnabledForBudgetFlex = g),
      (l.isEngagementObjective = h),
      (l.isRelativeFlexEnabled = y),
      (l.isRelativeFlexEnabledWithExposureLogging = C),
      (l.isEligibleForAdsUXUpperFunnelHarmonyQEWithExposureLogging = b),
      (l.isEligibleForAdsUXUpperFunnelHarmonyQEWithoutExposureLogging = v),
      (l.getObjectiveSkipReasonForGAL2FlexDefaulting = S),
      (l.isBrevityBudgetSharingEnabled = R));
  },
  98,
);
