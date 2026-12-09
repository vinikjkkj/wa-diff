__d(
  "WAWebOrgJoinGraphQLCheckEmailQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = { defaultValue: null, kind: "LocalArgument", name: "email" },
        t = { defaultValue: null, kind: "LocalArgument", name: "linkToken" },
        n = [
          {
            alias: null,
            args: [
              { kind: "Variable", name: "email", variableName: "email" },
              {
                kind: "Variable",
                name: "link_token",
                variableName: "linkToken",
              },
            ],
            concreteType: "XWAOrgStatusResponse",
            kind: "LinkedField",
            name: "xwa_org_check_email_eligibility",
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
            ],
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: [e, t],
          kind: "Fragment",
          metadata: null,
          name: "WAWebOrgJoinGraphQLCheckEmailQuery",
          selections: n,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [t, e],
          kind: "Operation",
          name: "WAWebOrgJoinGraphQLCheckEmailQuery",
          selections: n,
        },
        params: {
          id: "29132312506423253",
          metadata: {},
          name: "WAWebOrgJoinGraphQLCheckEmailQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
