__d(
  "BillingSDCVerifyScreenQuery.graphql",
  ["BillingSDCVerifyScreenQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "paymentAccountID",
        },
        t = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "paymentMethodID",
        },
        r = [{ kind: "Variable", name: "id", variableName: "paymentMethodID" }],
        o = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "__typename",
          storageKey: null,
        },
        a = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "last_four_digits",
          storageKey: null,
        },
        i = {
          kind: "InlineFragment",
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "card_association_name",
              storageKey: null,
            },
            a,
          ],
          type: "ExternalCreditCard",
          abstractKey: null,
        },
        l = {
          kind: "InlineFragment",
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "bank_name",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "bank_account_type",
              storageKey: null,
            },
            a,
          ],
          type: "DirectDebit",
          abstractKey: null,
        },
        s = {
          kind: "InlineFragment",
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "email",
              storageKey: null,
            },
          ],
          type: "PaymentPaypalBillingAgreement",
          abstractKey: null,
        },
        u = {
          kind: "InlineFragment",
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "legal_entity_name",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "partition_from",
              storageKey: null,
            },
          ],
          type: "IEntEC",
          abstractKey: "__isIEntEC",
        },
        c = {
          kind: "InlineFragment",
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "stored_balance_type",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              concreteType: "CurrencyAmount",
              kind: "LinkedField",
              name: "balance_amount",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "currency_name",
                  storageKey: null,
                },
              ],
              storageKey: null,
            },
          ],
          type: "StoredBalance",
          abstractKey: null,
        },
        d = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "display_name",
          storageKey: null,
        },
        m = {
          kind: "InlineFragment",
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "credential_type",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "user_display_name",
              storageKey: null,
            },
            d,
          ],
          type: "LPMCredential",
          abstractKey: null,
        },
        p = {
          kind: "InlineFragment",
          selections: [d],
          type: "AltPayCredential",
          abstractKey: null,
        },
        _ = [
          {
            kind: "Variable",
            name: "payment_legacy_account_id",
            variableName: "paymentAccountID",
          },
        ],
        f = [
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "amount_with_offset",
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "currency",
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: [e, t],
          kind: "Fragment",
          metadata: null,
          name: "BillingSDCVerifyScreenQuery",
          selections: [
            {
              alias: null,
              args: r,
              concreteType: null,
              kind: "LinkedField",
              name: "node",
              plural: !1,
              selections: [
                {
                  kind: "InlineDataFragmentSpread",
                  name: "BillingPaymentMethodDisplayUtils_paymentCredential",
                  selections: [
                    {
                      kind: "InlineFragment",
                      selections: [o, i, l, s, u, c, m, p],
                      type: "PaymentCredential",
                      abstractKey: "__isPaymentCredential",
                    },
                  ],
                  args: null,
                  argumentDefinitions: [],
                },
                {
                  kind: "InlineFragment",
                  selections: [
                    {
                      alias: null,
                      args: _,
                      concreteType: "CurrencyAmount",
                      kind: "LinkedField",
                      name: "sdc_auth_amount_localized",
                      plural: !1,
                      selections: [
                        {
                          kind: "InlineDataFragmentSpread",
                          name: "BillingCurrencyAmount_amount",
                          selections: f,
                          args: null,
                          argumentDefinitions: [],
                        },
                      ],
                      storageKey: null,
                    },
                  ],
                  type: "ExternalCreditCard",
                  abstractKey: null,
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
          argumentDefinitions: [t, e],
          kind: "Operation",
          name: "BillingSDCVerifyScreenQuery",
          selections: [
            {
              alias: null,
              args: r,
              concreteType: null,
              kind: "LinkedField",
              name: "node",
              plural: !1,
              selections: [
                o,
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "id",
                  storageKey: null,
                },
                {
                  kind: "InlineFragment",
                  selections: [i, l, s, u, c, m, p],
                  type: "PaymentCredential",
                  abstractKey: "__isPaymentCredential",
                },
                {
                  kind: "InlineFragment",
                  selections: [
                    {
                      alias: null,
                      args: _,
                      concreteType: "CurrencyAmount",
                      kind: "LinkedField",
                      name: "sdc_auth_amount_localized",
                      plural: !1,
                      selections: f,
                      storageKey: null,
                    },
                  ],
                  type: "ExternalCreditCard",
                  abstractKey: null,
                },
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: n("BillingSDCVerifyScreenQuery_facebookRelayOperation"),
          metadata: {},
          name: "BillingSDCVerifyScreenQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
