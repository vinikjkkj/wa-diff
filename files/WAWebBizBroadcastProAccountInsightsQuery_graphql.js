__d(
  "WAWebBizBroadcastProAccountInsightsQuery.graphql",
  ["WAWebBizBroadcastProAccountInsightsQuery_facebookRelayOperation"],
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
        ];
      return {
        fragment: {
          argumentDefinitions: [e, t, r],
          kind: "Fragment",
          metadata: null,
          name: "WAWebBizBroadcastProAccountInsightsQuery",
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
                              name: "WAWebBizBroadcastProAccountPerformanceSection_insights",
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
          name: "WAWebBizBroadcastProAccountInsightsQuery",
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
                              args: null,
                              kind: "ScalarField",
                              name: "sent",
                              storageKey: null,
                            },
                            {
                              alias: null,
                              args: null,
                              kind: "ScalarField",
                              name: "delivered",
                              storageKey: null,
                            },
                            {
                              alias: null,
                              args: null,
                              kind: "ScalarField",
                              name: "read",
                              storageKey: null,
                            },
                            {
                              alias: null,
                              args: null,
                              kind: "ScalarField",
                              name: "read_rate",
                              storageKey: null,
                            },
                            {
                              alias: null,
                              args: null,
                              kind: "ScalarField",
                              name: "first_customer_reply",
                              storageKey: null,
                            },
                            {
                              alias: null,
                              args: null,
                              kind: "ScalarField",
                              name: "reply_rate",
                              storageKey: null,
                            },
                            {
                              alias: null,
                              args: null,
                              kind: "ScalarField",
                              name: "quick_reply_clicks",
                              storageKey: null,
                            },
                            {
                              alias: null,
                              args: null,
                              kind: "ScalarField",
                              name: "website_clicks",
                              storageKey: null,
                            },
                            {
                              alias: null,
                              args: null,
                              kind: "ScalarField",
                              name: "amount_spent",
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
                          storageKey: null,
                        },
                      ],
                      storageKey: null,
                    },
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "id",
                      storageKey: null,
                    },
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
            "WAWebBizBroadcastProAccountInsightsQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "WAWebBizBroadcastProAccountInsightsQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
