__d(
  "WAWebBizBroadcastProDeliveryActionQuery.graphql",
  ["WAWebBizBroadcastProDeliveryActionQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "campaignId" },
          { defaultValue: null, kind: "LocalArgument", name: "readStatus" },
        ],
        t = [{ kind: "Variable", name: "id", variableName: "campaignId" }],
        r = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        o = [
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "bb_pro_can_stop",
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "bb_pro_display_status",
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            concreteType: "XFBBMCampaignDeliveryStatusInfo",
            kind: "LinkedField",
            name: "delivery_status_info",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "status",
                storageKey: null,
              },
            ],
            storageKey: null,
          },
        ],
        a = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "bb_pro_can_pause",
          storageKey: null,
        },
        i = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "bb_pro_can_resume",
          storageKey: null,
        },
        l = {
          alias: null,
          args: null,
          concreteType: "WhatsAppBusinessMessagingBroadcastInsights",
          kind: "LinkedField",
          name: "broadcast_insights",
          plural: !1,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "stop_time",
              storageKey: null,
            },
          ],
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "WAWebBizBroadcastProDeliveryActionQuery",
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
                    r,
                    {
                      condition: "readStatus",
                      kind: "Condition",
                      passingValue: !0,
                      selections: [
                        {
                          fragment: {
                            kind: "InlineFragment",
                            selections: [
                              {
                                kind: "InlineDataFragmentSpread",
                                name: "WAWebBizBroadcastProCampaignStatusRefreshQuery_campaign",
                                selections: o,
                                args: null,
                                argumentDefinitions: [],
                              },
                            ],
                            type: "XFBWhatsAppBusinessMMLiteCampaign",
                            abstractKey: null,
                          },
                          kind: "AliasedInlineFragmentSpread",
                          name: "WAWebBizBroadcastProCampaignStatusRefreshQuery_campaign",
                        },
                      ],
                    },
                    a,
                    i,
                    l,
                  ],
                  type: "XFBWhatsAppBusinessMMLiteCampaign",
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
          name: "WAWebBizBroadcastProDeliveryActionQuery",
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
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "__typename",
                  storageKey: null,
                },
                r,
                {
                  kind: "InlineFragment",
                  selections: [
                    a,
                    i,
                    l,
                    {
                      condition: "readStatus",
                      kind: "Condition",
                      passingValue: !0,
                      selections: o,
                    },
                  ],
                  type: "XFBWhatsAppBusinessMMLiteCampaign",
                  abstractKey: null,
                },
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: n(
            "WAWebBizBroadcastProDeliveryActionQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "WAWebBizBroadcastProDeliveryActionQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
