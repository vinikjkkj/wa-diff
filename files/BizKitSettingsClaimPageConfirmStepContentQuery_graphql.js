__d(
  "BizKitSettingsClaimPageConfirmStepContentQuery.graphql",
  ["BizKitSettingsClaimPageConfirmStepContentQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "loggedInFBUserID",
        },
        t = { defaultValue: null, kind: "LocalArgument", name: "pageID" },
        r = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "shouldUseFBUserPermissionCheck",
        },
        o = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "shouldUseMMAPermissionCheck",
        },
        a = [{ kind: "Variable", name: "id", variableName: "pageID" }],
        i = {
          condition: "shouldUseFBUserPermissionCheck",
          kind: "Condition",
          passingValue: !0,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "permission_to_claim_to_business",
              storageKey: null,
            },
          ],
        },
        l = {
          condition: "shouldUseMMAPermissionCheck",
          kind: "Condition",
          passingValue: !0,
          selections: [
            {
              alias: null,
              args: [
                {
                  kind: "Variable",
                  name: "logged_in_fb_user_id",
                  variableName: "loggedInFBUserID",
                },
              ],
              kind: "ScalarField",
              name: "permission_to_claim_to_business_for_mma_user",
              storageKey: null,
            },
          ],
        },
        s = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "name",
          storageKey: null,
        },
        u = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: [e, t, r, o],
          kind: "Fragment",
          metadata: null,
          name: "BizKitSettingsClaimPageConfirmStepContentQuery",
          selections: [
            {
              alias: "page",
              args: a,
              concreteType: null,
              kind: "LinkedField",
              name: "business_object_rendered_in_ui",
              plural: !1,
              selections: [
                {
                  kind: "InlineFragment",
                  selections: [
                    i,
                    l,
                    s,
                    {
                      alias: null,
                      args: null,
                      concreteType: "AdBusiness",
                      kind: "LinkedField",
                      name: "owning_business",
                      plural: !1,
                      selections: [s],
                      storageKey: null,
                    },
                  ],
                  type: "Page",
                  abstractKey: null,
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
          argumentDefinitions: [t, e, o, r],
          kind: "Operation",
          name: "BizKitSettingsClaimPageConfirmStepContentQuery",
          selections: [
            {
              alias: "page",
              args: a,
              concreteType: null,
              kind: "LinkedField",
              name: "business_object_rendered_in_ui",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "__typename",
                  storageKey: null,
                },
                {
                  kind: "InlineFragment",
                  selections: [
                    i,
                    l,
                    s,
                    {
                      alias: null,
                      args: null,
                      concreteType: "AdBusiness",
                      kind: "LinkedField",
                      name: "owning_business",
                      plural: !1,
                      selections: [s, u],
                      storageKey: null,
                    },
                  ],
                  type: "Page",
                  abstractKey: null,
                },
                {
                  kind: "InlineFragment",
                  selections: [u],
                  type: "Node",
                  abstractKey: "__isNode",
                },
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: n(
            "BizKitSettingsClaimPageConfirmStepContentQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "BizKitSettingsClaimPageConfirmStepContentQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
