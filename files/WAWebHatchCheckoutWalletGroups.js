__d(
  "WAWebHatchCheckoutWalletGroups",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t = new Map();
      for (var n of e) {
        var r = n.paymentMethod.trim().toLowerCase(),
          o = t.get(r);
        if (o != null) {
          o.options.push(n);
          continue;
        }
        t.set(r, { paymentMethod: n.paymentMethod.trim(), options: [n] });
      }
      return Array.from(t.values());
    }
    function l(e) {
      return e == null
        ? ""
        : s(e.paymentId, e.paymentOptions, e.cardBrand, e.cardLast4);
    }
    function s(e, t, n, r) {
      var o;
      if (
        t.some(function (t) {
          return t.paymentId === e;
        })
      )
        return e;
      var a = u(n, r);
      if (a == null) return "";
      var i = t.find(function (e) {
        return u(e.cardBrand, e.cardLast4) === a;
      });
      return (o = i == null ? void 0 : i.paymentId) != null ? o : "";
    }
    function u(e, t) {
      var n = e.trim().toLowerCase(),
        r = t.trim();
      return n === "" && r === "" ? null : n + "|" + r;
    }
    ((i.walletGroups = e),
      (i.fundingOptionId = l),
      (i.matchFundingOptionId = s));
  },
  66,
);
