__d(
  "AdsFetaStatusContextQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
        {
          alias: null,
          args: [
            {
              kind: "Literal",
              name: "flow_type",
              value: "MONETIZATION_CONTENT_CHANGE",
            },
          ],
          kind: "ScalarField",
          name: "xfb_is_feta_account_eligible_for_flow",
          storageKey:
            'xfb_is_feta_account_eligible_for_flow(flow_type:"MONETIZATION_CONTENT_CHANGE")',
        },
      ];
      return {
        fragment: {
          argumentDefinitions: [],
          kind: "Fragment",
          metadata: null,
          name: "AdsFetaStatusContextQuery",
          selections: e,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [],
          kind: "Operation",
          name: "AdsFetaStatusContextQuery",
          selections: e,
        },
        params: {
          id: "25849331331360391",
          metadata: {},
          name: "AdsFetaStatusContextQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
