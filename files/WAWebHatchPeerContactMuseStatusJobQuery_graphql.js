__d(
  "WAWebHatchPeerContactMuseStatusJobQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [{ defaultValue: null, kind: "LocalArgument", name: "contacts" }],
        t = [
          {
            alias: null,
            args: [
              { kind: "Variable", name: "contacts", variableName: "contacts" },
            ],
            concreteType: "WAGenAIMuseStatusForContactInviteResult",
            kind: "LinkedField",
            name: "wa_genai_muse_status_for_wa_contact_invites",
            plural: !0,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "recipient_lid",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "invite_proof_b64",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "connection_state",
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
          name: "WAWebHatchPeerContactMuseStatusJobQuery",
          selections: t,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "WAWebHatchPeerContactMuseStatusJobQuery",
          selections: t,
        },
        params: {
          id: "29106126789059160",
          metadata: {},
          name: "WAWebHatchPeerContactMuseStatusJobQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
