__d(
  "BillingSDCErrorStatusStateQuery.graphql",
  ["BillingSDCErrorStatusStateQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "paymentMethodID",
          },
        ],
        t = [{ kind: "Variable", name: "id", variableName: "paymentMethodID" }],
        r = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "__typename",
          storageKey: null,
        },
        o = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "card_association_name",
          storageKey: null,
        },
        a = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "last_four_digits",
          storageKey: null,
        },
        i = [o, a],
        l = {
          kind: "InlineFragment",
          selections: i,
          type: "ExternalCreditCard",
          abstractKey: null,
        },
        s = {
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
        u = {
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
        c = {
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
        d = {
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
        m = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "display_name",
          storageKey: null,
        },
        p = {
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
            m,
          ],
          type: "LPMCredential",
          abstractKey: null,
        },
        _ = {
          kind: "InlineFragment",
          selections: [m],
          type: "AltPayCredential",
          abstractKey: null,
        },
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
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "BillingSDCErrorStatusStateQuery",
          selections: [
            {
              alias: null,
              args: t,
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
                      selections: [r, l, s, u, c, d, p, _],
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
                      kind: "InlineDataFragmentSpread",
                      name: "BillingRiskUtils_SDCErrorInfo",
                      selections: i,
                      args: null,
                      argumentDefinitions: [],
                    },
                    {
                      alias: null,
                      args: null,
                      concreteType: "XFBDslBoostCredentialEligibilityInfo",
                      kind: "LinkedField",
                      name: "dsl_boost_eligibility",
                      plural: !1,
                      selections: [
                        {
                          alias: null,
                          args: null,
                          concreteType: "CurrencyAmount",
                          kind: "LinkedField",
                          name: "eligible_boost",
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
          argumentDefinitions: e,
          kind: "Operation",
          name: "BillingSDCErrorStatusStateQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: null,
              kind: "LinkedField",
              name: "node",
              plural: !1,
              selections: [
                r,
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "id",
                  storageKey: null,
                },
                {
                  kind: "InlineFragment",
                  selections: [l, s, u, c, d, p, _],
                  type: "PaymentCredential",
                  abstractKey: "__isPaymentCredential",
                },
                {
                  kind: "InlineFragment",
                  selections: [
                    o,
                    a,
                    {
                      alias: null,
                      args: null,
                      concreteType: "XFBDslBoostCredentialEligibilityInfo",
                      kind: "LinkedField",
                      name: "dsl_boost_eligibility",
                      plural: !1,
                      selections: [
                        {
                          alias: null,
                          args: null,
                          concreteType: "CurrencyAmount",
                          kind: "LinkedField",
                          name: "eligible_boost",
                          plural: !1,
                          selections: f,
                          storageKey: null,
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
        },
        params: {
          id: n("BillingSDCErrorStatusStateQuery_facebookRelayOperation"),
          metadata: {},
          name: "BillingSDCErrorStatusStateQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
