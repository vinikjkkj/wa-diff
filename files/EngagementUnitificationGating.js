__d(
  "EngagementUnitificationGating",
  ["AdsAPIObjectives", "AdsProgressiveDisclosureUtils", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (!e) return r("qex")._("4603") === !0 || s(!1);
      var t = r("qex")._("4607") === !0,
        n = s(!0);
      return t || n;
    }
    function s(e) {
      return e ? r("qex")._("4125") === !0 : r("qex")._("4116") === !0;
    }
    function u(e) {
      if (!e)
        return (
          (r("gkx")("18819") && !r("gkx")("16636")) ||
          r("qex")._("4603") === !0 ||
          r("qex")._("5317") === !0 ||
          s(!1)
        );
      var t = r("gkx")("20739") && !r("gkx")("17134"),
        n = r("qex")._("4607") === !0,
        o = r("qex")._("5318") === !0,
        a = s(!0);
      return t || n || o || a;
    }
    function c(t) {
      if (!t) return r("qex")._("4603") === !0 || u(!1) || e(!1) || s(!1);
      var n = r("qex")._("4607") === !0,
        o = u(!0),
        a = e(!0),
        i = s(!0);
      return n || o || a || i;
    }
    function d(e) {
      if (!e) return r("gkx")("21093") === !0 || s(!1);
      var t = r("gkx")("21093") === !0,
        n = s(!0);
      return t || n;
    }
    function m() {
      return d(!1)
        ? o("AdsProgressiveDisclosureUtils").ProgressiveDisclosureVariation
            .StaticExtended
        : null;
    }
    function p(t) {
      return t === o("AdsAPIObjectives").OUTCOME_ENGAGEMENT && e(!1);
    }
    function _(t) {
      return t !== o("AdsAPIObjectives").OUTCOME_ENGAGEMENT ? !1 : e(!0);
    }
    function f(e) {
      return e === o("AdsAPIObjectives").OUTCOME_ENGAGEMENT && c(!1);
    }
    function g(e) {
      return e !== o("AdsAPIObjectives").OUTCOME_ENGAGEMENT ? !1 : c(!0);
    }
    function h(e) {
      return e === o("AdsAPIObjectives").OUTCOME_ENGAGEMENT && u(!1);
    }
    function y(e) {
      return e === o("AdsAPIObjectives").OUTCOME_ENGAGEMENT && d(!1);
    }
    function C(e) {
      return e !== o("AdsAPIObjectives").OUTCOME_ENGAGEMENT ? !1 : d(!0);
    }
    function b(e) {
      return e.length === 0 ||
        e.some(function (e) {
          return e !== o("AdsAPIObjectives").OUTCOME_ENGAGEMENT;
        })
        ? !1
        : d(!0);
    }
    function v(e, t) {
      return C(e) ? [] : t;
    }
    ((l.getEULaunch1BudgetExperiment = e),
      (l.getEULaunch1AudienceExperiment = u),
      (l.getEULaunch1Experiment = c),
      (l.isEUCreateEditDuplicationNUXEnabled = d),
      (l.getEUCreateEditDuplicationNUXProgressiveDisclosureVariation = m),
      (l.isEngagementObjectiveAndEULaunch1BudgetEnabled = p),
      (l.isEngagementObjectiveAndEULaunch1BudgetEnabledWithLog = _),
      (l.isEngagementObjectiveAndEULaunch1Enabled = f),
      (l.isEngagementObjectiveAndEULaunch1EnabledWithLog = g),
      (l.isEngagementObjectiveAndEULaunch1AudienceEnabled = h),
      (l.isEngagementObjectiveAndEUCreateEditDuplicationNUXEnabled = y),
      (l.isEngagementObjectiveAndEUCreateEditDuplicationNUXEnabledWithLog = C),
      (l.isEngagementObjectivesAndEUCreateEditDuplicationNUXEnabledWithLog = b),
      (l.getEligibleCreationPackagesForEUBetaDuplication = v));
  },
  98,
);
