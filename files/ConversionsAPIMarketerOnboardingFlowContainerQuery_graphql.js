__d(
  "ConversionsAPIMarketerOnboardingFlowContainerQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "datasetID" },
        ],
        t = [{ kind: "Variable", name: "id", variableName: "datasetID" }],
        n = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "name",
          storageKey: null,
        },
        r = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        o = {
          alias: null,
          args: null,
          concreteType: "ProductCatalog",
          kind: "LinkedField",
          name: "commerce_product_catalogs",
          plural: !0,
          selections: [r, n],
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: { throwOnFieldError: !0 },
          name: "ConversionsAPIMarketerOnboardingFlowContainerQuery",
          selections: [
            {
              kind: "CatchField",
              field: {
                alias: null,
                args: t,
                concreteType: "XFBOffsiteSignalContainerCluster",
                kind: "LinkedField",
                name: "fetch__XFBOffsiteSignalContainerCluster",
                plural: !1,
                selections: [
                  {
                    alias: null,
                    args: null,
                    concreteType: "AdsPixel",
                    kind: "LinkedField",
                    name: "pixel",
                    plural: !1,
                    selections: [n],
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    concreteType: null,
                    kind: "LinkedField",
                    name: "primary_signal_container",
                    plural: !1,
                    selections: [o],
                    storageKey: null,
                  },
                ],
                storageKey: null,
              },
              to: "NULL",
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "ConversionsAPIMarketerOnboardingFlowContainerQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "XFBOffsiteSignalContainerCluster",
              kind: "LinkedField",
              name: "fetch__XFBOffsiteSignalContainerCluster",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  concreteType: "AdsPixel",
                  kind: "LinkedField",
                  name: "pixel",
                  plural: !1,
                  selections: [n, r],
                  storageKey: null,
                },
                {
                  alias: null,
                  args: null,
                  concreteType: null,
                  kind: "LinkedField",
                  name: "primary_signal_container",
                  plural: !1,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "__typename",
                      storageKey: null,
                    },
                    o,
                    r,
                  ],
                  storageKey: null,
                },
                r,
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: "28604892895810720",
          metadata: {},
          name: "ConversionsAPIMarketerOnboardingFlowContainerQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
