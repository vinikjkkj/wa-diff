__d(
  "AdsInsightsColumnPresetSaveToast",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "ColumnSelectorUpdateSuccessToast";
    function u() {
      return {
        "data-testid": "ads-column-preset-save-error-toast",
        id: e,
        cardType: "error",
        canDismiss: !0,
        dismissTimer: 5e3,
        header: s._(/*BTDS*/ ""),
        bodyText: s._(/*BTDS*/ ""),
      };
    }
    ((l.COLUMN_PRESET_SAVE_TOAST_ID = e),
      (l.getColumnPresetSaveErrorToastCard = u));
  },
  226,
);
