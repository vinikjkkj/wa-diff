__d(
  "WAWebHatchVmDebugRedact",
  ["WAWebHatchVmDebugSecretKeys"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "\u2026 [truncated]",
      s = "<redacted>",
      u = 1048576,
      c = 16384,
      d = 2,
      m = new Set(["key", "name"]),
      p = /(:\/\/)[^/?#\"]*@/g,
      _ = /(:\/\/[^\s\"?#]*)(?:[?#](?:[^\s\"<>]|<redacted>)*)?/g,
      f = /eyJ[\w-]*(\.[\w-]*\.[\w-]*)?/g,
      g = /^(\/[^\s\"?#]*)[?#](?:[^\s\"<>]|<redacted>)*/,
      h = /\bbearer\s+[\w.~+/=-]+/gi,
      y = /([?&])(?:([^&=]*=)[^&]*|[^&]+)/g,
      C =
        /^(?:\d+|[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}|(?=[\w-]*\d)[\w-]{16,})$/i;
    function b(e) {
      return v(e, E);
    }
    function v(t, n) {
      if (t == null || t.byteLength === 0) return { kind: "none" };
      var r = t.byteLength;
      if (r > u) return { byteLength: r, kind: "omitted", why: "too_large" };
      var o;
      try {
        o = new TextDecoder("utf-8", { fatal: !0 }).decode(t);
      } catch (e) {
        return { byteLength: r, kind: "omitted", why: "binary" };
      }
      var a = L(o, n);
      if (a == null) return { byteLength: r, kind: "omitted", why: "not_json" };
      if (a.length <= c)
        return { byteLength: r, kind: "json", text: a, truncated: !1 };
      var i = "" + a.slice(0, c) + e;
      return { byteLength: r, kind: "json", text: i, truncated: !0 };
    }
    function S(e) {
      return e
        .replace(/#[^]*/, "")
        .replace(f, $)
        .replace(y, "$1$2" + s);
    }
    function R(e, t) {
      var n = t
        .split(/[?#]/)[0]
        .split("/")
        .map(function (e) {
          return C.test(e) ? ":id" : e;
        })
        .join("/");
      return e + " " + n;
    }
    function L(e, t) {
      try {
        var n = JSON.parse(e);
        return JSON.stringify(t(n));
      } catch (e) {
        return null;
      }
    }
    function E(e) {
      return typeof e == "string"
        ? x(e)
        : Array.isArray(e)
          ? k(e)
          : e != null && typeof e == "object"
            ? I(e)
            : e;
    }
    function k(e) {
      var t = e[0];
      return e.length === d &&
        typeof t == "string" &&
        o("WAWebHatchVmDebugSecretKeys").isSecretLabel(t)
        ? [x(t), s]
        : e.map(E);
    }
    function I(e) {
      var t = Object.entries(e),
        n = t.some(function (e) {
          var t = e[0],
            n = e[1];
          return D(t.toLowerCase(), n);
        }),
        r = o("WAWebHatchVmDebugSecretKeys").isOAuthAnswer(Object.keys(e)),
        a = T();
      return Object.fromEntries(
        t.map(function (e) {
          var t = e[0],
            i = e[1];
          return [
            a(x(t)),
            o("WAWebHatchVmDebugSecretKeys").isSecretKey(t) ||
            (n && t.toLowerCase() === "value") ||
            o("WAWebHatchVmDebugSecretKeys").hidesCodeOrState(t, i, r)
              ? s
              : E(i),
          ];
        }),
      );
    }
    function T() {
      var e = new Set(),
        t = new Map();
      return function (n) {
        for (var r, o = n, a = (r = t.get(n)) != null ? r : 2; e.has(o); )
          ((o = n + " (" + a + ")"), a++);
        return (t.set(n, a), e.add(o), o);
      };
    }
    function D(e, t) {
      return e === "protected"
        ? t === !0
        : m.has(e) &&
            typeof t == "string" &&
            o("WAWebHatchVmDebugSecretKeys").isSecretLabel(t);
    }
    function x(e) {
      var t = e
        .replace(p, "$1" + s + "@")
        .replace(_, "$1")
        .replace(g, "$1")
        .replace(h, s)
        .replace(f, $);
      return o("WAWebHatchVmDebugSecretKeys").namesLabelledSecret(t) ? s : t;
    }
    function $(e, t) {
      return t == null ? e : s;
    }
    ((l.VM_DEBUG_TRUNCATION_MARKER = e),
      (l.redactVmBody = b),
      (l.encodeVmDebugBody = v),
      (l.redactVmPath = S),
      (l.vmOperation = R),
      (l.redactValue = E));
  },
  98,
);
