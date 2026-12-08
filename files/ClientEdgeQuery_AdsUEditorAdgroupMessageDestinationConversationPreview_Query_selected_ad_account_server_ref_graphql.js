__d(
  "ClientEdgeQuery_AdsUEditorAdgroupMessageDestinationConversationPreview_Query_selected_ad_account_server_ref.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "campaignRelayIDs",
          },
          { defaultValue: null, kind: "LocalArgument", name: "id" },
        ],
        t = [{ kind: "Variable", name: "id", variableName: "id" }],
        n = [
          { kind: "Variable", name: "ids", variableName: "campaignRelayIDs" },
        ],
        r = {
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
          name: "ClientEdgeQuery_AdsUEditorAdgroupMessageDestinationConversationPreview_Query_selected_ad_account_server_ref",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "AdAccountRef",
              kind: "LinkedField",
              name: "fetch__AdAccountRef",
              plural: !1,
              selections: [
                {
                  args: null,
                  kind: "FragmentSpread",
                  name: "RefetchableClientEdgeQuery_AdsUEditorAdgroupMessageDestinationConversationPreview_Query_selected_ad_account_server_ref",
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
          name: "ClientEdgeQuery_AdsUEditorAdgroupMessageDestinationConversationPreview_Query_selected_ad_account_server_ref",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "AdAccountRef",
              kind: "LinkedField",
              name: "fetch__AdAccountRef",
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
                      kind: "ClientEdgeToClientObject",
                      backingField: {
                        name: "combined_campaigns",
                        args: n,
                        fragment: {
                          kind: "InlineFragment",
                          selections: [
                            {
                              alias: null,
                              args: null,
                              kind: "ScalarField",
                              name: "__typename",
                              storageKey: null,
                            },
                          ],
                          type: "AdAccount",
                          abstractKey: null,
                        },
                        kind: "RelayResolver",
                        storageKey: null,
                        isOutputType: !1,
                      },
                      linkedField: {
                        alias: null,
                        args: n,
                        concreteType: "CombinedCampaign",
                        kind: "LinkedField",
                        name: "combined_campaigns",
                        plural: !0,
                        selections: [
                          {
                            kind: "ClientEdgeToClientObject",
                            backingField: {
                              name: "promoted_object",
                              args: null,
                              fragment: {
                                kind: "InlineFragment",
                                selections: [
                                  {
                                    name: "__relay_model_instance",
                                    args: null,
                                    fragment: {
                                      kind: "InlineFragment",
                                      selections: [r],
                                      type: "CombinedCampaign",
                                      abstractKey: null,
                                    },
                                    kind: "RelayResolver",
                                    storageKey: null,
                                    isOutputType: !1,
                                  },
                                ],
                                type: "CombinedCampaign",
                                abstractKey: null,
                              },
                              kind: "RelayResolver",
                              storageKey: null,
                              isOutputType: !0,
                            },
                            linkedField: {
                              alias: null,
                              args: null,
                              concreteType: "CombinedCampaignPromotedObject",
                              kind: "LinkedField",
                              name: "promoted_object",
                              plural: !1,
                              selections: [
                                {
                                  name: "page_whatsapp_number_id",
                                  args: null,
                                  fragment: {
                                    kind: "InlineFragment",
                                    selections: [
                                      {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "__relay_model_instance",
                                        storageKey: null,
                                      },
                                    ],
                                    type: "CombinedCampaignPromotedObject",
                                    abstractKey: null,
                                  },
                                  kind: "RelayResolver",
                                  storageKey: null,
                                  isOutputType: !0,
                                },
                              ],
                              storageKey: null,
                            },
                          },
                          r,
                        ],
                        storageKey: null,
                      },
                    },
                    r,
                  ],
                  storageKey: null,
                },
                r,
              ],
              storageKey: null,
            },
          ],
          clientAbstractTypes: {
            __isIAdAccount: ["AdAccount", "ClientAdAccount"],
          },
        },
        params: {
          id: "29997636196495075",
          metadata: {},
          name: "ClientEdgeQuery_AdsUEditorAdgroupMessageDestinationConversationPreview_Query_selected_ad_account_server_ref",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
