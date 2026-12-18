__d(
  "WAWebBizBroadcastProCampaignIssuePaymentActionQuery.graphql",
  [
    "WAWebBizBroadcastProCampaignIssuePaymentActionQuery_facebookRelayOperation",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        t = [
          {
            kind: "Literal",
            name: "specific_entrypoint",
            value: "WHATSAPP_SMB",
          },
        ],
        r = [
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "label",
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "wizard_name",
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "wizard_props_json",
            storageKey: null,
          },
        ],
        o = [
          {
            alias: null,
            args: null,
            concreteType: "XFBBillableAccountPaymentSectionDetails",
            kind: "LinkedField",
            name: "payment_section_details",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                concreteType: "XFBBillableAccountBillingInfoAction",
                kind: "LinkedField",
                name: "inline_action",
                plural: !1,
                selections: r,
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                concreteType: "XFBBillableAccountBillingInfoAction",
                kind: "LinkedField",
                name: "primary_action",
                plural: !1,
                selections: r,
                storageKey: null,
              },
            ],
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            concreteType: "XFBBillableAccountRequiredAction",
            kind: "LinkedField",
            name: "required_action",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                concreteType: "XFBBillableAccountBillingInfoAction",
                kind: "LinkedField",
                name: "action",
                plural: !1,
                selections: r,
                storageKey: null,
              },
            ],
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: [],
          kind: "Fragment",
          metadata: null,
          name: "WAWebBizBroadcastProCampaignIssuePaymentActionQuery",
          selections: [
            {
              alias: null,
              args: null,
              concreteType: "XFBWhatsAppSMBBBPro",
              kind: "LinkedField",
              name: "xfb_whatsapp_bb_pro",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  concreteType: "AdAccount",
                  kind: "LinkedField",
                  name: "ad_account",
                  plural: !1,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      concreteType: null,
                      kind: "LinkedField",
                      name: "payment_account",
                      plural: !1,
                      selections: [e],
                      storageKey: null,
                    },
                    {
                      alias: null,
                      args: t,
                      concreteType: "XFBBillableAccountBillingInfo",
                      kind: "LinkedField",
                      name: "billing_info",
                      plural: !1,
                      selections: [
                        {
                          kind: "InlineDataFragmentSpread",
                          name: "WAWebBizBroadcastProBillingActions_billingInfo",
                          selections: o,
                          args: null,
                          argumentDefinitions: [],
                        },
                      ],
                      storageKey:
                        'billing_info(specific_entrypoint:"WHATSAPP_SMB")',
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
          argumentDefinitions: [],
          kind: "Operation",
          name: "WAWebBizBroadcastProCampaignIssuePaymentActionQuery",
          selections: [
            {
              alias: null,
              args: null,
              concreteType: "XFBWhatsAppSMBBBPro",
              kind: "LinkedField",
              name: "xfb_whatsapp_bb_pro",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  concreteType: "AdAccount",
                  kind: "LinkedField",
                  name: "ad_account",
                  plural: !1,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      concreteType: null,
                      kind: "LinkedField",
                      name: "payment_account",
                      plural: !1,
                      selections: [
                        {
                          alias: null,
                          args: null,
                          kind: "ScalarField",
                          name: "__typename",
                          storageKey: null,
                        },
                        e,
                      ],
                      storageKey: null,
                    },
                    {
                      alias: null,
                      args: t,
                      concreteType: "XFBBillableAccountBillingInfo",
                      kind: "LinkedField",
                      name: "billing_info",
                      plural: !1,
                      selections: o,
                      storageKey:
                        'billing_info(specific_entrypoint:"WHATSAPP_SMB")',
                    },
                    e,
                  ],
                  storageKey: null,
                },
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: n(
            "WAWebBizBroadcastProCampaignIssuePaymentActionQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "WAWebBizBroadcastProCampaignIssuePaymentActionQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
