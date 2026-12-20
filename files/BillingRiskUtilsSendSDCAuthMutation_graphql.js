__d(
  "BillingRiskUtilsSendSDCAuthMutation.graphql",
  ["BillingRiskUtilsSendSDCAuthMutation_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [{ defaultValue: null, kind: "LocalArgument", name: "input" }],
        t = [
          {
            alias: null,
            args: [{ kind: "Variable", name: "input", variableName: "input" }],
            concreteType: "SendDynamicDescriptorAuthMutationResponse",
            kind: "LinkedField",
            name: "pay_send_dynamic_descriptor_auth",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "sent",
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
          name: "BillingRiskUtilsSendSDCAuthMutation",
          selections: t,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "BillingRiskUtilsSendSDCAuthMutation",
          selections: t,
        },
        params: {
          id: n("BillingRiskUtilsSendSDCAuthMutation_facebookRelayOperation"),
          metadata: {},
          name: "BillingRiskUtilsSendSDCAuthMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
