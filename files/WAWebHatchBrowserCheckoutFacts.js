__d(
  "WAWebHatchBrowserCheckoutFacts",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n;
      return (
        !o("WAWebHatchJsonReaders").isBlankText(e.amount) &&
        (!o("WAWebHatchJsonReaders").isBlankText(t) ||
          !o("WAWebHatchJsonReaders").isBlankText(e.tabDomain) ||
          !o("WAWebHatchJsonReaders").isBlankText(e.merchantUrl)) &&
        (!o("WAWebHatchJsonReaders").isBlankText(e.paymentMethodLabel) ||
          !o("WAWebHatchJsonReaders").isBlankText(e.cardLast4) ||
          !o("WAWebHatchJsonReaders").isBlankText(
            (n = e.paymentProvider) != null ? n : "",
          ))
      );
    }
    l.showsHatchBrowserCheckoutFacts = e;
  },
  98,
);
