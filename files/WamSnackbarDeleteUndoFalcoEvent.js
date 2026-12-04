__d(
  "WamSnackbarDeleteUndoFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8210"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamSnackbarDeleteUndoFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamSnackbarDeleteUndoFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSnackbarDeleteUndoFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSnackbarDeleteUndoFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_snackbar_delete_undo", s, u),
      d = c;
    l.default = d;
  },
  98,
);
