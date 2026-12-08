__d(
  "AdsUEditorAdgroupMessageDestinationConversationPreview_Query.graphql",
  [
    "relay-runtime/experimental",
    "ClientAdAccount__id.graphql",
    "ClientAdAccount-resolvers",
    "Query-selected_ad_account-resolver",
    "ClientEdgeQuery_AdsUEditorAdgroupMessageDestinationConversationPreview_Query_selected_ad_account_server_ref.graphql",
    "Query-selected_ad_account-resolver",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "campaignRelayIDs",
          },
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "gk_relay_e2e_ad_account_codemod_2026_week_49",
          },
        ],
        t = [
          {
            args: null,
            kind: "FragmentSpread",
            name: "useAdsUEditorMessagesUnifiedCreationSelectedPageWhatsAppNumberID_Fragment",
          },
        ],
        r = [
          { kind: "Variable", name: "ids", variableName: "campaignRelayIDs" },
        ],
        o = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        a = [o];
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: { hasClientEdges: !0, throwOnFieldError: !0 },
          name: "AdsUEditorAdgroupMessageDestinationConversationPreview_Query",
          selections: [
            {
              condition: "gk_relay_e2e_ad_account_codemod_2026_week_49",
              kind: "Condition",
              passingValue: !1,
              selections: [
                {
                  kind: "ClientEdgeToClientObject",
                  concreteType: "ClientAdAccount",
                  modelResolvers: {
                    ClientAdAccount: {
                      alias: null,
                      args: null,
                      fragment: {
                        args: null,
                        kind: "FragmentSpread",
                        name: "ClientAdAccount__id",
                      },
                      kind: "RelayLiveResolver",
                      name: "__relay_model_instance",
                      resolverModule: n(
                        "relay-runtime/experimental",
                      ).resolverDataInjector(
                        n("ClientAdAccount__id.graphql"),
                        n("ClientAdAccount-resolvers").ClientAdAccount,
                        "id",
                        !1,
                      ),
                      path: "selected_ad_account.__relay_model_instance",
                    },
                  },
                  serverObjectOperations: null,
                  backingField: {
                    alias: null,
                    args: null,
                    fragment: null,
                    kind: "RelayLiveResolver",
                    name: "selected_ad_account",
                    resolverModule: n("Query-selected_ad_account-resolver")
                      .selected_ad_account,
                    path: "selected_ad_account",
                  },
                  linkedField: {
                    alias: null,
                    args: null,
                    concreteType: "ClientAdAccount",
                    kind: "LinkedField",
                    name: "selected_ad_account",
                    plural: !1,
                    selections: t,
                    storageKey: null,
                  },
                },
              ],
            },
            {
              condition: "gk_relay_e2e_ad_account_codemod_2026_week_49",
              kind: "Condition",
              passingValue: !0,
              selections: [
                {
                  kind: "ClientEdgeToServerObject",
                  operation: n(
                    "ClientEdgeQuery_AdsUEditorAdgroupMessageDestinationConversationPreview_Query_selected_ad_account_server_ref.graphql",
                  ),
                  backingField: {
                    alias: null,
                    args: null,
                    fragment: null,
                    kind: "RelayLiveResolver",
                    name: "selected_ad_account_server_ref",
                    resolverModule: n("Query-selected_ad_account-resolver")
                      .selected_ad_account_server_ref,
                    path: "selected_ad_account_server_ref",
                  },
                  linkedField: {
                    alias: null,
                    args: null,
                    concreteType: "AdAccountRef",
                    kind: "LinkedField",
                    name: "selected_ad_account_server_ref",
                    plural: !1,
                    selections: [
                      {
                        alias: null,
                        args: null,
                        concreteType: "AdAccount",
                        kind: "LinkedField",
                        name: "ad_account",
                        plural: !1,
                        selections: t,
                        storageKey: null,
                      },
                    ],
                    storageKey: null,
                  },
                },
              ],
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "AdsUEditorAdgroupMessageDestinationConversationPreview_Query",
          selections: [
            {
              condition: "gk_relay_e2e_ad_account_codemod_2026_week_49",
              kind: "Condition",
              passingValue: !1,
              selections: [
                {
                  kind: "ClientEdgeToClientObject",
                  backingField: {
                    name: "selected_ad_account",
                    args: null,
                    fragment: null,
                    kind: "RelayResolver",
                    storageKey: null,
                    isOutputType: !1,
                  },
                  linkedField: {
                    alias: null,
                    args: null,
                    concreteType: "ClientAdAccount",
                    kind: "LinkedField",
                    name: "selected_ad_account",
                    plural: !1,
                    selections: [
                      {
                        kind: "InlineFragment",
                        selections: [
                          {
                            kind: "InlineFragment",
                            selections: [
                              {
                                kind: "ClientEdgeToClientObject",
                                backingField: {
                                  name: "combined_campaigns",
                                  args: r,
                                  fragment: {
                                    kind: "InlineFragment",
                                    selections: [
                                      {
                                        name: "__relay_model_instance",
                                        args: null,
                                        fragment: {
                                          kind: "InlineFragment",
                                          selections: a,
                                          type: "ClientAdAccount",
                                          abstractKey: null,
                                        },
                                        kind: "RelayResolver",
                                        storageKey: null,
                                        isOutputType: !1,
                                      },
                                    ],
                                    type: "ClientAdAccount",
                                    abstractKey: null,
                                  },
                                  kind: "RelayResolver",
                                  storageKey: null,
                                  isOutputType: !1,
                                },
                                linkedField: {
                                  alias: null,
                                  args: r,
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
                                                selections: a,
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
                                        concreteType:
                                          "CombinedCampaignPromotedObject",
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
                                    o,
                                  ],
                                  storageKey: null,
                                },
                              },
                            ],
                            type: "ClientAdAccount",
                            abstractKey: null,
                          },
                        ],
                        type: "IAdAccount",
                        abstractKey: "__isIAdAccount",
                      },
                      o,
                    ],
                    storageKey: null,
                  },
                },
              ],
            },
            {
              condition: "gk_relay_e2e_ad_account_codemod_2026_week_49",
              kind: "Condition",
              passingValue: !0,
              selections: [
                {
                  name: "selected_ad_account_server_ref",
                  args: null,
                  fragment: null,
                  kind: "RelayResolver",
                  storageKey: null,
                  isOutputType: !1,
                },
              ],
            },
          ],
          clientAbstractTypes: {
            __isIAdAccount: ["AdAccount", "ClientAdAccount"],
          },
        },
        params: {
          cacheID: "2a87802851b0160a0e7372e331caf926",
          id: null,
          metadata: {},
          name: "AdsUEditorAdgroupMessageDestinationConversationPreview_Query",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
