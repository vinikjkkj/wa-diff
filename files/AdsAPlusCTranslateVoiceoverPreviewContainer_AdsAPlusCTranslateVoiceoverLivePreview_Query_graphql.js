__d(
  "AdsAPlusCTranslateVoiceoverPreviewContainer_AdsAPlusCTranslateVoiceoverLivePreview_Query.graphql",
  [
    "relay-runtime/experimental",
    "ClientAdAccount__id.graphql",
    "ClientAdAccount-resolvers",
    "Query-selected_ad_account-resolver",
    "relay-runtime/experimental",
    "ClientAdAccount____relay_model_instance.graphql",
    "ClientAdAccount-resolvers",
    "relay-runtime/experimental",
    "CombinedAdgroup__id.graphql",
    "CombinedAdgroup-resolvers",
    "relay-runtime/experimental",
    "ClientAdAccount____relay_model_instance.graphql",
    "ClientAdAccount-resolvers",
    "relay-runtime/experimental",
    "CombinedAdgroup____relay_model_instance.graphql",
    "CombinedAdgroup-resolvers",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "adgroupRelayIDs",
          },
        ],
        t = {
          args: null,
          kind: "FragmentSpread",
          name: "ClientAdAccount____relay_model_instance",
        },
        r = [
          { kind: "Variable", name: "ids", variableName: "adgroupRelayIDs" },
        ],
        o = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        a = [o],
        i = {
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
        l = {
          kind: "InlineFragment",
          selections: [
            {
              name: "__relay_model_instance",
              args: null,
              fragment: {
                kind: "InlineFragment",
                selections: a,
                type: "CombinedAdgroup",
                abstractKey: null,
              },
              kind: "RelayResolver",
              storageKey: null,
              isOutputType: !1,
            },
          ],
          type: "CombinedAdgroup",
          abstractKey: null,
        },
        s = [
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "__relay_model_instance",
            storageKey: null,
          },
        ],
        u = {
          kind: "InlineFragment",
          selections: s,
          type: "ClientAdCreative",
          abstractKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: { hasClientEdges: !0, throwOnFieldError: !0 },
          name: "AdsAPlusCTranslateVoiceoverPreviewContainer_AdsAPlusCTranslateVoiceoverLivePreview_Query",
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
                selections: [
                  {
                    alias: null,
                    args: null,
                    fragment: t,
                    kind: "RelayResolver",
                    name: "account_id",
                    resolverModule: n(
                      "relay-runtime/experimental",
                    ).resolverDataInjector(
                      n("ClientAdAccount____relay_model_instance.graphql"),
                      n("ClientAdAccount-resolvers").account_id,
                      "__relay_model_instance",
                      !0,
                    ),
                    path: "selected_ad_account.account_id",
                  },
                  {
                    kind: "ClientEdgeToClientObject",
                    concreteType: "CombinedAdgroup",
                    modelResolvers: {
                      CombinedAdgroup: {
                        alias: null,
                        args: null,
                        fragment: {
                          args: null,
                          kind: "FragmentSpread",
                          name: "CombinedAdgroup__id",
                        },
                        kind: "RelayLiveResolver",
                        name: "__relay_model_instance",
                        resolverModule: n(
                          "relay-runtime/experimental",
                        ).resolverDataInjector(
                          n("CombinedAdgroup__id.graphql"),
                          n("CombinedAdgroup-resolvers").CombinedAdgroup,
                          "id",
                          !0,
                        ),
                        path: "selected_ad_account.combined_adgroups.__relay_model_instance",
                      },
                    },
                    serverObjectOperations: null,
                    backingField: {
                      alias: null,
                      args: r,
                      fragment: t,
                      kind: "RelayResolver",
                      name: "combined_adgroups",
                      resolverModule: n(
                        "relay-runtime/experimental",
                      ).resolverDataInjector(
                        n("ClientAdAccount____relay_model_instance.graphql"),
                        n("ClientAdAccount-resolvers").combined_adgroups,
                        "__relay_model_instance",
                        !0,
                      ),
                      path: "selected_ad_account.combined_adgroups",
                    },
                    linkedField: {
                      alias: null,
                      args: r,
                      concreteType: "CombinedAdgroup",
                      kind: "LinkedField",
                      name: "combined_adgroups",
                      plural: !0,
                      selections: [
                        {
                          alias: null,
                          args: null,
                          fragment: {
                            args: null,
                            kind: "FragmentSpread",
                            name: "CombinedAdgroup____relay_model_instance",
                          },
                          kind: "RelayResolver",
                          name: "account_id",
                          resolverModule: n(
                            "relay-runtime/experimental",
                          ).resolverDataInjector(
                            n(
                              "CombinedAdgroup____relay_model_instance.graphql",
                            ),
                            n("CombinedAdgroup-resolvers").account_id,
                            "__relay_model_instance",
                            !0,
                          ),
                          path: "selected_ad_account.combined_adgroups.account_id",
                        },
                        {
                          args: null,
                          kind: "FragmentSpread",
                          name: "useUEditorAdgroupVideoIdFragment",
                        },
                      ],
                      storageKey: null,
                    },
                  },
                ],
                storageKey: null,
              },
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "AdsAPlusCTranslateVoiceoverPreviewContainer_AdsAPlusCTranslateVoiceoverLivePreview_Query",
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
                    name: "account_id",
                    args: null,
                    fragment: i,
                    kind: "RelayResolver",
                    storageKey: null,
                    isOutputType: !0,
                  },
                  {
                    kind: "ClientEdgeToClientObject",
                    backingField: {
                      name: "combined_adgroups",
                      args: r,
                      fragment: i,
                      kind: "RelayResolver",
                      storageKey: null,
                      isOutputType: !1,
                    },
                    linkedField: {
                      alias: null,
                      args: r,
                      concreteType: "CombinedAdgroup",
                      kind: "LinkedField",
                      name: "combined_adgroups",
                      plural: !0,
                      selections: [
                        {
                          name: "account_id",
                          args: null,
                          fragment: l,
                          kind: "RelayResolver",
                          storageKey: null,
                          isOutputType: !0,
                        },
                        {
                          kind: "ClientEdgeToClientObject",
                          backingField: {
                            name: "creative",
                            args: null,
                            fragment: l,
                            kind: "RelayResolver",
                            storageKey: null,
                            isOutputType: !0,
                          },
                          linkedField: {
                            alias: null,
                            args: null,
                            concreteType: "ClientAdCreative",
                            kind: "LinkedField",
                            name: "creative",
                            plural: !1,
                            selections: [
                              {
                                kind: "ClientEdgeToClientObject",
                                backingField: {
                                  name: "object_story_spec",
                                  args: null,
                                  fragment: u,
                                  kind: "RelayResolver",
                                  storageKey: null,
                                  isOutputType: !0,
                                },
                                linkedField: {
                                  alias: null,
                                  args: null,
                                  concreteType: "ClientObjectStorySpec",
                                  kind: "LinkedField",
                                  name: "object_story_spec",
                                  plural: !1,
                                  selections: [
                                    {
                                      kind: "ClientEdgeToClientObject",
                                      backingField: {
                                        name: "video_data",
                                        args: null,
                                        fragment: {
                                          kind: "InlineFragment",
                                          selections: s,
                                          type: "ClientObjectStorySpec",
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
                                          "CombinedCreativeVideoData",
                                        kind: "LinkedField",
                                        name: "video_data",
                                        plural: !1,
                                        selections: [
                                          {
                                            name: "video_id",
                                            args: null,
                                            fragment: {
                                              kind: "InlineFragment",
                                              selections: s,
                                              type: "CombinedCreativeVideoData",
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
                                  ],
                                  storageKey: null,
                                },
                              },
                              {
                                kind: "ClientEdgeToClientObject",
                                backingField: {
                                  name: "asset_feed_spec",
                                  args: null,
                                  fragment: u,
                                  kind: "RelayResolver",
                                  storageKey: null,
                                  isOutputType: !0,
                                },
                                linkedField: {
                                  alias: null,
                                  args: null,
                                  concreteType: "ClientAssetFeedSpec",
                                  kind: "LinkedField",
                                  name: "asset_feed_spec",
                                  plural: !1,
                                  selections: [
                                    {
                                      kind: "ClientEdgeToClientObject",
                                      backingField: {
                                        name: "videos",
                                        args: null,
                                        fragment: {
                                          kind: "InlineFragment",
                                          selections: s,
                                          type: "ClientAssetFeedSpec",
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
                                          "ClientAssetFeedSpecVideo",
                                        kind: "LinkedField",
                                        name: "videos",
                                        plural: !0,
                                        selections: [
                                          {
                                            name: "video_id",
                                            args: null,
                                            fragment: {
                                              kind: "InlineFragment",
                                              selections: s,
                                              type: "ClientAssetFeedSpecVideo",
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
                                  ],
                                  storageKey: null,
                                },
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
                  o,
                ],
                storageKey: null,
              },
            },
          ],
        },
        params: {
          cacheID: "8a6c0134ad4a1c6c5da7d78e5004fc75",
          id: null,
          metadata: {},
          name: "AdsAPlusCTranslateVoiceoverPreviewContainer_AdsAPlusCTranslateVoiceoverLivePreview_Query",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
