__d(
  "AdsBulkEditShoppingExperienceOptInFieldContentContainer_Query.graphql",
  [
    "relay-runtime/experimental",
    "ClientAdAccount__id.graphql",
    "ClientAdAccount-resolvers",
    "Query-selected_ad_account-resolver",
    "relay-runtime/experimental",
    "CombinedAdgroup__id.graphql",
    "CombinedAdgroup-resolvers",
    "relay-runtime/experimental",
    "ClientAdAccount____relay_model_instance.graphql",
    "ClientAdAccount-resolvers",
    "relay-runtime/experimental",
    "CombinedAdgroup____relay_model_instance.graphql",
    "CombinedAdgroup-resolvers",
    "relay-runtime/experimental",
    "ClientAdCreative____relay_model_instance.graphql",
    "ClientAdCreative-resolvers",
    "relay-runtime/experimental",
    "ClientAdsCreativeSourcingSpecType____relay_model_instance.graphql",
    "ClientAdsCreativeSourcingSpecType-resolvers",
    "relay-runtime/experimental",
    "ClientAdCreative____relay_model_instance.graphql",
    "ClientAdCreative-resolvers",
    "relay-runtime/experimental",
    "ClientAdsCreativeDestinationSpecType____relay_model_instance.graphql",
    "ClientAdsCreativeDestinationSpecType-resolvers",
    "relay-runtime/experimental",
    "ClientAdsCreativeDestinationSpecType____relay_model_instance.graphql",
    "ClientAdsCreativeDestinationSpecType-resolvers",
    "relay-runtime/experimental",
    "ClientAdsCreativeNativeCommerceExperienceSpec____relay_model_instance.graphql",
    "ClientAdsCreativeNativeCommerceExperienceSpec-resolver",
    "relay-runtime/experimental",
    "ClientAdsCreativeDestinationProductBrowsingSpec____relay_model_instance.graphql",
    "ClientAdsCreativeDestinationProductBrowsingSpec-resolvers",
    "relay-runtime/experimental",
    "ClientAdsCreativeNativeCommerceExperienceSpec____relay_model_instance.graphql",
    "ClientAdsCreativeNativeCommerceExperienceSpec-resolver",
    "relay-runtime/experimental",
    "ClientAdsCreativeNativeCommerceShoppingExperienceSpec____relay_model_instance.graphql",
    "ClientAdsCreativeNativeCommerceShoppingExperienceSpec-resolvers",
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
        t = [
          { kind: "Variable", name: "ids", variableName: "adgroupRelayIDs" },
        ],
        r = {
          args: null,
          kind: "FragmentSpread",
          name: "ClientAdCreative____relay_model_instance",
        },
        o = {
          args: null,
          kind: "FragmentSpread",
          name: "ClientAdsCreativeDestinationSpecType____relay_model_instance",
        },
        a = {
          args: null,
          kind: "FragmentSpread",
          name: "ClientAdsCreativeNativeCommerceExperienceSpec____relay_model_instance",
        },
        i = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        l = [i],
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
        },
        c = {
          kind: "InlineFragment",
          selections: s,
          type: "ClientAdsCreativeDestinationSpecType",
          abstractKey: null,
        },
        d = {
          kind: "InlineFragment",
          selections: s,
          type: "ClientAdsCreativeNativeCommerceExperienceSpec",
          abstractKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: { hasClientEdges: !0, throwOnFieldError: !0 },
          name: "AdsBulkEditShoppingExperienceOptInFieldContentContainer_Query",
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
                      args: t,
                      fragment: {
                        args: null,
                        kind: "FragmentSpread",
                        name: "ClientAdAccount____relay_model_instance",
                      },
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
                      args: t,
                      concreteType: "CombinedAdgroup",
                      kind: "LinkedField",
                      name: "combined_adgroups",
                      plural: !0,
                      selections: [
                        {
                          kind: "ClientEdgeToClientObject",
                          concreteType: "ClientAdCreative",
                          modelResolvers: null,
                          serverObjectOperations: null,
                          backingField: {
                            alias: null,
                            args: null,
                            fragment: {
                              args: null,
                              kind: "FragmentSpread",
                              name: "CombinedAdgroup____relay_model_instance",
                            },
                            kind: "RelayResolver",
                            name: "creative",
                            resolverModule: n(
                              "relay-runtime/experimental",
                            ).resolverDataInjector(
                              n(
                                "CombinedAdgroup____relay_model_instance.graphql",
                              ),
                              n("CombinedAdgroup-resolvers").creative,
                              "__relay_model_instance",
                              !0,
                            ),
                            path: "selected_ad_account.combined_adgroups.creative",
                            normalizationInfo: {
                              kind: "WeakModel",
                              concreteType: "ClientAdCreative",
                              plural: !1,
                            },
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
                                concreteType:
                                  "ClientAdsCreativeSourcingSpecType",
                                modelResolvers: null,
                                serverObjectOperations: null,
                                backingField: {
                                  alias: null,
                                  args: null,
                                  fragment: r,
                                  kind: "RelayResolver",
                                  name: "creative_sourcing_spec",
                                  resolverModule: n(
                                    "relay-runtime/experimental",
                                  ).resolverDataInjector(
                                    n(
                                      "ClientAdCreative____relay_model_instance.graphql",
                                    ),
                                    n("ClientAdCreative-resolvers")
                                      .creative_sourcing_spec,
                                    "__relay_model_instance",
                                    !0,
                                  ),
                                  path: "selected_ad_account.combined_adgroups.creative.creative_sourcing_spec",
                                  normalizationInfo: {
                                    kind: "WeakModel",
                                    concreteType:
                                      "ClientAdsCreativeSourcingSpecType",
                                    plural: !1,
                                  },
                                },
                                linkedField: {
                                  alias: null,
                                  args: null,
                                  concreteType:
                                    "ClientAdsCreativeSourcingSpecType",
                                  kind: "LinkedField",
                                  name: "creative_sourcing_spec",
                                  plural: !1,
                                  selections: [
                                    {
                                      alias: null,
                                      args: null,
                                      fragment: {
                                        args: null,
                                        kind: "FragmentSpread",
                                        name: "ClientAdsCreativeSourcingSpecType____relay_model_instance",
                                      },
                                      kind: "RelayResolver",
                                      name: "featured_offering_spec",
                                      resolverModule: n(
                                        "relay-runtime/experimental",
                                      ).resolverDataInjector(
                                        n(
                                          "ClientAdsCreativeSourcingSpecType____relay_model_instance.graphql",
                                        ),
                                        n(
                                          "ClientAdsCreativeSourcingSpecType-resolvers",
                                        ).featured_offering_spec,
                                        "__relay_model_instance",
                                        !0,
                                      ),
                                      path: "selected_ad_account.combined_adgroups.creative.creative_sourcing_spec.featured_offering_spec",
                                    },
                                  ],
                                  storageKey: null,
                                },
                              },
                              {
                                kind: "ClientEdgeToClientObject",
                                concreteType:
                                  "ClientAdsCreativeDestinationSpecType",
                                modelResolvers: null,
                                serverObjectOperations: null,
                                backingField: {
                                  alias: null,
                                  args: null,
                                  fragment: r,
                                  kind: "RelayResolver",
                                  name: "destination_spec",
                                  resolverModule: n(
                                    "relay-runtime/experimental",
                                  ).resolverDataInjector(
                                    n(
                                      "ClientAdCreative____relay_model_instance.graphql",
                                    ),
                                    n("ClientAdCreative-resolvers")
                                      .destination_spec,
                                    "__relay_model_instance",
                                    !0,
                                  ),
                                  path: "selected_ad_account.combined_adgroups.creative.destination_spec",
                                  normalizationInfo: {
                                    kind: "WeakModel",
                                    concreteType:
                                      "ClientAdsCreativeDestinationSpecType",
                                    plural: !1,
                                  },
                                },
                                linkedField: {
                                  alias: null,
                                  args: null,
                                  concreteType:
                                    "ClientAdsCreativeDestinationSpecType",
                                  kind: "LinkedField",
                                  name: "destination_spec",
                                  plural: !1,
                                  selections: [
                                    {
                                      alias: null,
                                      args: null,
                                      fragment: o,
                                      kind: "RelayResolver",
                                      name: "destination_type",
                                      resolverModule: n(
                                        "relay-runtime/experimental",
                                      ).resolverDataInjector(
                                        n(
                                          "ClientAdsCreativeDestinationSpecType____relay_model_instance.graphql",
                                        ),
                                        n(
                                          "ClientAdsCreativeDestinationSpecType-resolvers",
                                        ).destination_type,
                                        "__relay_model_instance",
                                        !0,
                                      ),
                                      path: "selected_ad_account.combined_adgroups.creative.destination_spec.destination_type",
                                    },
                                    {
                                      kind: "ClientEdgeToClientObject",
                                      concreteType:
                                        "ClientAdsCreativeNativeCommerceExperienceSpec",
                                      modelResolvers: null,
                                      serverObjectOperations: null,
                                      backingField: {
                                        alias: null,
                                        args: null,
                                        fragment: o,
                                        kind: "RelayResolver",
                                        name: "native_commerce_experience",
                                        resolverModule: n(
                                          "relay-runtime/experimental",
                                        ).resolverDataInjector(
                                          n(
                                            "ClientAdsCreativeDestinationSpecType____relay_model_instance.graphql",
                                          ),
                                          n(
                                            "ClientAdsCreativeDestinationSpecType-resolvers",
                                          ).native_commerce_experience,
                                          "__relay_model_instance",
                                          !0,
                                        ),
                                        path: "selected_ad_account.combined_adgroups.creative.destination_spec.native_commerce_experience",
                                        normalizationInfo: {
                                          kind: "WeakModel",
                                          concreteType:
                                            "ClientAdsCreativeNativeCommerceExperienceSpec",
                                          plural: !1,
                                        },
                                      },
                                      linkedField: {
                                        alias: null,
                                        args: null,
                                        concreteType:
                                          "ClientAdsCreativeNativeCommerceExperienceSpec",
                                        kind: "LinkedField",
                                        name: "native_commerce_experience",
                                        plural: !1,
                                        selections: [
                                          {
                                            kind: "ClientEdgeToClientObject",
                                            concreteType:
                                              "ClientAdsCreativeDestinationProductBrowsingSpec",
                                            modelResolvers: null,
                                            serverObjectOperations: null,
                                            backingField: {
                                              alias: null,
                                              args: null,
                                              fragment: a,
                                              kind: "RelayResolver",
                                              name: "product_browsing",
                                              resolverModule: n(
                                                "relay-runtime/experimental",
                                              ).resolverDataInjector(
                                                n(
                                                  "ClientAdsCreativeNativeCommerceExperienceSpec____relay_model_instance.graphql",
                                                ),
                                                n(
                                                  "ClientAdsCreativeNativeCommerceExperienceSpec-resolver",
                                                ).product_browsing,
                                                "__relay_model_instance",
                                                !0,
                                              ),
                                              path: "selected_ad_account.combined_adgroups.creative.destination_spec.native_commerce_experience.product_browsing",
                                              normalizationInfo: {
                                                kind: "WeakModel",
                                                concreteType:
                                                  "ClientAdsCreativeDestinationProductBrowsingSpec",
                                                plural: !1,
                                              },
                                            },
                                            linkedField: {
                                              alias: null,
                                              args: null,
                                              concreteType:
                                                "ClientAdsCreativeDestinationProductBrowsingSpec",
                                              kind: "LinkedField",
                                              name: "product_browsing",
                                              plural: !1,
                                              selections: [
                                                {
                                                  alias: null,
                                                  args: null,
                                                  fragment: {
                                                    args: null,
                                                    kind: "FragmentSpread",
                                                    name: "ClientAdsCreativeDestinationProductBrowsingSpec____relay_model_instance",
                                                  },
                                                  kind: "RelayResolver",
                                                  name: "enroll_status",
                                                  resolverModule: n(
                                                    "relay-runtime/experimental",
                                                  ).resolverDataInjector(
                                                    n(
                                                      "ClientAdsCreativeDestinationProductBrowsingSpec____relay_model_instance.graphql",
                                                    ),
                                                    n(
                                                      "ClientAdsCreativeDestinationProductBrowsingSpec-resolvers",
                                                    ).enroll_status,
                                                    "__relay_model_instance",
                                                    !0,
                                                  ),
                                                  path: "selected_ad_account.combined_adgroups.creative.destination_spec.native_commerce_experience.product_browsing.enroll_status",
                                                },
                                              ],
                                              storageKey: null,
                                            },
                                          },
                                          {
                                            kind: "ClientEdgeToClientObject",
                                            concreteType:
                                              "ClientAdsCreativeNativeCommerceShoppingExperienceSpec",
                                            modelResolvers: null,
                                            serverObjectOperations: null,
                                            backingField: {
                                              alias: null,
                                              args: null,
                                              fragment: a,
                                              kind: "RelayResolver",
                                              name: "shopping_experience",
                                              resolverModule: n(
                                                "relay-runtime/experimental",
                                              ).resolverDataInjector(
                                                n(
                                                  "ClientAdsCreativeNativeCommerceExperienceSpec____relay_model_instance.graphql",
                                                ),
                                                n(
                                                  "ClientAdsCreativeNativeCommerceExperienceSpec-resolver",
                                                ).shopping_experience,
                                                "__relay_model_instance",
                                                !0,
                                              ),
                                              path: "selected_ad_account.combined_adgroups.creative.destination_spec.native_commerce_experience.shopping_experience",
                                              normalizationInfo: {
                                                kind: "WeakModel",
                                                concreteType:
                                                  "ClientAdsCreativeNativeCommerceShoppingExperienceSpec",
                                                plural: !1,
                                              },
                                            },
                                            linkedField: {
                                              alias: null,
                                              args: null,
                                              concreteType:
                                                "ClientAdsCreativeNativeCommerceShoppingExperienceSpec",
                                              kind: "LinkedField",
                                              name: "shopping_experience",
                                              plural: !1,
                                              selections: [
                                                {
                                                  alias: null,
                                                  args: null,
                                                  fragment: {
                                                    args: null,
                                                    kind: "FragmentSpread",
                                                    name: "ClientAdsCreativeNativeCommerceShoppingExperienceSpec____relay_model_instance",
                                                  },
                                                  kind: "RelayResolver",
                                                  name: "enroll_status",
                                                  resolverModule: n(
                                                    "relay-runtime/experimental",
                                                  ).resolverDataInjector(
                                                    n(
                                                      "ClientAdsCreativeNativeCommerceShoppingExperienceSpec____relay_model_instance.graphql",
                                                    ),
                                                    n(
                                                      "ClientAdsCreativeNativeCommerceShoppingExperienceSpec-resolvers",
                                                    ).enroll_status,
                                                    "__relay_model_instance",
                                                    !0,
                                                  ),
                                                  path: "selected_ad_account.combined_adgroups.creative.destination_spec.native_commerce_experience.shopping_experience.enroll_status",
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
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "AdsBulkEditShoppingExperienceOptInFieldContentContainer_Query",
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
                    kind: "ClientEdgeToClientObject",
                    backingField: {
                      name: "combined_adgroups",
                      args: t,
                      fragment: {
                        kind: "InlineFragment",
                        selections: [
                          {
                            name: "__relay_model_instance",
                            args: null,
                            fragment: {
                              kind: "InlineFragment",
                              selections: l,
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
                      concreteType: "CombinedAdgroup",
                      kind: "LinkedField",
                      name: "combined_adgroups",
                      plural: !0,
                      selections: [
                        {
                          kind: "ClientEdgeToClientObject",
                          backingField: {
                            name: "creative",
                            args: null,
                            fragment: {
                              kind: "InlineFragment",
                              selections: [
                                {
                                  name: "__relay_model_instance",
                                  args: null,
                                  fragment: {
                                    kind: "InlineFragment",
                                    selections: l,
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
                                  name: "creative_sourcing_spec",
                                  args: null,
                                  fragment: u,
                                  kind: "RelayResolver",
                                  storageKey: null,
                                  isOutputType: !0,
                                },
                                linkedField: {
                                  alias: null,
                                  args: null,
                                  concreteType:
                                    "ClientAdsCreativeSourcingSpecType",
                                  kind: "LinkedField",
                                  name: "creative_sourcing_spec",
                                  plural: !1,
                                  selections: [
                                    {
                                      name: "featured_offering_spec",
                                      args: null,
                                      fragment: {
                                        kind: "InlineFragment",
                                        selections: s,
                                        type: "ClientAdsCreativeSourcingSpecType",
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
                              {
                                kind: "ClientEdgeToClientObject",
                                backingField: {
                                  name: "destination_spec",
                                  args: null,
                                  fragment: u,
                                  kind: "RelayResolver",
                                  storageKey: null,
                                  isOutputType: !0,
                                },
                                linkedField: {
                                  alias: null,
                                  args: null,
                                  concreteType:
                                    "ClientAdsCreativeDestinationSpecType",
                                  kind: "LinkedField",
                                  name: "destination_spec",
                                  plural: !1,
                                  selections: [
                                    {
                                      name: "destination_type",
                                      args: null,
                                      fragment: c,
                                      kind: "RelayResolver",
                                      storageKey: null,
                                      isOutputType: !0,
                                    },
                                    {
                                      kind: "ClientEdgeToClientObject",
                                      backingField: {
                                        name: "native_commerce_experience",
                                        args: null,
                                        fragment: c,
                                        kind: "RelayResolver",
                                        storageKey: null,
                                        isOutputType: !0,
                                      },
                                      linkedField: {
                                        alias: null,
                                        args: null,
                                        concreteType:
                                          "ClientAdsCreativeNativeCommerceExperienceSpec",
                                        kind: "LinkedField",
                                        name: "native_commerce_experience",
                                        plural: !1,
                                        selections: [
                                          {
                                            kind: "ClientEdgeToClientObject",
                                            backingField: {
                                              name: "product_browsing",
                                              args: null,
                                              fragment: d,
                                              kind: "RelayResolver",
                                              storageKey: null,
                                              isOutputType: !0,
                                            },
                                            linkedField: {
                                              alias: null,
                                              args: null,
                                              concreteType:
                                                "ClientAdsCreativeDestinationProductBrowsingSpec",
                                              kind: "LinkedField",
                                              name: "product_browsing",
                                              plural: !1,
                                              selections: [
                                                {
                                                  name: "enroll_status",
                                                  args: null,
                                                  fragment: {
                                                    kind: "InlineFragment",
                                                    selections: s,
                                                    type: "ClientAdsCreativeDestinationProductBrowsingSpec",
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
                                          {
                                            kind: "ClientEdgeToClientObject",
                                            backingField: {
                                              name: "shopping_experience",
                                              args: null,
                                              fragment: d,
                                              kind: "RelayResolver",
                                              storageKey: null,
                                              isOutputType: !0,
                                            },
                                            linkedField: {
                                              alias: null,
                                              args: null,
                                              concreteType:
                                                "ClientAdsCreativeNativeCommerceShoppingExperienceSpec",
                                              kind: "LinkedField",
                                              name: "shopping_experience",
                                              plural: !1,
                                              selections: [
                                                {
                                                  name: "enroll_status",
                                                  args: null,
                                                  fragment: {
                                                    kind: "InlineFragment",
                                                    selections: s,
                                                    type: "ClientAdsCreativeNativeCommerceShoppingExperienceSpec",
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
                            ],
                            storageKey: null,
                          },
                        },
                        i,
                      ],
                      storageKey: null,
                    },
                  },
                  i,
                ],
                storageKey: null,
              },
            },
          ],
        },
        params: {
          cacheID: "e32c621bf1b98665a7e4e9e89b58626d",
          id: null,
          metadata: {},
          name: "AdsBulkEditShoppingExperienceOptInFieldContentContainer_Query",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
