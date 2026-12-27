__d(
  "BizKitSettingsClaimPageInvitePeopleListQuery.graphql",
  ["BizKitSettingsClaimPageInvitePeopleListQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = { defaultValue: null, kind: "LocalArgument", name: "businessID" },
        t = { defaultValue: null, kind: "LocalArgument", name: "pageID" },
        r = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "shouldFetchClaimPermission",
        },
        o = [{ kind: "Variable", name: "id", variableName: "pageID" }],
        a = {
          condition: "shouldFetchClaimPermission",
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
        i = [
          {
            kind: "Variable",
            name: "target_business_id",
            variableName: "businessID",
          },
        ],
        l = {
          alias: null,
          args: i,
          kind: "ScalarField",
          name: "page_asset_claiming_is_mixed_permission_in_target_business",
          storageKey: null,
        },
        s = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        u = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "name",
          storageKey: null,
        },
        c = {
          alias: "email",
          args: null,
          kind: "ScalarField",
          name: "masked_email",
          storageKey: null,
        },
        d = [
          { kind: "Variable", name: "asset_id", variableName: "pageID" },
          { kind: "Variable", name: "business_id", variableName: "businessID" },
        ],
        m = {
          alias: null,
          args: null,
          concreteType: "XFBAssignedPermissionTasksSummary",
          kind: "LinkedField",
          name: "assigned_permission_tasks_summary",
          plural: !1,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "with_access_type_prefix",
              storageKey: null,
            },
          ],
          storageKey: null,
        },
        p = {
          alias: null,
          args: i,
          concreteType: "BusinessUser",
          kind: "LinkedField",
          name: "page_asset_claiming_page_business_users_in_target_business",
          plural: !0,
          selections: [
            s,
            u,
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "email",
              storageKey: null,
            },
          ],
          storageKey: null,
        },
        _ = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "__typename",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: [e, t, r],
          kind: "Fragment",
          metadata: null,
          name: "BizKitSettingsClaimPageInvitePeopleListQuery",
          selections: [
            {
              alias: null,
              args: o,
              concreteType: "Page",
              kind: "LinkedField",
              name: "page",
              plural: !1,
              selections: [
                a,
                l,
                {
                  alias: null,
                  args: i,
                  concreteType: null,
                  kind: "LinkedField",
                  name: "page_asset_claiming_direct_users_not_in_target_business",
                  plural: !0,
                  selections: [
                    {
                      kind: "InlineFragment",
                      selections: [
                        s,
                        u,
                        c,
                        {
                          alias: null,
                          args: d,
                          concreteType: null,
                          kind: "LinkedField",
                          name: "asset_assigned_permissions",
                          plural: !1,
                          selections: [m],
                          storageKey: null,
                        },
                      ],
                      type: "NonBusinessScopedPermittedUser",
                      abstractKey: null,
                    },
                  ],
                  storageKey: null,
                },
                p,
              ],
              storageKey: null,
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [t, e, r],
          kind: "Operation",
          name: "BizKitSettingsClaimPageInvitePeopleListQuery",
          selections: [
            {
              alias: null,
              args: o,
              concreteType: "Page",
              kind: "LinkedField",
              name: "page",
              plural: !1,
              selections: [
                l,
                {
                  alias: null,
                  args: i,
                  concreteType: null,
                  kind: "LinkedField",
                  name: "page_asset_claiming_direct_users_not_in_target_business",
                  plural: !0,
                  selections: [
                    _,
                    s,
                    {
                      kind: "InlineFragment",
                      selections: [
                        u,
                        c,
                        {
                          alias: null,
                          args: d,
                          concreteType: null,
                          kind: "LinkedField",
                          name: "asset_assigned_permissions",
                          plural: !1,
                          selections: [_, m],
                          storageKey: null,
                        },
                      ],
                      type: "NonBusinessScopedPermittedUser",
                      abstractKey: null,
                    },
                  ],
                  storageKey: null,
                },
                p,
                s,
                a,
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: n(
            "BizKitSettingsClaimPageInvitePeopleListQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "BizKitSettingsClaimPageInvitePeopleListQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
