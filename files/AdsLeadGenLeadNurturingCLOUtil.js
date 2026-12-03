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
      return r("gkx")("10909");
    }
    function c(e) {
      return (
        e === void 0 && (e = !0),
        r("gkx")("16082")
          ? !0
          : e
            ? r("qex")._("4927") === !0
            : r("qex")._("5910") === !0
      );
    }
    function d(e) {
      return (e === void 0 && (e = !0), r("gkx")("15201") && c(e));
    }
    function m(e, t) {
      return r("XAdsEventsManagerHomeControllerRouteBuilder").buildURL({
        business_id: t != null ? t : "",
        act: e != null ? e : "",
        dialog: "lead_gen_onsite_clo",
      });
    }
    function p() {
      return !T(!1) ||
        o(
          "ClickToMessageAdoptionPerformanceLongTermHoldout",
        ).isAccountInEpdJurisdiction() ||
        d(!1)
        ? !1
        : r("gkx")("9019")
          ? r("qex")._("295") === !0
          : !1;
    }
    function _() {
      return !T(!1) ||
        o(
          "ClickToMessageAdoptionPerformanceLongTermHoldout",
        ).isAccountInEpdJurisdiction() ||
        d(!1)
        ? !1
        : e()
          ? r("gkx")("9019")
            ? r("qex")._("295") === !0
            : !1
          : !0;
    }
    function f() {
      return o("AdsOnsiteCLOStandardInfraUtil").isEligibleForOnsiteCLODepAET()
        ? null
        : r("gkx")("21160")
          ? "onsite_crm"
          : p()
            ? "meta_source"
            : null;
    }
    function g() {
      return "whatsapp_conversations";
    }
    function h(e, t) {
      (e != null ? e : []).forEach(function (e) {
        var n;
        e != null &&
          r("AdsInterfacesLogger").logOnce({
            eventName: "lead_gen_plus_meta_source_default",
            data: ((n = {}), (n.campaign_id = String(e)), (n.source = t), n),
          });
      });
    }
    var y = !1;
    function C(e) {
      y = e;
    }
    function b(e, t, n) {
      !y ||
        t !== r("AdCampaignDestination").ON_AD ||
        n !== "meta_source" ||
        h([e], "create_flow");
    }
    function v(e) {
      return !1;
    }
    function S(e) {
      return !1;
    }
    function R(e, t) {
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
    function L() {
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
    function E() {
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
    function k() {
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
    function I() {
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
    function T(t) {
      return o(
        "ClickToMessageAdoptionPerformanceLongTermHoldout",
      ).isAccountInEpdJurisdiction() && !e()
        ? !1
        : o("LeadNurturingFeatureGating").passLeadGenPlusAllowList()
          ? !0
          : o("LeadNurturingFeatureGating").passLeadGenPlusTargetingGK(t);
    }
    function D(e, t, n, a, i) {
      return (
        (e === o("AdsAPIObjectives").OUTCOME_LEADS ||
          e === o("AdsAPIObjectives").LEAD_GENERATION) &&
        t === r("AdCampaignDestination").ON_AD &&
        n === r("AdsAPIOptimizationGoals").QUALITY_LEAD &&
        i === "meta_source" &&
        a === "whatsapp_conversations"
      );
    }
    ((l.isQloEligibleAccount = e),
      (l.canSelectLiquidityEvents = c),
      (l.hasActiveLiquidityEvents = d),
      (l.getConnectCRMURL = m),
      (l.shouldDefaultCloAndMetaSource = p),
      (l.shouldDefaultMetaSource = _),
      (l.getDefaultedEventSource = f),
      (l.getDefaultedFollowUpEvent = g),
      (l.logLeadGenPlusMetaSourceDefault = h),
      (l.markCreateFlowLeadGenPlusDefault = C),
      (l.attributeCreateFlowLeadGenPlusDefault = b),
      (l.canSeeP2BCallCLO = v),
      (l.canSeeMessagingCLO = S),
      (l.getFormWithoutBusinessCallActionError = R),
      (l.getDataSourceNotSelectedError = L),
      (l.getMetaSourceNotSetUpError = E),
      (l.getLeadgenPlusWANotConnectedError = k),
      (l.getLeadgenPlusWAConsumerNumberError = I),
      (l.canSeeMetaSourceCLO = T),
      (l.isLeadgenPlusWhatsAppOptimization = D));
  },
  226,
);
