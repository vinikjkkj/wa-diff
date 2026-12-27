__d(
  "BizKitSettingsCreatePageModalQuery.graphql",
  ["BizKitSettingsCreatePageModalQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "businessID" },
        ],
        t = [{ kind: "Variable", name: "id", variableName: "businessID" }],
        r = {
          alias: "showPageClaimBlockingDisclosures",
          args: [
            {
              kind: "Literal",
              name: "gk_name",
              value: "casd_bl_page_claim_blocking_disclosure_sdk",
            },
          ],
          concreteType: "EntGKCheck",
          kind: "LinkedField",
          name: "gk_check",
          plural: !1,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "passes_gk",
              storageKey: null,
            },
          ],
          storageKey:
            'gk_check(gk_name:"casd_bl_page_claim_blocking_disclosure_sdk")',
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "BizKitSettingsCreatePageModalQuery",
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
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "BizKitSettingsCreatePageModalQuery",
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
        params: {
          id: n("BizKitSettingsCreatePageModalQuery_facebookRelayOperation"),
          metadata: {},
          name: "BizKitSettingsCreatePageModalQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
