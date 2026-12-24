__d(
  "BillingCheckPaymentMethodAndAmountPassedInStateQuery.graphql",
  [
    "BillingCheckPaymentMethodAndAmountPassedInStateQuery_facebookRelayOperation",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "paymentAccountID",
          },
        ],
        t = [
          {
            kind: "Variable",
            name: "legacy_account_id",
            variableName: "paymentAccountID",
          },
        ],
        r = {
          alias: null,
          args: [{ kind: "Literal", name: "intent", value: "PAY_NOW" }],
          kind: "ScalarField",
          name: "viewer_can_manage_billing",
          storageKey: 'viewer_can_manage_billing(intent:"PAY_NOW")',
        },
        o = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        a = {
          kind: "InlineFragment",
          selections: [
            {
              alias: null,
              args: null,
              concreteType: "AdBusiness",
              kind: "LinkedField",
              name: "owning_business",
              plural: !1,
              selections: [o],
              storageKey: null,
            },
          ],
          type: "AdAccount",
          abstractKey: null,
        },
        i = [
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "credential_id",
            storageKey: null,
          },
        ],
        l = {
          kind: "InlineFragment",
          selections: i,
          type: "ExternalCreditCard",
          abstractKey: null,
        },
        s = {
          kind: "InlineFragment",
          selections: i,
          type: "DirectDebit",
          abstractKey: null,
        },
        u = {
          kind: "InlineFragment",
          selections: i,
          type: "PaymentPaypalBillingAgreement",
          abstractKey: null,
        },
        c = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "__typename",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "BillingCheckPaymentMethodAndAmountPassedInStateQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: null,
              kind: "LinkedField",
              name: "pay_payment_account",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  concreteType: null,
                  kind: "LinkedField",
                  name: "billable_account",
                  plural: !1,
                  selections: [r, a],
                  storageKey: null,
                },
                {
                  alias: null,
                  args: null,
                  concreteType: "PaymentCredentialDetails",
                  kind: "LinkedField",
                  name: "billing_payment_methods",
                  plural: !0,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      concreteType: null,
                      kind: "LinkedField",
                      name: "credential",
                      plural: !1,
                      selections: [l, s, u, o],
                      storageKey: null,
                    },
                  ],
                  storageKey: null,
                },
              ],
              storageKey: null,
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "BillingCheckPaymentMethodAndAmountPassedInStateQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: null,
              kind: "LinkedField",
              name: "pay_payment_account",
              plural: !1,
              selections: [
                c,
                {
                  alias: null,
                  args: null,
                  concreteType: null,
                  kind: "LinkedField",
                  name: "billable_account",
                  plural: !1,
                  selections: [c, r, a, o],
                  storageKey: null,
                },
                {
                  alias: null,
                  args: null,
                  concreteType: "PaymentCredentialDetails",
                  kind: "LinkedField",
                  name: "billing_payment_methods",
                  plural: !0,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      concreteType: null,
                      kind: "LinkedField",
                      name: "credential",
                      plural: !1,
                      selections: [c, l, s, u, o],
                      storageKey: null,
                    },
                  ],
                  storageKey: null,
                },
                o,
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: n(
            "BillingCheckPaymentMethodAndAmountPassedInStateQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "BillingCheckPaymentMethodAndAmountPassedInStateQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
