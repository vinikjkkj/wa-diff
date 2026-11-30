__d(
  "re-adsMgmtGetChildrenAdgroupIDsForCampaignIDsSelector",
  ["RelayEverywhereFlux", "adsMgmtGetChildrenAdgroupIDsForCampaignIDsSelector"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return o("RelayEverywhereFlux").subscribeWithoutContext(
        o("adsMgmtGetChildrenAdgroupIDsForCampaignIDsSelector")
          .adsMgmtGetChildrenAdgroupIDsForCampaignIDsMapSelector,
        i.id + "-adsMgmtGetChildrenAdgroupIDsForCampaignIDsMapSelector",
        t.throwSuspenseOnLoading === !0,
      );
    }
    l.ads_mgmt_get_children_adgroup_ids_for_campaign_ids_map_selector = e;
  },
  98,
);
