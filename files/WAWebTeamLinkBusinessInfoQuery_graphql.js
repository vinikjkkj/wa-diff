__d(
  "WAWebTeamLinkBusinessInfoQuery.graphql",
  ["WAWebTeamLinkBusinessInfoQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "providerId" },
        ],
        t = [
          {
            alias: null,
            args: [
              {
                kind: "Variable",
                name: "provider_id",
                variableName: "providerId",
              },
            ],
            concreteType: "WhatsAppTeamLinkBusinessInfo",
            kind: "LinkedField",
            name: "whatsapp_teamlink_business_info",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "name",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "owner_profile_picture_url",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_joined_team",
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
          name: "WAWebTeamLinkBusinessInfoQuery",
          selections: t,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "WAWebTeamLinkBusinessInfoQuery",
          selections: t,
        },
        params: {
          id: n("WAWebTeamLinkBusinessInfoQuery_facebookRelayOperation"),
          metadata: {},
          name: "WAWebTeamLinkBusinessInfoQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
