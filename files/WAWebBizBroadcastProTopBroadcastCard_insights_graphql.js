__d(
  "WAWebBizBroadcastProTopBroadcastCard_insights.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      argumentDefinitions: [],
      kind: "Fragment",
      metadata: null,
      name: "WAWebBizBroadcastProTopBroadcastCard_insights",
      selections: [
        {
          alias: null,
          args: [
            {
              kind: "Literal",
              name: "top_by",
              value: ["REPLIES", "DELIVERED", "WEBSITE_CLICKS"],
            },
          ],
          concreteType: "XFBWhatsAppBusinessAccountMMCampaignsTopCampaign",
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
              args: null,
              kind: "FragmentSpread",
              name: "WAWebBizBroadcastProTopBroadcastCard_leader",
            },
          ],
          storageKey:
            'top_campaigns(top_by:["REPLIES","DELIVERED","WEBSITE_CLICKS"])',
        },
      ],
      type: "XFBWhatsAppBusinessAccountPerformanceMMCampaignsMetrics",
      abstractKey: null,
    };
    a.exports = e;
  },
  null,
);
