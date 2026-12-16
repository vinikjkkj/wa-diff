__d(
  "AdsQuickCreateDialogChangeCampaignSectionModeDataAction",
  [
    "AdsCFReceiptDialogUIDataProvider",
    "AdsCFXReceiptDialogChangeCampaignSectionModeReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsCFXReceiptDialogChangeCampaignSectionModeReducerPlugin"),
            n("AdsCFReceiptDialogUIDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "QUICK_CREATE_DIALOG.CHANGE_CAMPAIGN_SECTION_MODE",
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
