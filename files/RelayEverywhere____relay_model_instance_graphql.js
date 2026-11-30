__d(
  "RelayEverywhere____relay_model_instance.graphql",
  [
    "relay-runtime/experimental",
    "RelayEverywhere__id.graphql",
    "RelayEverywhere-resolvers",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      argumentDefinitions: [],
      kind: "Fragment",
      metadata: null,
      name: "RelayEverywhere____relay_model_instance",
      selections: [
        {
          alias: null,
          args: null,
          fragment: {
            args: null,
            kind: "FragmentSpread",
            name: "RelayEverywhere__id",
          },
          kind: "RelayLiveResolver",
          name: "__relay_model_instance",
          resolverModule: n("relay-runtime/experimental").resolverDataInjector(
            n("RelayEverywhere__id.graphql"),
            n("RelayEverywhere-resolvers").RelayEverywhere,
            "id",
            !0,
          ),
          path: "__relay_model_instance",
        },
      ],
      type: "RelayEverywhere",
      abstractKey: null,
    };
    a.exports = e;
  },
  null,
);
