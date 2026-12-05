__d(
  "WAWebHatchPurchasePreapprovalDecoder",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 8,
      s = 1024;
    function u(t) {
      var n,
        r = o("WAWebHatchJsonReaders").readObject(t, "max_total"),
        a = p(r, "value");
      if (a === "") return null;
      var i =
        (n = o("WAWebHatchJsonReaders").readArray(t, "rows")) != null ? n : [];
      if (i.length > e) return null;
      var l = c(i);
      return l == null || l.length === 0
        ? null
        : {
            rows: l,
            maxTotal: {
              label: p(r, "label"),
              caption: p(r, "caption"),
              value: a,
            },
            twoLineRows: _(t, "two_line_rows"),
          };
    }
    function c(e) {
      var t = [];
      for (var n of e)
        if (o("WAWebHatchJsonReaders").isObject(n)) {
          var r = p(n, "text"),
            a = p(n, "title"),
            i = p(n, "subtitle");
          if (!(r === "" && a === "" && i === "")) {
            if ([r, a, i].some(m)) return null;
            t.push({
              kind: d(p(n, "kind")),
              text: r,
              title: a,
              subtitle: i,
              subtitleIcon: p(n, "subtitle_icon"),
            });
          }
        }
      return t;
    }
    function d(e) {
      return e === "sign_in"
        ? "sign_in"
        : e === "payment"
          ? "payment"
          : e === "expiry"
            ? "expiry"
            : "unknown";
    }
    function m(e) {
      return Array.from(e).length > s;
    }
    function p(e, t) {
      return o("WAWebHatchJsonReaders").readTextOrNumber(e, t).trim();
    }
    function _(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, t);
      return n === !0 || (typeof n == "string" && n.toLowerCase() === "true");
    }
    l.decodeHatchPurchasePreapproval = u;
  },
  98,
);
