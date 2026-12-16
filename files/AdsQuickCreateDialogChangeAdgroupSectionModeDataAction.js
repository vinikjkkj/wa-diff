__d(
  "AdsQuickCreateDialogChangeAdgroupSectionModeDataAction",
  [
    "AdsCFReceiptDialogUIDataProvider",
    "AdsCFXReceiptDialogChangeAdgroupSectionModeDataReducerPlugin",
    "AdsCFXReceiptDialogChangeAdgroupSectionModeReducerPlugin",
    "AdsMockupProvider",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsCFXReceiptDialogChangeAdgroupSectionModeDataReducerPlugin"),
            n("AdsMockupProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsCFXReceiptDialogChangeAdgroupSectionModeReducerPlugin"),
            n("AdsCFReceiptDialogUIDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "QUICK_CREATE_DIALOG.CHANGE_ADGROUP_SECTION_MODE",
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
