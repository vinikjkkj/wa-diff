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
    function u(e, t, n) {
      return e === o("WAWebPaymentDetailsModels").PaymentDetailsPov.REQUESTER &&
        t === o("WAWebPaymentDetailsModels").PaymentDetailsFlow.PIX_NATIVE &&
        n === o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PENDING
        ? o("WAWebPaymentDetailsModels").PaymentDetailsStatus.NOT_PAID_YET
        : n;
    }
    function c(e) {
      return (
        e === o("WAWebPaymentDetailsModels").PaymentDetailsFlow.APP_SWITCH ||
        e === o("WAWebPaymentDetailsModels").PaymentDetailsFlow.PIX_NATIVE
      );
    }
    function d(e) {
      return (
        e ===
          o("WAWebPaymentDetailsModels").PaymentDetailsStatus.MARKED_AS_PAID ||
        e === o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PAYMENT_SENT
      );
    }
    function m(e) {
      return (
        e === o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PENDING ||
        e ===
          o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PAYMENT_SENT ||
        e === o("WAWebPaymentDetailsModels").PaymentDetailsStatus.FAILED
      );
    }
    function p(e, t, n) {
      return (
        e === o("WAWebPaymentDetailsModels").PaymentDetailsPov.REQUESTER &&
        (n ===
          o("WAWebPaymentDetailsModels").PaymentDetailsStatus.NOT_CONFIRMED ||
          n ===
            o("WAWebPaymentDetailsModels").PaymentDetailsStatus.NOT_PAID_YET ||
          (c(t) && _(n)))
      );
    }
    function _(e) {
      return (
        e === o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PENDING ||
        e === o("WAWebPaymentDetailsModels").PaymentDetailsStatus.FAILED
      );
    }
    function f(e, t) {
      return (
        e === o("WAWebPaymentDetailsModels").PaymentDetailsPov.PAYER &&
        t == null
      );
    }
    function g(e, t, n, r) {
      return (
        f(e, r) &&
        (!c(t) ||
          n !==
            o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PAYMENT_SENT)
      );
    }
    function h(e, t) {
      return (
        e === o("WAWebPaymentDetailsModels").PaymentDetailsPov.PAYER &&
        t != null
      );
    }
    function y(e, t) {
      return (
        e === o("WAWebPaymentDetailsModels").PaymentDetailsPov.PAYER &&
        !d(t) &&
        t !== o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PENDING
      );
    }
    function C(e, t) {
      return (
        e === o("WAWebPaymentDetailsModels").PaymentDetailsPov.PAYER &&
        (t === o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PENDING ||
          t === o("WAWebPaymentDetailsModels").PaymentDetailsStatus.FAILED)
      );
    }
    function b(e) {
      return d(e);
    }
    function v(e) {
      return d(e);
    }
    function S(t) {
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
    function R(e, t, n) {
      return (
        e === o("WAWebPaymentDetailsModels").PaymentDetailsPov.PAYER &&
        t === o("WAWebPaymentDetailsModels").PaymentDetailsFlow.APP_SWITCH &&
        n === o("WAWebPaymentDetailsModels").PaymentDetailsStatus.FAILED
      );
    }
    function L(e, t, n) {
      var r = n.bankName,
        a = n.transactionE2eId;
      return (
        c(e) &&
        (t ===
          o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PAYMENT_SENT ||
          (e === o("WAWebPaymentDetailsModels").PaymentDetailsFlow.APP_SWITCH &&
            (t ===
              o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PENDING ||
              t ===
                o("WAWebPaymentDetailsModels").PaymentDetailsStatus.FAILED))) &&
        (r != null || a != null)
      );
    }
    ((l.PaymentDetailsStatusTone = e),
      (l.getDefaultPaymentStatus = s),
      (l.getShownPaymentStatus = u),
      (l.isBankConfirmedFlow = c),
      (l.isTerminalPaymentStatus = d),
      (l.isSetByTheBank = m),
      (l.canMarkAsPaid = p),
      (l.canAttachReceipt = f),
      (l.canAttachReceiptInStatus = g),
      (l.canDeleteReceipt = h),
      (l.showsCopyCta = y),
      (l.showsGroupCopyAction = C),
      (l.showsSentFrom = b),
      (l.showsDownloadAndShare = v),
      (l.getPaymentStatusTone = S),
      (l.showsCopyCodeRetry = R),
      (l.showsPaymentInformation = L));
  },
  98,
);
