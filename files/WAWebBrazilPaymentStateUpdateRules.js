__d(
  "WAWebBrazilPaymentStateUpdateRules",
  [
    "WALogger",
    "WAWebBrazilPaymentAppSwitchStatus",
    "WAWebBrazilPaymentState",
    "WAWebPaymentDetailsModels",
    "WAWebPaymentDetailsStatusPolicy",
    "WAWebPaymentsGatingUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t, n) {
      return !g(e) || C(e, t) || p(e, t, n);
    }
    function u(t, n) {
      return (
        h(t) &&
          n &&
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[br-payment-state] rejecting a receipt update not sent by the payer",
              ])),
          ),
        y(t, n)
      );
    }
    function c(e, t, n, r, a) {
      var i = m(e, t, n, r, a);
      return y(t, n)
        ? t.receiptMsgId != null
          ? o("WAWebBrazilPaymentState").applyReceiptUpdate(
              i,
              t.receiptMsgId,
              r,
            )
          : o("WAWebBrazilPaymentState").applyReceiptRemoval(i, r)
        : i;
    }
    function d(e, t) {
      return e.timestampMs > 0 ? Math.min(e.timestampMs, t) : t;
    }
    function m(e, t, n, r, a) {
      if (C(t, n))
        return o("WAWebBrazilPaymentState").applyStatusUpdate(
          e,
          o("WAWebPaymentDetailsModels").PaymentDetailsStatus.MARKED_AS_PAID,
          o("WAWebPaymentDetailsModels").PaymentDetailsActor.REQUESTER,
          r,
          a,
        );
      var i = t.status;
      return i != null && p(t, n, a) && !f(e, t)
        ? o("WAWebBrazilPaymentAppSwitchStatus").applySystemStatus(e, i, r, t)
        : e;
    }
    function p(e, t, n) {
      var r = e.status;
      return (
        !t &&
        o("WAWebPaymentDetailsStatusPolicy").isBankConfirmedFlow(n) &&
        e.actor === o("WAWebPaymentDetailsModels").PaymentDetailsActor.SYSTEM &&
        r != null &&
        (o("WAWebPaymentDetailsStatusPolicy").isSetByTheBank(r) || _(r, n))
      );
    }
    function _(e, t) {
      return (
        e ===
          o("WAWebPaymentDetailsModels").PaymentDetailsStatus.NOT_PAID_YET &&
        t === o("WAWebPaymentDetailsModels").PaymentDetailsFlow.APP_SWITCH &&
        o("WAWebPaymentsGatingUtils").isBrazilPaymentDetailsAvailable()
      );
    }
    function f(e, t) {
      return (
        t.status ===
          o("WAWebPaymentDetailsModels").PaymentDetailsStatus.NOT_PAID_YET &&
        e.transactionE2eId != null &&
        t.transactionE2eId !== e.transactionE2eId
      );
    }
    function g(e) {
      return e.status != null && e.actor != null;
    }
    function h(e) {
      return e.receiptMsgId != null || e.isReceiptRemoved;
    }
    function y(e, t) {
      return h(e) && !t;
    }
    function C(e, t) {
      return (
        t &&
        e.status ===
          o("WAWebPaymentDetailsModels").PaymentDetailsStatus.MARKED_AS_PAID &&
        e.actor === o("WAWebPaymentDetailsModels").PaymentDetailsActor.REQUESTER
      );
    }
    ((l.isAllowedStatusUpdate = s),
      (l.hasAcceptedReceiptUpdate = u),
      (l.getNextBrazilPaymentState = c),
      (l.getUpdateTimestampMs = d));
  },
  98,
);
