__d(
  "AdAccountNamespace____relay_model_instance.graphql",
  [
    "relay-runtime/experimental",
    "AdAccountNamespace__id.graphql",
    "RelayEverywhereAdAccount-resolvers",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      argumentDefinitions: [],
      kind: "Fragment",
      metadata: null,
      name: "AdAccountNamespace____relay_model_instance",
      selections: [
        {
          alias: null,
          args: null,
          fragment: {
            args: null,
            kind: "FragmentSpread",
            name: "AdAccountNamespace__id",
          },
          kind: "RelayLiveResolver",
          name: "__relay_model_instance",
          resolverModule: n("relay-runtime/experimental").resolverDataInjector(
            n("AdAccountNamespace__id.graphql"),
            n("RelayEverywhereAdAccount-resolvers").AdAccountNamespace,
            "id",
            !0,
          ),
          path: "__relay_model_instance",
        },
      ],
      type: "AdAccountNamespace",
      abstractKey: null,
    };
    a.exports = e;
  },
  null,
);
