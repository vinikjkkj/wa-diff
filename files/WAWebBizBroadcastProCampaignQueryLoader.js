__d(
  "WAWebBizBroadcastProCampaignQueryLoader",
  [
    "CometRelay",
    "WAWebBizBroadcastProCampaignTableQuery",
    "WAWebBusinessBroadcastsGatingUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 50;
    function s(e) {
      return o("CometRelay").loadQuery(
        e,
        o("WAWebBizBroadcastProCampaignTableQuery").proCampaignTableQuery,
        u(),
        { fetchPolicy: "network-only" },
      );
    }
    function u() {
      return {
        after: null,
        first: e,
        includeIssues: o(
          "WAWebBusinessBroadcastsGatingUtils",
        ).isBizBroadcastProCampaignIssuesEnabled(),
      };
    }
    ((l.PRO_CAMPAIGN_QUERY_PAGE_SIZE = e),
      (l.preloadProCampaignQuery = s),
      (l.getProCampaignTableQueryVariables = u));
  },
  98,
);
