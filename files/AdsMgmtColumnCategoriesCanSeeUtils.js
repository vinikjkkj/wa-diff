__d(
  "AdsMgmtColumnCategoriesCanSeeUtils",
  [
    "AdsInsightsFrontierReportingUtils",
    "AdsMgmt2025H2ExperimentUtils",
    "AdsMgmt2026H2CPExperimentUtils",
    "CurrentUser",
    "PromoChannelAdsManagerUtils",
    "gkx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e != null && e.capabilities != null && r("gkx")("21671");
    }
    function s(e) {
      var t = r("gkx")("3454");
      return e != null && e.capabilities != null && t;
    }
    function u(e) {
      return e != null && e.capabilities != null;
    }
    function c(e) {
      return e != null && e.capabilities != null;
    }
    function d(e) {
      return e != null && r("gkx")("21411");
    }
    function m(e) {
      return e != null && r("gkx")("21675");
    }
    function p(e) {
      return e != null && (r("gkx")("21678") || r("gkx")("2310"));
    }
    function _() {
      return r("gkx")("21438");
    }
    function f() {
      return r("qex")._("4980") === !0;
    }
    function g(e) {
      return e != null;
    }
    function h() {
      return o(
        "PromoChannelAdsManagerUtils",
      ).isAdAccountEligibleForPromoChannel();
    }
    function y(e) {
      return e == null ? !1 : r("gkx")("3900");
    }
    function C() {
      return r("gkx")("16469");
    }
    function b() {
      return r("gkx")("24014");
    }
    function v() {
      return o(
        "AdsInsightsFrontierReportingUtils",
      ).isFrontierBenchmarkingEnabledWithoutExposure();
    }
    function S() {
      return (
        o(
          "AdsInsightsFrontierReportingUtils",
        ).isFrontierBenchmarkingEnabledWithoutExposure() || N()
      );
    }
    function R() {
      return o(
        "AdsInsightsFrontierReportingUtils",
      ).isFrontierBenchmarkingAllocated();
    }
    function L() {
      return r("gkx")("11424");
    }
    function E() {
      return o("AdsMgmt2025H2ExperimentUtils").getIsEnabledForPostInteraction();
    }
    function k(e) {
      return o("AdsMgmt2026H2CPExperimentUtils").getShouldShowMonitorAgent(e);
    }
    function I() {
      return o(
        "AdsMgmt2026H2CPExperimentUtils",
      ).getShouldShowMonitorAgentReport();
    }
    function T() {
      return o(
        "AdsMgmt2026H2CPExperimentUtils",
      ).getShouldShowMonitorAgentReport({ silent: !0 });
    }
    function D() {
      return r("CurrentUser").isEmployee() && r("gkx")("28662");
    }
    var x = function () {
      return r("gkx")("22559");
    };
    function $(e) {
      var t, n;
      return x()
        ? !0
        : e
          ? (t = r("qex")._("2350")) != null
            ? t
            : !1
          : (n = r("qex")._("2427")) != null
            ? n
            : !1;
    }
    function P() {
      return $(!0);
    }
    function N() {
      return $(!1);
    }
    function M() {
      return x() ? !0 : r("qex")._("2001") === !0;
    }
    ((l.canSeeBrandCategoryReportingMetrics = e),
      (l.canSeeOnFacebookDonationMetric = s),
      (l.canSeeOnFacebookInitiateCheckouts = u),
      (l.canSeeOnFacebookSubmitApplicationMetric = c),
      (l.canSeePostConversionSignal = d),
      (l.canSeeMessageExchangesMetrics = m),
      (l.canSeeMessagingContactsMetricsFn = p),
      (l.canSeeConversionLeadsMetrics = _),
      (l.canSeePreferredLeadsMetrics = f),
      (l.canSeeShopsAssistedMetrics = g),
      (l.canSeeWAMOChannelFollowsMetrics = h),
      (l.canSeeAutoDetectedPurchaseMetric = y),
      (l.canSeeAppStoreVisitMetric = C),
      (l.canSeeOnsiteConversionEngagedPageViewMetric = b),
      (l.canSeeCprBenchmarkColumn = v),
      (l.canSeePerformanceComparisonsPanel = S),
      (l.isCprBenchmarkDataAllocated = R),
      (l.canSeePlayableFunnelColumns = L),
      (l.canSeePostInteractionsMetric = E),
      (l.canSeeMonitorFlagColumn = k),
      (l.canSeeMonitorFlagColumnOnCampaigns = I),
      (l.canSeeMonitorFlagColumnOnCampaignsWithoutExposure = T),
      (l.canSeePerfIntelTriggersColumn = D),
      (l.canSeeCprAnomalyPill = P),
      (l.canSeeCprAnomalyPillWithoutExposure = N),
      (l.isCprAnomalyDataAllocated = M));
  },
  98,
);
