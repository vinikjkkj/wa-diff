__d(
  "AdsSignalChallengedSalesQEUtils",
  ["AdsApplicationUtils", "QE2Logger", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        e === void 0 && (e = !0),
        o("AdsApplicationUtils").isPowerEditor()
          ? e === !0
            ? r("qex")._("3908") === !0
            : r("qex")._("4246") === !0
          : !1
      );
    }
    function s(e) {
      return (
        e === void 0 && (e = !0),
        e === !0 ? r("qex")._("3282") === !0 : r("qex")._("3329") === !0
      );
    }
    function u(e) {
      return (
        e === void 0 && (e = !0),
        o("AdsApplicationUtils").isPowerEditor()
          ? e === !0
            ? r("qex")._("5831") === !0
            : r("qex")._("5832") === !0
          : !1
      );
    }
    function c() {
      return o("AdsApplicationUtils").isPowerEditor()
        ? r("qex")._("3472") === !0
        : !1;
    }
    function d(e) {
      o("QE2Logger").logExposureForAdAccountIDImmediately(
        "smbao_simplified_pixel_management_ads_manager_universe",
        e,
      );
    }
    ((l.shouldDefaultOptimizationGoalForShellPixel = e),
      (l.shouldFixMessagingLPVDefault = s),
      (l.shouldDefaultOptimizationGoalForNoPixel = u),
      (l.isSimplifiedPixelManagementLayoutEnabled = c),
      (l.logSimplifiedPixelManagementInAMExposure = d));
  },
  98,
);
