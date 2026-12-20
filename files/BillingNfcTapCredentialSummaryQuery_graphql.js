__d(
  "BillingNfcTapCredentialSummaryQuery.graphql",
  ["BillingNfcTapCredentialSummaryQuery_facebookRelayOperation"],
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
          name: "last_four_digits",
          storageKey: null,
        },
        a = {
          kind: "InlineFragment",
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "card_association_name",
              storageKey: null,
            },
            o,
          ],
          type: "ExternalCreditCard",
          abstractKey: null,
        },
        i = {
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
        l = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "display_name",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "BillingNfcTapCredentialSummaryQuery",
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
                  kind: "InlineFragment",
                  selections: [
                    {
                      fragment: {
                        kind: "InlineFragment",
                        selections: [
                          {
                            kind: "InlineDataFragmentSpread",
                            name: "BillingPaymentMethodDisplayUtils_paymentCredential",
                            selections: [
                              r,
                              a,
                              {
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
                                  o,
                                ],
                                type: "DirectDebit",
                                abstractKey: null,
                              },
                              {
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
                              i,
                              {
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
                              {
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
                                  l,
                                ],
                                type: "LPMCredential",
                                abstractKey: null,
                              },
                              {
                                kind: "InlineFragment",
                                selections: [l],
                                type: "AltPayCredential",
                                abstractKey: null,
                              },
                            ],
                            args: null,
                            argumentDefinitions: [],
                          },
                        ],
                        type: "PaymentCredential",
                        abstractKey: "__isPaymentCredential",
                      },
                      kind: "AliasedInlineFragmentSpread",
                      name: "creditCardDisplay",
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
          name: "BillingNfcTapCredentialSummaryQuery",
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
                  selections: [
                    {
                      kind: "InlineFragment",
                      selections: [a, i],
                      type: "PaymentCredential",
                      abstractKey: "__isPaymentCredential",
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
          id: n("BillingNfcTapCredentialSummaryQuery_facebookRelayOperation"),
          metadata: {},
          name: "BillingNfcTapCredentialSummaryQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
