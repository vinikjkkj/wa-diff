__d(
  "WAWebGroupMuseMemberTicketGQLMutation.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "group_jid" },
        ],
        t = [
          {
            alias: null,
            args: [
              {
                kind: "Variable",
                name: "group_jid",
                variableName: "group_jid",
              },
            ],
            concreteType: "WASSCreateGroupMuseMemberTicketResult",
            kind: "LinkedField",
            name: "wass_create_group_muse_member_ticket",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "vm_id",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "auth_token",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "expires_in_seconds",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "session_expires_in_seconds",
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
          name: "WAWebGroupMuseMemberTicketGQLMutation",
          selections: t,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "WAWebGroupMuseMemberTicketGQLMutation",
          selections: t,
        },
        params: {
          id: "29465394603119866",
          metadata: {},
          name: "WAWebGroupMuseMemberTicketGQLMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
