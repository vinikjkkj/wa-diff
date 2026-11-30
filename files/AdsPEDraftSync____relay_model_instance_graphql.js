__d(
  "AdsPEDraftSync____relay_model_instance.graphql",
  [
    "relay-runtime/experimental",
    "AdsPEDraftSync__id.graphql",
    "AdsPEDraftSync-resolvers",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      argumentDefinitions: [],
      kind: "Fragment",
      metadata: null,
      name: "AdsPEDraftSync____relay_model_instance",
      selections: [
        {
          alias: null,
          args: null,
          fragment: {
            args: null,
            kind: "FragmentSpread",
            name: "AdsPEDraftSync__id",
          },
          kind: "RelayLiveResolver",
          name: "__relay_model_instance",
          resolverModule: n("relay-runtime/experimental").resolverDataInjector(
            n("AdsPEDraftSync__id.graphql"),
            n("AdsPEDraftSync-resolvers").AdsPEDraftSync,
            "id",
            !0,
          ),
          path: "__relay_model_instance",
        },
      ],
      type: "AdsPEDraftSync",
      abstractKey: null,
    };
    a.exports = e;
  },
  null,
);
