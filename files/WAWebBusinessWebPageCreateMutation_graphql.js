__d(
  "WAWebBusinessWebPageCreateMutation.graphql",
  ["WAWebBusinessWebPageCreateMutation_facebookRelayOperation"],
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
            concreteType: "XWACustomUrlCreateResponse",
            kind: "LinkedField",
            name: "xwa_custom_url_create",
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
          name: "WAWebBusinessWebPageCreateMutation",
          selections: t,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "WAWebBusinessWebPageCreateMutation",
          selections: t,
        },
        params: {
          id: n("WAWebBusinessWebPageCreateMutation_facebookRelayOperation"),
          metadata: {},
          name: "WAWebBusinessWebPageCreateMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
