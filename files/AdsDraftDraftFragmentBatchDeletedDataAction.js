__d(
  "AdsDraftDraftFragmentBatchDeletedDataAction",
  [
    "AdsAdBuilderDeleteDraftProvider",
    "AdsAdBuilderDeleteDraftReducerPlugins",
    "AdsDraftFragmentValidationProvider",
    "AdsDraftFragmentValidationReducerPlugins",
    "AdsMgmtAdgroupSelectionProvider",
    "AdsMgmtAdgroupSelectionReducerPlugins",
    "AdsMgmtCampaignGroupSelectionProvider",
    "AdsMgmtCampaignGroupSelectionReducerPlugins",
    "AdsMgmtCampaignSelectionProvider",
    "AdsMgmtCampaignSelectionReducerPlugins",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsAdBuilderDeleteDraftReducerPlugins")
              .onAdsDraftDraftFragmentBatchDeleted,
            n("AdsAdBuilderDeleteDraftProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsDraftFragmentValidationReducerPlugins")
              .handleFragmentBatchDeleted,
            n("AdsDraftFragmentValidationProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsMgmtAdgroupSelectionReducerPlugins")
              .AdsDraftDraftFragmentBatchDeletedReducerPlugin,
            n("AdsMgmtAdgroupSelectionProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsMgmtCampaignGroupSelectionReducerPlugins")
              .AdsDraftDraftFragmentBatchDeletedReducerPlugin,
            n("AdsMgmtCampaignGroupSelectionProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsMgmtCampaignSelectionReducerPlugins")
              .AdsDraftDraftFragmentBatchDeletedReducerPlugin,
            n("AdsMgmtCampaignSelectionProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsDraft.DRAFT_FRAGMENT.BATCH_DELETED",
      void 0,
      void 0,
      function (e) {
        return function (n, r) {
          e(n, r);
        };
      },
    );
    a.exports = e;
  },
  null,
);
