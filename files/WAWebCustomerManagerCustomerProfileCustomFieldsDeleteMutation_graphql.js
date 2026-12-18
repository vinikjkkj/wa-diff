__d(
  "WAWebCustomerManagerCustomerProfileCustomFieldsDeleteMutation.graphql",
  [
    "WAWebCustomerManagerCustomerProfileCustomFieldsDeleteMutation_facebookRelayOperation",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [{ defaultValue: null, kind: "LocalArgument", name: "input" }],
        t = [
          {
            alias: null,
            args: [{ kind: "Variable", name: "input", variableName: "input" }],
            concreteType: "XFBWADeleteCustomerProfileCustomFieldsResponse",
            kind: "LinkedField",
            name: "xfb_wa_delete_customer_profile_custom_fields",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "deleted_custom_field_ids",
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
          name: "WAWebCustomerManagerCustomerProfileCustomFieldsDeleteMutation",
          selections: t,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "WAWebCustomerManagerCustomerProfileCustomFieldsDeleteMutation",
          selections: t,
        },
        params: {
          id: n(
            "WAWebCustomerManagerCustomerProfileCustomFieldsDeleteMutation_facebookRelayOperation",
          ),
          metadata: {},
          name: "WAWebCustomerManagerCustomerProfileCustomFieldsDeleteMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
