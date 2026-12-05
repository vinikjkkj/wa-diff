__d(
  "WAWebHatchDeliveryMoney",
  ["WAWebHatchDeliveryCurrency", "WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 64,
      s = 100,
      u = 15,
      c = /^-?[0-9]+(?:\.[0-9]+)?$/,
      d = /^[A-Z]{3}$/,
      m = "en";
    function p(e) {
      var t = o("WAWebHatchJsonReaders").requireString(e, "amount");
      if (t.length > s || !c.test(t))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      if (g(t) > u)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var n = o("WAWebHatchJsonReaders").requireString(e, "currency");
      if (!d.test(n))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      if (h(t) > C(n))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return { amount: t, currency: n };
    }
    function _(t, n) {
      var r = o("WAWebHatchJsonReaders").readField(t, "price_breakdown");
      if (!Array.isArray(r) || r.length > e)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return r.map(function (e) {
        var t = f(o("WAWebHatchJsonReaders").requireString(e, "kind")),
          r = p(o("WAWebHatchJsonReaders").optObject(e, "amount"));
        if (r.currency !== n)
          throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
        return { amount: r, kind: t };
      });
    }
    function f(e) {
      if (
        e === "delivery_fare" ||
        e === "tax" ||
        e === "fee" ||
        e === "discount" ||
        e === "tip"
      )
        return e;
      throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
    }
    function g(e) {
      var t = e.includes(".") ? e.replace(/0+$/, "").replace(/\.$/, "") : e;
      return t.replace(/[-.]/g, "").replace(/^0+/, "").length;
    }
    function h(e) {
      var t = e.indexOf(".");
      return t < 0 ? 0 : e.slice(t + 1).replace(/0+$/, "").length;
    }
    function y(e) {
      var t,
        n =
          (t = new Intl.NumberFormat(m, {
            currency: e,
            currencyDisplay: "name",
            style: "currency",
          })
            .formatToParts(0)
            .find(function (e) {
              return e.type === "currency";
            })) == null
            ? void 0
            : t.value;
      return n != null && n !== e;
    }
    function C(e) {
      if (
        !o("WAWebHatchDeliveryCurrency").hatchDeliveryKnowsCurrency(e) &&
        !y(e)
      )
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return o("WAWebHatchDeliveryCurrency").hatchDeliveryFractionDigits(e);
    }
    ((l.decodeHatchDeliveryMoney = p),
      (l.requireHatchDeliveryPriceBreakdown = _));
  },
  98,
);
