__d(
  "BillingTrySDCAuthStateQuery.graphql",
  ["BillingTrySDCAuthStateQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "paymentAccountID",
          },
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "paymentMethodID",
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
            kind: "Variable",
            name: "credential_id",
            variableName: "paymentMethodID",
          },
        ],
        o = {
          kind: "InlineFragment",
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "resolvable_type",
              storageKey: null,
            },
          ],
          type: "CVCOCredentialRequiredVerificationInfo",
          abstractKey: null,
        },
        a = {
          kind: "InlineFragment",
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "requires_top_up_3ds_for_credential_verification",
              storageKey: null,
            },
          ],
          type: "AdAccount",
          abstractKey: null,
        },
        i = [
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
        l = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "usability",
          storageKey: null,
        },
        s = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "__typename",
          storageKey: null,
        },
        u = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "credential_id",
          storageKey: null,
        },
        c = [
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "has_sent_sdc_auth",
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "eligible_type",
            storageKey: null,
          },
        ],
        d = {
          kind: "InlineFragment",
          selections: [
            u,
            {
              alias: null,
              args: null,
              concreteType: "XFBDslBoostCredentialEligibilityInfo",
              kind: "LinkedField",
              name: "dsl_boost_eligibility",
              plural: !1,
              selections: c,
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              concreteType: "XFBCampaignDslCredentialEligibilityInfo",
              kind: "LinkedField",
              name: "campaign_dsl_verification_eligibility_info",
              plural: !1,
              selections: c,
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "account_dsl_eligible_verification_type",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "proactive_cvco_eligible_verification_type",
              storageKey: null,
            },
          ],
          type: "ExternalCreditCard",
          abstractKey: null,
        },
        m = [u],
        p = {
          kind: "InlineFragment",
          selections: m,
          type: "DirectDebit",
          abstractKey: null,
        },
        _ = {
          kind: "InlineFragment",
          selections: m,
          type: "PaymentPaypalBillingAgreement",
          abstractKey: null,
        },
        f = {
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
          name: "BillingTrySDCAuthStateQuery",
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
                  selections: [
                    {
                      alias: null,
                      args: r,
                      concreteType: null,
                      kind: "LinkedField",
                      name: "specific_credential_required_risk_verification_info",
                      plural: !1,
                      selections: [o],
                      storageKey: null,
                    },
                    a,
                  ],
                  storageKey: null,
                },
                {
                  alias: null,
                  args: i,
                  concreteType: "PaymentCredentialDetails",
                  kind: "LinkedField",
                  name: "billing_payment_methods",
                  plural: !0,
                  selections: [
                    l,
                    {
                      alias: null,
                      args: null,
                      concreteType: null,
                      kind: "LinkedField",
                      name: "credential",
                      plural: !1,
                      selections: [s, d, p, _],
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
          name: "BillingTrySDCAuthStateQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: null,
              kind: "LinkedField",
              name: "pay_payment_account",
              plural: !1,
              selections: [
                s,
                {
                  alias: null,
                  args: null,
                  concreteType: null,
                  kind: "LinkedField",
                  name: "billable_account",
                  plural: !1,
                  selections: [
                    s,
                    {
                      alias: null,
                      args: r,
                      concreteType: null,
                      kind: "LinkedField",
                      name: "specific_credential_required_risk_verification_info",
                      plural: !1,
                      selections: [s, o],
                      storageKey: null,
                    },
                    a,
                    f,
                  ],
                  storageKey: null,
                },
                {
                  alias: null,
                  args: i,
                  concreteType: "PaymentCredentialDetails",
                  kind: "LinkedField",
                  name: "billing_payment_methods",
                  plural: !0,
                  selections: [
                    l,
                    {
                      alias: null,
                      args: null,
                      concreteType: null,
                      kind: "LinkedField",
                      name: "credential",
                      plural: !1,
                      selections: [s, d, p, _, f],
                      storageKey: null,
                    },
                  ],
                  storageKey:
                    'billing_payment_methods(allowlist:["UNVERIFIED_OR_PENDING_AUTH","PENDING_VERIFICATION","UNVERIFIABLE"])',
                },
                f,
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: n("BillingTrySDCAuthStateQuery_facebookRelayOperation"),
          metadata: {},
          name: "BillingTrySDCAuthStateQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
