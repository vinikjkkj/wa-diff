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
      var t;
      if (!o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests())
        return o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout()
          ? e.MOVE_AND_FILTER_DRAFTS
          : e.CONTROL;
      var n = (t = r("qex")._("5110")) != null ? t : !0;
      return n ? e.MOVE_AND_FILTER_DRAFTS : e.CONTROL;
    }
    function u() {
      var t;
      if (!o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests())
        return o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout()
          ? e.MOVE_AND_FILTER_DRAFTS
          : e.CONTROL;
      var n = (t = r("qex")._("5111")) != null ? t : !0;
      return n ? e.MOVE_AND_FILTER_DRAFTS : e.CONTROL;
    }
    function c() {
      return r("gkx")("15591");
    }
    function d() {
      var e;
      return p()
        ? !0
        : o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests()
          ? (e = r("qex")._("5110")) != null
            ? e
            : !0
          : !!o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout();
    }
    function m() {
      var e;
      return p()
        ? !0
        : o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests()
          ? (e = r("qex")._("5111")) != null
            ? e
            : !0
          : !!o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout();
    }
    function p() {
      return r("gkx")("13852");
    }
    function _(e) {
      return (
        e === void 0 && (e = !0),
        o("AdsAIUtils").getIsAdsAIBetaM2AvailableOnCurrentSurface(
          "PERFORMANCE_SUMMARY_WIDGET",
          e,
        )
      );
    }
    function f() {
      return _();
    }
    function g() {
      return _(!1);
    }
    function h() {
      var e;
      return S()
        ? !0
        : o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests()
          ? (e = r("qex")._("1236")) != null
            ? e
            : !0
          : !!o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout();
    }
    function y() {
      var e;
      return S()
        ? !0
        : o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests()
          ? (e = r("qex")._("358")) != null
            ? e
            : !0
          : !!o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout();
    }
    function C() {
      return !0;
    }
    function b() {
      var e;
      return o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests()
        ? (e = r("qex")._("5110")) != null
          ? e
          : !0
        : !!o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout();
    }
    function v() {
      var e;
      return o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests()
        ? (e = r("qex")._("5111")) != null
          ? e
          : !0
        : !!o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout();
    }
    function S() {
      return r("gkx")("16571");
    }
    function R() {
      var e;
      return E()
        ? !0
        : o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests()
          ? (e = r("qex")._("5110")) != null
            ? e
            : !0
          : !!o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout();
    }
    function L() {
      var e;
      return E()
        ? !0
        : o("ARXUsabilityHoldoutUtils").shouldAccountSeeFlow11_2Pretests()
          ? (e = r("qex")._("5111")) != null
            ? e
            : !0
          : !!o("ARXUsabilityHoldoutUtils").isAccountInFlow11_2Holdout();
    }
    function E() {
      return r("gkx")("8457");
    }
    ((l.AdsInsightsDraftBehaviorVariant = e),
      (l.getDraftBehaviorVariantForAccount = s),
      (l.getDraftBehaviorVariantForAccountWithoutExposure = u),
      (l.getIsAccountInDraftAgeSplit = c),
      (l.getIsAccountInCurrencyHybridInput = d),
      (l.getIsAccountInCurrencyHybridInputWithoutExposure = m),
      (l.getIsAccountInCurrencyHybridInputDogfooding = p),
      (l.getIsAccountEligibleForAIInsightsExcludesRestrictedAccounts = _),
      (l.getIsAccountInAIPerformanceSummaryWithExposure = f),
      (l.getIsAccountInAIPerformanceSummaryWithoutExposure = g),
      (l.getIsAccountInMetricTaxonomyInFilterMenuExperiment = h),
      (l.getIsAccountInMetricTaxonomyInFilterMenuExperimentWithoutExposure = y),
      (l.getIsAccountInFixAdsReportingMetricFilter = C),
      (l.getIsAccountInFixBrokenFilters = b),
      (l.getIsAccountInFixBrokenFiltersWithoutExposure = v),
      (l.isAccountInAMDMediumRockDogfooding = S),
      (l.getIsAccountInRemoveAutomaticAdditionalFilters = R),
      (l.getIsAccountInRemoveAutomaticAdditionalFiltersWithoutExposure = L),
      (l.getIsAccountInRemoveAutomaticAdditionalFiltersDogfooding = E));
  },
  98,
);
