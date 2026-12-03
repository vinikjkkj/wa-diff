__d(
  "MAIBASalesHandoffConfirmPrefillQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "advertiserContext",
        },
        t = { defaultValue: null, kind: "LocalArgument", name: "fields" },
        n = [
          {
            alias: null,
            args: [
              {
                kind: "Variable",
                name: "advertiser_context",
                variableName: "advertiserContext",
              },
              { kind: "Variable", name: "fields", variableName: "fields" },
            ],
            concreteType: "SBGPrefillDataResponse",
            kind: "LinkedField",
            name: "sbg_prefill_data",
            plural: !0,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "field",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "value",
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
          name: "MAIBASalesHandoffConfirmPrefillQuery",
          selections: n,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [t, e],
          kind: "Operation",
          name: "MAIBASalesHandoffConfirmPrefillQuery",
          selections: n,
        },
        params: {
          id: "28828818316801158",
          metadata: {},
          name: "MAIBASalesHandoffConfirmPrefillQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
