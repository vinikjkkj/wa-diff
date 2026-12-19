__d(
  "MpsReceiverFetchGraphQLXMAFallbackQuery.graphql",
  ["MpsReceiverFetchGraphQLXMAFallbackQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [{ defaultValue: null, kind: "LocalArgument", name: "input" }],
        t = [
          {
            alias: null,
            args: [{ kind: "Variable", name: "input", variableName: "input" }],
            concreteType: "MsgrXmaFallbackResponse",
            kind: "LinkedField",
            name: "msgr_xma_fallback_deidentified",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "new_cdn_url",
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
          name: "MpsReceiverFetchGraphQLXMAFallbackQuery",
          selections: t,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "MpsReceiverFetchGraphQLXMAFallbackQuery",
          selections: t,
        },
        params: {
          id: n(
            "MpsReceiverFetchGraphQLXMAFallbackQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "MpsReceiverFetchGraphQLXMAFallbackQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
