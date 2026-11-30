__d(
  "re-AdsCampaignStructureSelectors",
  ["AdsCampaignStructureSelectors", "RelayEverywhereFlux"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return o("RelayEverywhereFlux").subscribeWithoutContext(
        o("AdsCampaignStructureSelectors").adsDraftFragmentGroupsSelector,
        i.id + "-adsDraftFragmentGroupsSelector",
        t.throwSuspenseOnLoading === !0,
      );
    }
    function s(e, t) {
      return o("RelayEverywhereFlux").subscribeWithoutContext(
        o("AdsCampaignStructureSelectors").getSelectedFlatTreeItemsSelector,
        i.id + "-getSelectedFlatTreeItemsSelector",
        t.throwSuspenseOnLoading === !0,
      );
    }
    function u(e, t) {
      return o("RelayEverywhereFlux").subscribeWithoutContext(
        o("AdsCampaignStructureSelectors").getSelectedFlatTreeItemsSelector,
        i.id + "-getSelectedFlatTreeItemsSelector",
        t.throwSuspenseOnLoading === !0,
      );
    }
    function c(e, t) {
      return o("RelayEverywhereFlux").subscribeWithoutContext(
        o("AdsCampaignStructureSelectors").getFlattenedCampaignGroups,
        i.id + "-getFlattenedCampaignGroups",
        t.throwSuspenseOnLoading === !0,
      );
    }
    ((l.ads_draft_fragment_groups_selector = e),
      (l.get_tree_items_v3_count_selector = s),
      (l.get_selected_flat_tree_items_selector = u),
      (l.get_flattened_campaign_groups_selector = c));
  },
  98,
);
