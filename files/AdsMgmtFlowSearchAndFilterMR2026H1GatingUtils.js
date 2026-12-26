__d(
  "AdsMgmtFlowSearchAndFilterMR2026H1GatingUtils",
  ["$InternalEnum", "ARXUsabilityHoldoutUtils", "AdsAIUtils", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum").Mirrored([
      "MOVE_DRAFTS",
      "MOVE_AND_FILTER_DRAFTS",
      "CONTROL",
    ]);
    function s() {
      return o(
        "ARXUsabilityHoldoutUtils",
      ).isAccountIn2026H1UsabilityHBTHoldout()
        ? (r("gkx")("30492"), r("gkx")("30493"))
        : null;
    }
    function u() {
      return o(
        "ARXUsabilityHoldoutUtils",
      ).isAccountIn2026H1UsabilityHBTHoldout()
        ? r("gkx")("30494")
        : null;
    }
    function c() {
      var t,
        n = s();
      if (n != null) return n ? e.MOVE_AND_FILTER_DRAFTS : e.CONTROL;
      if (!o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests())
        return o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout()
          ? e.MOVE_AND_FILTER_DRAFTS
          : e.CONTROL;
      var a = (t = r("qex")._("5110")) != null ? t : !0;
      return a ? e.MOVE_AND_FILTER_DRAFTS : e.CONTROL;
    }
    function d() {
      var t,
        n = u();
      if (n != null) return n ? e.MOVE_AND_FILTER_DRAFTS : e.CONTROL;
      if (!o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests())
        return o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout()
          ? e.MOVE_AND_FILTER_DRAFTS
          : e.CONTROL;
      var a = (t = r("qex")._("5111")) != null ? t : !0;
      return a ? e.MOVE_AND_FILTER_DRAFTS : e.CONTROL;
    }
    function m() {
      return r("gkx")("15591");
    }
    function p() {
      var e,
        t = s();
      return t != null
        ? t
        : o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests()
          ? (e = r("qex")._("5110")) != null
            ? e
            : !0
          : !!o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout();
    }
    function _() {
      var e,
        t = u();
      return t != null
        ? t
        : o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests()
          ? (e = r("qex")._("5111")) != null
            ? e
            : !0
          : !!o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout();
    }
    function f(e) {
      return (
        e === void 0 && (e = !0),
        o("AdsAIUtils").getIsAdsAIBetaM2AvailableOnCurrentSurface(
          "PERFORMANCE_SUMMARY_WIDGET",
          e,
        )
      );
    }
    function g() {
      return f();
    }
    function h() {
      return f(!1);
    }
    function y() {
      var e;
      return R()
        ? !0
        : o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests()
          ? (e = r("qex")._("1236")) != null
            ? e
            : !0
          : !!o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout();
    }
    function C() {
      var e;
      return R()
        ? !0
        : o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests()
          ? (e = r("qex")._("358")) != null
            ? e
            : !0
          : !!o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout();
    }
    function b() {
      return !0;
    }
    function v() {
      var e,
        t = s();
      return t != null
        ? t
        : o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests()
          ? (e = r("qex")._("5110")) != null
            ? e
            : !0
          : !!o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout();
    }
    function S() {
      var e,
        t = u();
      return t != null
        ? t
        : o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests()
          ? (e = r("qex")._("5111")) != null
            ? e
            : !0
          : !!o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout();
    }
    function R() {
      return r("gkx")("16571");
    }
    function L() {
      var e;
      if (k()) return !0;
      var t = s();
      return t != null
        ? t
        : o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests()
          ? (e = r("qex")._("5110")) != null
            ? e
            : !0
          : !!o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout();
    }
    function E() {
      var e;
      if (k()) return !0;
      var t = u();
      return t != null
        ? t
        : o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests()
          ? (e = r("qex")._("5111")) != null
            ? e
            : !0
          : !!o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout();
    }
    function k() {
      return r("gkx")("8457");
    }
    ((l.AdsInsightsDraftBehaviorVariant = e),
      (l.getDraftBehaviorVariantForAccount = c),
      (l.getDraftBehaviorVariantForAccountWithoutExposure = d),
      (l.getIsAccountInDraftAgeSplit = m),
      (l.getIsAccountInCurrencyHybridInput = p),
      (l.getIsAccountInCurrencyHybridInputWithoutExposure = _),
      (l.getIsAccountEligibleForAIInsightsExcludesRestrictedAccounts = f),
      (l.getIsAccountInAIPerformanceSummaryWithExposure = g),
      (l.getIsAccountInAIPerformanceSummaryWithoutExposure = h),
      (l.getIsAccountInMetricTaxonomyInFilterMenuExperiment = y),
      (l.getIsAccountInMetricTaxonomyInFilterMenuExperimentWithoutExposure = C),
      (l.getIsAccountInFixAdsReportingMetricFilter = b),
      (l.getIsAccountInFixBrokenFilters = v),
      (l.getIsAccountInFixBrokenFiltersWithoutExposure = S),
      (l.isAccountInAMDMediumRockDogfooding = R),
      (l.getIsAccountInRemoveAutomaticAdditionalFilters = L),
      (l.getIsAccountInRemoveAutomaticAdditionalFiltersWithoutExposure = E),
      (l.getIsAccountInRemoveAutomaticAdditionalFiltersDogfooding = k));
  },
  98,
);
