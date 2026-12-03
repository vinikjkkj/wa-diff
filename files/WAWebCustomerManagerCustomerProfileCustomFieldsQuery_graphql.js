__d(
  "WAWebCustomerManagerCustomerProfileCustomFieldsQuery.graphql",
  [
    "WAWebCustomerManagerCustomerProfileCustomFieldsQuery_facebookRelayOperation",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
        {
          alias: null,
          args: null,
          concreteType: "XFBWACustomerProfileCustomField",
          kind: "LinkedField",
          name: "xfb_wa_customer_profile_custom_fields",
          plural: !0,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "id",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "name",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "field_type",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "enum_values",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "enum_option_keys",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "currency",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "currency_decimal_places",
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
          name: "WAWebCustomerManagerCustomerProfileCustomFieldsQuery",
          selections: e,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [],
          kind: "Operation",
          name: "WAWebCustomerManagerCustomerProfileCustomFieldsQuery",
          selections: e,
        },
        params: {
          id: n(
            "WAWebCustomerManagerCustomerProfileCustomFieldsQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "WAWebCustomerManagerCustomerProfileCustomFieldsQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
