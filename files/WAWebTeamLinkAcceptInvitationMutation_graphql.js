__d(
  "WAWebTeamLinkAcceptInvitationMutation.graphql",
  ["WAWebTeamLinkAcceptInvitationMutation_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = { defaultValue: null, kind: "LocalArgument", name: "nonce" },
        t = { defaultValue: null, kind: "LocalArgument", name: "providerId" },
        r = [
          {
            alias: null,
            args: [
              { kind: "Variable", name: "nonce", variableName: "nonce" },
              {
                kind: "Variable",
                name: "provider_id",
                variableName: "providerId",
              },
            ],
            concreteType: "WhatsAppTeamLinkAgentAcceptInvitation",
            kind: "LinkedField",
            name: "whatsapp_teamlink_agent_accept_invitation",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "authorized_agent_flag_set",
                storageKey: null,
              },
            ],
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: [e, t],
          kind: "Fragment",
          metadata: null,
          name: "WAWebTeamLinkAcceptInvitationMutation",
          selections: r,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [t, e],
          kind: "Operation",
          name: "WAWebTeamLinkAcceptInvitationMutation",
          selections: r,
        },
        params: {
          id: n("WAWebTeamLinkAcceptInvitationMutation_facebookRelayOperation"),
          metadata: {},
          name: "WAWebTeamLinkAcceptInvitationMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
