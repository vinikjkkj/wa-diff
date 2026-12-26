__d(
  "AdsExperiments2026QEUtils",
  ["FBLogger", "getErrorSafe", "gkx", "justknobx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("qex")._("3923") === !0;
    }
    function s() {
      return r("qex")._("5213") === !0;
    }
    function u() {
      return r("qex")._("5214") === !0;
    }
    function c() {
      return r("qex")._("2455") === !0;
    }
    function d() {
      return r("gkx")("21488");
    }
    function m() {
      return r("gkx")("22918");
    }
    function p(e) {
      var t = e.shouldLog;
      try {
        return (t ? r("qex")._("1327") : r("qex")._("568")) === !0;
      } catch (e) {
        return (
          r("FBLogger")("ads_experiments", "version_control_ga_qe_unavailable")
            .catching(r("getErrorSafe")(e))
            .warn("Version control GA QE value never reached the client"),
          !1
        );
      }
    }
    function _() {
      return p({ shouldLog: !0 });
    }
    function f() {
      return p({ shouldLog: !1 });
    }
    function g() {
      return r("qex")._("2390") === !0;
    }
    function h() {
      return r("justknobx")._("6677");
    }
    function y(e) {
      if ((e === void 0 && (e = !0), !h())) return !1;
      var t = g();
      return t && e;
    }
    function C() {
      return h() && r("qex")._("2391") === !0;
    }
    function b() {
      return r("gkx")("12576") || r("gkx")("22787");
    }
    function v() {
      return r("gkx")("3935") || r("gkx")("22789");
    }
    function S(e) {
      var t = e.shouldLog;
      return (
        r("justknobx")._("3435") &&
        (t ? r("qex")._("814") : r("qex")._("658")) === !0
      );
    }
    function R() {
      return S({ shouldLog: !0 });
    }
    function L() {
      return S({ shouldLog: !1 });
    }
    function E() {
      return r("qex")._("523") === !0;
    }
    ((l.getIsResultsROASEnabled = e),
      (l.getIsCustomAttributionABTEnabled = s),
      (l.getIsCustomAttributionABTEnabledSilent = u),
      (l.getIsEligibleForMarSciTestRecommendations = c),
      (l.getCanSeeVersionControlTest = d),
      (l.getCanSeeVersionControlTestSilent = m),
      (l.getIsVersionControlGAEnabled = _),
      (l.getIsVersionControlGAEnabledSilent = f),
      (l.isTestProgressCardExposureUnionEnabled = h),
      (l.shouldRenderTestProgressCardTreatmentAndLogExposure = y),
      (l.isTestProgressCardTreatmentWithoutLogging = C),
      (l.getIsReportMigrationEnabled = b),
      (l.getIsReportMigrationEnabledSilent = v),
      (l.getIsPushDeliveryEnhancementsEnabled = R),
      (l.getIsPushDeliveryEnhancementsEnabledWithoutLogging = L),
      (l.isShowMsToggleEnabledWithLogging = E));
  },
  98,
);
