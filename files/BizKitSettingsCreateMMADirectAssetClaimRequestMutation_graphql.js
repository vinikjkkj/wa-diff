__d(
  "BizKitSettingsCreateMMADirectAssetClaimRequestMutation.graphql",
  [
    "BizKitSettingsCreateMMADirectAssetClaimRequestMutation_facebookRelayOperation",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "business_id",
        },
        t = { defaultValue: null, kind: "LocalArgument", name: "entry_point" },
        r = { defaultValue: null, kind: "LocalArgument", name: "page_id" },
        o = [
          {
            alias: null,
            args: [
              {
                kind: "Variable",
                name: "business_id",
                variableName: "business_id",
              },
              {
                kind: "Variable",
                name: "entry_point",
                variableName: "entry_point",
              },
              { kind: "Variable", name: "page_id", variableName: "page_id" },
            ],
            concreteType: "BusinessRequest",
            kind: "LinkedField",
            name: "mma_direct_asset_create_page_claim_request",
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
                name: "requestor_id",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "time_created",
                storageKey: null,
              },
            ],
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: [e, t, r],
          kind: "Fragment",
          metadata: null,
          name: "BizKitSettingsCreateMMADirectAssetClaimRequestMutation",
          selections: o,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [e, r, t],
          kind: "Operation",
          name: "BizKitSettingsCreateMMADirectAssetClaimRequestMutation",
          selections: o,
        },
        params: {
          id: n(
            "BizKitSettingsCreateMMADirectAssetClaimRequestMutation_facebookRelayOperation",
          ),
          metadata: {},
          name: "BizKitSettingsCreateMMADirectAssetClaimRequestMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
