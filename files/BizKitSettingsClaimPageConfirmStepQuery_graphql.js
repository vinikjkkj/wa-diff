__d(
  "BizKitSettingsClaimPageConfirmStepQuery.graphql",
  ["BizKitSettingsClaimPageConfirmStepQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "business_id" },
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "business_id_is_undefined",
          },
        ],
        t = [{ kind: "Variable", name: "id", variableName: "business_id" }],
        r = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "__typename",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "BizKitSettingsClaimPageConfirmStepQuery",
          selections: [
            {
              condition: "business_id_is_undefined",
              kind: "Condition",
              passingValue: !1,
              selections: [
                {
                  alias: null,
                  args: t,
                  concreteType: "AdBusiness",
                  kind: "LinkedField",
                  name: "business",
                  plural: !1,
                  selections: [r],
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
          name: "BizKitSettingsClaimPageConfirmStepQuery",
          selections: [
            {
              condition: "business_id_is_undefined",
              kind: "Condition",
              passingValue: !1,
              selections: [
                {
                  alias: null,
                  args: t,
                  concreteType: "AdBusiness",
                  kind: "LinkedField",
                  name: "business",
                  plural: !1,
                  selections: [
                    r,
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "id",
                      storageKey: null,
                    },
                  ],
                  storageKey: null,
                },
              ],
            },
          ],
        },
        params: {
          id: n(
            "BizKitSettingsClaimPageConfirmStepQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "BizKitSettingsClaimPageConfirmStepQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
