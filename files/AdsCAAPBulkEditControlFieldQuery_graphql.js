__d(
  "AdsCAAPBulkEditControlFieldQuery.graphql",
  [
    "relay-runtime/experimental",
    "ClientAdAccount__id.graphql",
    "ClientAdAccount-resolvers",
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
        ],
        t = [
          { kind: "Variable", name: "ids", variableName: "campaignRelayIDs" },
        ],
        r = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        o = [r];
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: { hasClientEdges: !0 },
          name: "AdsCAAPBulkEditControlFieldQuery",
          selections: [
            {
              kind: "RequiredField",
              field: {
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
                    path: "client_ad_account.__relay_model_instance",
                  },
                },
                serverObjectOperations: null,
                backingField: {
                  alias: "client_ad_account",
                  args: null,
                  fragment: null,
                  kind: "RelayLiveResolver",
                  name: "selected_ad_account",
                  resolverModule: n("Query-selected_ad_account-resolver")
                    .selected_ad_account,
                  path: "client_ad_account",
                },
                linkedField: {
                  alias: "client_ad_account",
                  args: null,
                  concreteType: "ClientAdAccount",
                  kind: "LinkedField",
                  name: "selected_ad_account",
                  plural: !1,
                  selections: [
                    {
                      args: null,
                      kind: "FragmentSpread",
                      name: "AdsCAAPBulkEditControlField_account",
                    },
                  ],
                  storageKey: null,
                },
              },
              action: "THROW",
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "AdsCAAPBulkEditControlFieldQuery",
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
                alias: "client_ad_account",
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
                              args: t,
                              fragment: {
                                kind: "InlineFragment",
                                selections: [
                                  {
                                    name: "__relay_model_instance",
                                    args: null,
                                    fragment: {
                                      kind: "InlineFragment",
                                      selections: o,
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
                              args: t,
                              concreteType: "CombinedCampaign",
                              kind: "LinkedField",
                              name: "combined_campaigns",
                              plural: !0,
                              selections: [
                                {
                                  name: "regional_regulated_categories",
                                  args: null,
                                  fragment: {
                                    kind: "InlineFragment",
                                    selections: [
                                      {
                                        name: "__relay_model_instance",
                                        args: null,
                                        fragment: {
                                          kind: "InlineFragment",
                                          selections: o,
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
                                r,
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
                  r,
                ],
                storageKey: null,
              },
            },
          ],
          clientAbstractTypes: {
            __isIAdAccount: ["AdAccount", "ClientAdAccount"],
          },
        },
        params: {
          cacheID: "cda69b5b10155c68ab8eefeb534a6831",
          id: null,
          metadata: {},
          name: "AdsCAAPBulkEditControlFieldQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
