__d(
  "AdsMgmt2026H2ExperimentUtils",
  ["AdsMgmt2026H1ExperimentUtils", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e;
      return (e = r("qex")._("6131")) != null ? e : !1;
    }
    function s() {
      var e;
      return (e = r("qex")._("6132")) != null ? e : !1;
    }
    function u() {
      s();
    }
    function c() {
      var e;
      return o(
        "AdsMgmt2026H1ExperimentUtils",
      ).getIsAccountInBudgetReportingPerfSummary()
        ? r("gkx")("23598")
          ? !0
          : (e = r("qex")._("6116")) != null
            ? e
            : !1
        : !1;
    }
    function d() {
      var e;
      return o(
        "AdsMgmt2026H1ExperimentUtils",
      ).getIsAccountInBudgetReportingPerfSummaryWithoutExposure()
        ? r("gkx")("23627")
          ? !0
          : (e = r("qex")._("6117")) != null
            ? e
            : !1
        : !1;
    }
    function m() {
      var e;
      return o(
        "AdsMgmt2026H1ExperimentUtils",
      ).getIsAccountInCAI2026H1LongTermHoldoutWithHVBCheck()
        ? !1
        : (e = r("qex")._("4159")) != null
          ? e
          : !1;
    }
    function p() {
      var e;
      return o(
        "AdsMgmt2026H1ExperimentUtils",
      ).getIsAccountInCAI2026H1LongTermHoldoutWithHVBCheckWithoutExposure()
        ? !1
        : (e = r("qex")._("4181")) != null
          ? e
          : !1;
    }
    ((l.getIsAccountInGroupingPerfFixesWithoutExposure = e),
      (l.getIsAccountInGroupingPerfFixes = s),
      (l.logGroupingPerfFixesExposure = u),
      (l.getIsAccountInBudgetReportingV2 = c),
      (l.getIsAccountInBudgetReportingV2WithoutExposure = d),
      (l.getIsAccountInGroupingChartsCohort = m),
      (l.getIsAccountInGroupingChartsCohortSilently = p));
  },
  98,
);
