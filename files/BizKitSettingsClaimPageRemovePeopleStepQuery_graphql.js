__d(
  "BizKitSettingsClaimPageRemovePeopleStepQuery.graphql",
  ["BizKitSettingsClaimPageRemovePeopleStepQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = { defaultValue: null, kind: "LocalArgument", name: "businessID" },
        t = { defaultValue: null, kind: "LocalArgument", name: "pageID" },
        r = [{ kind: "Variable", name: "id", variableName: "pageID" }],
        o = [
          {
            kind: "Variable",
            name: "target_business_id",
            variableName: "businessID",
          },
        ],
        a = {
          kind: "InlineFragment",
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "name",
              storageKey: null,
            },
            {
              alias: "email",
              args: null,
              kind: "ScalarField",
              name: "masked_email",
              storageKey: null,
            },
          ],
          type: "NonBusinessScopedPermittedUser",
          abstractKey: null,
        },
        i = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: [e, t],
          kind: "Fragment",
          metadata: null,
          name: "BizKitSettingsClaimPageRemovePeopleStepQuery",
          selections: [
            {
              alias: null,
              args: r,
              concreteType: "Page",
              kind: "LinkedField",
              name: "page",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: o,
                  concreteType: null,
                  kind: "LinkedField",
                  name: "page_asset_claiming_direct_users_not_in_target_business",
                  plural: !0,
                  selections: [a],
                  storageKey: null,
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
          argumentDefinitions: [t, e],
          kind: "Operation",
          name: "BizKitSettingsClaimPageRemovePeopleStepQuery",
          selections: [
            {
              alias: null,
              args: r,
              concreteType: "Page",
              kind: "LinkedField",
              name: "page",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: o,
                  concreteType: null,
                  kind: "LinkedField",
                  name: "page_asset_claiming_direct_users_not_in_target_business",
                  plural: !0,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "__typename",
                      storageKey: null,
                    },
                    a,
                    i,
                  ],
                  storageKey: null,
                },
                i,
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: n(
            "BizKitSettingsClaimPageRemovePeopleStepQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "BizKitSettingsClaimPageRemovePeopleStepQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
