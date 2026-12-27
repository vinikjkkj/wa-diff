__d(
  "adsULUtils",
  ["invariant", "InsecureRandom"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t = {},
        n = e.map(function (e) {
          return e.split(".");
        });
      return (
        n.forEach(function (e) {
          var n = e.length,
            r = t;
          e.forEach(function (t, o) {
            var a,
              i = o + 1 >= n;
            !r[t] || typeof r[t] == "object" || s(0, 12344, t, e.join("."));
            var l = i ? !0 : (a = r[t]) != null ? a : {};
            ((r[t] = l), typeof l != "boolean" && (r = l));
          });
        }),
        t
      );
    }
    function u(e) {
      return JSON.stringify(e).length;
    }
    function c(e) {
      var t = console;
      return (
        typeof t.context == "function" && (t = t.context("UL for " + e)),
        t
      );
    }
    function d(e) {
      var t = {};
      return (
        e.forEach(function (e) {
          t[e] = !0;
        }),
        t
      );
    }
    function m(e, t) {
      return (t != null ? t : Date.now()) - e;
    }
    function p() {
      return {};
    }
    function _(e, t) {
      if (
        (e >= 0 || s(0, 759),
        t === void 0 || (t >= 0 && t < 1) || s(0, 760),
        e === 1)
      )
        return !0;
      if (e === 0) return !1;
      var n = t === void 0 ? r("InsecureRandom").random() : t;
      return Math.floor(n * Math.floor(e) + 1) === 1;
    }
    function f(e) {
      var t = e != null ? e : p();
      try {
        var n;
        t = JSON.parse((n = JSON.stringify(t)) != null ? n : "");
      } catch (e) {
        t = p();
      }
      return t;
    }
    ((l.convertAllowlistPathsToMap = e),
      (l.getObjectSize = u),
      (l.createConsoleLoggerContext = c),
      (l.listToLookupMap = d),
      (l.timeSinceLoad = m),
      (l.emptyObject = p),
      (l.everyX = _),
      (l.normalize = f));
  },
  98,
);
