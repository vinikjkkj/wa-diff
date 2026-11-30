__d(
  "CombinedCampaignPromotedObjectTypeResolver.graphql",
  [
    "relay-runtime/experimental",
    "CombinedCampaign____relay_model_instance.graphql",
    "CombinedCampaign-client_ads_promoted_object_type_ui-resolver",
    "relay-runtime/experimental",
    "CombinedCampaign____relay_model_instance.graphql",
    "CombinedCampaign-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaign____relay_model_instance.graphql",
    "CombinedCampaign-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaign____relay_model_instance.graphql",
    "CombinedCampaign-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaignPromotedObject____relay_model_instance.graphql",
    "CombinedCampaignPromotedObject-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaignPromotedObject____relay_model_instance.graphql",
    "CombinedCampaignPromotedObject-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaignPromotedObject____relay_model_instance.graphql",
    "CombinedCampaignPromotedObject-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaignPromotedObject____relay_model_instance.graphql",
    "CombinedCampaignPromotedObject-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaignPromotedObject____relay_model_instance.graphql",
    "CombinedCampaignPromotedObject-resolvers",
    "relay-runtime/experimental",
    "ClientOmnichannelObject____relay_model_instance.graphql",
    "ClientOmnichannelObject-resolvers",
    "relay-runtime/experimental",
    "ClientOmnichannelObject____relay_model_instance.graphql",
    "ClientOmnichannelObject-resolvers",
    "relay-runtime/experimental",
    "ClientOfflinePromotedObject____relay_model_instance.graphql",
    "ClientOfflinePromotedObject-resolvers",
    "relay-runtime/experimental",
    "ClientOmnichannelObject____relay_model_instance.graphql",
    "ClientOmnichannelObject-resolvers",
    "relay-runtime/experimental",
    "ClientOnsitePromotedObject____relay_model_instance.graphql",
    "ClientOnsitePromotedObject-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaignPromotedObject____relay_model_instance.graphql",
    "CombinedCampaignPromotedObject-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaignPromotedObject____relay_model_instance.graphql",
    "CombinedCampaignPromotedObject-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaignPromotedObject____relay_model_instance.graphql",
    "CombinedCampaignPromotedObject-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaignPromotedObject____relay_model_instance.graphql",
    "CombinedCampaignPromotedObject-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaign____relay_model_instance.graphql",
    "CombinedCampaign-resolvers",
    "relay-runtime/experimental",
    "CombinedTargeting____relay_model_instance.graphql",
    "CombinedTargeting-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaignGroup__id.graphql",
    "CombinedCampaignGroup-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaign____relay_model_instance.graphql",
    "CombinedCampaign-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaignGroup____relay_model_instance.graphql",
    "CombinedCampaignGroup-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaignGroup____relay_model_instance.graphql",
    "CombinedCampaignGroup-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaignGroupCollaborativeAdsPartnerInfo____relay_model_instance.graphql",
    "CombinedCampaignGroupCollaborativeAdsPartnerInfo-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaignGroupCollaborativeAdsPartnerInfo____relay_model_instance.graphql",
    "CombinedCampaignGroupCollaborativeAdsPartnerInfo-resolvers",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          args: null,
          kind: "FragmentSpread",
          name: "CombinedCampaign____relay_model_instance",
        },
        t = {
          args: null,
          kind: "FragmentSpread",
          name: "CombinedCampaignPromotedObject____relay_model_instance",
        },
        r = {
          args: null,
          kind: "FragmentSpread",
          name: "ClientOmnichannelObject____relay_model_instance",
        },
        o = {
          args: null,
          kind: "FragmentSpread",
          name: "CombinedCampaignGroup____relay_model_instance",
        },
        a = {
          args: null,
          kind: "FragmentSpread",
          name: "CombinedCampaignGroupCollaborativeAdsPartnerInfo____relay_model_instance",
        };
      return {
        argumentDefinitions: [],
        kind: "Fragment",
        metadata: { hasClientEdges: !0 },
        name: "CombinedCampaignPromotedObjectTypeResolver",
        selections: [
          {
            alias: null,
            args: null,
            fragment: e,
            kind: "RelayLiveResolver",
            name: "client_ads_promoted_object_type_ui",
            resolverModule: n(
              "relay-runtime/experimental",
            ).resolverDataInjector(
              n("CombinedCampaign____relay_model_instance.graphql"),
              n("CombinedCampaign-client_ads_promoted_object_type_ui-resolver")
                .client_ads_promoted_object_type_ui,
              "__relay_model_instance",
              !0,
            ),
            path: "client_ads_promoted_object_type_ui",
          },
          {
            alias: null,
            args: null,
            fragment: e,
            kind: "RelayResolver",
            name: "destination_type",
            resolverModule: n(
              "relay-runtime/experimental",
            ).resolverDataInjector(
              n("CombinedCampaign____relay_model_instance.graphql"),
              n("CombinedCampaign-resolvers").destination_type,
              "__relay_model_instance",
              !0,
            ),
            path: "destination_type",
          },
          {
            alias: null,
            args: null,
            fragment: e,
            kind: "RelayResolver",
            name: "optimization_goal",
            resolverModule: n(
              "relay-runtime/experimental",
            ).resolverDataInjector(
              n("CombinedCampaign____relay_model_instance.graphql"),
              n("CombinedCampaign-resolvers").optimization_goal,
              "__relay_model_instance",
              !0,
            ),
            path: "optimization_goal",
          },
          {
            kind: "ClientEdgeToClientObject",
            concreteType: "CombinedCampaignPromotedObject",
            modelResolvers: null,
            serverObjectOperations: null,
            backingField: {
              alias: null,
              args: null,
              fragment: e,
              kind: "RelayResolver",
              name: "promoted_object",
              resolverModule: n(
                "relay-runtime/experimental",
              ).resolverDataInjector(
                n("CombinedCampaign____relay_model_instance.graphql"),
                n("CombinedCampaign-resolvers").promoted_object,
                "__relay_model_instance",
                !0,
              ),
              path: "promoted_object",
              normalizationInfo: {
                kind: "WeakModel",
                concreteType: "CombinedCampaignPromotedObject",
                plural: !1,
              },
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
                  alias: null,
                  args: null,
                  fragment: t,
                  kind: "RelayResolver",
                  name: "application_id",
                  resolverModule: n(
                    "relay-runtime/experimental",
                  ).resolverDataInjector(
                    n(
                      "CombinedCampaignPromotedObject____relay_model_instance.graphql",
                    ),
                    n("CombinedCampaignPromotedObject-resolvers")
                      .application_id,
                    "__relay_model_instance",
                    !0,
                  ),
                  path: "promoted_object.application_id",
                },
                {
                  alias: null,
                  args: null,
                  fragment: t,
                  kind: "RelayResolver",
                  name: "custom_conversion_id",
                  resolverModule: n(
                    "relay-runtime/experimental",
                  ).resolverDataInjector(
                    n(
                      "CombinedCampaignPromotedObject____relay_model_instance.graphql",
                    ),
                    n("CombinedCampaignPromotedObject-resolvers")
                      .custom_conversion_id,
                    "__relay_model_instance",
                    !0,
                  ),
                  path: "promoted_object.custom_conversion_id",
                },
                {
                  alias: null,
                  args: null,
                  fragment: t,
                  kind: "RelayResolver",
                  name: "object_store_url",
                  resolverModule: n(
                    "relay-runtime/experimental",
                  ).resolverDataInjector(
                    n(
                      "CombinedCampaignPromotedObject____relay_model_instance.graphql",
                    ),
                    n("CombinedCampaignPromotedObject-resolvers")
                      .object_store_url,
                    "__relay_model_instance",
                    !0,
                  ),
                  path: "promoted_object.object_store_url",
                },
                {
                  alias: null,
                  args: null,
                  fragment: t,
                  kind: "RelayResolver",
                  name: "offline_conversion_data_set_id",
                  resolverModule: n(
                    "relay-runtime/experimental",
                  ).resolverDataInjector(
                    n(
                      "CombinedCampaignPromotedObject____relay_model_instance.graphql",
                    ),
                    n("CombinedCampaignPromotedObject-resolvers")
                      .offline_conversion_data_set_id,
                    "__relay_model_instance",
                    !0,
                  ),
                  path: "promoted_object.offline_conversion_data_set_id",
                },
                {
                  kind: "ClientEdgeToClientObject",
                  concreteType: "ClientOmnichannelObject",
                  modelResolvers: null,
                  serverObjectOperations: null,
                  backingField: {
                    alias: null,
                    args: null,
                    fragment: t,
                    kind: "RelayResolver",
                    name: "omnichannel_object",
                    resolverModule: n(
                      "relay-runtime/experimental",
                    ).resolverDataInjector(
                      n(
                        "CombinedCampaignPromotedObject____relay_model_instance.graphql",
                      ),
                      n("CombinedCampaignPromotedObject-resolvers")
                        .omnichannel_object,
                      "__relay_model_instance",
                      !0,
                    ),
                    path: "promoted_object.omnichannel_object",
                    normalizationInfo: {
                      kind: "WeakModel",
                      concreteType: "ClientOmnichannelObject",
                      plural: !1,
                    },
                  },
                  linkedField: {
                    alias: null,
                    args: null,
                    concreteType: "ClientOmnichannelObject",
                    kind: "LinkedField",
                    name: "omnichannel_object",
                    plural: !1,
                    selections: [
                      {
                        alias: null,
                        args: null,
                        fragment: r,
                        kind: "RelayResolver",
                        name: "app",
                        resolverModule: n(
                          "relay-runtime/experimental",
                        ).resolverDataInjector(
                          n(
                            "ClientOmnichannelObject____relay_model_instance.graphql",
                          ),
                          n("ClientOmnichannelObject-resolvers").app,
                          "__relay_model_instance",
                          !0,
                        ),
                        path: "promoted_object.omnichannel_object.app",
                      },
                      {
                        kind: "ClientEdgeToClientObject",
                        concreteType: "ClientOfflinePromotedObject",
                        modelResolvers: null,
                        serverObjectOperations: null,
                        backingField: {
                          alias: null,
                          args: null,
                          fragment: r,
                          kind: "RelayResolver",
                          name: "offline",
                          resolverModule: n(
                            "relay-runtime/experimental",
                          ).resolverDataInjector(
                            n(
                              "ClientOmnichannelObject____relay_model_instance.graphql",
                            ),
                            n("ClientOmnichannelObject-resolvers").offline,
                            "__relay_model_instance",
                            !0,
                          ),
                          path: "promoted_object.omnichannel_object.offline",
                          normalizationInfo: {
                            kind: "WeakModel",
                            concreteType: "ClientOfflinePromotedObject",
                            plural: !0,
                          },
                        },
                        linkedField: {
                          alias: null,
                          args: null,
                          concreteType: "ClientOfflinePromotedObject",
                          kind: "LinkedField",
                          name: "offline",
                          plural: !0,
                          selections: [
                            {
                              alias: null,
                              args: null,
                              fragment: {
                                args: null,
                                kind: "FragmentSpread",
                                name: "ClientOfflinePromotedObject____relay_model_instance",
                              },
                              kind: "RelayResolver",
                              name: "offline_conversion_data_set_id",
                              resolverModule: n(
                                "relay-runtime/experimental",
                              ).resolverDataInjector(
                                n(
                                  "ClientOfflinePromotedObject____relay_model_instance.graphql",
                                ),
                                n("ClientOfflinePromotedObject-resolvers")
                                  .offline_conversion_data_set_id,
                                "__relay_model_instance",
                                !0,
                              ),
                              path: "promoted_object.omnichannel_object.offline.offline_conversion_data_set_id",
                            },
                          ],
                          storageKey: null,
                        },
                      },
                      {
                        kind: "ClientEdgeToClientObject",
                        concreteType: "ClientOnsitePromotedObject",
                        modelResolvers: null,
                        serverObjectOperations: null,
                        backingField: {
                          alias: null,
                          args: null,
                          fragment: r,
                          kind: "RelayResolver",
                          name: "onsite",
                          resolverModule: n(
                            "relay-runtime/experimental",
                          ).resolverDataInjector(
                            n(
                              "ClientOmnichannelObject____relay_model_instance.graphql",
                            ),
                            n("ClientOmnichannelObject-resolvers").onsite,
                            "__relay_model_instance",
                            !0,
                          ),
                          path: "promoted_object.omnichannel_object.onsite",
                          normalizationInfo: {
                            kind: "WeakModel",
                            concreteType: "ClientOnsitePromotedObject",
                            plural: !0,
                          },
                        },
                        linkedField: {
                          alias: null,
                          args: null,
                          concreteType: "ClientOnsitePromotedObject",
                          kind: "LinkedField",
                          name: "onsite",
                          plural: !0,
                          selections: [
                            {
                              alias: null,
                              args: null,
                              fragment: {
                                args: null,
                                kind: "FragmentSpread",
                                name: "ClientOnsitePromotedObject____relay_model_instance",
                              },
                              kind: "RelayResolver",
                              name: "onboarding_state",
                              resolverModule: n(
                                "relay-runtime/experimental",
                              ).resolverDataInjector(
                                n(
                                  "ClientOnsitePromotedObject____relay_model_instance.graphql",
                                ),
                                n("ClientOnsitePromotedObject-resolvers")
                                  .onboarding_state,
                                "__relay_model_instance",
                                !0,
                              ),
                              path: "promoted_object.omnichannel_object.onsite.onboarding_state",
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
                  alias: null,
                  args: null,
                  fragment: t,
                  kind: "RelayResolver",
                  name: "pixel_id",
                  resolverModule: n(
                    "relay-runtime/experimental",
                  ).resolverDataInjector(
                    n(
                      "CombinedCampaignPromotedObject____relay_model_instance.graphql",
                    ),
                    n("CombinedCampaignPromotedObject-resolvers").pixel_id,
                    "__relay_model_instance",
                    !0,
                  ),
                  path: "promoted_object.pixel_id",
                },
                {
                  alias: null,
                  args: null,
                  fragment: t,
                  kind: "RelayResolver",
                  name: "place_page_set_id",
                  resolverModule: n(
                    "relay-runtime/experimental",
                  ).resolverDataInjector(
                    n(
                      "CombinedCampaignPromotedObject____relay_model_instance.graphql",
                    ),
                    n("CombinedCampaignPromotedObject-resolvers")
                      .place_page_set_id,
                    "__relay_model_instance",
                    !0,
                  ),
                  path: "promoted_object.place_page_set_id",
                },
                {
                  alias: null,
                  args: null,
                  fragment: t,
                  kind: "RelayResolver",
                  name: "product_set_id",
                  resolverModule: n(
                    "relay-runtime/experimental",
                  ).resolverDataInjector(
                    n(
                      "CombinedCampaignPromotedObject____relay_model_instance.graphql",
                    ),
                    n("CombinedCampaignPromotedObject-resolvers")
                      .product_set_id,
                    "__relay_model_instance",
                    !0,
                  ),
                  path: "promoted_object.product_set_id",
                },
                {
                  alias: null,
                  args: null,
                  fragment: t,
                  kind: "RelayResolver",
                  name: "variation",
                  resolverModule: n(
                    "relay-runtime/experimental",
                  ).resolverDataInjector(
                    n(
                      "CombinedCampaignPromotedObject____relay_model_instance.graphql",
                    ),
                    n("CombinedCampaignPromotedObject-resolvers").variation,
                    "__relay_model_instance",
                    !0,
                  ),
                  path: "promoted_object.variation",
                },
              ],
              storageKey: null,
            },
          },
          {
            kind: "ClientEdgeToClientObject",
            concreteType: "CombinedTargeting",
            modelResolvers: null,
            serverObjectOperations: null,
            backingField: {
              alias: null,
              args: null,
              fragment: e,
              kind: "RelayResolver",
              name: "targeting",
              resolverModule: n(
                "relay-runtime/experimental",
              ).resolverDataInjector(
                n("CombinedCampaign____relay_model_instance.graphql"),
                n("CombinedCampaign-resolvers").targeting,
                "__relay_model_instance",
                !0,
              ),
              path: "targeting",
              normalizationInfo: {
                kind: "WeakModel",
                concreteType: "CombinedTargeting",
                plural: !1,
              },
            },
            linkedField: {
              alias: null,
              args: null,
              concreteType: "CombinedTargeting",
              kind: "LinkedField",
              name: "targeting",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  fragment: {
                    args: null,
                    kind: "FragmentSpread",
                    name: "CombinedTargeting____relay_model_instance",
                  },
                  kind: "RelayResolver",
                  name: "messenger_positions",
                  resolverModule: n(
                    "relay-runtime/experimental",
                  ).resolverDataInjector(
                    n("CombinedTargeting____relay_model_instance.graphql"),
                    n("CombinedTargeting-resolvers").messenger_positions,
                    "__relay_model_instance",
                    !0,
                  ),
                  path: "targeting.messenger_positions",
                },
              ],
              storageKey: null,
            },
          },
          {
            kind: "ClientEdgeToClientObject",
            concreteType: "CombinedCampaignGroup",
            modelResolvers: {
              CombinedCampaignGroup: {
                alias: null,
                args: null,
                fragment: {
                  args: null,
                  kind: "FragmentSpread",
                  name: "CombinedCampaignGroup__id",
                },
                kind: "RelayLiveResolver",
                name: "__relay_model_instance",
                resolverModule: n(
                  "relay-runtime/experimental",
                ).resolverDataInjector(
                  n("CombinedCampaignGroup__id.graphql"),
                  n("CombinedCampaignGroup-resolvers").CombinedCampaignGroup,
                  "id",
                  !0,
                ),
                path: "combined_campaign_group.__relay_model_instance",
              },
            },
            serverObjectOperations: null,
            backingField: {
              alias: null,
              args: null,
              fragment: e,
              kind: "RelayResolver",
              name: "combined_campaign_group",
              resolverModule: n(
                "relay-runtime/experimental",
              ).resolverDataInjector(
                n("CombinedCampaign____relay_model_instance.graphql"),
                n("CombinedCampaign-resolvers").combined_campaign_group,
                "__relay_model_instance",
                !0,
              ),
              path: "combined_campaign_group",
            },
            linkedField: {
              alias: null,
              args: null,
              concreteType: "CombinedCampaignGroup",
              kind: "LinkedField",
              name: "combined_campaign_group",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  fragment: o,
                  kind: "RelayResolver",
                  name: "objective",
                  resolverModule: n(
                    "relay-runtime/experimental",
                  ).resolverDataInjector(
                    n("CombinedCampaignGroup____relay_model_instance.graphql"),
                    n("CombinedCampaignGroup-resolvers").objective,
                    "__relay_model_instance",
                    !0,
                  ),
                  path: "combined_campaign_group.objective",
                },
                {
                  kind: "ClientEdgeToClientObject",
                  concreteType:
                    "CombinedCampaignGroupCollaborativeAdsPartnerInfo",
                  modelResolvers: null,
                  serverObjectOperations: null,
                  backingField: {
                    alias: null,
                    args: null,
                    fragment: o,
                    kind: "RelayResolver",
                    name: "collaborative_ads_partner_info",
                    resolverModule: n(
                      "relay-runtime/experimental",
                    ).resolverDataInjector(
                      n(
                        "CombinedCampaignGroup____relay_model_instance.graphql",
                      ),
                      n("CombinedCampaignGroup-resolvers")
                        .collaborative_ads_partner_info,
                      "__relay_model_instance",
                      !0,
                    ),
                    path: "combined_campaign_group.collaborative_ads_partner_info",
                    normalizationInfo: {
                      kind: "WeakModel",
                      concreteType:
                        "CombinedCampaignGroupCollaborativeAdsPartnerInfo",
                      plural: !1,
                    },
                  },
                  linkedField: {
                    alias: null,
                    args: null,
                    concreteType:
                      "CombinedCampaignGroupCollaborativeAdsPartnerInfo",
                    kind: "LinkedField",
                    name: "collaborative_ads_partner_info",
                    plural: !1,
                    selections: [
                      {
                        kind: "RequiredField",
                        field: {
                          alias: "merchant_partner_business_id",
                          args: null,
                          fragment: a,
                          kind: "RelayResolver",
                          name: "override_merchant_partner_business_id",
                          resolverModule: n(
                            "relay-runtime/experimental",
                          ).resolverDataInjector(
                            n(
                              "CombinedCampaignGroupCollaborativeAdsPartnerInfo____relay_model_instance.graphql",
                            ),
                            n(
                              "CombinedCampaignGroupCollaborativeAdsPartnerInfo-resolvers",
                            ).override_merchant_partner_business_id,
                            "__relay_model_instance",
                            !0,
                          ),
                          path: "combined_campaign_group.collaborative_ads_partner_info.merchant_partner_business_id",
                        },
                        action: "THROW",
                      },
                      {
                        alias: "producer_dedicated_ad_account_id",
                        args: null,
                        fragment: a,
                        kind: "RelayResolver",
                        name: "override_producer_dedicated_ad_account_id",
                        resolverModule: n(
                          "relay-runtime/experimental",
                        ).resolverDataInjector(
                          n(
                            "CombinedCampaignGroupCollaborativeAdsPartnerInfo____relay_model_instance.graphql",
                          ),
                          n(
                            "CombinedCampaignGroupCollaborativeAdsPartnerInfo-resolvers",
                          ).override_producer_dedicated_ad_account_id,
                          "__relay_model_instance",
                          !0,
                        ),
                        path: "combined_campaign_group.collaborative_ads_partner_info.producer_dedicated_ad_account_id",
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
        type: "CombinedCampaign",
        abstractKey: null,
      };
    })();
    a.exports = e;
  },
  null,
);
