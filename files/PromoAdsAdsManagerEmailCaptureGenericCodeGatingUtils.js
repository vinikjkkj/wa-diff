__d(
  "PromoAdsAdsManagerEmailCaptureGenericCodeGatingUtils",
  ["gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return !s() && u(!1);
    }
    function s() {
      return r("gkx")("5233");
    }
    function u(e) {
      return (e === void 0 && (e = !1), !0);
    }
    function c() {
      var e;
      return !s() && ((e = r("qex")._("746")) != null ? e : !1);
    }
    function d() {
      var e = {};
      if (!s()) {
        var t = r("qex")._("746");
        t != null && (e.email_capture_generic_code_h2 = t ? "test" : "control");
      }
      return Object.keys(e).length > 0 ? JSON.stringify(e) : null;
    }
    ((l.isEmailCaptureGenericCodeOfferModalEnabled = e),
      (l.isGenericCodeOpenBetaEnabled = s),
      (l.isEmailCaptureGenericCodeEligible = u),
      (l.isDemandIRevTestGroup = c),
      (l.getEmailCaptureGenericCodeExperimentGroup = d));
  },
  98,
);
