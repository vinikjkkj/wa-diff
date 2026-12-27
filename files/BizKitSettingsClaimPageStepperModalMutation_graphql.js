__d(
  "BizKitSettingsClaimPageStepperModalMutation.graphql",
  ["BizKitSettingsClaimPageStepperModalMutation_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "businessAccountTaskIds",
        },
        t = { defaultValue: null, kind: "LocalArgument", name: "businessID" },
        r = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "directAdminIDs",
        },
        o = { defaultValue: null, kind: "LocalArgument", name: "inviteOrigin" },
        a = { defaultValue: null, kind: "LocalArgument", name: "pageID" },
        i = [
          {
            alias: null,
            args: [
              {
                kind: "Variable",
                name: "business_account_task_ids",
                variableName: "businessAccountTaskIds",
              },
              {
                kind: "Variable",
                name: "business_id",
                variableName: "businessID",
              },
              {
                kind: "Variable",
                name: "direct_admin_ids",
                variableName: "directAdminIDs",
              },
              {
                kind: "Variable",
                name: "invite_origin",
                variableName: "inviteOrigin",
              },
              { kind: "Variable", name: "page_id", variableName: "pageID" },
            ],
            concreteType: "NonBusinessScopedPermittedUser",
            kind: "LinkedField",
            name: "bizkit_invite_page_direct_admins_with_asset",
            plural: !0,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "id",
                storageKey: null,
              },
            ],
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: [e, t, r, o, a],
          kind: "Fragment",
          metadata: null,
          name: "BizKitSettingsClaimPageStepperModalMutation",
          selections: i,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [t, e, r, a, o],
          kind: "Operation",
          name: "BizKitSettingsClaimPageStepperModalMutation",
          selections: i,
        },
        params: {
          id: n(
            "BizKitSettingsClaimPageStepperModalMutation_facebookRelayOperation",
          ),
          metadata: {},
          name: "BizKitSettingsClaimPageStepperModalMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
