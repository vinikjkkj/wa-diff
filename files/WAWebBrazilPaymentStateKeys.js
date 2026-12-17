__d(
  "WAWebBrazilPaymentStateKeys",
  ["WAWebInteractiveMessagesNativeFlowName"],
  function (t, n, r, o, a, i, l) {
    var e = "review_and_pay",
      s = new Set([
        r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_INFO,
        e,
      ]),
      u = "br_payment_state",
      c = "br_receipt_and_state_enabled",
      d = "br_app_switch_receipt_and_state_enabled",
      m = "br_pix_native_receipt_and_state_enabled",
      p = "br_receipt_and_state_bubble_version",
      _ = "br_bubble_view_logged",
      f = 1,
      g = -1;
    ((l.PAYMENT_INFO_BUTTON_NAME = r(
      "WAWebInteractiveMessagesNativeFlowName",
    ).PAYMENT_INFO),
      (l.PIX_CODE_REQUEST_BUTTON_NAME = e),
      (l.PAYMENT_REQUEST_BUTTON_NAMES = s),
      (l.BRAZIL_PAYMENT_STATE_KEY = u),
      (l.RECEIPT_AND_STATE_STAMP_KEY = c),
      (l.APP_SWITCH_RECEIPT_AND_STATE_STAMP_KEY = d),
      (l.PIX_NATIVE_RECEIPT_AND_STATE_STAMP_KEY = m),
      (l.BUBBLE_VERSION_KEY = p),
      (l.BUBBLE_VIEW_LOGGED_KEY = _),
      (l.BUBBLE_VERSION_WITHOUT_ADD_RECEIPT = f),
      (l.CONTROL_BUBBLE_VERSION = g));
  },
  98,
);
