__d(
  "WAWebCustomerManagerCustomerProfileCustomFieldDeleteMutation.graphql",
  [
    "WAWebCustomerManagerCustomerProfileCustomFieldDeleteMutation_facebookRelayOperation",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [{ defaultValue: null, kind: "LocalArgument", name: "input" }],
        t = [
          {
            alias: null,
            args: [{ kind: "Variable", name: "data", variableName: "input" }],
            concreteType:
              "XFBWaDeleteCustomerProfileCustomFieldResponsePayload",
            kind: "LinkedField",
            name: "xfb_wa_delete_customer_profile_custom_field",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "deleted_id",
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
          name: "WAWebCustomerManagerCustomerProfileCustomFieldDeleteMutation",
          selections: t,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "WAWebCustomerManagerCustomerProfileCustomFieldDeleteMutation",
          selections: t,
        },
        params: {
          id: n(
            "WAWebCustomerManagerCustomerProfileCustomFieldDeleteMutation_facebookRelayOperation",
          ),
          metadata: {},
          name: "WAWebCustomerManagerCustomerProfileCustomFieldDeleteMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
