__d(
  "WAWebBizBroadcastProTopBroadcastsQuery.graphql",
  ["WAWebBizBroadcastProTopBroadcastsQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = { defaultValue: null, kind: "LocalArgument", name: "end" },
        t = { defaultValue: null, kind: "LocalArgument", name: "start" },
        r = { defaultValue: null, kind: "LocalArgument", name: "windowDays" },
        o = [
          { kind: "Literal", name: "api_type", value: "MM_API_CAMPAIGNS" },
          { kind: "Variable", name: "end_timestamp", variableName: "end" },
          { kind: "Variable", name: "start_timestamp", variableName: "start" },
        ],
        a = [
          { kind: "Variable", name: "window_days", variableName: "windowDays" },
        ],
        i = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: [e, t, r],
          kind: "Fragment",
          metadata: null,
          name: "WAWebBizBroadcastProTopBroadcastsQuery",
          selections: [
            {
              alias: null,
              args: null,
              concreteType: "Viewer",
              kind: "LinkedField",
              name: "viewer",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  concreteType: "WhatsAppBusinessAccount",
                  kind: "LinkedField",
                  name: "backing_waba",
                  plural: !1,
                  selections: [
                    {
                      alias: null,
                      args: o,
                      concreteType:
                        "XFBWhatsAppBusinessAccountPerformanceMetrics",
                      kind: "LinkedField",
                      name: "account_insights",
                      plural: !1,
                      selections: [
                        {
                          alias: null,
                          args: a,
                          concreteType:
                            "XFBWhatsAppBusinessAccountPerformanceMMCampaignsMetrics",
                          kind: "LinkedField",
                          name: "mm_api_campaigns_insights",
                          plural: !1,
                          selections: [
                            {
                              args: null,
                              kind: "FragmentSpread",
                              name: "WAWebBizBroadcastProTopBroadcastCard_insights",
                            },
                          ],
                          storageKey: null,
                        },
                      ],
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
          argumentDefinitions: [t, e, r],
          kind: "Operation",
          name: "WAWebBizBroadcastProTopBroadcastsQuery",
          selections: [
            {
              alias: null,
              args: null,
              concreteType: "Viewer",
              kind: "LinkedField",
              name: "viewer",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  concreteType: "WhatsAppBusinessAccount",
                  kind: "LinkedField",
                  name: "backing_waba",
                  plural: !1,
                  selections: [
                    {
                      alias: null,
                      args: o,
                      concreteType:
                        "XFBWhatsAppBusinessAccountPerformanceMetrics",
                      kind: "LinkedField",
                      name: "account_insights",
                      plural: !1,
                      selections: [
                        {
                          alias: null,
                          args: a,
                          concreteType:
                            "XFBWhatsAppBusinessAccountPerformanceMMCampaignsMetrics",
                          kind: "LinkedField",
                          name: "mm_api_campaigns_insights",
                          plural: !1,
                          selections: [
                            {
                              alias: null,
                              args: [
                                {
                                  kind: "Literal",
                                  name: "top_by",
                                  value: [
                                    "REPLIES",
                                    "DELIVERED",
                                    "WEBSITE_CLICKS",
                                  ],
                                },
                              ],
                              concreteType:
                                "XFBWhatsAppBusinessAccountMMCampaignsTopCampaign",
                              kind: "LinkedField",
                              name: "top_campaigns",
                              plural: !0,
                              selections: [
                                {
                                  alias: null,
                                  args: null,
                                  kind: "ScalarField",
                                  name: "top_by",
                                  storageKey: null,
                                },
                                {
                                  alias: null,
                                  args: null,
                                  kind: "ScalarField",
                                  name: "count",
                                  storageKey: null,
                                },
                                {
                                  alias: null,
                                  args: null,
                                  kind: "ScalarField",
                                  name: "start_time",
                                  storageKey: null,
                                },
                                {
                                  alias: null,
                                  args: null,
                                  concreteType:
                                    "XFBWhatsAppBusinessMMLiteCampaign",
                                  kind: "LinkedField",
                                  name: "campaign",
                                  plural: !1,
                                  selections: [
                                    i,
                                    {
                                      alias: null,
                                      args: null,
                                      kind: "ScalarField",
                                      name: "campaign_name",
                                      storageKey: null,
                                    },
                                    {
                                      alias: null,
                                      args: null,
                                      concreteType:
                                        "WhatsAppBusinessMessagingBroadcastInsights",
                                      kind: "LinkedField",
                                      name: "broadcast_insights",
                                      plural: !1,
                                      selections: [
                                        {
                                          alias: null,
                                          args: null,
                                          concreteType:
                                            "XFBWhatsAppBusinessHSM",
                                          kind: "LinkedField",
                                          name: "template",
                                          plural: !1,
                                          selections: [
                                            {
                                              alias: null,
                                              args: null,
                                              kind: "ScalarField",
                                              name: "header_type",
                                              storageKey: null,
                                            },
                                            {
                                              alias: null,
                                              args: null,
                                              concreteType:
                                                "XFBWhatsAppHSMComponentGet",
                                              kind: "LinkedField",
                                              name: "hsm_components",
                                              plural: !0,
                                              selections: [
                                                {
                                                  alias: null,
                                                  args: null,
                                                  kind: "ScalarField",
                                                  name: "type",
                                                  storageKey: null,
                                                },
                                                {
                                                  alias: null,
                                                  args: null,
                                                  kind: "ScalarField",
                                                  name: "text",
                                                  storageKey: null,
                                                },
                                                {
                                                  alias: null,
                                                  args: null,
                                                  concreteType:
                                                    "XFBWhatsAppHSMComponentExample",
                                                  kind: "LinkedField",
                                                  name: "example",
                                                  plural: !1,
                                                  selections: [
                                                    {
                                                      alias: null,
                                                      args: null,
                                                      kind: "ScalarField",
                                                      name: "header_url",
                                                      storageKey: null,
                                                    },
                                                  ],
                                                  storageKey: null,
                                                },
                                              ],
                                              storageKey: null,
                                            },
                                            i,
                                          ],
                                          storageKey: null,
                                        },
                                      ],
                                      storageKey: null,
                                    },
                                  ],
                                  storageKey: null,
                                },
                              ],
                              storageKey:
                                'top_campaigns(top_by:["REPLIES","DELIVERED","WEBSITE_CLICKS"])',
                            },
                          ],
                          storageKey: null,
                        },
                      ],
                      storageKey: null,
                    },
                    i,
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
            "WAWebBizBroadcastProTopBroadcastsQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "WAWebBizBroadcastProTopBroadcastsQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
