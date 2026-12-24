__d(
  "WAWebBrazilGroupPaymentRequest",
  [
    "WAWebBrReceiptAndStateGroupsGating",
    "WAWebBrazilGroupPayerStatus",
    "WAWebBrazilPaymentState",
    "WAWebBrazilPaymentStateKeys",
    "WAWebPaymentDetailsModels",
    "WAWebPaymentDetailsStatusPolicy",
    "WAWebPaymentsGatingUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return _(e)
        ? o("WAWebBrazilPaymentState").isAppSwitchPaymentRequest(e)
          ? o("WAWebPaymentDetailsModels").PaymentDetailsFlow.APP_SWITCH
          : o("WAWebBrazilPaymentState").isPixNativePaymentRequest(e)
            ? o("WAWebPaymentDetailsModels").PaymentDetailsFlow.PIX_NATIVE
            : null
        : null;
    }
    function s(t, n) {
      return t.remote.isGroup() && !t.fromMe && e(n) != null;
    }
    function u(t, n) {
      return s(t, n) ? e(n) : null;
    }
    function c(e) {
      var t = o("WAWebBrazilPaymentState").getBrazilPaymentState(e),
        n = t.actor,
        r = t.status;
      return (
        n === o("WAWebPaymentDetailsModels").PaymentDetailsActor.SYSTEM &&
        r != null &&
        o("WAWebPaymentDetailsStatusPolicy").isSetByTheBank(r)
      );
    }
    function d() {
      return (
        o("WAWebPaymentsGatingUtils").isBrazilPaymentDetailsAvailable() &&
        o("WAWebBrReceiptAndStateGroupsGating").isReceiptAndStateGroupsEnabled()
      );
    }
    function m(e, t) {
      return (
        s(e, t) &&
        o("WAWebBrazilGroupPayerStatus").getGroupPayerStatus(t) != null &&
        d()
      );
    }
    function p(e) {
      return e.remote.isGroup() && !e.fromMe ? e.participant : null;
    }
    function _(e) {
      return (
        o("WAWebBrazilPaymentState").getPaymentRequestButtonName(e) ===
          o("WAWebBrazilPaymentStateKeys").PAYMENT_INFO_BUTTON_NAME ||
        o("WAWebBrazilPaymentState").isPixCodeRequestPayload(e)
      );
    }
    ((l.getGroupPaymentRequestFlow = e),
      (l.isGroupBankAppPaymentRequest = s),
      (l.getGroupPaymentDetailsFlow = u),
      (l.hasBankReportedStatus = c),
      (l.isGroupPaymentStatusAvailable = d),
      (l.showsGroupPaymentDetails = m),
      (l.getGroupRequesterWid = p));
  },
  98,
);
