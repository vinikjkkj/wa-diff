__d(
  "WAWebBizAiSmartComposerUpiQrShare",
  [
    "WAWebBizAiSmartComposerPendingPaymentStore",
    "WAWebBizAiSmartComposerUpiQrCard",
    "WAWebBizAiUpiPaymentAccount",
    "WAWebChatCollection",
    "WAWebCmd",
    "WAWebConnModel",
    "WAWebPaymentsUserActionWamEvent",
    "WAWebWamEnumMediaPickerOriginType",
    "WAWebWamEnumPaymentActionTargets",
    "WAWebWamEnumPaymentActionTypes",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "upi://pay";
    async function s() {
      var e = await o("WAWebBizAiUpiPaymentAccount").fetchUpiPaymentAccount(),
        t = e.status === "connected" ? e.vpa : null;
      return t != null && t !== ""
        ? o("WAWebBizAiSmartComposerUpiQrCard").renderUpiQrCardFile(
            t,
            o("WAWebConnModel").Conn.pushname,
          )
        : null;
    }
    function u(t, n, r) {
      var a = o("WAWebChatCollection").ChatCollection.get(t);
      return a == null
        ? !1
        : (c(),
          o("WAWebCmd").Cmd.attachMediaDrawer({
            attachments: [{ file: n, qrUrl: e }],
            chat: a,
            fileOrigin: o("WAWebWamEnumMediaPickerOriginType")
              .MEDIA_PICKER_ORIGIN_TYPE.BIZ_AI_CHECKOUT_SUGGESTION,
            initCaption: r === "" ? null : { text: r },
            onCancel: function () {
              var e = o(
                "WAWebBizAiSmartComposerPendingPaymentStore",
              ).getPendingPaymentSuggestion(t);
              e != null &&
                o(
                  "WAWebBizAiSmartComposerPendingPaymentStore",
                ).discardPendingPaymentSuggestion(t, e);
            },
          }),
          !0);
    }
    function c() {
      new (o("WAWebPaymentsUserActionWamEvent").PaymentsUserActionWamEvent)({
        actionTarget: o("WAWebWamEnumPaymentActionTargets")
          .PAYMENT_ACTION_TARGETS.SHARE_UPI_QR_CODE,
        paymentActionType: o("WAWebWamEnumPaymentActionTypes")
          .PAYMENT_ACTION_TYPES.CLICK,
        paymentsCountryCode: "IN",
        referral: "biz_ai_checkout_suggestion",
        screen: "chat",
      }).commit();
    }
    ((l.prepareUpiQrCard = s), (l.openUpiQrSendScreen = u));
  },
  98,
);
