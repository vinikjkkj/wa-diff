__d(
  "fetchProductSetHostnameQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "productSetID" },
        ],
        t = [
          {
            alias: null,
            args: [
              {
                kind: "Variable",
                name: "product_set_id",
                variableName: "productSetID",
              },
            ],
            kind: "ScalarField",
            name: "derived_hostname",
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "fetchProductSetHostnameQuery",
          selections: t,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "fetchProductSetHostnameQuery",
          selections: t,
        },
        params: {
          id: "25522685273986028",
          metadata: {},
          name: "fetchProductSetHostnameQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
