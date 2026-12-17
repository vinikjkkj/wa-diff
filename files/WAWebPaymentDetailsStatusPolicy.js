__d(
  "WAWebPaymentDetailsStatusPolicy",
  ["$InternalEnum", "WAWebPaymentDetailsModels"],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum").Mirrored([
      "NEUTRAL",
      "SETTLED",
      "POSITIVE",
      "NEGATIVE",
    ]);
    function s(e) {
      return e === o("WAWebPaymentDetailsModels").PaymentDetailsFlow.COPY_PASTE
        ? o("WAWebPaymentDetailsModels").PaymentDetailsStatus.NOT_CONFIRMED
        : e === o("WAWebPaymentDetailsModels").PaymentDetailsFlow.APP_SWITCH ||
            e === o("WAWebPaymentDetailsModels").PaymentDetailsFlow.PIX_NATIVE
          ? o("WAWebPaymentDetailsModels").PaymentDetailsStatus.NOT_PAID_YET
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function u(e) {
      return (
        e === o("WAWebPaymentDetailsModels").PaymentDetailsFlow.APP_SWITCH ||
        e === o("WAWebPaymentDetailsModels").PaymentDetailsFlow.PIX_NATIVE
      );
    }
    function c(e) {
      return (
        e ===
          o("WAWebPaymentDetailsModels").PaymentDetailsStatus.MARKED_AS_PAID ||
        e === o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PAYMENT_SENT
      );
    }
    function d(e) {
      return (
        e === o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PENDING ||
        e ===
          o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PAYMENT_SENT ||
        e === o("WAWebPaymentDetailsModels").PaymentDetailsStatus.FAILED
      );
    }
    function m(e, t) {
      return (
        e === o("WAWebPaymentDetailsModels").PaymentDetailsPov.REQUESTER &&
        (t ===
          o("WAWebPaymentDetailsModels").PaymentDetailsStatus.NOT_CONFIRMED ||
          t ===
            o("WAWebPaymentDetailsModels").PaymentDetailsStatus.NOT_PAID_YET)
      );
    }
    function p(e, t) {
      return (
        e === o("WAWebPaymentDetailsModels").PaymentDetailsPov.PAYER &&
        t == null
      );
    }
    function _(e, t) {
      return (
        e === o("WAWebPaymentDetailsModels").PaymentDetailsPov.PAYER &&
        t != null
      );
    }
    function f(e, t) {
      return (
        e === o("WAWebPaymentDetailsModels").PaymentDetailsPov.PAYER && !c(t)
      );
    }
    function g(e) {
      return c(e);
    }
    function h(t) {
      return t ===
        o("WAWebPaymentDetailsModels").PaymentDetailsStatus.NOT_CONFIRMED ||
        t ===
          o("WAWebPaymentDetailsModels").PaymentDetailsStatus.NOT_PAID_YET ||
        t === o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PENDING
        ? e.NEUTRAL
        : t ===
            o("WAWebPaymentDetailsModels").PaymentDetailsStatus.MARKED_AS_PAID
          ? e.SETTLED
          : t ===
              o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PAYMENT_SENT
            ? e.POSITIVE
            : t === o("WAWebPaymentDetailsModels").PaymentDetailsStatus.FAILED
              ? e.NEGATIVE
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    function y(e, t, n) {
      return (
        e === o("WAWebPaymentDetailsModels").PaymentDetailsPov.PAYER &&
        t === o("WAWebPaymentDetailsModels").PaymentDetailsFlow.APP_SWITCH &&
        n === o("WAWebPaymentDetailsModels").PaymentDetailsStatus.FAILED
      );
    }
    function C(e, t, n) {
      var r = n.bankName,
        o = n.transactionE2eId;
      return u(e) && c(t) && (r != null || o != null);
    }
    ((l.PaymentDetailsStatusTone = e),
      (l.getDefaultPaymentStatus = s),
      (l.isBankConfirmedFlow = u),
      (l.isTerminalPaymentStatus = c),
      (l.isSetByTheBank = d),
      (l.canMarkAsPaid = m),
      (l.canAttachReceipt = p),
      (l.canDeleteReceipt = _),
      (l.showsCopyCta = f),
      (l.showsDownloadAndShare = g),
      (l.getPaymentStatusTone = h),
      (l.showsCopyCodeRetry = y),
      (l.showsPaymentInformation = C));
  },
  98,
);
