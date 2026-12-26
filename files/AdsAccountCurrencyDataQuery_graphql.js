__d(
  "AdsAccountCurrencyDataQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "adAccountRefID" },
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "includeCurrency",
          },
        ],
        t = [{ kind: "Variable", name: "id", variableName: "adAccountRefID" }],
        n = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "currency",
          storageKey: null,
        },
        r = {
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
          metadata: { throwOnFieldError: !0 },
          name: "AdsAccountCurrencyDataQuery",
          selections: [
            {
              condition: "includeCurrency",
              kind: "Condition",
              passingValue: !0,
              selections: [
                {
                  alias: "ad_account_ref",
                  args: t,
                  concreteType: "AdAccountRef",
                  kind: "LinkedField",
                  name: "fetch__AdAccountRef",
                  plural: !1,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      concreteType: "AdAccount",
                      kind: "LinkedField",
                      name: "ad_account",
                      plural: !1,
                      selections: [n],
                      storageKey: null,
                    },
                  ],
                  storageKey: null,
                },
              ],
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "AdsAccountCurrencyDataQuery",
          selections: [
            {
              condition: "includeCurrency",
              kind: "Condition",
              passingValue: !0,
              selections: [
                {
                  alias: "ad_account_ref",
                  args: t,
                  concreteType: "AdAccountRef",
                  kind: "LinkedField",
                  name: "fetch__AdAccountRef",
                  plural: !1,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      concreteType: "AdAccount",
                      kind: "LinkedField",
                      name: "ad_account",
                      plural: !1,
                      selections: [n, r],
                      storageKey: null,
                    },
                    r,
                  ],
                  storageKey: null,
                },
              ],
            },
          ],
        },
        params: {
          id: "28942469845443372",
          metadata: {},
          name: "AdsAccountCurrencyDataQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
