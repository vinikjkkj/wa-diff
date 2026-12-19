__d(
  "WAWebBizBroadcastProWebOnboardMutation.graphql",
  ["WAWebBizBroadcastProWebOnboardMutation_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "hasOffboarded",
        },
        t = { defaultValue: null, kind: "LocalArgument", name: "requestID" },
        r = { defaultValue: null, kind: "LocalArgument", name: "sessionID" },
        o = [
          {
            alias: null,
            args: [
              {
                fields: [
                  {
                    kind: "Literal",
                    name: "coex_connection_descriptor",
                    value: { product: "BB_PRO", provider_id: "-1" },
                  },
                  {
                    kind: "Variable",
                    name: "has_coex_offboarded_client_status",
                    variableName: "hasOffboarded",
                  },
                  {
                    fields: [
                      {
                        kind: "Variable",
                        name: "request_id",
                        variableName: "requestID",
                      },
                      {
                        kind: "Variable",
                        name: "session_id",
                        variableName: "sessionID",
                      },
                    ],
                    kind: "ObjectValue",
                    name: "logging_context",
                  },
                  {
                    kind: "Literal",
                    name: "onboarding_context",
                    value: { onboarding_surface: "BB_PRO" },
                  },
                ],
                kind: "ObjectValue",
                name: "request",
              },
            ],
            concreteType: "CoexUnifiedOnboardingResponse",
            kind: "LinkedField",
            name: "coex_unified_onboarding",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "companion_pairing_info",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "onboarded_product_surfaces",
                storageKey: null,
              },
            ],
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: [e, t, r],
          kind: "Fragment",
          metadata: null,
          name: "WAWebBizBroadcastProWebOnboardMutation",
          selections: o,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [r, t, e],
          kind: "Operation",
          name: "WAWebBizBroadcastProWebOnboardMutation",
          selections: o,
        },
        params: {
          id: n(
            "WAWebBizBroadcastProWebOnboardMutation_facebookRelayOperation",
          ),
          metadata: {},
          name: "WAWebBizBroadcastProWebOnboardMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
