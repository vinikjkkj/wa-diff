__d(
  "BillingPreauthPermissionAskScreenQuery.graphql",
  ["BillingPreauthPermissionAskScreenQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "paymentAccountID",
          },
        ],
        t = [
          {
            kind: "Variable",
            name: "legacy_account_id",
            variableName: "paymentAccountID",
          },
        ],
        r = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "__typename",
          storageKey: null,
        },
        o = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "BillingPreauthPermissionAskScreenQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: null,
              kind: "LinkedField",
              name: "pay_payment_account",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  concreteType: null,
                  kind: "LinkedField",
                  name: "billable_account",
                  plural: !1,
                  selections: [
                    {
                      args: null,
                      kind: "FragmentSpread",
                      name: "useBillingPreauthPermitInformation_values",
                    },
                  ],
                  storageKey: null,
                },
              ],
              storageKey: null,
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "BillingPreauthPermissionAskScreenQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: null,
              kind: "LinkedField",
              name: "pay_payment_account",
              plural: !1,
              selections: [
                r,
                {
                  alias: null,
                  args: null,
                  concreteType: null,
                  kind: "LinkedField",
                  name: "billable_account",
                  plural: !1,
                  selections: [
                    r,
                    {
                      kind: "InlineFragment",
                      selections: [
                        {
                          kind: "InlineFragment",
                          selections: [
                            {
                              alias: null,
                              args: [
                                {
                                  kind: "Literal",
                                  name: "entry_point",
                                  value: "unknown",
                                },
                              ],
                              concreteType: "PRiskRestrictionPreauth",
                              kind: "LinkedField",
                              name: "prisk_preauth_state",
                              plural: !1,
                              selections: [
                                {
                                  alias: null,
                                  args: null,
                                  kind: "ScalarField",
                                  name: "preauth_status",
                                  storageKey: null,
                                },
                              ],
                              storageKey:
                                'prisk_preauth_state(entry_point:"unknown")',
                            },
                          ],
                          type: "AdAccount",
                          abstractKey: null,
                        },
                      ],
                      type: "BillableAccount",
                      abstractKey: "__isBillableAccount",
                    },
                    o,
                  ],
                  storageKey: null,
                },
                o,
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: n(
            "BillingPreauthPermissionAskScreenQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "BillingPreauthPermissionAskScreenQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
