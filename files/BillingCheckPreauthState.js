__d(
  "BillingCheckPreauthState",
  [
    "BillingCheckPreauthStateQuery.graphql",
    "BillingWizardDecisionStateWithoutMutation",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e !== void 0 ? e : (e = n("BillingCheckPreauthStateQuery.graphql")),
      u = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
            r[o] = arguments[o];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.name = "check_preauth_state_decision"),
            (t.query = s),
            (t.mapPropsToQuery = function (e) {
              var t = e.paymentAccountID;
              return { paymentAccountID: t };
            }),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.onDecide = async function (t, n) {
            var e,
              r = n.relay.fetchQuery,
              o = t.paymentAccountID,
              a = t.paymentMethodType,
              i = await r(
                {
                  query: s,
                  queryName: s.params.name,
                  variables: { paymentAccountID: o },
                },
                {},
                void 0,
                !0,
                n,
                this.name,
              ),
              l =
                i == null || (e = i.pay_payment_account) == null
                  ? void 0
                  : e.billable_account,
              u = l == null ? void 0 : l.risk_restriction;
            if (u === "PRE_AUTH")
              return { event: "needPermissionAsk", newProps: t };
            var c =
              (l == null ? void 0 : l.__typename) === "WhatsAppBusinessAccount";
            return c && a !== "EXTENDED_CREDIT"
              ? { event: "showWABADisclaimer", newProps: t }
              : { event: "notRestricted", newProps: t };
          }),
          t
        );
      })(
        o("BillingWizardDecisionStateWithoutMutation")
          .DecisionStateWithoutMutation,
      );
    l.default = u;
  },
  98,
);
