__d(
  "QueryPendingSensitiveActionReviews",
  [
    "BusinessSensitiveActionApprovalProcess",
    "BusinessSensitiveActionType",
    "QueryPendingSensitiveActionReviewsQuery.graphql",
    "RelayHooks",
    "getJSEnumSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("QueryPendingSensitiveActionReviewsQuery.graphql"));
    function u(e) {
      var t,
        n,
        a = o("RelayHooks").useLazyLoadQuery(
          s,
          { reviewedEntId: e },
          { fetchPolicy: "network-only" },
        );
      return (
        (t =
          (n = a.xfb_pending_sensitive_action_reviews) == null
            ? void 0
            : n.edges) != null
          ? t
          : []
      )
        .map(function (e) {
          return e.node;
        })
        .filter(Boolean)
        .map(function (e) {
          var t, n, o;
          return {
            action_type: r("getJSEnumSafe")(
              r("BusinessSensitiveActionType"),
              e.action_type,
            ),
            review_id: e.id,
            review_type: r("getJSEnumSafe")(
              r("BusinessSensitiveActionApprovalProcess"),
              e.approval_process,
            ),
            is_requestor: (t = e.is_viewer_requestor) != null ? t : !1,
            can_approve: e.if_viewer_can_approve !== null,
            business_id: (n = e.business) == null ? void 0 : n.id,
            show_passkey_upsell_flow:
              (o = e.show_passkey_upsell_flow) != null ? o : !1,
          };
        });
    }
    l.useQueryPendingSensitiveActionReviews = u;
  },
  98,
);
