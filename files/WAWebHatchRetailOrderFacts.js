__d(
  "WAWebHatchRetailOrderFacts",
  ["WAWebHatchJsonReaders", "WAWebHatchShopifyVisibleTotals"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = /^slice\d+_summary$/;
    function s(e) {
      return (
        (!o("WAWebHatchJsonReaders").isBlankText(e.merchantName) ||
          !o("WAWebHatchJsonReaders").isBlankText(e.merchantUrl)) &&
        e.items.length > 0 &&
        (!o("WAWebHatchJsonReaders").isBlankText(e.shippingAddress) ||
          !o("WAWebHatchJsonReaders").isBlankText(e.deliveryLabel) ||
          !o("WAWebHatchJsonReaders").isBlankText(e.estimatedDelivery) ||
          u(e)) &&
        c(e) &&
        d(e)
      );
    }
    function u(t) {
      return o("WAWebHatchShopifyVisibleTotals")
        .visibleHatchShopifyTotals(t.totals)
        .some(function (t) {
          return (
            e.test(t.type) &&
            !o("WAWebHatchJsonReaders").isBlankText(t.displayText)
          );
        });
    }
    function c(e) {
      return (
        !o("WAWebHatchJsonReaders").isBlankText(e.amount) ||
        e.totals.find(function (e) {
          return e.type === "total";
        }) != null
      );
    }
    function d(e) {
      var t;
      return (
        !o("WAWebHatchJsonReaders").isBlankText(e.paymentMethodLabel) ||
        !o("WAWebHatchJsonReaders").isBlankText(e.cardLast4) ||
        !o("WAWebHatchJsonReaders").isBlankText(
          (t = e.paymentProvider) != null ? t : "",
        )
      );
    }
    l.showsHatchRetailOrderFacts = s;
  },
  98,
);
