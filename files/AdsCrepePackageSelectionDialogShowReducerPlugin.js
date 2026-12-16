__d(
  "AdsCrepePackageSelectionDialogShowReducerPlugin",
  ["loadCrepePackageSelectionEntryPointStoreUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t) {
          var e = r("loadCrepePackageSelectionEntryPointStoreUtils")();
          return t.merge({
            entryPointReference: e,
            isDialogProcessing: !1,
            isDialogShown: !1,
            isPackageSelectionDialogShown: !0,
          });
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
