__d(
  "WhatsAppEmbeddedSignupMBAPartnerNavigation",
  ["FBLogger", "goURI"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1e4,
      s = "idle",
      u = !1,
      c = null,
      d = new Set();
    function m(e) {
      ((s = e),
        d.forEach(function (e) {
          return e();
        }));
    }
    function p() {
      c != null && (window.clearTimeout(c), (c = null));
    }
    function _() {
      (p(), (u = !1), s === "leaving" && m("abandoned"));
    }
    function f(e) {
      e.persisted &&
        (s === "leaving" &&
          r("FBLogger")("whatsapp_business_onboarding").info(
            "Embedded Signup MBA partner hop came back from the back-forward cache",
          ),
        _());
    }
    function g(t, n) {
      (n === void 0 && (n = r("goURI")),
        p(),
        window.addEventListener("pageshow", f),
        (u = !0),
        m("leaving"));
      try {
        n(t, !0);
      } catch (e) {
        throw (_(), e);
      }
      c = window.setTimeout(function () {
        ((c = null), (u = !1));
      }, e);
    }
    function h() {
      return u;
    }
    function y() {
      return s;
    }
    function C(e) {
      return (
        d.add(e),
        function () {
          d.delete(e);
        }
      );
    }
    function b() {
      (p(), window.removeEventListener("pageshow", f), (u = !1), (s = "idle"));
    }
    ((l.navigateToWhatsAppEmbeddedSignupMBAPartner = g),
      (l.isNavigatingToWhatsAppEmbeddedSignupMBAPartner = h),
      (l.getWhatsAppEmbeddedSignupMBAPartnerNavigationState = y),
      (l.subscribeToWhatsAppEmbeddedSignupMBAPartnerNavigation = C),
      (l.resetWhatsAppEmbeddedSignupMBAPartnerNavigationForTests = b));
  },
  98,
);
