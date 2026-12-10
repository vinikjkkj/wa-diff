__d(
  "WAWebHatchRetailOrderFacts",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        (!o("WAWebHatchJsonReaders").isBlankText(e.merchantName) ||
          !o("WAWebHatchJsonReaders").isBlankText(e.merchantUrl)) &&
        e.items.length > 0 &&
        (!o("WAWebHatchJsonReaders").isBlankText(e.shippingAddress) ||
          !o("WAWebHatchJsonReaders").isBlankText(e.deliveryLabel) ||
          !o("WAWebHatchJsonReaders").isBlankText(e.estimatedDelivery)) &&
        s(e) &&
        u(e)
      );
    }
    function s(e) {
      return (
        !o("WAWebHatchJsonReaders").isBlankText(e.amount) ||
        e.totals.find(function (e) {
          return e.type === "total";
        }) != null
      );
    }
    function u(e) {
      var t;
      return (
        !o("WAWebHatchJsonReaders").isBlankText(e.paymentMethodLabel) ||
        !o("WAWebHatchJsonReaders").isBlankText(e.cardLast4) ||
        !o("WAWebHatchJsonReaders").isBlankText(
          (t = e.paymentProvider) != null ? t : "",
        )
      );
    }
    l.showsHatchRetailOrderFacts = e;
  },
  98,
);
