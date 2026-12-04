__d(
  "MjvFormatValidator",
  ["MjvKeywords"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e =
        "^(?![\\s\\S]*[\\n\\r\\u2028\\u2029])(https?://|www.)(?:[a-zA-Z0-9-]+[^a-zA-Z0-9\\n\\r\\u2028\\u2029-][a-zA-Z0-9-]+(?:[^a-zA-Z0-9\\n\\r\\u2028\\u2029-][a-zA-Z0-9-]+)*|[a-zA-Z0-9-]{3,})([/?#].*)?$",
      s = 256,
      u = 2048,
      c = new Map();
    function d(e) {
      var t = c.get(e);
      if (t !== void 0) return t;
      var n = !0;
      try {
        RegExp(e);
      } catch (e) {
        n = !1;
      }
      return (c.size >= u && c.clear(), c.set(e, n), n);
    }
    function m(e) {
      return e >= 48 && e <= 57;
    }
    function p(e) {
      return (
        (e >= 48 && e <= 57) || (e >= 97 && e <= 102) || (e >= 65 && e <= 70)
      );
    }
    function _(e) {
      return (
        (e >= 97 && e <= 122) ||
        (e >= 65 && e <= 90) ||
        (e >= 48 && e <= 57) ||
        e === 45
      );
    }
    function f(e) {
      return e === 10 || e === 13 || e === 8232 || e === 8233;
    }
    function g(e, t) {
      var n = e.charCodeAt(t) - 48,
        r = e.charCodeAt(t + 1) - 48;
      return n >= 0 && n <= 9 && r >= 0 && r <= 9 ? n * 10 + r : -1;
    }
    var h = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    function y(e, t, n) {
      if (e < 100 || t < 1 || t > 12 || n < 1) return !1;
      var r = h[t];
      return (
        t === 2 &&
          ((e % 4 === 0 && e % 100 !== 0) || e % 400 === 0) &&
          (r = 29),
        n <= r
      );
    }
    function C(e, t) {
      var n = e.length;
      if (n < t + 8 || e.charCodeAt(t + 2) !== 58 || e.charCodeAt(t + 5) !== 58)
        return !1;
      var r = g(e, t),
        o = g(e, t + 3),
        a = g(e, t + 6);
      if (r < 0 || r > 23 || o < 0 || o > 59 || a < 0 || a > 59) return !1;
      var i = t + 8;
      if (i < n && e.charCodeAt(i) === 46) {
        i++;
        for (var l = i; i < n && m(e.charCodeAt(i)); ) i++;
        if (i === l) return !1;
      }
      if (i === n) return !0;
      var s = e.charCodeAt(i);
      return s === 90
        ? i + 1 === n
        : (s === 43 || s === 45) &&
            i + 6 === n &&
            g(e, i + 1) >= 0 &&
            e.charCodeAt(i + 3) === 58 &&
            g(e, i + 4) >= 0;
    }
    function b(e) {
      if (e.length !== 10 || e.charCodeAt(4) !== 45 || e.charCodeAt(7) !== 45)
        return !1;
      var t = g(e, 0),
        n = g(e, 2);
      return t >= 0 && n >= 0 && y(t * 100 + n, g(e, 5), g(e, 8));
    }
    function v(e) {
      return C(e, 0);
    }
    function S(e) {
      if (
        e.length < 19 ||
        e.charCodeAt(4) !== 45 ||
        e.charCodeAt(7) !== 45 ||
        e.charCodeAt(10) !== 84
      )
        return !1;
      var t = g(e, 0),
        n = g(e, 2);
      return t >= 0 && n >= 0 && y(t * 100 + n, g(e, 5), g(e, 8)) && C(e, 11);
    }
    function R(e) {
      var t = e.length;
      if (t === 0 || t > 253 || e.charCodeAt(0) === 45) return !1;
      for (var n = 0, r = 0; r < t; r++) {
        var o = e.charCodeAt(r);
        if (o === 46) {
          if (n === 0 || e.charCodeAt(r - 1) === 45) return !1;
          n = 0;
        } else if (_(o) && n < 63) n++;
        else return !1;
      }
      return n > 0 && e.charCodeAt(t - 1) !== 45;
    }
    function L(e) {
      var t = e.length,
        n;
      if (e.startsWith("https://")) n = 8;
      else if (e.startsWith("http://")) n = 7;
      else if (e.startsWith("www") && t > 3 && !f(e.charCodeAt(3))) n = 4;
      else return !1;
      for (var r = n; n < t && _(e.charCodeAt(n)); ) n++;
      var o = n - r;
      if (o === 0) return !1;
      for (var a = 1; n < t; ) {
        var i = e.charCodeAt(n);
        if (f(i)) return !1;
        if ((i === 47 || i === 63 || i === 35) && (a > 1 || o > 2)) {
          for (var l = n + 1; l < t; l++) if (f(e.charCodeAt(l))) return !1;
          return !0;
        }
        for (n++, r = n; n < t && _(e.charCodeAt(n)); ) n++;
        if (n === r) return !1;
        a++;
      }
      return a > 1 || o > 2;
    }
    function E(e) {
      var t = e.length;
      if (t < 7 || t > 15) return !1;
      for (var n = 0, r = 0, o = 0, a = 0; a < t; a++) {
        var i = e.charCodeAt(a);
        if (i === 46) {
          if (o === 0 || r > 255 || n === 3) return !1;
          (n++, (r = 0), (o = 0));
        } else if (i >= 48 && i <= 57) {
          if (o === 3) return !1;
          ((r = r * 10 + (i - 48)), o++);
        } else return !1;
      }
      return n === 3 && o > 0 && r <= 255;
    }
    function k(e, t, n) {
      if (t === n) return 0;
      for (var r = 0, o = 0, a = t; a < n; a++) {
        var i = e.charCodeAt(a);
        if (i === 58) {
          if (o === 0) return -1;
          (r++, (o = 0));
        } else if (p(i) && o < 4) o++;
        else return -1;
      }
      return o === 0 ? -1 : r + 1;
    }
    function I(e) {
      var t = e.length;
      if (t < 2 || t > 39) return !1;
      if (e === "::") return !0;
      var n = e.indexOf("::");
      if (n === -1) return k(e, 0, t) === 8;
      if (e.lastIndexOf("::") !== n) return !1;
      var r = k(e, 0, n),
        o = k(e, n + 2, t);
      return r !== -1 && o !== -1 && r + o < 8;
    }
    function T(e) {
      if (
        e.length !== 36 ||
        e.charCodeAt(8) !== 45 ||
        e.charCodeAt(13) !== 45 ||
        e.charCodeAt(18) !== 45 ||
        e.charCodeAt(23) !== 45
      )
        return !1;
      for (var t = 0; t < 36; t++)
        if (
          !(t === 8 || t === 13 || t === 18 || t === 23) &&
          !p(e.charCodeAt(t))
        )
          return !1;
      return !0;
    }
    function D(e) {
      var t = e.length;
      if (t === 0) return !0;
      if (e.charCodeAt(0) !== 47) return !1;
      for (var n = 1; n < t; n++)
        if (e.charCodeAt(n) === 126) {
          var r = e.charCodeAt(n + 1);
          if (r !== 48 && r !== 49) return !1;
        }
      return !0;
    }
    function x(e) {
      var t = e.length;
      if (t === 0) return !1;
      var n = e.charCodeAt(0),
        r = 1;
      if (n !== 48)
        if (n >= 49 && n <= 57) for (; r < t && m(e.charCodeAt(r)); ) r++;
        else return !1;
      if (r === t) return !0;
      var o = e.charCodeAt(r);
      if (o === 35) return r + 1 === t;
      if (o !== 47) return !1;
      for (r++; r < t; r++) {
        var a = e.charCodeAt(r);
        if (f(a)) return !1;
        if (a === 126) {
          var i = e.charCodeAt(r + 1);
          if (i !== 48 && i !== 49) return !1;
        }
      }
      return !0;
    }
    var $ =
        /^[a-zA-Z0-9.!#$%&\'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
      P =
        /^P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/,
      N =
        /^(?:[a-zA-Z][a-zA-Z0-9+.-]*:)?(?:\/\/[^\s/?#]*)?[^\s?#]*(?:\?[^\s#]*)?(?:#[^\s]*)?$/,
      M = /^[^{}\s]*(?:\{[+#./;?&=,!@|]?[a-zA-Z0-9_,%.*:]+\}[^{}\s]*)*$/,
      w =
        /^https?:\/\/(?:localhost(?::\d+)?|[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?::\d+)?)(?:\/[^\s]*)?$/;
    function A(e) {
      return $.test(e);
    }
    function F(e) {
      var t = e.match(P);
      if (!t) return !1;
      for (var n = !1, r = 1; r < t.length; r++)
        if (t[r] != null) {
          n = !0;
          break;
        }
      return n;
    }
    function O(e) {
      return N.test(e);
    }
    function B(e) {
      return M.test(e);
    }
    function W(e) {
      return w.test(e);
    }
    var q = new Map([
      ["regex", { name: "regex", check: d }],
      ["date", { name: "date", check: b }],
      ["time", { name: "time", check: v }],
      ["date-time", { name: "date-time", check: S }],
      ["email", { name: "email", check: A }],
      ["hostname", { name: "hostname", check: R }],
      ["ipv4", { name: "ipv4", check: E }],
      ["ipv6", { name: "ipv6", check: I }],
      ["duration", { name: "duration", check: F }],
      ["uri-reference", { name: "uri-reference", check: O }],
      ["uri-template", { name: "uri-template", check: B }],
      ["url", { name: "url", check: W }],
      ["uuid", { name: "uuid", check: T }],
      ["json-pointer", { name: "json-pointer", check: D }],
      ["relative-json-pointer", { name: "relative-json-pointer", check: x }],
    ]);
    function U(t, n, r) {
      var o;
      if (n === "uri") {
        var a = r.URI;
        if (a === e)
          return {
            name: "uri",
            check: function (n) {
              return n.length < s ? L(n) : t.isValidPattern(n, a);
            },
          };
        var i = t.getCompiledPattern(a);
        return {
          name: "uri",
          check: function (n) {
            return n.length < s ? i.test(n) : t.isValidPattern(n, a);
          },
        };
      }
      return (o = q.get(n)) != null ? o : null;
    }
    function V(e, t, n, o, a) {
      if (typeof t == "object" && typeof n == "string") {
        var i = t.format;
        if (typeof i != "string") return !0;
        var l = U(e, i, a);
        return l == null || l.check(n)
          ? !0
          : (e.pushError(
              r("MjvKeywords").FORMAT.ID,
              r("MjvKeywords").FORMAT.message(String(l.name)),
              { format: l.name },
              e.getParamsWithSchemaPath(t, o, r("MjvKeywords").FORMAT.ID),
              { parentSchema: t, schema: l.name, data: n },
            ),
            !1);
      }
      return !0;
    }
    ((l.DEFAULT_URI_PATTERN = e),
      (l.getFormatChecker = U),
      (l.validateFormat = V));
  },
  98,
);
