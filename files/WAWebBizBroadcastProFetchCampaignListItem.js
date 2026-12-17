__d(
  "WAWebBizBroadcastProFetchCampaignListItem",
  [
    "CometRelay",
    "WAWebBizBroadcastProCampaignDetailsFromMessageQuery.graphql",
    "WAWebBizBroadcastProCampaignTableData",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      var n,
        a = await o("CometRelay")
          .fetchQuery(
            e,
            r("WAWebBizBroadcastProCampaignDetailsFromMessageQuery.graphql"),
            { campaignId: t },
            { fetchPolicy: "network-only" },
          )
          .toPromise();
      return r("nullthrows")(
        o("WAWebBizBroadcastProCampaignTableData").deriveProCampaignListItems([
          a == null || (n = a.node) == null
            ? void 0
            : n.WAWebBizBroadcastProCampaignTableData_campaign,
        ])[0],
        "BB Pro campaign details are unavailable",
      );
    }
    l.fetchProCampaignListItem = e;
  },
  98,
);
