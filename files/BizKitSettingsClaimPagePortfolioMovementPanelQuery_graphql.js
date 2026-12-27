__d(
  "BizKitSettingsClaimPagePortfolioMovementPanelQuery.graphql",
  ["BizKitSettingsClaimPagePortfolioMovementPanelQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = { defaultValue: null, kind: "LocalArgument", name: "businessID" },
        t = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "loggedInFBUserID",
        },
        r = { defaultValue: null, kind: "LocalArgument", name: "pageID" },
        o = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "shouldUseFBUserPermissionCheck",
        },
        a = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "shouldUseMMAPermissionCheck",
        },
        i = [{ kind: "Variable", name: "id", variableName: "pageID" }],
        l = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "name",
          storageKey: null,
        },
        s = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "profile_picture_uri",
          storageKey: null,
        },
        u = {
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
        c = {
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
        d = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "profile_picture_url",
          storageKey: null,
        },
        m = [l, d],
        p = [{ kind: "Variable", name: "id", variableName: "businessID" }],
        _ = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        f = [l, d, _];
      return {
        fragment: {
          argumentDefinitions: [e, t, r, o, a],
          kind: "Fragment",
          metadata: null,
          name: "BizKitSettingsClaimPagePortfolioMovementPanelQuery",
          selections: [
            {
              alias: "page",
              args: i,
              concreteType: null,
              kind: "LinkedField",
              name: "business_object_rendered_in_ui",
              plural: !1,
              selections: [
                {
                  kind: "InlineFragment",
                  selections: [
                    l,
                    s,
                    u,
                    c,
                    {
                      alias: null,
                      args: null,
                      concreteType: "AdBusiness",
                      kind: "LinkedField",
                      name: "owning_business",
                      plural: !1,
                      selections: m,
                      storageKey: null,
                    },
                  ],
                  type: "Page",
                  abstractKey: null,
                },
              ],
              storageKey: null,
            },
            {
              alias: null,
              args: p,
              concreteType: "AdBusiness",
              kind: "LinkedField",
              name: "business",
              plural: !1,
              selections: m,
              storageKey: null,
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [r, e, t, a, o],
          kind: "Operation",
          name: "BizKitSettingsClaimPagePortfolioMovementPanelQuery",
          selections: [
            {
              alias: "page",
              args: i,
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
                    l,
                    s,
                    u,
                    c,
                    {
                      alias: null,
                      args: null,
                      concreteType: "AdBusiness",
                      kind: "LinkedField",
                      name: "owning_business",
                      plural: !1,
                      selections: f,
                      storageKey: null,
                    },
                  ],
                  type: "Page",
                  abstractKey: null,
                },
                {
                  kind: "InlineFragment",
                  selections: [_],
                  type: "Node",
                  abstractKey: "__isNode",
                },
              ],
              storageKey: null,
            },
            {
              alias: null,
              args: p,
              concreteType: "AdBusiness",
              kind: "LinkedField",
              name: "business",
              plural: !1,
              selections: f,
              storageKey: null,
            },
          ],
        },
        params: {
          id: n(
            "BizKitSettingsClaimPagePortfolioMovementPanelQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "BizKitSettingsClaimPagePortfolioMovementPanelQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
