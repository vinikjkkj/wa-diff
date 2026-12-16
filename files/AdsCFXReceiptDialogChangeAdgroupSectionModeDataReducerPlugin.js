__d(
  "AdsCFXReceiptDialogChangeAdgroupSectionModeDataReducerPlugin",
  ["AdsCFConstants"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e =
              n.adgroupSectionMode ===
              o("AdsCFConstants").QuickCreateSectionMode
                .CREATE_NEW_ADGROUP_FROM_MOCKUP,
            r = e ? t.initialMockupID : null,
            a = e ? t.initialCreativeImportMockupID : null;
          return babelHelpers.extends({}, t, {
            mockupIDForCreation: r,
            creativeImportMockupID: a,
            useCreativeImportMockupID: e,
          });
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
