__d(
  "MAIBAPerformanceDiagnosisEligibilityGateQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [{ defaultValue: null, kind: "LocalArgument", name: "input" }],
        t = [
          {
            alias: null,
            args: [{ kind: "Variable", name: "input", variableName: "input" }],
            concreteType: "PerfInsightResponseData",
            kind: "LinkedField",
            name: "perf_summary_fetch_insight_maiba",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "status",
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
          name: "MAIBAPerformanceDiagnosisEligibilityGateQuery",
          selections: t,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "MAIBAPerformanceDiagnosisEligibilityGateQuery",
          selections: t,
        },
        params: {
          id: "40545678161714034",
          metadata: {},
          name: "MAIBAPerformanceDiagnosisEligibilityGateQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
