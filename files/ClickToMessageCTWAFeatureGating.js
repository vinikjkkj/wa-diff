__d(
  "ClickToMessageCTWAFeatureGating",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsCallToActionTypes",
    "ClickToMessageAdCaptionEligibilityUtils",
    "ClickToMessageCTMAdoptionFeatureGating",
    "ODS",
    "QE2Logger",
    "gkx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      return (
        e === void 0 && (e = !0),
        e === !0 ? r("qex")._("220") === !0 : r("qex")._("239") === !0
      );
    }
    function u(e, t) {
      return (
        t === void 0 && (t = !0),
        e
          ? t === !0
            ? r("qex")._("3997") === !0
            : r("qex")._("4002") === !0
          : !1
      );
    }
    function c(e) {
      return (
        e === void 0 && (e = !0),
        e === !0 ? r("qex")._("2166") === !0 : r("qex")._("2323") === !0
      );
    }
    function d() {
      var e = r("qex")._("1967") === !0,
        t = r("qex")._("2379") === !0;
      return e || t;
    }
    function m(t, n, a) {
      return (
        (e || (e = o("ODS"))).bumpEntityKey(
          4090,
          "obc.www.all",
          "ctwa_ai_gen_icebreakers.should_enable_called",
        ),
        a === r("AdsAPIObjectives").LEAD_GENERATION ||
        a === r("AdsAPIObjectives").OUTCOME_LEADS ||
        a === r("AdsAPIObjectives").REACH
          ? ((e || (e = o("ODS"))).bumpEntityKey(
              4090,
              "obc.www.all",
              "ctwa_ai_gen_icebreakers.excluded_by_leads",
            ),
            !1)
          : t === r("AdCampaignDestination").WHATSAPP &&
            o(
              "ClickToMessageAdCaptionEligibilityUtils",
            ).isAdCaptionEligibleForAIGen(n) &&
            r("qex")._("5098") === !0
      );
    }
    function p(t, n, a) {
      return (
        (e || (e = o("ODS"))).bumpEntityKey(
          4090,
          "obc.www.all",
          "ctwa_ai_gen_prefill.should_enable_called",
        ),
        a === r("AdsAPIObjectives").LEAD_GENERATION ||
        a === r("AdsAPIObjectives").OUTCOME_LEADS ||
        a === r("AdsAPIObjectives").REACH
          ? ((e || (e = o("ODS"))).bumpEntityKey(
              4090,
              "obc.www.all",
              "ctwa_ai_gen_prefill.excluded_by_leads",
            ),
            !1)
          : t !== r("AdCampaignDestination").WHATSAPP ||
              !o(
                "ClickToMessageAdCaptionEligibilityUtils",
              ).isAdCaptionEligibleForAIGen(n)
            ? !1
            : r("gkx")("8897") !== !0
      );
    }
    function _(t, n, a) {
      return (
        (e || (e = o("ODS"))).bumpEntityKey(
          4090,
          "obc.www.all",
          "ctwa_ai_gen_prefill_population.is_in_population_called",
        ),
        a === r("AdsAPIObjectives").LEAD_GENERATION ||
        a === r("AdsAPIObjectives").OUTCOME_LEADS ||
        a === r("AdsAPIObjectives").REACH
          ? ((e || (e = o("ODS"))).bumpEntityKey(
              4090,
              "obc.www.all",
              "ctwa_ai_gen_prefill_population.excluded_by_leads",
            ),
            !1)
          : t === r("AdCampaignDestination").WHATSAPP &&
            o(
              "ClickToMessageAdCaptionEligibilityUtils",
            ).isAdCaptionEligibleForAIGen(n)
      );
    }
    function f(t, n, a) {
      return (
        (e || (e = o("ODS"))).bumpEntityKey(
          4090,
          "obc.www.all",
          "ctwa_ai_gen_icebreakers_population.is_in_population_called",
        ),
        a === r("AdsAPIObjectives").LEAD_GENERATION ||
        a === r("AdsAPIObjectives").OUTCOME_LEADS ||
        a === r("AdsAPIObjectives").REACH
          ? ((e || (e = o("ODS"))).bumpEntityKey(
              4090,
              "obc.www.all",
              "ctwa_ai_gen_icebreakers_population.excluded_by_leads",
            ),
            !1)
          : t === r("AdCampaignDestination").WHATSAPP &&
            o(
              "ClickToMessageAdCaptionEligibilityUtils",
            ).isAdCaptionEligibleForAIGen(n)
      );
    }
    function g(e) {
      return (
        e === void 0 && (e = !0),
        e === !0 ? r("qex")._("319") === !0 : r("qex")._("1444") === !0
      );
    }
    function h(e) {
      e === void 0 && (e = !0);
      var t = e === !0 ? r("qex")._("1708") === !0 : r("qex")._("2430") === !0,
        n = e === !0 ? r("gkx")("23659") : r("gkx")("23660");
      return t || n;
    }
    function y(e, t) {
      return b(e, t) || C(e, t);
    }
    function C(e, t) {
      var n =
        e === r("AdsAPIObjectives").OUTCOME_SALES ||
        e === r("AdsAPIObjectives").LINK_CLICKS;
      return (
        n &&
        o("ClickToMessageCTMAdoptionFeatureGating").isCTXOptimizationGoal(t)
      );
    }
    function b(e, t) {
      var n = e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT;
      return (
        n &&
        o("ClickToMessageCTMAdoptionFeatureGating").isCTXOptimizationGoal(t)
      );
    }
    var v = new Set(["retail", "ecommerce", "consumer packaged goods"]);
    function S(e) {
      return e != null && v.has(e.toLowerCase());
    }
    function R(e, t, n, o) {
      if (
        t !== r("AdCampaignDestination").WHATSAPP ||
        (n != null &&
          !r("AdsCallToActionTypes").TYPES.SHOP_NOW.objectives.includes(n)) ||
        o === r("AdsAPIOptimizationGoals").LEAD_GENERATION
      )
        return !1;
      var a = r("gkx")("17285") === !0;
      return !(!a && (e == null || !v.has(e.toLowerCase())));
    }
    function L(e, t, n, o) {
      return R(e, t, n, o) ? r("qex")._("4553") === !0 : !1;
    }
    function E(e) {
      o("QE2Logger").logExposureForAdAccountIDImmediately(
        "ctwa_assisted_shopping_shop_now_cta",
        e != null ? e : "",
      );
    }
    function k(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("qex")._("5902") : r("qex")._("5903")
      );
    }
    function I() {
      return r("gkx")("8306") === !0;
    }
    function T(e) {
      return (
        e === void 0 && (e = !1),
        e === !0 ? r("qex")._("2157") === !0 : r("qex")._("2159") === !0
      );
    }
    function D() {
      return r("qex")._("5233") === !0;
    }
    function x() {
      return r("gkx")("22497");
    }
    function $() {
      return r("gkx")("23834") === !0;
    }
    ((l.isWAPendingNumbersLabelingEnabled = s),
      (l.isCTWAForIGLoginEnabled = u),
      (l.shouldUpdateDefaultCTWAFlowsWelcomeMessageAndCTA = c),
      (l.isInCTWAFlowsDefaultingExperiments = d),
      (l.shouldEnableCTWAAIGenIcebreakers = m),
      (l.shouldEnableCTWAAIGenPrefill = p),
      (l.isInCTWAAIGenPrefillPopulation = _),
      (l.isInCTWAAIGenIcebreakersPopulation = f),
      (l.isPageCloudAPIPendingNumbersEnabled = g),
      (l.isCTWABanErrorEnabled = h),
      (l.isEligibleForCTXOptimizationGoal = y),
      (l.isEligibleForCTXOptimizationGoalTrafficAndSales = C),
      (l.isEligibleForCTXOptimizationGoalEngagement = b),
      (l.isAssistedShoppingVertical = S),
      (l.isEligibleForAssistedShoppingCTA = R),
      (l.shouldUseShopNowCTAForAssistedShopping = L),
      (l.logAssistedShoppingShopNowCTAExposure = E),
      (l.getCrossBusinessPhoneNumbersQEValue = k),
      (l.isCTWAWabaAdsDataSharingToggleEnabled = I),
      (l.isAGMCTADefaultingEnabled = T),
      (l.isBSPContextInWANumberDropdownEnabled = D),
      (l.isCTWAAndromedaMigrationEnabled = x),
      (l.shouldShowWAUsernamesSMBNotice = $));
  },
  98,
);
