__d(
  "MpsReceiverFetchGraphQLXMAQuery.graphql",
  ["MpsReceiverFetchGraphQLXMAQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [{ defaultValue: null, kind: "LocalArgument", name: "input" }],
        t = [
          {
            alias: null,
            args: [{ kind: "Variable", name: "input", variableName: "input" }],
            concreteType: "MsgrXmaReceiverFetchResponse",
            kind: "LinkedField",
            name: "msgr_xma_receiver_fetch_deidentified",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "xma_dataclass",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "error_code",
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
          name: "MpsReceiverFetchGraphQLXMAQuery",
          selections: t,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "MpsReceiverFetchGraphQLXMAQuery",
          selections: t,
        },
        params: {
          id: n("MpsReceiverFetchGraphQLXMAQuery_facebookRelayOperation"),
          metadata: {},
          name: "MpsReceiverFetchGraphQLXMAQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
