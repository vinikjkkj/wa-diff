__d(
  "WAWebHatchFlightCheckoutWallet",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = /^\d{4}$/;
    function l(e) {
      var t, n, r;
      return {
        amount: e.total.amount,
        currency: e.currency,
        cardBrand: (t = e.cardBrand) != null ? t : "",
        cardLast4: (n = e.cardLast4) != null ? n : "",
        cardExpiresInMs: 0,
        paymentId: e.paymentId,
        paymentMethodLabel: (r = e.paymentMethodLabel) != null ? r : "",
        paymentOptions: e.paymentOptions,
      };
    }
    function s(e) {
      var t = e == null ? void 0 : e.flightCheckout;
      return t != null ? l(t) : null;
    }
    function u(e, t) {
      var n = e.flightCheckout;
      return n != null
        ? babelHelpers.extends({}, e, { flightCheckout: c(n, t) })
        : null;
    }
    function c(t, n) {
      return babelHelpers.extends({}, t, {
        paymentId: n.paymentId,
        paymentMethod: m(n.paymentMethod),
        paymentMethodLabel: m(n.paymentMethodLabel),
        cardBrand: m(n.cardBrand),
        cardLast4: e.test(n.cardLast4) ? n.cardLast4 : null,
      });
    }
    function d(e) {
      return e.paymentOptions.some(function (e) {
        return (
          e.paymentMethod.trim() !== "" &&
          e.paymentId.trim() !== "" &&
          (e.paymentMethodLabel.trim() !== "" || e.cardLast4.trim() !== "")
        );
      });
    }
    function m(e) {
      return e !== "" ? e : null;
    }
    ((i.hatchFlightCheckoutWallet = l),
      (i.hatchFlightFundedCheckout = s),
      (i.withHatchFlightFunding = u),
      (i.withHatchFlightPaymentOption = c),
      (i.canPickHatchFlightCard = d));
  },
  66,
);
