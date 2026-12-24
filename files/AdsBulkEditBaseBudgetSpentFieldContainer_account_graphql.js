__d(
  "AdsBulkEditBaseBudgetSpentFieldContainer_account.graphql",
  [
    "relay-runtime/experimental",
    "ClientAdAccount____relay_model_instance.graphql",
    "ClientAdAccount-resolvers",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      argumentDefinitions: [],
      kind: "Fragment",
      metadata: { throwOnFieldError: !0 },
      name: "AdsBulkEditBaseBudgetSpentFieldContainer_account",
      selections: [
        {
          kind: "InlineFragment",
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "currency",
              storageKey: null,
            },
          ],
          type: "AdAccount",
          abstractKey: null,
        },
        {
          kind: "ClientExtension",
          selections: [
            {
              kind: "InlineFragment",
              selections: [
                {
                  alias: null,
                  args: null,
                  fragment: {
                    args: null,
                    kind: "FragmentSpread",
                    name: "ClientAdAccount____relay_model_instance",
                  },
                  kind: "RelayResolver",
                  name: "currency",
                  resolverModule: n(
                    "relay-runtime/experimental",
                  ).resolverDataInjector(
                    n("ClientAdAccount____relay_model_instance.graphql"),
                    n("ClientAdAccount-resolvers").currency,
                    "__relay_model_instance",
                    !0,
                  ),
                  path: "currency",
                },
              ],
              type: "ClientAdAccount",
              abstractKey: null,
            },
          ],
        },
      ],
      type: "IAdAccount",
      abstractKey: "__isIAdAccount",
    };
    a.exports = e;
  },
  null,
);
