__d(
  "re-adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsSelector",
  [
    "RelayEverywhereFlux",
    "adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsSelector",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return o("RelayEverywhereFlux").subscribeWithoutContext(
        o("adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsSelector")
          .adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsMapSelector,
        i.id + "-adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsMapSelector",
        t.throwSuspenseOnLoading === !0,
      );
    }
    l.ads_mgmt_get_children_campaign_ids_for_campaign_group_ids_map_selector =
      e;
  },
  98,
);
