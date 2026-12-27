__d(
  "MSHFlowTrackingUtilsGenerateFlowIdMutation.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
        {
          alias: null,
          args: null,
          concreteType: "XFBMshGenerateFlowIdResponsePayload",
          kind: "LinkedField",
          name: "xfb_msh_generate_flow_id",
          plural: !1,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "flow_id",
              storageKey: null,
            },
          ],
          storageKey: null,
        },
      ];
      return {
        fragment: {
          argumentDefinitions: [],
          kind: "Fragment",
          metadata: null,
          name: "MSHFlowTrackingUtilsGenerateFlowIdMutation",
          selections: e,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [],
          kind: "Operation",
          name: "MSHFlowTrackingUtilsGenerateFlowIdMutation",
          selections: e,
        },
        params: {
          id: "27729457373359976",
          metadata: {},
          name: "MSHFlowTrackingUtilsGenerateFlowIdMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
