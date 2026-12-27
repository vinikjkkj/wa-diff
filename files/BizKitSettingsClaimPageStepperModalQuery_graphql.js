__d(
  "BizKitSettingsClaimPageStepperModalQuery.graphql",
  ["BizKitSettingsClaimPageStepperModalQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "business_id" },
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "isManagingExistingPage",
          },
        ],
        t = [{ kind: "Variable", name: "id", variableName: "business_id" }],
        r = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "__typename",
          storageKey: null,
        },
        o = [r],
        a = [{ kind: "Literal", name: "first", value: 1 }],
        i = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        l = [r, i];
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "BizKitSettingsClaimPageStepperModalQuery",
          selections: [
            {
              condition: "isManagingExistingPage",
              kind: "Condition",
              passingValue: !1,
              selections: [
                {
                  alias: null,
                  args: t,
                  concreteType: "AdBusiness",
                  kind: "LinkedField",
                  name: "business",
                  plural: !1,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      concreteType: "AdBusiness",
                      kind: "LinkedField",
                      name: "if_business_can_see_mixed_permissions_forward_fix_page_asset_claiming_for_mma",
                      plural: !1,
                      selections: o,
                      storageKey: null,
                    },
                    {
                      alias: null,
                      args: null,
                      concreteType: "AdBusiness",
                      kind: "LinkedField",
                      name: "if_business_can_see_mixed_permissions_forward_fix_v2_page_asset_claiming_for_non_mma",
                      plural: !1,
                      selections: o,
                      storageKey: null,
                    },
                  ],
                  storageKey: null,
                },
              ],
            },
            {
              alias: null,
              args: null,
              concreteType: "Viewer",
              kind: "LinkedField",
              name: "viewer",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: a,
                  concreteType: "AdAccountsConnection",
                  kind: "LinkedField",
                  name: "ad_accounts",
                  plural: !1,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      concreteType: "AdAccount",
                      kind: "LinkedField",
                      name: "nodes",
                      plural: !0,
                      selections: o,
                      storageKey: null,
                    },
                  ],
                  storageKey: "ad_accounts(first:1)",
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
          name: "BizKitSettingsClaimPageStepperModalQuery",
          selections: [
            {
              condition: "isManagingExistingPage",
              kind: "Condition",
              passingValue: !1,
              selections: [
                {
                  alias: null,
                  args: t,
                  concreteType: "AdBusiness",
                  kind: "LinkedField",
                  name: "business",
                  plural: !1,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      concreteType: "AdBusiness",
                      kind: "LinkedField",
                      name: "if_business_can_see_mixed_permissions_forward_fix_page_asset_claiming_for_mma",
                      plural: !1,
                      selections: l,
                      storageKey: null,
                    },
                    {
                      alias: null,
                      args: null,
                      concreteType: "AdBusiness",
                      kind: "LinkedField",
                      name: "if_business_can_see_mixed_permissions_forward_fix_v2_page_asset_claiming_for_non_mma",
                      plural: !1,
                      selections: l,
                      storageKey: null,
                    },
                    i,
                  ],
                  storageKey: null,
                },
              ],
            },
            {
              alias: null,
              args: null,
              concreteType: "Viewer",
              kind: "LinkedField",
              name: "viewer",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: a,
                  concreteType: "AdAccountsConnection",
                  kind: "LinkedField",
                  name: "ad_accounts",
                  plural: !1,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      concreteType: "AdAccount",
                      kind: "LinkedField",
                      name: "nodes",
                      plural: !0,
                      selections: l,
                      storageKey: null,
                    },
                  ],
                  storageKey: "ad_accounts(first:1)",
                },
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: n(
            "BizKitSettingsClaimPageStepperModalQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "BizKitSettingsClaimPageStepperModalQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
