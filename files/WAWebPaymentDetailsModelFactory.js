__d(
  "WAWebPaymentDetailsModelFactory",
  [
    "WAWebBizOrderDetailsParams",
    "WAWebBrazilGroupPaymentRequest",
    "WAWebBrazilPaymentState",
    "WAWebBrazilPaymentStateKeys",
    "WAWebCurrencyUtils",
    "WAWebOrderDetails",
    "WAWebPaymentDetailsModels",
    "WAWebPaymentDetailsStatusPolicy",
    "WAWebUserPrefsTypes",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n,
        r,
        a,
        i,
        l = e.isPaymentFromMe,
        u = e.msgKey,
        c = e.payload,
        d = o("WAWebOrderDetails").paramsJsonToOrderInfo(
          o("WAWebBrazilPaymentState").getPaymentRequestButtonName(c),
          o("WAWebBrazilPaymentState").getPaymentRequestParamsJson(c),
        ),
        m =
          d == null ||
          (t = d.paymentSettings) == null ||
          (t = t.find(function (e) {
            return (
              e.type ===
              o("WAWebBizOrderDetailsParams").PaymentSettingType.PIX_STATIC_CODE
            );
          })) == null
            ? void 0
            : t[
                o("WAWebBizOrderDetailsParams").PaymentSettingType
                  .PIX_STATIC_CODE
              ],
        p = o("WAWebPaymentDetailsModels").getPaymentDetailsPov(l),
        _ = o("WAWebBrazilPaymentState").getBrazilPaymentState(c),
        f =
          (n =
            u != null
              ? o("WAWebBrazilGroupPaymentRequest").getGroupPaymentDetailsFlow(
                  u,
                  c,
                )
              : null) != null
            ? n
            : o("WAWebBrazilPaymentState").getPaymentDetailsFlow(c),
        g = s(d),
        h = g != null ? g : _.paidAmount;
      return {
        pov: p,
        flow: f,
        state: _,
        status: o("WAWebPaymentDetailsStatusPolicy").getShownPaymentStatus(
          p,
          f,
          o("WAWebBrazilPaymentState").getPaymentDetailsStatus(_, f),
        ),
        recipientName:
          (r = m == null ? void 0 : m.merchant_name) != null ? r : "",
        pixKey: (a = m == null ? void 0 : m.key) != null ? a : "",
        pixKeyType:
          (i = o("WAWebUserPrefsTypes").PixKeyType.cast(
            m == null ? void 0 : m.key_type,
          )) != null
            ? i
            : null,
        note: o("WAWebBrazilPaymentState").getPaymentNote(c),
        amount:
          h != null && o("WAWebCurrencyUtils").isSupportedCurrency(h.currency)
            ? o("WAWebCurrencyUtils").formatAmount1000({
                amount: h.amount1000,
                currency: h.currency,
              })
            : null,
        requestedAmount: g,
      };
    }
    function s(e) {
      return e == null ||
        e.buttonName !==
          o("WAWebBrazilPaymentStateKeys").PIX_CODE_REQUEST_BUTTON_NAME ||
        !o("WAWebCurrencyUtils").isSupportedCurrency(e.currency) ||
        !Number.isFinite(e.totalAmount) ||
        e.totalAmount <= 0
        ? null
        : { amount1000: Math.round(e.totalAmount * 1e3), currency: e.currency };
    }
    l.getPaymentDetailsModel = e;
  },
  98,
);
