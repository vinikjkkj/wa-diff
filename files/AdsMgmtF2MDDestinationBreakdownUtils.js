__d(
  "AdsMgmtF2MDDestinationBreakdownUtils",
  [
    "AdsAPIObjectives",
    "AdsLeadGenAdGroupUtils",
    "AdsLoginAs",
    "Currency",
    "CurrentUser",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.breakdownKey,
        n = e.comparisonColumnType,
        r = e.objectID;
      return n == null && t === "unit" && r !== "0";
    }
    function s(e, t) {
      return (
        e === o("AdsAPIObjectives").OUTCOME_LEADS &&
        t != null &&
        o("AdsLeadGenAdGroupUtils").isLeadGenF2MultiDestinationCampaign(t)
      );
    }
    function u(e) {
      var t = e.aggregate,
        n = e.instantForm,
        r = e.unknown,
        o = e.website;
      return typeof t != "number" ||
        !Number.isInteger(t) ||
        t <= 0 ||
        r !== 0 ||
        !Number.isInteger(o) ||
        o < 0 ||
        !Number.isInteger(n) ||
        n < 0
        ? !1
        : o + n === t;
    }
    function c(e) {
      var t = e.aggregate,
        n = e.currencyCode,
        r = e.instantForm,
        a = e.unknown,
        i = e.website;
      if (
        typeof t != "number" ||
        !Number.isFinite(t) ||
        t <= 0 ||
        a !== 0 ||
        !Number.isFinite(i) ||
        i < 0 ||
        !Number.isFinite(r) ||
        r < 0
      )
        return !1;
      var l = o("Currency").getOffset(n);
      return Math.round((i + r) * l) === Math.round(t * l);
    }
    function d() {
      return (
        o("AdsLoginAs").isEmployeeContingentOrUsingLoginAs() ||
        r("CurrentUser").isTestUser()
      );
    }
    function m() {
      return d() ? r("gkx")("17247") : !1;
    }
    function p() {
      return d() ? r("gkx")("17701") : !1;
    }
    ((l.isF2MDDestinationBreakdownCellCandidate = e),
      (l.isF2MDLeadsCampaign = s),
      (l.isValidF2MDImpressionsDestinationBreakdown = u),
      (l.isValidF2MDSpendDestinationBreakdown = c),
      (l.getIsF2MDDestinationBreakdownReportingEnabled = m),
      (l.getIsF2MDDestinationBreakdownReportingEnabledWithoutExposure = p));
  },
  98,
);
