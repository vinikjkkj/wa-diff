__d(
  "WAWebHatchCheckoutAmountMetadata",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = /^\d+(?:[.,]\d+)*$/,
      l = /^\d+(?:\.\d+)?$/,
      s = /^[1-9]\d{0,2},\d{3}$/;
    function u(e) {
      return e == null ||
        /(?:[\(\)\x2D\u058A\u05BE\u1400\u1806\u2010-\u2015\u2212\u2E17\u2E1A\u2E3A\u2E3B\u2E40\u2E5D\u301C\u3030\u30A0\uFE31\uFE32\uFE58\uFE63\uFF0D]|\uD803[\uDD6E\uDEAD])/.test(
          e.normalize("NFKC"),
        )
        ? "unknown"
        : c(p(e));
    }
    function c(e) {
      var t = Number(e);
      return t === 0 && /[1-9]/.test(e)
        ? "unknown"
        : m(e) &&
            Number.isFinite(t) &&
            t >= 0 &&
            t <= Number.MAX_SAFE_INTEGER &&
            d(e) === d(String(t))
          ? t
          : "unknown";
    }
    function d(e) {
      var t = e.split("e"),
        n = t[0],
        r = t[1],
        o = r === void 0 ? "0" : r,
        a = n.split("."),
        i = a[0],
        l = a[1],
        s = l === void 0 ? "" : l,
        u = (i + s).replace(/^0+/, "");
      if (u === "") return "0";
      var c = u.replace(/0+$/, ""),
        d = Number(o) - s.length + u.length - c.length;
      return c + "e" + d;
    }
    function m(e) {
      var t = e.split("."),
        n = t[0],
        r = t[1],
        o = r === void 0 ? "" : r,
        a = n.replace(/^0+/, "") || "0",
        i = String(Number.MAX_SAFE_INTEGER);
      return (
        a.length < i.length ||
        (a.length === i.length && (a < i || (a === i && !/[1-9]/.test(o))))
      );
    }
    function p(t) {
      if (t == null) return "unknown";
      var n = t
        .trim()
        .replace(/^[^\d]+|[^\d]+$/g, "")
        .replace(/\s+/g, "");
      if (!e.test(n)) return "unknown";
      var r = _(n);
      return l.test(r) ? r : "unknown";
    }
    function _(e) {
      var t = e.lastIndexOf("."),
        n = e.lastIndexOf(",");
      return t !== -1 && n !== -1
        ? n > t
          ? f(e, ",", ".")
          : f(e, ".", ",")
        : n !== -1
          ? g(e, ",", !0)
          : t !== -1
            ? g(e, ".", !1)
            : e;
    }
    function f(e, t, n) {
      var r = e.split(t);
      return r.length !== 2 ? "" : r[0].split(n).join("") + "." + r[1];
    }
    function g(e, t, n) {
      var r = e.split(t);
      return r.length > 2
        ? r.join("")
        : n
          ? s.test(e)
            ? r.join("")
            : r.join(".")
          : e;
    }
    ((i.checkoutAmountMetadata = u), (i.parseCheckoutAmountForLogging = p));
  },
  66,
);
