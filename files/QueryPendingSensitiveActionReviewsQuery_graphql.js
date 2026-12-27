__d(
  "QueryPendingSensitiveActionReviewsQuery.graphql",
  ["QueryPendingSensitiveActionReviewsQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "reviewedEntId" },
        ],
        t = [{ kind: "Variable", name: "id", variableName: "reviewedEntId" }],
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
          kind: "ScalarField",
          name: "action_type",
          storageKey: null,
        },
        a = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "approval_process",
          storageKey: null,
        },
        i = [r],
        l = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "is_viewer_requestor",
          storageKey: null,
        },
        s = {
          alias: null,
          args: null,
          concreteType: "AdBusiness",
          kind: "LinkedField",
          name: "business",
          plural: !1,
          selections: i,
          storageKey: null,
        },
        u = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "show_passkey_upsell_flow",
          storageKey: null,
        },
        c = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "__typename",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "QueryPendingSensitiveActionReviewsQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "XFBPendingSensitiveActionReviewsConnection",
              kind: "LinkedField",
              name: "xfb_pending_sensitive_action_reviews",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  concreteType: "XFBPendingSensitiveActionReviewsEdge",
                  kind: "LinkedField",
                  name: "edges",
                  plural: !0,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      concreteType: null,
                      kind: "LinkedField",
                      name: "node",
                      plural: !1,
                      selections: [
                        {
                          kind: "InlineFragment",
                          selections: [
                            r,
                            o,
                            a,
                            {
                              alias: null,
                              args: null,
                              concreteType: null,
                              kind: "LinkedField",
                              name: "if_viewer_can_approve",
                              plural: !1,
                              selections: i,
                              storageKey: null,
                            },
                            l,
                            s,
                            u,
                          ],
                          type: "BusinessSensitiveActionReview",
                          abstractKey: "__isBusinessSensitiveActionReview",
                        },
                      ],
                      storageKey: null,
                    },
                  ],
                  storageKey: null,
                },
              ],
              storageKey: null,
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "QueryPendingSensitiveActionReviewsQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "XFBPendingSensitiveActionReviewsConnection",
              kind: "LinkedField",
              name: "xfb_pending_sensitive_action_reviews",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  concreteType: "XFBPendingSensitiveActionReviewsEdge",
                  kind: "LinkedField",
                  name: "edges",
                  plural: !0,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      concreteType: null,
                      kind: "LinkedField",
                      name: "node",
                      plural: !1,
                      selections: [
                        c,
                        r,
                        {
                          kind: "InlineFragment",
                          selections: [
                            o,
                            a,
                            {
                              alias: null,
                              args: null,
                              concreteType: null,
                              kind: "LinkedField",
                              name: "if_viewer_can_approve",
                              plural: !1,
                              selections: [c, r],
                              storageKey: null,
                            },
                            l,
                            s,
                            u,
                          ],
                          type: "BusinessSensitiveActionReview",
                          abstractKey: "__isBusinessSensitiveActionReview",
                        },
                      ],
                      storageKey: null,
                    },
                  ],
                  storageKey: null,
                },
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: n(
            "QueryPendingSensitiveActionReviewsQuery_facebookRelayOperation",
          ),
          metadata: { live: { config_id: "" } },
          name: "QueryPendingSensitiveActionReviewsQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
