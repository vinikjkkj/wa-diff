__d(
  "AdsMgmt2025H1ExperimentUtils",
  ["AdsMgmtWTMColumnOrderingGating", "URI", "gkx", "justknobx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = ["/adsmanager", "/billing_hub", "/events_manager2"];
    function u() {
      return r("justknobx")._("3976");
    }
    function c() {
      return p() && m(!0);
    }
    function d() {
      return p() && m(!1);
    }
    function m(e) {
      return e ? r("gkx")("2623") : r("gkx")("2771");
    }
    function p() {
      var t = (e || (e = r("URI"))).getRequestURI().getPath();
      return s.some(function (e) {
        return t.startsWith(e);
      });
    }
    function _(e) {
      return e
        ? r("gkx")("24925") === !0
          ? !1
          : (r("qex")._("4307"), r("qex")._("2401") === !0)
        : r("gkx")("24937") === !0
          ? !1
          : r("qex")._("4524") === !0;
    }
    function f() {
      var e = r("gkx")("22502");
      return (
        r("gkx")("9778") ||
        _(!0) ||
        r("gkx")("13272") ||
        r("gkx")("16847") ||
        e ||
        o("AdsMgmtWTMColumnOrderingGating").getIsAccountInWTMHighIntentCohort(
          !0,
        )
      );
    }
    function g() {
      return r("gkx")("16847");
    }
    function h() {
      return (
        r("gkx")("35") ||
        _(!1) ||
        r("gkx")("82") ||
        r("gkx")("682") ||
        r("gkx")("22523") ||
        o("AdsMgmtWTMColumnOrderingGating").getIsAccountInWTMHighIntentCohort(
          !1,
        )
      );
    }
    function y() {
      return r("gkx")("9778") ? r("gkx")("25882") : !1;
    }
    function C() {
      return r("gkx")("35") ? r("gkx")("5761") : !1;
    }
    function b() {
      return r("gkx")("22510") ? r("gkx")("22523") : !1;
    }
    function v() {
      return (r("gkx")("12545") || r("gkx")("402")) && r("gkx")("12546");
    }
    function S() {
      return r("gkx")("5287");
    }
    ((l.performanceSummaryGuidanceRolloutEnabled = u),
      (l.getUserShouldHideAAUButtonForAAUMigrationWithExposure = c),
      (l.getUserShouldMigrateAAUMessages = d),
      (l.getIsAccountEligibleForCTXColumnSuggestion = f),
      (l.getIsAccountEligibleForCTXRetestColumnSuggestion = g),
      (l.getIsAccountEligibleForCTXColumnSuggestionWithoutExposure = h),
      (l.getIsAccountInWTWAMessagingColumnOrdering = y),
      (l.getIsAccountInWTWAMessagingColumnOrderingWithoutExposure = C),
      (l.getIsAccountInWTDMessagingColumnOrdering = b),
      (l.getIsAccountInAdsReportingDebouncing = v),
      (l.getIsAccountInGenAIFormCreation = S));
  },
  98,
);
