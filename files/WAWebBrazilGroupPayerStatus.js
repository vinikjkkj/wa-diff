__d(
  "WAWebBrazilGroupPayerStatus",
  [
    "WAWebBrazilPaymentState",
    "WAWebPaymentDetailsModels",
    "WAWebPaymentDetailsStatusPolicy",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = o("WAWebBrazilPaymentState").getBrazilPaymentState(e),
        n = t.actor,
        r = t.status;
      return r == null
        ? o("WAWebPaymentDetailsModels").PaymentDetailsStatus.NOT_PAID_YET
        : n === o("WAWebPaymentDetailsModels").PaymentDetailsActor.SYSTEM &&
            o("WAWebPaymentDetailsStatusPolicy").isSetByTheBank(r)
          ? r
          : null;
    }
    l.getGroupPayerStatus = e;
  },
  98,
);
