__d(
  "AdsLeadGenLeadNurturingCLOUtil",
  [
    "errorCode",
    "errorDesc",
    "AdCampaignDestination",
    "AdsAPICampaignPaths",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsError",
    "AdsErrorsCTAStrings",
    "AdsInterfacesLogger",
    "AdsOnsiteCLOStandardInfraUtil",
    "ClickToMessageAdoptionPerformanceLongTermHoldout",
    "LeadNurturingFeatureGating",
    "XAdsEventsManagerHomeControllerRouteBuilder",
    "gkx",
    "qex",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    function e() {
      return r("qex")._("312") === !0;
    }
    function c() {
      return r("qex")._("264") === !0;
    }
    function d(e) {
      return (
        e === void 0 && (e = !0),
        e ? r("qex")._("4927") === !0 : r("qex")._("5910") === !0
      );
    }
    function m(e) {
      return (e === void 0 && (e = !0), r("gkx")("15201") && d(e));
    }
    function p(e, t) {
      return r("XAdsEventsManagerHomeControllerRouteBuilder").buildURL({
        business_id: t != null ? t : "",
        act: e != null ? e : "",
        dialog: "lead_gen_onsite_clo",
      });
    }
    function _() {
      return !D(!1) ||
        o(
          "ClickToMessageAdoptionPerformanceLongTermHoldout",
        ).isAccountInEpdJurisdiction() ||
        m(!1)
        ? !1
        : r("gkx")("9019")
          ? r("qex")._("295") === !0
          : !1;
    }
    function f() {
      return !D(!1) ||
        o(
          "ClickToMessageAdoptionPerformanceLongTermHoldout",
        ).isAccountInEpdJurisdiction() ||
        m(!1)
        ? !1
        : c()
          ? !0
          : r("gkx")("9019")
            ? r("qex")._("295") === !0
            : !1;
    }
    function g() {
      return o("AdsOnsiteCLOStandardInfraUtil").isEligibleForOnsiteCLODepAET()
        ? null
        : r("gkx")("21160")
          ? "onsite_crm"
          : _()
            ? "meta_source"
            : null;
    }
    function h() {
      return "whatsapp_conversations";
    }
    function y(e, t) {
      (e != null ? e : []).forEach(function (e) {
        var n;
        e != null &&
          r("AdsInterfacesLogger").logOnce({
            eventName: "lead_gen_plus_meta_source_default",
            data: ((n = {}), (n.campaign_id = String(e)), (n.source = t), n),
          });
      });
    }
    var C = !1;
    function b(e) {
      C = e;
    }
    function v(e, t, n) {
      !C ||
        t !== r("AdCampaignDestination").ON_AD ||
        n !== "meta_source" ||
        y([e], "create_flow");
    }
    function S(e) {
      return !1;
    }
    function R(e) {
      return !1;
    }
    function L(e, t) {
      if (e === "onsite_p2b_call" && t != null) {
        var n = t.thank_you_page;
        if (n != null && n.button_type !== "CALL_BUSINESS")
          return new (r("AdsError"))(
            1892271,
            u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {}),
            { level: r("AdsError").Level.RECOMMEND },
          );
      }
    }
    function E() {
      return new (r("AdsError"))(
        2490520,
        u._(function (e, t) {
          return e._(/*BTDS*/ "");
        }, {}),
        {
          level: r("AdsError").Level.WARN,
          path: r("AdsAPICampaignPaths").PROMOTED_OBJECT
            .LEAD_ADS_FORM_EVENT_SOURCE_TYPE,
        },
      );
    }
    function k() {
      return new (r("AdsError"))(
        2490587,
        u._(function (e, t) {
          return e._(/*BTDS*/ "");
        }, {}),
        {
          level: r("AdsError").Level.WARN,
          path: r("AdsAPICampaignPaths").PROMOTED_OBJECT
            .LEAD_ADS_FOLLOW_UP_EVENT,
        },
      );
    }
    function I() {
      return new (r("AdsError"))(
        2490593,
        u._(function (e, t) {
          return e._(/*BTDS*/ "");
        }, {}),
        {
          level: r("AdsError").Level.WARN,
          path: r("AdsAPICampaignPaths").PROMOTED_OBJECT
            .PAGE_WHATSAPP_NUMBER_ID,
          cta: r("AdsErrorsCTAStrings").CONNECT_WHATSAPP_BUSINESS_ACCOUNT,
        },
      );
    }
    function T() {
      return new (r("AdsError"))(
        2923012,
        u._(function (e, t) {
          return e._(/*BTDS*/ "");
        }, {}),
        {
          level: r("AdsError").Level.WARN,
          path: r("AdsAPICampaignPaths").PROMOTED_OBJECT
            .PAGE_WHATSAPP_NUMBER_ID,
          cta: r("AdsErrorsCTAStrings").UPDATE_WHATSAPP_BUSINESS,
        },
      );
    }
    function D(e) {
      return o(
        "ClickToMessageAdoptionPerformanceLongTermHoldout",
      ).isAccountInEpdJurisdiction() && c()
        ? !1
        : o("LeadNurturingFeatureGating").passLeadGenPlusAllowList()
          ? !0
          : o("LeadNurturingFeatureGating").passLeadGenPlusTargetingGK(e);
    }
    function x(e, t, n, a, i) {
      return (
        (e === o("AdsAPIObjectives").OUTCOME_LEADS ||
          e === o("AdsAPIObjectives").LEAD_GENERATION) &&
        t === r("AdCampaignDestination").ON_AD &&
        n === r("AdsAPIOptimizationGoals").QUALITY_LEAD &&
        i === "meta_source" &&
        a === "whatsapp_conversations"
      );
    }
    ((l.passCRMEnforceQEWithLogExposure = e),
      (l.passCRMEnforceQEWithoutLogExposure = c),
      (l.canSelectLiquidityEvents = d),
      (l.hasActiveLiquidityEvents = m),
      (l.getConnectCRMURL = p),
      (l.shouldDefaultCloAndMetaSource = _),
      (l.shouldDefaultMetaSource = f),
      (l.getDefaultedEventSource = g),
      (l.getDefaultedFollowUpEvent = h),
      (l.logLeadGenPlusMetaSourceDefault = y),
      (l.markCreateFlowLeadGenPlusDefault = b),
      (l.attributeCreateFlowLeadGenPlusDefault = v),
      (l.canSeeP2BCallCLO = S),
      (l.canSeeMessagingCLO = R),
      (l.getFormWithoutBusinessCallActionError = L),
      (l.getDataSourceNotSelectedError = E),
      (l.getMetaSourceNotSetUpError = k),
      (l.getLeadgenPlusWANotConnectedError = I),
      (l.getLeadgenPlusWAConsumerNumberError = T),
      (l.canSeeMetaSourceCLO = D),
      (l.isLeadgenPlusWhatsAppOptimization = x));
  },
  226,
);
