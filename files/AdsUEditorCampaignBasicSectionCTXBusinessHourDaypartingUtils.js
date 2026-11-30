__d(
  "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
  [
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsPreFlightHVSGuidanceUtils",
    "AdsScopeUtils",
    "ClickToMessagingAdsAdoptionLoggingFalcoEvent",
    "gkx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t;
      if ((e === void 0 && (e = !0), e)) {
        var n;
        return (n = r("qex")._("3988")) != null ? n : !1;
      }
      return (t = r("qex")._("3965")) != null ? t : !1;
    }
    function s(e, t, n) {
      r("ClickToMessagingAdsAdoptionLoggingFalcoEvent").log(function () {
        return {
          event: "ctx_dayparting_defaulting_exposure",
          ad_account_id: o("AdsScopeUtils").getSelectedAccountID(),
          extra_data: { exposure_point: n, param: e, value: String(t) },
        };
      });
    }
    function u() {
      return r("gkx")("27878") === !0;
    }
    function c(e, t) {
      return (
        e === void 0 && (e = !1),
        t === void 0 && (t = "unknown"),
        e ? r("gkx")("5426") === !0 : r("gkx")("5430") === !0
      );
    }
    function d(e, t) {
      var n;
      if ((e === void 0 && (e = !1), t === void 0 && (t = "unknown"), e)) {
        var o,
          a = (o = r("qex")._("4714")) != null ? o : !1;
        return (s("pipeline_eligible", a, t), a);
      }
      return (n = r("qex")._("4717")) != null ? n : !1;
    }
    function m(e, t) {
      (e === void 0 && (e = !1), t === void 0 && (t = "unknown"));
      var n = c(e, t),
        r = d(e, t);
      return n || r;
    }
    function p(e, t, n, a, i, l) {
      var s =
          e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT ||
          e === r("AdsAPIObjectives").LINK_CLICKS ||
          e === r("AdsAPIObjectives").OUTCOME_SALES,
        u =
          l === r("AdsAPIOptimizationGoals").CONVERSATIONS ||
          l === r("AdsAPIOptimizationGoals").REPLIES,
        c =
          a != null &&
          o(
            "AdsPreFlightHVSGuidanceUtils",
          ).SUPPORTED_DESTINATION_TYPES.includes(a);
      return !(!c || !s || !u || t || n !== "lifetime" || i == null);
    }
    ((l.enableCTXAMBusinessHourDaypartingOrganicHours = e),
      (l.isInCTXAMBusinessHourDaypartingDefaultingSegments = u),
      (l.enableCTXAMBusinessHourDaypartingVerticalDefaulting = c),
      (l.enableCTXAMBusinessHourDaypartingPipelineEligibleDefaulting = d),
      (l.enableCTXAMBusinessHourDaypartingDefaulting = m),
      (l.eligibleForCTXAMBusinessHourDaypartingForL2 = p));
  },
  98,
);
