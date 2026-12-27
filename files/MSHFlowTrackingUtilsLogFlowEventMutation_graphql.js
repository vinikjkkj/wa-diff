__d(
  "MSHFlowTrackingUtilsLogFlowEventMutation.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [{ defaultValue: null, kind: "LocalArgument", name: "input" }],
        t = [
          {
            alias: null,
            args: [{ kind: "Variable", name: "input", variableName: "input" }],
            concreteType: "XFBMshLogFlowEventResponsePayload",
            kind: "LinkedField",
            name: "xfb_msh_log_flow_event",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "success",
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
          name: "MSHFlowTrackingUtilsLogFlowEventMutation",
          selections: t,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "MSHFlowTrackingUtilsLogFlowEventMutation",
          selections: t,
        },
        params: {
          id: "36908040345506481",
          metadata: {},
          name: "MSHFlowTrackingUtilsLogFlowEventMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
