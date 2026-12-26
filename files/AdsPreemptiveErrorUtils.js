__d(
  "AdsPreemptiveErrorUtils",
  ["AdsError", "AdsPreemptiveErrorsList", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set(),
      s = new Set();
    function u(e) {
      return o("AdsPreemptiveErrorsList").PREEMPTIVE_ERRORS.has(e);
    }
    function c(e) {
      var t = e.path;
      return t == null || t.length === 0 ? null : t.join(".");
    }
    function d(e) {
      return (e == null ? void 0 : e.level) === r("AdsError").Level.QUIET;
    }
    function m(e) {
      return y(e);
    }
    function p() {
      var e;
      return ((e = r("qex")._("4548")) != null ? e : !1) || r("gkx")("30179");
    }
    function _() {
      var e;
      return (r("gkx")("27218"), (e = r("qex")._("3338")) != null ? e : !1);
    }
    function f() {
      var e;
      return (e = r("qex")._("3518")) != null ? e : !1;
    }
    function g(t, n) {
      return (
        n === void 0 && (n = e),
        t.map(function (e) {
          if (!u(e.key)) return e;
          var t = c(e),
            o = n === s || (t != null && n.has(t));
          if (o && p()) return e;
          var a = e.key;
          return r("AdsError").createError(
            a,
            e.message,
            babelHelpers.extends({}, e.getOptions(), {
              level: r("AdsError").Level.QUIET,
            }),
          );
        })
      );
    }
    var h = new Set(["ERROR", "ERROR_DEPENDENCY", "CANCELED_DEPENDENCY"]);
    function y(e) {
      return (
        (e == null ? void 0 : e.action) === "add" &&
        !h.has(e == null ? void 0 : e.publishStatus)
      );
    }
    ((l.EMPTY_FIELD_PATHS = e),
      (l.ALL_FIELD_PATHS = s),
      (l.isPreemptiveError = u),
      (l.getPreemptiveErrorFieldKey = c),
      (l.shouldUsePreemptiveErrorTreatment = d),
      (l.shouldAdObjectHidePreemptiveErrors = m),
      (l.isPreemptiveErrorRevealOnUserActionEnabled = p),
      (l.isPreemptiveErrorExp26H2Enabled = _),
      (l.isInlinePreemptiveErrorImprovementsEnabled = f),
      (l.setPreemptiveErrorsToQuietErrors = g));
  },
  98,
);
