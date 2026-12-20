__d(
  "BillingProactiveCvcoAuthScreenQuery.graphql",
  ["BillingProactiveCvcoAuthScreenQuery_facebookRelayOperation"],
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
        r = [
          {
            kind: "Literal",
            name: "allowlist",
            value: [
              "UNVERIFIED_OR_PENDING_AUTH",
              "PENDING_VERIFICATION",
              "UNVERIFIABLE",
            ],
          },
        ],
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
          name: "credential_id",
          storageKey: null,
        },
        i = [
          {
            kind: "Variable",
            name: "payment_legacy_account_id",
            variableName: "paymentAccountID",
          },
          { kind: "Literal", name: "show_default_amount", value: !0 },
        ],
        l = [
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
        ],
        s = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "proactive_cvco_eligible_verification_type",
          storageKey: null,
        },
        u = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "BillingProactiveCvcoAuthScreenQuery",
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
                  args: r,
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
                      selections: [
                        o,
                        {
                          kind: "InlineFragment",
                          selections: [
                            {
                              args: null,
                              kind: "FragmentSpread",
                              name: "BillingRiskCredentialRow_item",
                            },
                            a,
                            {
                              alias: null,
                              args: i,
                              concreteType: "CurrencyAmount",
                              kind: "LinkedField",
                              name: "sdc_auth_amount_localized",
                              plural: !1,
                              selections: [
                                {
                                  kind: "InlineDataFragmentSpread",
                                  name: "BillingCurrencyAmount_amount",
                                  selections: l,
                                  args: null,
                                  argumentDefinitions: [],
                                },
                              ],
                              storageKey: null,
                            },
                            s,
                          ],
                          type: "ExternalCreditCard",
                          abstractKey: null,
                        },
                      ],
                      storageKey: null,
                    },
                  ],
                  storageKey:
                    'billing_payment_methods(allowlist:["UNVERIFIED_OR_PENDING_AUTH","PENDING_VERIFICATION","UNVERIFIABLE"])',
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
          name: "BillingProactiveCvcoAuthScreenQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: null,
              kind: "LinkedField",
              name: "pay_payment_account",
              plural: !1,
              selections: [
                o,
                {
                  alias: null,
                  args: r,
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
                      selections: [
                        o,
                        u,
                        {
                          kind: "InlineFragment",
                          selections: [
                            a,
                            {
                              alias: null,
                              args: i,
                              concreteType: "CurrencyAmount",
                              kind: "LinkedField",
                              name: "sdc_auth_amount_localized",
                              plural: !1,
                              selections: l,
                              storageKey: null,
                            },
                            s,
                            {
                              kind: "InlineFragment",
                              selections: [
                                {
                                  kind: "InlineFragment",
                                  selections: [
                                    {
                                      alias: null,
                                      args: null,
                                      kind: "ScalarField",
                                      name: "last_four_digits",
                                      storageKey: null,
                                    },
                                    {
                                      alias: null,
                                      args: null,
                                      kind: "ScalarField",
                                      name: "card_association_name",
                                      storageKey: null,
                                    },
                                    {
                                      alias: null,
                                      args: null,
                                      kind: "ScalarField",
                                      name: "expiry_month",
                                      storageKey: null,
                                    },
                                    {
                                      alias: null,
                                      args: null,
                                      kind: "ScalarField",
                                      name: "expiry_year",
                                      storageKey: null,
                                    },
                                  ],
                                  type: "ExternalCreditCard",
                                  abstractKey: null,
                                },
                                {
                                  kind: "InlineFragment",
                                  selections: [
                                    {
                                      alias: null,
                                      args: [
                                        {
                                          kind: "Literal",
                                          name: "limit",
                                          value: 1,
                                        },
                                      ],
                                      concreteType: "Image",
                                      kind: "LinkedField",
                                      name: "billing_icons",
                                      plural: !0,
                                      selections: [
                                        {
                                          alias: null,
                                          args: null,
                                          kind: "ScalarField",
                                          name: "uri",
                                          storageKey: null,
                                        },
                                        {
                                          alias: null,
                                          args: null,
                                          kind: "ScalarField",
                                          name: "scale",
                                          storageKey: null,
                                        },
                                        {
                                          alias: null,
                                          args: null,
                                          kind: "ScalarField",
                                          name: "height",
                                          storageKey: null,
                                        },
                                        {
                                          alias: null,
                                          args: null,
                                          kind: "ScalarField",
                                          name: "width",
                                          storageKey: null,
                                        },
                                      ],
                                      storageKey: "billing_icons(limit:1)",
                                    },
                                  ],
                                  type: "BillingPaymentMethod",
                                  abstractKey: "__isBillingPaymentMethod",
                                },
                              ],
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
                  storageKey:
                    'billing_payment_methods(allowlist:["UNVERIFIED_OR_PENDING_AUTH","PENDING_VERIFICATION","UNVERIFIABLE"])',
                },
                u,
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: n("BillingProactiveCvcoAuthScreenQuery_facebookRelayOperation"),
          metadata: {},
          name: "BillingProactiveCvcoAuthScreenQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
