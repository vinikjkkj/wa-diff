__d(
  "AdsRecommendationIaaExperimentUtils",
  ["gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("gkx")("22535");
    }
    function s(e) {
      e === void 0 && (e = !1);
      var t = r("gkx")("6288");
      return t ? !0 : e ? r("qex")._("3137") === !0 : r("qex")._("2779") === !0;
    }
    function u(e) {
      return (e === void 0 && (e = !1), s(e));
    }
    function c() {
      return u(!0) && !r("gkx")("28601");
    }
    ((l.shouldEnableIaaRoasGuidance = e),
      (l.shouldShowIaaPfrByAccount = s),
      (l.shouldShowAppVoUxRevamp = u),
      (l.shouldShowAppVoTwoOptionWidget = c));
  },
  98,
);
