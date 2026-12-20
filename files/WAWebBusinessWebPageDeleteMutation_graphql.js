__d(
  "WAWebBusinessWebPageDeleteMutation.graphql",
  ["WAWebBusinessWebPageDeleteMutation_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [{ defaultValue: null, kind: "LocalArgument", name: "input" }],
        t = [
          {
            alias: null,
            args: [
              { kind: "Variable", name: "request", variableName: "input" },
            ],
            concreteType: "XWACustomUrlDeleteResponse",
            kind: "LinkedField",
            name: "xwa_custom_url_delete",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "success",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                concreteType: "XWACustomUrlResponseType",
                kind: "LinkedField",
                name: "custom_urls",
                plural: !0,
                selections: [
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "status",
                    storageKey: null,
                  },
                ],
                storageKey: null,
              },
            ],
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "WAWebBusinessWebPageDeleteMutation",
          selections: t,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "WAWebBusinessWebPageDeleteMutation",
          selections: t,
        },
        params: {
          id: n("WAWebBusinessWebPageDeleteMutation_facebookRelayOperation"),
          metadata: {},
          name: "WAWebBusinessWebPageDeleteMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
