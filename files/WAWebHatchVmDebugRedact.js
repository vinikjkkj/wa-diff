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
      return S(e, k);
    }
    function v(e) {
      return e != null && e.byteLength > 0 && e.byteLength <= u;
    }
    function S(t, n) {
      if (t == null || t.byteLength === 0) return { kind: "none" };
      var r = t.byteLength;
      if (r > u) return { byteLength: r, kind: "omitted", why: "too_large" };
      var o;
      try {
        o = new TextDecoder("utf-8", { fatal: !0 }).decode(t);
      } catch (e) {
        return { byteLength: r, kind: "omitted", why: "binary" };
      }
      var a = E(o, n);
      if (a == null) return { byteLength: r, kind: "omitted", why: "not_json" };
      if (a.length <= c)
        return { byteLength: r, kind: "json", text: a, truncated: !1 };
      var i = "" + a.slice(0, c) + e;
      return { byteLength: r, kind: "json", text: i, truncated: !0 };
    }
    function R(e) {
      return e
        .replace(/#[^]*/, "")
        .replace(f, P)
        .replace(y, "$1$2" + s);
    }
    function L(e, t) {
      var n = t
        .split(/[?#]/)[0]
        .split("/")
        .map(function (e) {
          return C.test(e) ? ":id" : e;
        })
        .join("/");
      return e + " " + n;
    }
    function E(e, t) {
      try {
        var n = JSON.parse(e);
        return JSON.stringify(t(n));
      } catch (e) {
        return null;
      }
    }
    function k(e) {
      return typeof e == "string"
        ? $(e)
        : Array.isArray(e)
          ? I(e)
          : e != null && typeof e == "object"
            ? T(e)
            : e;
    }
    function I(e) {
      var t = e[0];
      return e.length === d &&
        typeof t == "string" &&
        o("WAWebHatchVmDebugSecretKeys").isSecretLabel(t)
        ? [$(t), s]
        : e.map(k);
    }
    function T(e) {
      var t = Object.entries(e),
        n = t.some(function (e) {
          var t = e[0],
            n = e[1];
          return x(t.toLowerCase(), n);
        }),
        r = o("WAWebHatchVmDebugSecretKeys").isOAuthAnswer(Object.keys(e)),
        a = D();
      return Object.fromEntries(
        t.map(function (e) {
          var t = e[0],
            i = e[1];
          return [
            a($(t)),
            o("WAWebHatchVmDebugSecretKeys").isSecretKey(t) ||
            (n && t.toLowerCase() === "value") ||
            o("WAWebHatchVmDebugSecretKeys").hidesCodeOrState(t, i, r)
              ? s
              : k(i),
          ];
        }),
      );
    }
    function D() {
      var e = new Set(),
        t = new Map();
      return function (n) {
        for (var r, o = n, a = (r = t.get(n)) != null ? r : 2; e.has(o); )
          ((o = n + " (" + a + ")"), a++);
        return (t.set(n, a), e.add(o), o);
      };
    }
    function x(e, t) {
      return e === "protected"
        ? t === !0
        : m.has(e) &&
            typeof t == "string" &&
            o("WAWebHatchVmDebugSecretKeys").isSecretLabel(t);
    }
    function $(e) {
      var t = e
        .replace(p, "$1" + s + "@")
        .replace(_, "$1")
        .replace(g, "$1")
        .replace(h, s)
        .replace(f, P);
      return o("WAWebHatchVmDebugSecretKeys").namesLabelledSecret(t) ? s : t;
    }
    function P(e, t) {
      return t == null ? e : s;
    }
    ((l.VM_DEBUG_TRUNCATION_MARKER = e),
      (l.redactVmBody = b),
      (l.vmDebugBodyNeedsParsing = v),
      (l.encodeVmDebugBody = S),
      (l.redactVmPath = R),
      (l.vmOperation = L),
      (l.redactValue = k));
  },
  98,
);
