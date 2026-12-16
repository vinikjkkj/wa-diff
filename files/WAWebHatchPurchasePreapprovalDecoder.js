__d(
  "WAWebHatchPurchasePreapprovalDecoder",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 8,
      s = 1024;
    function u(e, t) {
      return t && e.kind === "payment" && e.opensPaymentMethods;
    }
    function c(t) {
      var n,
        r = o("WAWebHatchJsonReaders").readObject(t, "max_total"),
        a = _(r, "value");
      if (a === "") return null;
      var i =
        (n = o("WAWebHatchJsonReaders").readArray(t, "rows")) != null ? n : [];
      if (i.length > e) return null;
      var l = d(i);
      return l == null || l.length === 0
        ? null
        : {
            rows: l,
            maxTotal: {
              label: _(r, "label"),
              caption: _(r, "caption"),
              value: a,
            },
            twoLineRows: f(t, "two_line_rows"),
          };
    }
    function d(e) {
      var t = [];
      for (var n of e)
        if (o("WAWebHatchJsonReaders").isObject(n)) {
          var r = _(n, "text"),
            a = _(n, "title"),
            i = _(n, "subtitle");
          if (!(r === "" && a === "" && i === "")) {
            if ([r, a, i].some(p)) return null;
            t.push({
              kind: m(_(n, "kind")),
              text: r,
              title: a,
              subtitle: i,
              subtitleIcon: o("WAWebHatchJsonReaders").readTrimmedString(
                n,
                "subtitle_icon",
              ),
              cardBrand: o("WAWebHatchJsonReaders").readTrimmedString(
                n,
                "card_brand",
              ),
              opensPaymentMethods: f(n, "opens_payment_methods"),
            });
          }
        }
      return t;
    }
    function m(e) {
      return e === "sign_in"
        ? "sign_in"
        : e === "payment"
          ? "payment"
          : e === "expiry"
            ? "expiry"
            : "unknown";
    }
    function p(e) {
      return Array.from(e).length > s;
    }
    function _(e, t) {
      return o("WAWebHatchJsonReaders").readTextOrNumber(e, t).trim();
    }
    function f(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, t);
      return n === !0 || (typeof n == "string" && n.toLowerCase() === "true");
    }
    ((l.opensHatchPaymentMethods = u), (l.decodeHatchPurchasePreapproval = c));
  },
  98,
);
