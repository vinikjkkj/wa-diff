__d(
  "AdsQuickCreateDialogChangeCampaignGroupSectionModeDataAction",
  [
    "AdsCFReceiptDialogUIDataProvider",
    "AdsCFXReceiptDialogChangeCampaignGroupSectionModeReducerPlugin",
    "AdsCreativeTestingSelectionDataProvider",
    "AdsCreativeTestingSelectionReducerPlugins",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsCFXReceiptDialogChangeCampaignGroupSectionModeReducerPlugin"),
            n("AdsCFReceiptDialogUIDataProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsCreativeTestingSelectionReducerPlugins")
              .AdsCreativeTestingClearSelectionReducerPlugin,
            n("AdsCreativeTestingSelectionDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "QUICK_CREATE_DIALOG.CHANGE_CAMPAIGN_GROUP_SECTION_MODE",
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
