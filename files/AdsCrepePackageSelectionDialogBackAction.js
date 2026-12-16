__d(
  "AdsCrepePackageSelectionDialogBackAction",
  [
    "AdsCFReceiptDialogUIDataProvider",
    "AdsCrepePackageSelectionDialogBackReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsCrepePackageSelectionDialogBackReducerPlugin"),
            n("AdsCFReceiptDialogUIDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsCrepePackageSelectionDialogBackActionPlugin",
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
