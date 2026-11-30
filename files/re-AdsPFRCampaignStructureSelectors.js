__d(
  "re-AdsPFRCampaignStructureSelectors",
  ["AdsPFRCampaignStructureSelectors", "RelayEverywhereFlux"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return o("RelayEverywhereFlux").subscribeWithoutContext(
        o("AdsPFRCampaignStructureSelectors")
          .campaignStructurePFRCampaignGroupIDsSelector,
        i.id + "-campaignStructurePFRCampaignGroupIDsSelector",
        t.throwSuspenseOnLoading === !0,
      );
    }
    l.campaign_structure_pfr_campaign_group_ids_selector = e;
  },
  98,
);
