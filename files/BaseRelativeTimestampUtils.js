__d(
  "BaseRelativeTimestampUtils",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t) {
      return t === "minimized"
        ? s._(/*BTDS*/ "")
        : t === "shortened"
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function u(e, t) {
      return t === "minimized" ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function c(e, t) {
      return t === "minimized"
        ? e > 1
          ? s._(/*BTDS*/ "", [s._param("minutes", e, [0])])
          : s._(/*BTDS*/ "", [s._param("minute", e, [0])])
        : t === "shortened"
          ? s._(/*BTDS*/ "", [s._plural(e, "number")])
          : s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function d(e, t) {
      return t === "minimized"
        ? e > 1
          ? s._(/*BTDS*/ "", [s._param("minutes", e, [0])])
          : s._(/*BTDS*/ "", [s._param("minute", e, [0])])
        : t === "shortened"
          ? s._(/*BTDS*/ "", [s._plural(e, "number")])
          : s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function m(e, t) {
      return t === "minimized"
        ? e > 1
          ? s._(/*BTDS*/ "", [s._param("hours", e, [0])])
          : s._(/*BTDS*/ "", [s._param("hour", e, [0])])
        : t === "shortened"
          ? s._(/*BTDS*/ "", [s._plural(e, "number")])
          : s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function p(e, t) {
      return t === "minimized"
        ? e > 1
          ? s._(/*BTDS*/ "", [s._param("hours", e)])
          : s._(/*BTDS*/ "", [s._param("hour", e)])
        : t === "shortened"
          ? s._(/*BTDS*/ "", [s._plural(e, "number")])
          : s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function _(e, t) {
      return t === "minimized"
        ? e > 1
          ? s._(/*BTDS*/ "", [s._param("days", e)])
          : s._(/*BTDS*/ "", [s._param("day", e)])
        : t === "shortened"
          ? s._(/*BTDS*/ "", [s._plural(e, "number")])
          : s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function f(e, t) {
      return t === "minimized"
        ? e > 1
          ? s._(/*BTDS*/ "", [s._param("days", e)])
          : s._(/*BTDS*/ "", [s._param("day", e)])
        : t === "shortened"
          ? s._(/*BTDS*/ "", [s._plural(e, "number")])
          : s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function g(e, t) {
      return t === "minimized"
        ? e > 1
          ? s._(/*BTDS*/ "", [s._param("weeks", e)])
          : s._(/*BTDS*/ "", [s._param("week", e)])
        : t === "shortened"
          ? s._(/*BTDS*/ "", [s._plural(e, "number")])
          : s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function h(e, t) {
      return t === "minimized"
        ? e > 1
          ? s._(/*BTDS*/ "", [s._param("weeks", e)])
          : s._(/*BTDS*/ "", [s._param("week", e)])
        : t === "shortened"
          ? s._(/*BTDS*/ "", [s._plural(e, "number")])
          : s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function y(e, t) {
      return t === "minimized"
        ? e > 1
          ? s._(/*BTDS*/ "", [s._param("years", e)])
          : s._(/*BTDS*/ "", [s._param("year", e)])
        : t === "shortened"
          ? s._(/*BTDS*/ "", [s._plural(e, "number")])
          : s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function C(e, t) {
      return t === "minimized"
        ? e > 1
          ? s._(/*BTDS*/ "", [s._param("years", e)])
          : s._(/*BTDS*/ "", [s._param("year", e)])
        : t === "shortened"
          ? s._(/*BTDS*/ "", [s._plural(e, "number")])
          : s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    var b = 60,
      v = 60,
      S = 24,
      R = 7,
      L = 365;
    function E(t, n, r) {
      r === void 0 && (r = "normal");
      var o = (t.valueOf() - n.valueOf()) / 1e3;
      if (o < b) return e(o, r);
      var a = o / b,
        i = Math.floor(a);
      if (i < v) return c(i, r);
      var l = a / v,
        s = Math.floor(l);
      if (s < S) return m(s, r);
      var u = l / S,
        d = Math.floor(u);
      if (d < R) return _(d, r);
      if (u < L) {
        var p = Math.floor(u / R);
        return g(p, r);
      }
      var f = Math.floor(u / L);
      return y(f, r);
    }
    function k(e, t, n, r, o) {
      (n === void 0 && (n = "normal"),
        r === void 0 && (r = "roundDown"),
        o === void 0 && (o = "1 day"));
      var a = (t.valueOf() - e.valueOf()) / 1e3;
      if (a < b) return u(a, n);
      var i =
          r === "roundDown"
            ? function (e) {
                return Math.floor(e);
              }
            : function (e) {
                return Math.ceil(e);
              },
        l = a / b,
        s = i(l);
      if (s < v) return d(s, n);
      var c = l / v,
        m = i(l / v);
      if (m < S || (o === "24 hours" && m === S)) return p(m, n);
      var _ = c / S,
        g = i(_);
      if (g < R) return f(g, n);
      if (_ < L) {
        var y = i(_ / R);
        return h(y, n);
      }
      var E = i(_ / L);
      return C(E, n);
    }
    ((l.getRelativeTimestamp = E), (l.getRelativeTimestampInFuture = k));
  },
  226,
);
