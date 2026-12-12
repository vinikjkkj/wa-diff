__d(
  "WAWebBizBroadcastProAccountInsightsQuery",
  ["WAWebBizBroadcastProAccountInsightsQuery.graphql"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebBizBroadcastProAccountInsightsQuery.graphql"));
    function u(e) {
      var t;
      return (t = e.viewer) == null ||
        (t = t.backing_waba) == null ||
        (t = t.account_insights) == null
        ? void 0
        : t.mm_api_campaigns_insights;
    }
    ((l.accountInsightsQuery = s), (l.getAccountInsights = u));
  },
  98,
);
