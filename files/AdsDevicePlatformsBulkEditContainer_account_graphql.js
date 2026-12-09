__d(
  "AdsDevicePlatformsBulkEditContainer_account.graphql",
  [
    "relay-runtime/experimental",
    "CombinedCampaign__id.graphql",
    "CombinedCampaign-resolvers",
    "relay-runtime/experimental",
    "CombinedCampaign____relay_model_instance.graphql",
    "CombinedCampaign-resolvers",
    "AdAccount-resolver",
    "relay-runtime/experimental",
    "ClientAdAccount____relay_model_instance.graphql",
    "ClientAdAccount-resolvers",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          CombinedCampaign: {
            alias: null,
            args: null,
            fragment: {
              args: null,
              kind: "FragmentSpread",
              name: "CombinedCampaign__id",
            },
            kind: "RelayLiveResolver",
            name: "__relay_model_instance",
            resolverModule: n(
              "relay-runtime/experimental",
            ).resolverDataInjector(
              n("CombinedCampaign__id.graphql"),
              n("CombinedCampaign-resolvers").CombinedCampaign,
              "id",
              !0,
            ),
            path: "combined_campaigns.__relay_model_instance",
          },
        },
        t = [
          { kind: "Variable", name: "ids", variableName: "campaignRelayIDs" },
        ],
        r = {
          alias: null,
          args: t,
          concreteType: "CombinedCampaign",
          kind: "LinkedField",
          name: "combined_campaigns",
          plural: !0,
          selections: [
            {
              alias: null,
              args: null,
              fragment: {
                args: null,
                kind: "FragmentSpread",
                name: "CombinedCampaign____relay_model_instance",
              },
              kind: "RelayResolver",
              name: "ad_object_id",
              resolverModule: n(
                "relay-runtime/experimental",
              ).resolverDataInjector(
                n("CombinedCampaign____relay_model_instance.graphql"),
                n("CombinedCampaign-resolvers").ad_object_id,
                "__relay_model_instance",
                !0,
              ),
              path: "combined_campaigns.ad_object_id",
            },
          ],
          storageKey: null,
        };
      return {
        argumentDefinitions: [
          { kind: "RootArgument", name: "campaignRelayIDs" },
        ],
        kind: "Fragment",
        metadata: { hasClientEdges: !0 },
        name: "AdsDevicePlatformsBulkEditContainer_account",
        selections: [
          {
            kind: "InlineFragment",
            selections: [
              {
                kind: "ClientEdgeToClientObject",
                concreteType: "CombinedCampaign",
                modelResolvers: e,
                serverObjectOperations: null,
                backingField: {
                  alias: null,
                  args: t,
                  fragment: {
                    args: null,
                    kind: "FragmentSpread",
                    name: "AdAccountResolverCombinedCampaignsFragment",
                  },
                  kind: "RelayResolver",
                  name: "combined_campaigns",
                  resolverModule: n("AdAccount-resolver").combined_campaigns,
                  path: "combined_campaigns",
                },
                linkedField: r,
              },
            ],
            type: "AdAccount",
            abstractKey: null,
          },
          {
            kind: "ClientExtension",
            selections: [
              {
                kind: "InlineFragment",
                selections: [
                  {
                    kind: "ClientEdgeToClientObject",
                    concreteType: "CombinedCampaign",
                    modelResolvers: e,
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
                      name: "combined_campaigns",
                      resolverModule: n(
                        "relay-runtime/experimental",
                      ).resolverDataInjector(
                        n("ClientAdAccount____relay_model_instance.graphql"),
                        n("ClientAdAccount-resolvers").combined_campaigns,
                        "__relay_model_instance",
                        !0,
                      ),
                      path: "combined_campaigns",
                    },
                    linkedField: r,
                  },
                ],
                type: "ClientAdAccount",
                abstractKey: null,
              },
            ],
          },
        ],
        type: "IAdAccount",
        abstractKey: "__isIAdAccount",
      };
    })();
    a.exports = e;
  },
  null,
);
