__d(
  "adsCMTransactionGetPaymentStatusLabel",
  ["fbt", "AdsCMFilterablePaymentStatus"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      switch (e) {
        case r("AdsCMFilterablePaymentStatus").APPLIED_TO_INVOICE:
          return s._(/*BTDS*/ "");
        case r("AdsCMFilterablePaymentStatus").BANK_REFUND_FAILED:
          return s._(/*BTDS*/ "");
        case r("AdsCMFilterablePaymentStatus").BANK_REFUND:
          return s._(/*BTDS*/ "");
        case r("AdsCMFilterablePaymentStatus").FAILED:
          return s._(/*BTDS*/ "");
        case r("AdsCMFilterablePaymentStatus").FUNDED:
          return s._(/*BTDS*/ "");
        case r("AdsCMFilterablePaymentStatus").PAID_BANK_REFUND_CANCELLED:
          return s._(/*BTDS*/ "");
        case r("AdsCMFilterablePaymentStatus").PAID:
          return s._(/*BTDS*/ "");
        case r("AdsCMFilterablePaymentStatus").PROCESSING_REFUND:
          return s._(/*BTDS*/ "");
        case r("AdsCMFilterablePaymentStatus").PROCESSING:
          return s._(/*BTDS*/ "");
        case r("AdsCMFilterablePaymentStatus").REFUND_FAILED:
          return s._(/*BTDS*/ "");
        case r("AdsCMFilterablePaymentStatus").REFUNDED:
          return s._(/*BTDS*/ "");
        case r("AdsCMFilterablePaymentStatus").REFUND_REVERSED:
          return s._(/*BTDS*/ "");
        default:
          return null;
      }
    }
    l.default = e;
  },
  226,
);
