__d(
  "BillingFiTopUp3DSAmountState",
  [
    "BillingFiTopUp3DSAmountScreen.react",
    "BillingFiTopUp3DSFunnelLogger",
    "BillingWizardDisplayState",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.name = "fi_topup_3ds_state_display"),
            (t.mapPropsToQuery = function (e) {
              var t = e.paymentAccountID,
                n = e.paymentMethodID;
              return { paymentAccountID: t, paymentMethodID: n };
            }),
            (t.query = o("BillingFiTopUp3DSAmountScreen.react").query),
            (t.fetchPolicy = "network-only"),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.onDisplay = function (t, n) {
            return s.jsx(
              o("BillingFiTopUp3DSAmountScreen.react")
                .BillingFiTopUp3DSAmountScreen,
              {
                onNext: function (r, a) {
                  return (
                    o("BillingFiTopUp3DSFunnelLogger").logFiTopUp3DSFunnelStep(
                      "amount_submitted",
                      {
                        amount: r.getRawAmountForLoggingOnly().toString(),
                        currency: r.currency,
                        paymentAccountID: t.paymentAccountID,
                        paymentMethodID: t.paymentMethodID,
                      },
                    ),
                    n("onNext", {
                      isTopUp3DSVerification: !0,
                      paymentAmount: r,
                      paymentMethodType: "CREDIT_CARD",
                      threeDSClientInfo: a,
                    })
                  );
                },
                preloadedQuery: t.preloadedQuery,
                wrapperProps: t.wrapperProps,
              },
            );
          }),
          t
        );
      })(o("BillingWizardDisplayState").DisplayState);
    l.default = u;
  },
  98,
);
