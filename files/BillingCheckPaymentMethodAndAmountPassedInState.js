__d(
  "BillingCheckPaymentMethodAndAmountPassedInState",
  [
    "BillingCheckPaymentMethodAndAmountPassedInStateQuery.graphql",
    "BillingCurrencyAmount",
    "BillingWizardDecisionState",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0
          ? e
          : (e = n(
              "BillingCheckPaymentMethodAndAmountPassedInStateQuery.graphql",
            )),
      u = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
            r[o] = arguments[o];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.name =
              "check_payment_method_and_amount_passed_in_state_decision"),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.onDecide = async function (t, n) {
            var e,
              r,
              a,
              i = n.relay.fetchQuery,
              l = o("BillingCurrencyAmount").getFromPaymentAmountInput(
                t.paymentAmount,
              ),
              u = t.isSecureBilling,
              c = t.paymentAccountID,
              d = t.paymentMethodID;
            if (d == null || l == null || l.isZero())
              return { event: "onNoOrInvalidCredential", newProps: t };
            var m = await i({
                query: s,
                queryName: s.params.name,
                variables: { paymentAccountID: c },
              }),
              p =
                (e = m.pay_payment_account) == null
                  ? void 0
                  : e.billable_account;
            if ((p == null ? void 0 : p.viewer_can_manage_billing) === !1) {
              var _;
              return {
                event: "onNoBillingWrite",
                newProps: babelHelpers.extends({}, t, {
                  businessID: (_ = p.owning_business) == null ? void 0 : _.id,
                  paymentIntent: "PAY_NOW",
                }),
              };
            }
            var f =
                (r =
                  (a = m.pay_payment_account) == null
                    ? void 0
                    : a.billing_payment_methods) != null
                  ? r
                  : [],
              g = f.some(function (e) {
                var t, n;
                return (
                  ((t = e.credential) == null ? void 0 : t.credential_id) ===
                    d || ((n = e.credential) == null ? void 0 : n.id) === d
                );
              });
            return g
              ? {
                  event: "onValidCredentialPassedIn",
                  newProps: babelHelpers.extends({}, t, { isSecureBilling: u }),
                }
              : {
                  event: "onNoOrInvalidCredential",
                  newProps: babelHelpers.extends({}, t, {
                    paymentMethodID: void 0,
                  }),
                };
          }),
          t
        );
      })(o("BillingWizardDecisionState").DecisionState);
    l.default = u;
  },
  98,
);
