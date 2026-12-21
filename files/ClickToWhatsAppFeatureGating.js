__d(
  "ClickToWhatsAppFeatureGating",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsPageUtils",
    "CTWAAdsOptimizationStoreUtils",
    "CTXAdvantageCatalogEligibilityUtils",
    "ClickToWhatsAppLeadsCatalogGating",
    "ClickToWhatsAppPostPublishZOCardSwitch",
    "gkx",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = t == null ? void 0 : t.whatsapp_numbers_info;
      if (e != null && n != null && n.length > 0) {
        var r = n.find(function (t) {
          return t.page_whatsapp_number_id === e;
        });
        return (
          (r == null ? void 0 : r.is_business_number) &&
          (r == null ? void 0 : r.whatsapp_smb_device) === "SMBA"
        );
      }
      return (
        o("AdsPageUtils").hasWhatsAppBusinessNumber(t) &&
        (t == null ? void 0 : t.whatsapp_smb_device) === "SMBA"
      );
    }
    function s(e, t, n, o, a, i, l) {
      if (e !== r("AdCampaignDestination").WHATSAPP) return !1;
      var s = t;
      return (
        s == null && (i != null ? (s = l) : (s = p(a, o))),
        !(s == null || n === !1)
      );
    }
    function u(e) {
      return e === r("AdCampaignDestination").WHATSAPP;
    }
    function c(e, t) {
      return (
        t === void 0 && (t = !1),
        e !== r("AdCampaignDestination").WHATSAPP
          ? !1
          : t
            ? r("qex")._("2663") === !0
            : r("qex")._("2645") === !0
      );
    }
    function d(e, t, n, o, a, i, l, u, c, d, p) {
      if ((c === void 0 && (c = !1), n !== r("AdCampaignDestination").WHATSAPP))
        return !1;
      var _ = s(n, d, p, e, t, a, i);
      return _ === !1
        ? !1
        : o === r("AdsAPIObjectives").OUTCOME_LEADS ||
            (t == null ? void 0 : t.page_first_vertical) === "Services"
          ? !0
          : m(u, l, c);
    }
    function m(e, t, n) {
      return t !== r("AdsAPIOptimizationGoals").LEAD_GENERATION ||
        !o(
          "CTWAAdsOptimizationStoreUtils",
        ).getIsCTWALeadOptimizationGoalEligibleWithExistingSignals(e, !1)
        ? !1
        : n
          ? r("qex")._("2098") === !0
          : r("qex")._("3938") === !0;
    }
    function p(e, t) {
      if (e == null) return null;
      var n = null,
        r = e.whatsapp_numbers_info;
      if (t != null) {
        if (r == null || r.length <= 0) return null;
        var o = r.find(function (e) {
          return e.page_whatsapp_number_id === t;
        });
        n = o == null ? void 0 : o.waba_id;
      } else r != null && r.length <= 1 && (n = e.page_whatsapp_number_waba_id);
      return n === "0" || n === "" || n === " " ? null : n;
    }
    function _(e, t) {
      return (
        e === r("AdsAPIObjectives").OUTCOME_LEADS ||
        (t == null ? void 0 : t.page_first_vertical) === "Services"
      );
    }
    function f() {
      return r("justknobx")._("9124") || r("gkx")("8288")
        ? !1
        : r("gkx")("30448") === !0;
    }
    function g(e, t) {
      var n;
      if (e == null || e.isLoading() || t == null) return null;
      var r =
        (n = e.getValue()) == null
          ? void 0
          : n.find(function (e) {
              return e.whatsAppNumberID === t;
            });
      return r == null ? null : r.whatsAppBusinessAccountID;
    }
    function h(e) {
      return (
        e === void 0 && (e = !0),
        e ? r("qex")._("806") === !0 : r("qex")._("828") === !0
      );
    }
    function y(e, t, n) {
      return (
        e === r("AdCampaignDestination").WHATSAPP &&
        (t === r("AdsAPIObjectives").LEAD_GENERATION ||
          t === r("AdsAPIObjectives").OUTCOME_LEADS) &&
        n !== r("AdsAPIOptimizationGoals").LEAD_GENERATION
      );
    }
    function C(e, t, n) {
      return (
        e === r("AdCampaignDestination").WHATSAPP &&
        (t === r("AdsAPIObjectives").LEAD_GENERATION ||
          t === r("AdsAPIObjectives").OUTCOME_LEADS ||
          t === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT) &&
        n === r("AdsAPIOptimizationGoals").LEAD_GENERATION
      );
    }
    function b(e) {
      return e !== null;
    }
    function v() {
      return !r("justknobx")._("5283");
    }
    function S() {
      return !1;
    }
    function R() {
      return r("justknobx")._("5550") ? r("gkx")("12991") : !1;
    }
    function L(e, t) {
      return !(
        (!r("justknobx")._("1582") &&
          !o(
            "ClickToWhatsAppPostPublishZOCardSwitch",
          ).isClickToWhatsAppPostPublishZOCardSwitchOn()) ||
        R()
      );
    }
    function E(e, t) {
      if ((e === void 0 && (e = !1), t === void 0 && (t = !1), e)) return !1;
      var n = r("gkx")("21263");
      return n ? !0 : t ? r("qex")._("5215") === !0 : r("qex")._("5990") === !0;
    }
    function k(e) {
      if ((e === void 0 && (e = !1), e)) return !1;
      var t = r("gkx")("21263");
      return t ? !0 : r("qex")._("5216") === !0;
    }
    function I(e) {
      if ((e === void 0 && (e = !1), !e)) return !1;
      var t = r("gkx")("21263");
      return t ? !0 : r("qex")._("3112") === !0;
    }
    function T(e) {
      return !e ||
        !o(
          "ClickToWhatsAppLeadsCatalogGating",
        ).isLegacyCTWAPETargetingEligible()
        ? !1
        : r("qex")._("4760") === !0;
    }
    function D() {
      return r("justknobx")._("7206") ? r("gkx")("11835") : !1;
    }
    ((l.isEligibleForCTXAdvantageCatalog = o(
      "CTXAdvantageCatalogEligibilityUtils",
    ).isEligibleForCTXAdvantageCatalog),
      (l.enableCTWAFlows = s),
      (l.enableAutomatedGreetingMessageForCTWA = u),
      (l.isCTWAAutogenCatalogTreatmentEnabled = c),
      (l.shouldDefaultToWAFlows = d),
      (l.getWabaIDForPageWANumber = p),
      (l.isCTWAGreetingWriteFixScope = _),
      (l.isCTWAGreetingWriteFixEnabled = f),
      (l.getWabaIDForBusinessWANumber = g),
      (l.shouldDefaultToCTXForSalesL2 = h),
      (l.isCTWAConversationsInLeads = y),
      (l.isCTWALeadOptimizationGoal = C),
      (l.enablePartnerAppConnectionForCTWAInFMXFlow = b),
      (l.shouldEnableCTXBudgetCreativeCombinedWarning = v),
      (l.shouldEnableCTXBudgetCreativeCombinedRHRWarning = S),
      (l.shouldEnableCTXPostPublishZORecommendation = L),
      (l.enableCTWAFlowsAutomatedResponse = E),
      (l.enableCTWAFlowsAutomatedResponseCTA = k),
      (l.disableCTWAHealthcareDefaulting = I),
      (l.enableCTWAProductExtensionsIGPlacement = T),
      (l.isInCTXEditFlowZOExperiment = D));
  },
  98,
);
