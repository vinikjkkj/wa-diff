__d(
  "WAWebMexGroupMembershipRequestRetryJobMutation.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "group_id" },
          { defaultValue: null, kind: "LocalArgument", name: "participants" },
        ],
        t = [
          {
            alias: null,
            args: [
              { kind: "Variable", name: "group_id", variableName: "group_id" },
              {
                fields: [
                  {
                    kind: "Variable",
                    name: "retry_participants",
                    variableName: "participants",
                  },
                ],
                kind: "ObjectValue",
                name: "group_membership_request_update_metadata",
              },
            ],
            concreteType: "XWA2GroupMembershipRequestMutationResponse",
            kind: "LinkedField",
            name: "xwa2_group_membership_request_update",
            plural: !0,
            selections: [
              {
                alias: null,
                args: null,
                concreteType: null,
                kind: "LinkedField",
                name: "retry_response",
                plural: !0,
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
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "response_code",
                        storageKey: null,
                      },
                    ],
                    type: "XWA2GroupMembershipRequestRetryError",
                    abstractKey: null,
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
          name: "WAWebMexGroupMembershipRequestRetryJobMutation",
          selections: t,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "WAWebMexGroupMembershipRequestRetryJobMutation",
          selections: t,
        },
        params: {
          id: "30207350148852463",
          metadata: {},
          name: "WAWebMexGroupMembershipRequestRetryJobMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
