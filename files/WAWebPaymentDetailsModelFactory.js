__d(
  "WAWebPaymentDetailsModelFactory",
  [
    "WAWebBizOrderDetailsParams",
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
        i = e.isPaymentFromMe,
        l = e.payload,
        u = o("WAWebOrderDetails").paramsJsonToOrderInfo(
          o("WAWebBrazilPaymentState").getPaymentRequestButtonName(l),
          o("WAWebBrazilPaymentState").getPaymentRequestParamsJson(l),
        ),
        c =
          u == null ||
          (t = u.paymentSettings) == null ||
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
        d = o("WAWebPaymentDetailsModels").getPaymentDetailsPov(i),
        m = o("WAWebBrazilPaymentState").getBrazilPaymentState(l),
        p = o("WAWebBrazilPaymentState").getPaymentDetailsFlow(l),
        _ = s(u);
      return {
        pov: d,
        flow: p,
        state: m,
        status: o("WAWebPaymentDetailsStatusPolicy").getShownPaymentStatus(
          d,
          p,
          o("WAWebBrazilPaymentState").getPaymentDetailsStatus(m, p),
        ),
        recipientName:
          (n = c == null ? void 0 : c.merchant_name) != null ? n : "",
        pixKey: (r = c == null ? void 0 : c.key) != null ? r : "",
        pixKeyType:
          (a = o("WAWebUserPrefsTypes").PixKeyType.cast(
            c == null ? void 0 : c.key_type,
          )) != null
            ? a
            : null,
        note: o("WAWebBrazilPaymentState").getPaymentNote(l),
        amount:
          _ != null
            ? o("WAWebCurrencyUtils").formatAmount1000({
                amount: _.amount1000,
                currency: _.currency,
              })
            : null,
        requestedAmount: _,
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
