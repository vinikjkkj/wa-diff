__d(
  "WAWebMexFetchOnlineOrLastStatusJobQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [{ defaultValue: null, kind: "LocalArgument", name: "input" }],
        t = [
          {
            alias: null,
            args: [
              {
                kind: "Variable",
                name: "get_online_or_last_status_input",
                variableName: "input",
              },
            ],
            concreteType: "XWA2PresenceStatusResponse",
            kind: "LinkedField",
            name: "xwa2_presence_data_platform_get_online_or_last_status",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                concreteType: "XWA2Presence",
                kind: "LinkedField",
                name: "presences",
                plural: !0,
                selections: [
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "user",
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "last_seen",
                    storageKey: null,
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
          name: "WAWebMexFetchOnlineOrLastStatusJobQuery",
          selections: t,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "WAWebMexFetchOnlineOrLastStatusJobQuery",
          selections: t,
        },
        params: {
          id: "30009188932019998",
          metadata: {},
          name: "WAWebMexFetchOnlineOrLastStatusJobQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
