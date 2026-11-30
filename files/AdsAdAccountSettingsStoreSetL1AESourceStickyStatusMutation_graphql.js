__d(
  "AdsAdAccountSettingsStoreSetL1AESourceStickyStatusMutation.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [{ defaultValue: null, kind: "LocalArgument", name: "input" }],
        t = [
          {
            alias: null,
            args: [{ kind: "Variable", name: "data", variableName: "input" }],
            concreteType:
              "SetL1AeSourceStickyStatusAdsAdAccountSettingsResponsePayload",
            kind: "LinkedField",
            name: "set_l1_ae_source_sticky_status_ads_ad_account_settings",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                concreteType: "AdsAdAccountSettings",
                kind: "LinkedField",
                name: "ads_ad_account_settings",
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
                    concreteType: "AdsAdAccountSettingsL1AESourceStickyEntry",
                    kind: "LinkedField",
                    name: "l1ae_source_sticky_entries",
                    plural: !0,
                    selections: [
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "container",
                        storageKey: null,
                      },
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "source",
                        storageKey: null,
                      },
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "status",
                        storageKey: null,
                      },
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "timestamp",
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
        ];
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "AdsAdAccountSettingsStoreSetL1AESourceStickyStatusMutation",
          selections: t,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "AdsAdAccountSettingsStoreSetL1AESourceStickyStatusMutation",
          selections: t,
        },
        params: {
          id: "28191055560552476",
          metadata: {},
          name: "AdsAdAccountSettingsStoreSetL1AESourceStickyStatusMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
