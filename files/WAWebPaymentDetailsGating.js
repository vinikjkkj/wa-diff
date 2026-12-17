__d(
  "WAWebPaymentDetailsGating",
  [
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
      return c(babelHelpers.extends({}, R(e), { msgKey: e.id }));
    }
    function c(t) {
      var n = t.msgKey,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e);
      return (
        m(n, r) &&
        o("WAWebPaymentsGatingUtils").isBrazilPaymentDetailsAvailable()
      );
    }
    function d(e) {
      return (
        m(e.id, R(e)) &&
        o("WAWebPaymentsGatingUtils").isBrazilPaymentStateSyncAvailable()
      );
    }
    function m(e, t) {
      var n = e.remote,
        r = L(t);
      return (
        n.isUser() &&
        !n.isBot() &&
        (!o("WAWebMobilePlatforms").isSMB() || e.fromMe) &&
        p(r)
      );
    }
    function p(e) {
      return (
        o("WAWebBrazilPaymentState").isReceiptAndStateStamped(e) ||
        (o("WAWebBrazilPaymentState").isAppSwitchReceiptAndStateStamped(e) &&
          _()) ||
        (o("WAWebBrazilPaymentState").isPixNativeReceiptAndStateStamped(e) &&
          f())
      );
    }
    function _() {
      return r("justknobx")._("7531");
    }
    function f() {
      return r("justknobx")._("4255");
    }
    function g(e) {
      return h(babelHelpers.extends({}, R(e), { msgKey: e.id }));
    }
    function h(e) {
      var t = e.msgKey,
        n = babelHelpers.objectWithoutPropertiesLoose(e, s),
        a = L(n);
      return (
        r("justknobx")._("7565") &&
        a != null &&
        y(a) &&
        b(t) &&
        o("WAWebPaymentsGatingUtils").isBrazilPaymentDetailsAvailable()
      );
    }
    function y(e) {
      return (
        o("WAWebBrazilPaymentState").getReceiptAndStateBubbleVersion(e) !=
          null &&
        !o("WAWebBrazilPaymentState").isBubbleViewLogged(e) &&
        C(e)
      );
    }
    function C(e) {
      return (
        (!o("WAWebBrazilPaymentState").isAppSwitchPaymentRequest(e) || _()) &&
        (!o("WAWebBrazilPaymentState").isPixNativePaymentRequest(e) || f())
      );
    }
    function b(e) {
      var t = e.remote;
      return (
        !e.fromMe &&
        t.isUser() &&
        !t.isBot() &&
        !o("WAWebMobilePlatforms").isSMB()
      );
    }
    function v(e) {
      return (
        (!o("WAWebMobilePlatforms").isSMB() || e) &&
        o("WAWebPaymentsGatingUtils").isBrazilPaymentDetailsAvailable()
      );
    }
    function S(e) {
      return L(R(e));
    }
    function R(e) {
      return {
        interactivePayload: e.interactivePayload,
        interactiveType: e.interactiveType,
        nativeFlowName: e.nativeFlowName,
        type: e.type,
      };
    }
    function L(e) {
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
      return E(a, l) ? l : null;
    }
    function E(e, t) {
      return (
        e === r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_INFO ||
        (e === r("WAWebInteractiveMessagesNativeFlowName").ORDER_DETAILS &&
          o("WAWebBrazilPaymentState").isPixCodeRequestPayload(t))
      );
    }
    ((l.isPaymentDetailsEnabledForMsg = u),
      (l.isPaymentDetailsEnabledFor = c),
      (l.isPaymentStateSyncEnabledForMsg = d),
      (l.canLogPaymentBubbleView = g),
      (l.isPaymentDetailsEnabledForReceiptNotice = v),
      (l.getPaymentRequestPayload = S));
  },
  98,
);
