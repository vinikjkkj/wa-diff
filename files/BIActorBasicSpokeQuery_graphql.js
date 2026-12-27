__d(
  "BIActorBasicSpokeQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = { defaultValue: null, kind: "LocalArgument", name: "action" },
        t = { defaultValue: null, kind: "LocalArgument", name: "entity_id" },
        n = [
          {
            alias: "data",
            args: [
              { kind: "Variable", name: "action", variableName: "action" },
              {
                kind: "Variable",
                name: "entity_id",
                variableName: "entity_id",
              },
            ],
            concreteType: "XFBSpokesEntityRestrictionInfo",
            kind: "LinkedField",
            name: "xfb_actor_spokes_entity_restriction_info",
            plural: !1,
            selections: [
              {
                alias: "entityType",
                args: null,
                kind: "ScalarField",
                name: "entity_type",
                storageKey: null,
              },
              {
                alias: "isRestricted",
                args: null,
                kind: "ScalarField",
                name: "is_restricted",
                storageKey: null,
              },
              {
                alias: "restrictionType",
                args: null,
                kind: "ScalarField",
                name: "restriction_type",
                storageKey: null,
              },
            ],
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: [e, t],
          kind: "Fragment",
          metadata: null,
          name: "BIActorBasicSpokeQuery",
          selections: n,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [t, e],
          kind: "Operation",
          name: "BIActorBasicSpokeQuery",
          selections: n,
        },
        params: {
          id: "24025468177059596",
          metadata: {},
          name: "BIActorBasicSpokeQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
