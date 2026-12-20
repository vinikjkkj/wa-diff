__d(
  "BillingSDCAuthState",
  [
    "BillingPaymentMethodDisplay",
    "BillingRiskVerificationConstants",
    "BillingSDCAuthScreen.react",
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
            (t.name = "sdc_auth_state_display"),
            (t.primaryUsability = "USABLE"),
            (t.mapPropsToQuery = function (e) {
              var t = e.paymentAccountID;
              return { paymentAccountID: t };
            }),
            (t.query = o("BillingSDCAuthScreen.react").query),
            (t.fetchPolicy = "network-only"),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.onDisplay = function (t, n) {
            var e = function (t, r) {
                return n("onNext", { isSinglePMFlow: r, paymentMethodID: t });
              },
              a = function (t, a, i) {
                return n("onCompletedVerification", {
                  status: {
                    body: t
                      ? r("BillingRiskVerificationConstants").successBodyOnePM
                      : r("BillingRiskVerificationConstants")
                          .successBodyMultiplePM,
                    headline: r(
                      "BillingRiskVerificationConstants",
                    ).successHeadline(
                      o("BillingPaymentMethodDisplay").getCreditCardDisplay(
                        a,
                        i,
                      ),
                    ),
                    overridePrimaryButton: {
                      action: function () {
                        return n("onClose");
                      },
                    },
                    title: r("BillingRiskVerificationConstants").header,
                    type: "SUCCESS",
                  },
                });
              },
              i = function (t) {
                return n("onError", { errorStatus: t });
              };
            return s.jsx(o("BillingSDCAuthScreen.react").BillingSDCAuthScreen, {
              handleCompleteVerification: a,
              handleSubmit: e,
              isSinglePMFlow: t.isSinglePMFlow,
              onError: i,
              paymentAccountID: t.paymentAccountID,
              paymentMethodID: t.paymentMethodID,
              preloadedQuery: t.preloadedQuery,
              verificationIntent: t.verificationIntent,
              wrapperProps: t.wrapperProps,
            });
          }),
          t
        );
      })(o("BillingWizardDisplayState").DisplayState);
    l.default = u;
  },
  98,
);
