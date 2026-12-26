__d(
  "AdsMgmt2026H1ExperimentUtils",
  [
    "AdsAIEntrypointAvailabilityUtils",
    "AdsBudgetPoolGatingUtils",
    "AdsScopeUtils",
    "QE2Logger",
    "gkx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e = r("gkx")("21669");
      return e ? u() : !0;
    }
    function s() {
      var e = r("gkx")("6661");
      return e ? c() : !0;
    }
    function u() {
      var e;
      return r("gkx")("11102") ? !0 : (e = r("qex")._("3367")) != null ? e : !1;
    }
    function c() {
      var e;
      return r("gkx")("8288") ? !0 : (e = r("qex")._("3368")) != null ? e : !1;
    }
    function d() {
      return r("gkx")("22081");
    }
    function m() {
      return !0;
    }
    function p() {
      return (
        o(
          "AdsAIEntrypointAvailabilityUtils",
        ).getIsGoldenPathEntrypointAvailable("AD_PREVIEW_CARD") && !0
      );
    }
    function _() {
      var e;
      return u() ? !1 : (e = r("qex")._("2755")) != null ? e : !0;
    }
    function f() {
      var e = r("gkx")("21020");
      if (!e) return !1;
      var t = o("AdsScopeUtils").getSelectedAccountID();
      return t == null
        ? !1
        : (o("QE2Logger").logExposureForAdAccountIDImmediately(
            "am_empty_state_enhancement_universe",
            t,
          ),
          r("qex")._("750") === !0);
    }
    function g() {
      var e;
      return u() ? !1 : (e = r("qex")._("494")) != null ? e : !0;
    }
    function h() {
      return o(
        "AdsBudgetPoolGatingUtils",
      ).getIsAccountInBudgetPoolsCreationWithoutExposure();
    }
    function y() {
      var e;
      return r("gkx")("17967")
        ? !0
        : !r("gkx")("11102") && u()
          ? !1
          : (e = r("qex")._("3402")) != null
            ? e
            : !1;
    }
    function C() {
      var e;
      return r("gkx")("696")
        ? !0
        : u()
          ? !1
          : (e = r("qex")._("5465")) != null
            ? e
            : !0;
    }
    function b() {
      var e;
      return r("gkx")("702")
        ? !0
        : c()
          ? !1
          : (e = r("qex")._("5466")) != null
            ? e
            : !0;
    }
    function v() {
      return r("gkx")("22887");
    }
    function S() {
      return r("gkx")("24886");
    }
    function R() {
      return r("gkx")("24887");
    }
    function L() {
      var e;
      return (e = r("qex")._("5700")) != null ? e : !0;
    }
    function E() {
      var e;
      return (e = r("qex")._("5701")) != null ? e : !0;
    }
    function k() {
      return r("gkx")("11102") ? !1 : r("gkx")("12295");
    }
    function I() {
      return r("gkx")("8288") ? !1 : r("gkx")("30961");
    }
    ((l.getIsAccountInCAI2026H1LongTermHoldoutWithHVBCheck = e),
      (l.getIsAccountInCAI2026H1LongTermHoldoutWithHVBCheckWithoutExposure = s),
      (l.getIsAccountIn2026H1LongTermHoldout = u),
      (l.getIsAccountInPPSRBreakdown = d),
      (l.getIsAccountInFullNameTypeahead = m),
      (l.getIsAccountInCreativePerformanceInsightsEP = p),
      (l.getIsAccountInNORBITBudgetStrategyFilters = _),
      (l.getIsAccountInEmptyStateEnhancement = f),
      (l.getIsAccountInBudgetUsability = g),
      (l.getIsAccountInBudgetPoolGrouping = h),
      (l.getIsAccountInNORBITCreationReportingParity = y),
      (l.getIsAccountInBudgetReportingPerfSummary = C),
      (l.getIsAccountInBudgetReportingPerfSummaryWithoutExposure = b),
      (l.getIsAccountInARRemoveSummaryCount = v),
      (l.getIsAccountInReachFrequencyPersonalization = S),
      (l.getIsAccountInReachFrequencyPersonalizationWithoutExposure = R),
      (l.getIsAccountInBreakdownOptInH12026 = L),
      (l.getIsAccountInBreakdownOptInH12026WithoutExposure = E),
      (l.getIsGeoToVegaDataVizGKEnabled = k),
      (l.getIsGeoToVegaDataVizGKEnabledWithoutExposure = I));
  },
  98,
);
