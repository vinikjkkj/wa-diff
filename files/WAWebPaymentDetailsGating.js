__d(
  "WAWebPaymentDetailsGating",
  [
    "WAWebBrazilGroupPaymentRequest",
    "WAWebBrazilPaymentState",
    "WAWebInteractiveMessageType",
    "WAWebInteractiveMessagesNativeFlowName",
    "WAWebMobilePlatforms",
    "WAWebMsgType",
    "WAWebPaymentsGatingUtils",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["msgKey"],
      s = ["msgKey"];
    function u(e) {
      return c(babelHelpers.extends({}, L(e), { msgKey: e.id }));
    }
    function c(t) {
      var n = t.msgKey,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e);
      return (
        (p(n, r) &&
          o("WAWebPaymentsGatingUtils").isBrazilPaymentDetailsAvailable()) ||
        d(n, r)
      );
    }
    function d(e, t) {
      var n = E(t);
      return (
        n != null &&
        !o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebBrazilGroupPaymentRequest").showsGroupPaymentDetails(e, n)
      );
    }
    function m(e) {
      return (
        p(e.id, L(e)) &&
        o("WAWebPaymentsGatingUtils").isBrazilPaymentStateSyncAvailable()
      );
    }
    function p(e, t) {
      var n = e.remote,
        r = E(t);
      return (
        n.isUser() &&
        !n.isBot() &&
        (!o("WAWebMobilePlatforms").isSMB() || e.fromMe) &&
        _(r)
      );
    }
    function _(e) {
      return (
        o("WAWebBrazilPaymentState").isReceiptAndStateStamped(e) ||
        (o("WAWebBrazilPaymentState").isAppSwitchReceiptAndStateStamped(e) &&
          f()) ||
        (o("WAWebBrazilPaymentState").isPixNativeReceiptAndStateStamped(e) &&
          g())
      );
    }
    function f() {
      return r("justknobx")._("7531");
    }
    function g() {
      return r("justknobx")._("4255");
    }
    function h(e) {
      return y(babelHelpers.extends({}, L(e), { msgKey: e.id }));
    }
    function y(e) {
      var t = e.msgKey,
        n = babelHelpers.objectWithoutPropertiesLoose(e, s),
        a = E(n);
      return (
        r("justknobx")._("7565") &&
        a != null &&
        C(a) &&
        v(t) &&
        o("WAWebPaymentsGatingUtils").isBrazilPaymentDetailsAvailable()
      );
    }
    function C(e) {
      return (
        o("WAWebBrazilPaymentState").getReceiptAndStateBubbleVersion(e) !=
          null &&
        !o("WAWebBrazilPaymentState").isBubbleViewLogged(e) &&
        b(e)
      );
    }
    function b(e) {
      return (
        (!o("WAWebBrazilPaymentState").isAppSwitchPaymentRequest(e) || f()) &&
        (!o("WAWebBrazilPaymentState").isPixNativePaymentRequest(e) || g())
      );
    }
    function v(e) {
      var t = e.remote;
      return (
        !e.fromMe &&
        t.isUser() &&
        !t.isBot() &&
        !o("WAWebMobilePlatforms").isSMB()
      );
    }
    function S(e) {
      return (
        (!o("WAWebMobilePlatforms").isSMB() || e) &&
        o("WAWebPaymentsGatingUtils").isBrazilPaymentDetailsAvailable()
      );
    }
    function R(e) {
      return E(L(e));
    }
    function L(e) {
      return {
        interactivePayload: e.interactivePayload,
        interactiveType: e.interactiveType,
        nativeFlowName: e.nativeFlowName,
        type: e.type,
      };
    }
    function E(e) {
      var t = e.interactivePayload,
        n = e.interactiveType,
        a = e.nativeFlowName,
        i = e.type;
      if (
        i !== o("WAWebMsgType").MSG_TYPE.INTERACTIVE ||
        n !== r("WAWebInteractiveMessageType").NATIVE_FLOW ||
        !(t != null && t.buttons)
      )
        return null;
      var l = t;
      return k(a, l) ? l : null;
    }
    function k(e, t) {
      return (
        e === r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_INFO ||
        (e === r("WAWebInteractiveMessagesNativeFlowName").ORDER_DETAILS &&
          o("WAWebBrazilPaymentState").isPixCodeRequestPayload(t))
      );
    }
    ((l.isPaymentDetailsEnabledForMsg = u),
      (l.isPaymentDetailsEnabledFor = c),
      (l.isPaymentStateSyncEnabledForMsg = m),
      (l.canLogPaymentBubbleView = h),
      (l.isPaymentDetailsEnabledForReceiptNotice = S),
      (l.getPaymentRequestPayload = R));
  },
  98,
);
