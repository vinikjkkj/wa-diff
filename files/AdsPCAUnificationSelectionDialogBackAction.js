__d(
  "AdsPCAUnificationSelectionDialogBackAction",
  [
    "AdsCFReceiptDialogUIDataProvider",
    "AdsPCAUnificationSelectionDialogBackReducerPlugin",
    "Laminar",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsPCAUnificationSelectionDialogBackReducerPlugin"),
            n("AdsCFReceiptDialogUIDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsPCAUnificationSelectionDialogBackActionPlugin",
      void 0,
      function () {
        return r("vulture")("cxEnaresxBCTxZ-pUp-gPMRTLZg=");
      },
      function (e) {
        return function (n, r) {
          e(n, r);
        };
      },
    );
    i.exports = e;
  },
  34,
);
