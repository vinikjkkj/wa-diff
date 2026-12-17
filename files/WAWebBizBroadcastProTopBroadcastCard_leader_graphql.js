__d(
  "WAWebBizBroadcastProTopBroadcastCard_leader.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      argumentDefinitions: [],
      kind: "Fragment",
      metadata: null,
      name: "WAWebBizBroadcastProTopBroadcastCard_leader",
      selections: [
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
          concreteType: "XFBWhatsAppBusinessMMLiteCampaign",
          kind: "LinkedField",
          name: "campaign",
          plural: !1,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "id",
              storageKey: null,
            },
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
              concreteType: "WhatsAppBusinessMessagingBroadcastInsights",
              kind: "LinkedField",
              name: "broadcast_insights",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  concreteType: "XFBWhatsAppBusinessHSM",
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
                      concreteType: "XFBWhatsAppHSMComponentGet",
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
                          concreteType: "XFBWhatsAppHSMComponentExample",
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
      type: "XFBWhatsAppBusinessAccountMMCampaignsTopCampaign",
      abstractKey: null,
    };
    a.exports = e;
  },
  null,
);
