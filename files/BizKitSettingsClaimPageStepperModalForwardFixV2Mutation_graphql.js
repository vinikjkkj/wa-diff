__d(
  "BizKitSettingsClaimPageStepperModalForwardFixV2Mutation.graphql",
  [
    "BizKitSettingsClaimPageStepperModalForwardFixV2Mutation_facebookRelayOperation",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = { defaultValue: null, kind: "LocalArgument", name: "businessID" },
        t = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "isPeopleBannerFlow",
        },
        r = { defaultValue: null, kind: "LocalArgument", name: "pageID" },
        o = { defaultValue: null, kind: "LocalArgument", name: "userIDsToAdd" },
        a = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "userIDsToRemove",
        },
        i = [
          { kind: "Variable", name: "business_id", variableName: "businessID" },
          { kind: "Variable", name: "page_id", variableName: "pageID" },
          {
            kind: "Variable",
            name: "user_ids_to_add",
            variableName: "userIDsToAdd",
          },
          {
            kind: "Variable",
            name: "user_ids_to_remove",
            variableName: "userIDsToRemove",
          },
        ],
        l = [
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "user_id",
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "success",
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "error_message",
            storageKey: null,
          },
        ],
        s = [
          {
            alias: null,
            args: null,
            concreteType: "XFBUserMutationResponse",
            kind: "LinkedField",
            name: "add_responses",
            plural: !0,
            selections: l,
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            concreteType: "XFBUserMutationResponse",
            kind: "LinkedField",
            name: "remove_responses",
            plural: !0,
            selections: l,
            storageKey: null,
          },
        ],
        u = [
          {
            condition: "isPeopleBannerFlow",
            kind: "Condition",
            passingValue: !1,
            selections: [
              {
                alias: null,
                args: i,
                concreteType: "XFBForwardFixV2DirectUsersMutationPayload",
                kind: "LinkedField",
                name: "bizkit_forward_fix_v2_add_and_remove_page_direct_users",
                plural: !1,
                selections: s,
                storageKey: null,
              },
            ],
          },
          {
            condition: "isPeopleBannerFlow",
            kind: "Condition",
            passingValue: !0,
            selections: [
              {
                alias: null,
                args: i,
                concreteType:
                  "BizkitForwardFixV2AddAndRemovePeopleBannerDirectUsersResponsePayload",
                kind: "LinkedField",
                name: "bizkit_forward_fix_v2_add_and_remove_people_banner_direct_users",
                plural: !1,
                selections: s,
                storageKey: null,
              },
            ],
          },
        ];
      return {
        fragment: {
          argumentDefinitions: [e, t, r, o, a],
          kind: "Fragment",
          metadata: null,
          name: "BizKitSettingsClaimPageStepperModalForwardFixV2Mutation",
          selections: u,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [e, r, t, o, a],
          kind: "Operation",
          name: "BizKitSettingsClaimPageStepperModalForwardFixV2Mutation",
          selections: u,
        },
        params: {
          id: n(
            "BizKitSettingsClaimPageStepperModalForwardFixV2Mutation_facebookRelayOperation",
          ),
          metadata: {},
          name: "BizKitSettingsClaimPageStepperModalForwardFixV2Mutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
