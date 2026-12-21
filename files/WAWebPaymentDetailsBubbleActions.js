__d(
  "WAWebPaymentDetailsBubbleActions",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBrazilGroupPaymentRequest",
    "WAWebBrazilPaymentState",
    "WAWebFrontendContactGetters",
    "WAWebFrontendMsgGetters",
    "WAWebLazyLoadedRetriable",
    "WAWebMsgCollection",
    "WAWebPaymentDetailsModels",
    "WAWebPaymentDetailsStatusPolicy",
    "WAWebPaymentDetailsStrings",
    "WAWebToast.react",
    "WAWebToastManager",
    "WDSIconIcAdd.react",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = u || (u = o("react")),
      d = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")("WAWebPaymentDetailsDialogs.react")
          .__setRef("WAWebPaymentDetailsBubbleActions")
          .load();
      }, "WAWebPaymentDetailsDialogs");
    function m(e, t) {
      var n,
        a = e.interactivePayload,
        i = e.msgKey,
        l = o("WAWebPaymentDetailsModels").getPaymentDetailsPov(i.fromMe),
        s = o("WAWebBrazilPaymentState").getBrazilPaymentState(a),
        u =
          (n = o("WAWebBrazilGroupPaymentRequest").getGroupPaymentDetailsFlow(
            i,
            a,
          )) != null
            ? n
            : o("WAWebBrazilPaymentState").getPaymentDetailsFlow(a),
        c = o("WAWebPaymentDetailsStatusPolicy").getShownPaymentStatus(
          l,
          u,
          o("WAWebBrazilPaymentState").getPaymentDetailsStatus(s, u),
        ),
        d = [];
      return (
        o("WAWebPaymentDetailsStatusPolicy").canMarkAsPaid(l, c) &&
          d.push({
            label: o("WAWebPaymentDetailsStrings").getMarkAsPaidLabel(),
            onClick: function () {
              p(
                i,
                function (e, t, n) {
                  var r = e.confirmMarkAsPaidFromBubble;
                  return r(t, n);
                },
                o("WAWebPaymentDetailsStrings").getMarkAsPaidFailedToast,
              );
            },
            testid: "payment-details-bubble-mark-as-paid",
          }),
        t != null &&
          o("WAWebPaymentDetailsStatusPolicy").showsCopyCta(l, c) &&
          d.push(t),
        o("WAWebPaymentDetailsStatusPolicy").canAttachReceiptFromBubble(
          l,
          u,
          c,
          s.receiptMsgId,
        ) &&
          o("WAWebBrazilPaymentState").hasBubbleAddReceipt(a) &&
          d.push({
            label: o("WAWebPaymentDetailsStrings").getAddReceiptLabel(),
            Icon: r("WDSIconIcAdd.react"),
            onClick: function () {
              p(
                i,
                function (e, t, n) {
                  var r = e.openAddReceiptDialogFromBubble;
                  return r(t, n);
                },
                o("WAWebPaymentDetailsStrings").getAddReceiptFailedToast,
              );
            },
            testid: "payment-details-bubble-add-receipt",
          }),
        d
      );
    }
    function p(t, n, a) {
      var i = o("WAWebMsgCollection").MsgCollection.get(t);
      if (i == null) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[br-payment-details] payment message left the collection before its dialog opened",
            ])),
        );
        return;
      }
      var l = o("WAWebFrontendContactGetters").getFormattedName(
        o("WAWebFrontendMsgGetters").getChat(i).contact,
      );
      d()
        .then(function (e) {
          return n(e, i, l);
        })
        .catch(function (e) {
          (o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[br-payment-details] could not open a payment details dialog",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("payment-details-dialogs-load-failed"),
            o("WAWebToastManager").ToastManager.open(
              c.jsx(o("WAWebToast.react").Toast, { msg: a() }),
            ));
        });
    }
    l.getPaymentDetailsBubbleActions = m;
  },
  98,
);
