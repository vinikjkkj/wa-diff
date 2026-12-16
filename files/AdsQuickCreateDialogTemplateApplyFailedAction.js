__d(
  "AdsQuickCreateDialogTemplateApplyFailedAction",
  [
    "AdsCFReceiptDialogUIDataProvider",
    "AdsCFXReceiptDialogClearIsProcessingReducerPlugin",
    "AdsToastCardDataProvider",
    "AdsToastCardsAddReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsCFXReceiptDialogClearIsProcessingReducerPlugin"),
            n("AdsCFReceiptDialogUIDataProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsToastCardsAddReducerPlugin"),
            n("AdsToastCardDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsQuickCreateDialogTemplateApplyFailedActionPlugin",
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
