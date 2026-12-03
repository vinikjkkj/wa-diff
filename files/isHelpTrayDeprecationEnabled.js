__d(
  "isHelpTrayDeprecationEnabled",
  [
    "BSHHelpTrayDeprecationUserStatus",
    "MAIBASurfacesUtils",
    "getHelpTrayDeprecationExperimentScope",
    "isHelpTrayDeprecationEligible",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return r("BSHHelpTrayDeprecationUserStatus").is_hiva
        ? e
          ? (r("qex")._("3455"), r("qex")._("2761") === !0)
          : r("qex")._("2819") === !0
        : e
          ? (r("qex")._("3459"), r("qex")._("2820") === !0)
          : r("qex")._("3152") === !0;
    }
    function s(e) {
      return e
        ? (r("qex")._("3460"), r("qex")._("74") === !0)
        : r("qex")._("357") === !0;
    }
    function u(e) {
      return e
        ? (r("qex")._("4095"), r("qex")._("435") === !0)
        : r("qex")._("467") === !0;
    }
    function c(t) {
      if ((t === void 0 && (t = !0), !r("isHelpTrayDeprecationEligible")()))
        return !1;
      var n = r("getHelpTrayDeprecationExperimentScope")(
        o("MAIBASurfacesUtils").getCurrentAutoLoggingTool(),
      );
      return n === "AMD" ? s(t) : n === "MBS" ? u(t) : n === "BSH" ? e(t) : !1;
    }
    l.default = c;
  },
  98,
);
