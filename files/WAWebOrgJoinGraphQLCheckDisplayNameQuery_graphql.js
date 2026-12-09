__d(
  "WAWebOrgJoinGraphQLCheckDisplayNameQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "displayName" },
        ],
        t = [
          {
            alias: null,
            args: [
              {
                kind: "Variable",
                name: "display_name",
                variableName: "displayName",
              },
            ],
            concreteType: "XWAOrgDisplayNameCheckResponse",
            kind: "LinkedField",
            name: "xwa_org_check_display_name",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "status",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "error_reason",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "refusal_reason",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "normalized_name",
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
          name: "WAWebOrgJoinGraphQLCheckDisplayNameQuery",
          selections: t,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "WAWebOrgJoinGraphQLCheckDisplayNameQuery",
          selections: t,
        },
        params: {
          id: "29470670905889854",
          metadata: {},
          name: "WAWebOrgJoinGraphQLCheckDisplayNameQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
