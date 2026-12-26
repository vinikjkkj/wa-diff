__d(
  "AdsMgmtSuggestedColumnsGatingUtils",
  [
    "AdsMgmt2025H1ExperimentUtils",
    "AdsMgmt26H1SuggestedColumnsGatingUtils",
    "AdsMgmtCallExtensionSuggestedColumnsGatingUtils",
    "AdsMgmtValueOptimizationQuickViewExperimentUtils",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return (
        o(
          "AdsMgmtCallExtensionSuggestedColumnsGatingUtils",
        ).getIsAccountInCallExtensionSuggestedColumnsWithoutExposure() ||
        o(
          "AdsMgmt2025H1ExperimentUtils",
        ).getIsAccountEligibleForCTXColumnSuggestion() ||
        m() ||
        o(
          "AdsMgmtValueOptimizationQuickViewExperimentUtils",
        ).getIsAccountInValueOptimizationSuggestedColumns()
      );
    }
    function s() {
      return (
        e() ||
        o(
          "AdsMgmt26H1SuggestedColumnsGatingUtils",
        ).getShouldSuggestMRSColumnsWithoutExposure()
      );
    }
    function u(e, t, n) {
      return n && e && !t && m();
    }
    function c() {
      return (
        o(
          "AdsMgmtValueOptimizationQuickViewExperimentUtils",
        ).getIsAccountInValueOptimizationSuggestedColumns() || m()
      );
    }
    function d() {
      return r("gkx")("1629");
    }
    function m() {
      return r("gkx")("1629");
    }
    ((l.shouldRestorePersistedSuggestedColumnSidePanel = e),
      (l.shouldShowSuggestedColumnInSidePanel = s),
      (l.shouldAutoOpenSuggestedColumnSidePanel = u),
      (l.shouldShowZeroClickSuggestedColumns = c),
      (l.getIsAccountInPrecomputeSuggestedColumns = d),
      (l.getIsAccountInSuggestedColumnsExpansionWithoutExposure = m));
  },
  98,
);
