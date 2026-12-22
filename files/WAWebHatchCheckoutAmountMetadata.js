__d(
  "WAWebHatchCheckoutAmountMetadata",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = /^\d+(?:[.,]\d+)*$/,
      l = /^\d+(?:\.\d+)?$/,
      s = /^[1-9]\d{0,2},\d{3}$/;
    function u(t) {
      if (t == null) return "unknown";
      var n = t
        .trim()
        .replace(/^[^\d]+|[^\d]+$/g, "")
        .replace(/\s+/g, "");
      if (!e.test(n)) return "unknown";
      var r = c(n);
      return l.test(r) ? r : "unknown";
    }
    function c(e) {
      var t = e.lastIndexOf("."),
        n = e.lastIndexOf(",");
      return t !== -1 && n !== -1
        ? n > t
          ? d(e, ",", ".")
          : d(e, ".", ",")
        : n !== -1
          ? m(e, ",", !0)
          : t !== -1
            ? m(e, ".", !1)
            : e;
    }
    function d(e, t, n) {
      var r = e.split(t);
      return r.length !== 2 ? "" : r[0].split(n).join("") + "." + r[1];
    }
    function m(e, t, n) {
      var r = e.split(t);
      return r.length > 2
        ? r.join("")
        : n
          ? s.test(e)
            ? r.join("")
            : r.join(".")
          : e;
    }
    i.parseCheckoutAmountForLogging = u;
  },
  66,
);
