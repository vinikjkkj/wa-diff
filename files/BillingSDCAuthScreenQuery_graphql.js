__d(
  "BillingSDCAuthScreenQuery.graphql",
  ["BillingSDCAuthScreenQuery_facebookRelayOperation"],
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
          name: "usability",
          storageKey: null,
        },
        a = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "__typename",
          storageKey: null,
        },
        i = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "credential_id",
          storageKey: null,
        },
        l = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "card_association_name",
          storageKey: null,
        },
        s = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "last_four_digits",
          storageKey: null,
        },
        u = [
          {
            kind: "Variable",
            name: "payment_legacy_account_id",
            variableName: "paymentAccountID",
          },
          { kind: "Literal", name: "show_default_amount", value: !0 },
        ],
        c = [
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
        d = {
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
          name: "BillingSDCAuthScreenQuery",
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
                    o,
                    {
                      alias: null,
                      args: null,
                      concreteType: null,
                      kind: "LinkedField",
                      name: "credential",
                      plural: !1,
                      selections: [
                        {
                          args: null,
                          kind: "FragmentSpread",
                          name: "BillingSDCAuthView_item",
                        },
                        a,
                        {
                          kind: "InlineFragment",
                          selections: [
                            i,
                            {
                              kind: "InlineDataFragmentSpread",
                              name: "BillingRiskUtils_SDCErrorInfo",
                              selections: [l, s],
                              args: null,
                              argumentDefinitions: [],
                            },
                            {
                              alias: null,
                              args: u,
                              concreteType: "CurrencyAmount",
                              kind: "LinkedField",
                              name: "sdc_auth_amount_localized",
                              plural: !1,
                              selections: [
                                {
                                  kind: "InlineDataFragmentSpread",
                                  name: "BillingCurrencyAmount_amount",
                                  selections: c,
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
          name: "BillingSDCAuthScreenQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: null,
              kind: "LinkedField",
              name: "pay_payment_account",
              plural: !1,
              selections: [
                a,
                {
                  alias: null,
                  args: r,
                  concreteType: "PaymentCredentialDetails",
                  kind: "LinkedField",
                  name: "billing_payment_methods",
                  plural: !0,
                  selections: [
                    o,
                    {
                      alias: null,
                      args: null,
                      concreteType: null,
                      kind: "LinkedField",
                      name: "credential",
                      plural: !1,
                      selections: [
                        {
                          kind: "TypeDiscriminator",
                          abstractKey: "__isPaymentCredential",
                        },
                        a,
                        d,
                        {
                          kind: "InlineFragment",
                          selections: [
                            i,
                            l,
                            s,
                            {
                              alias: null,
                              args: u,
                              concreteType: "CurrencyAmount",
                              kind: "LinkedField",
                              name: "sdc_auth_amount_localized",
                              plural: !1,
                              selections: c,
                              storageKey: null,
                            },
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
                d,
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: n("BillingSDCAuthScreenQuery_facebookRelayOperation"),
          metadata: {},
          name: "BillingSDCAuthScreenQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
