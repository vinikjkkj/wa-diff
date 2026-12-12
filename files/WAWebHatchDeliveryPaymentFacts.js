__d(
  "WAWebHatchDeliveryPaymentFacts",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return e.cardLast4 != null || e.paymentMethodLabel != null;
    }
    function l(t) {
      return e(t) || t.isSavedFromProvider;
    }
    ((i.hatchDeliveryHasCard = e), (i.hatchDeliveryHasPaymentRow = l));
  },
  66,
);
