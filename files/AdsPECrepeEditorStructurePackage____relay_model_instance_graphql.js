__d(
  "AdsPECrepeEditorStructurePackage____relay_model_instance.graphql",
  [
    "relay-runtime/experimental",
    "AdsPECrepeEditorStructurePackage__id.graphql",
    "AdsPECrepeEditorStructurePackage-resolvers",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      argumentDefinitions: [],
      kind: "Fragment",
      metadata: null,
      name: "AdsPECrepeEditorStructurePackage____relay_model_instance",
      selections: [
        {
          alias: null,
          args: null,
          fragment: {
            args: null,
            kind: "FragmentSpread",
            name: "AdsPECrepeEditorStructurePackage__id",
          },
          kind: "RelayLiveResolver",
          name: "__relay_model_instance",
          resolverModule: n("relay-runtime/experimental").resolverDataInjector(
            n("AdsPECrepeEditorStructurePackage__id.graphql"),
            n("AdsPECrepeEditorStructurePackage-resolvers")
              .AdsPECrepeEditorStructurePackage,
            "id",
            !0,
          ),
          path: "__relay_model_instance",
        },
      ],
      type: "AdsPECrepeEditorStructurePackage",
      abstractKey: null,
    };
    a.exports = e;
  },
  null,
);
