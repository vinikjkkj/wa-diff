__d(
  "WamPostRegPermissionsDialogFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9103"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamPostRegPermissionsDialogFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamPostRegPermissionsDialogFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPostRegPermissionsDialogFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPostRegPermissionsDialogFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_post_reg_permissions_dialog",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
