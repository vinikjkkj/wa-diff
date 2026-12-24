__d(
  "getTranslationSafeKey",
  ["fbt", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c(e) {
      var t = [];
      return (
        d(e, "", t),
        t
          .filter(function (e, n) {
            var r = t[n + 1];
            return !e.startsWith("W") || (r != null && !r.startsWith("<"));
          })
          .join("")
      );
    }
    function d(e, t, n) {
      if (!(e == null || typeof e == "boolean")) {
        if (typeof e == "number") {
          n.push("T" + t + ";");
          return;
        }
        if (typeof e == "string") {
          e !== "" && n.push((e.trim() === "" ? "W" : "T") + t + ";");
          return;
        }
        if (Array.isArray(e)) {
          e.forEach(function (e, r) {
            return d(e, t + "." + r, n);
          });
          return;
        }
        if (s.isFbtInstance(e)) {
          (n.push("fbt("), d(e.getContents(), t, n), n.push(")"));
          return;
        }
        if (u.isValidElement(e)) {
          var r = h(e, "key"),
            o = h(e, "props"),
            a = h(e, "type"),
            i = "" + t + (r != null ? "#" + String(r) : "");
          if (a === u.Fragment) {
            d(m(o), i, n);
            return;
          }
          if (typeof a == "string") {
            (n.push("<" + a + i + ">"), d(m(o), i, n), n.push("</" + a + ">"));
            return;
          }
          n.push("[" + g(a) + i + "]");
          return;
        }
        n.push("[" + t + "]");
      }
    }
    function m(e) {
      return h(e, "children");
    }
    var p = new Map(),
      _ = new WeakMap(),
      f = 0;
    function g(e) {
      if (typeof e == "function") {
        var t = p.get(e);
        return (t == null && ((t = f++), p.set(e, t)), "c" + t);
      }
      if (e != null && typeof e == "object") {
        var n = _.get(e);
        return (n == null && ((n = f++), _.set(e, n)), "c" + n);
      }
      return "";
    }
    function h(e, t) {
      var n;
      return typeof e == "function"
        ? t === "name"
          ? e.name
          : void 0
        : e != null && typeof e == "object"
          ? (n = Object.getOwnPropertyDescriptor(e, t)) == null
            ? void 0
            : n.value
          : void 0;
    }
    l.default = c;
  },
  98,
);
