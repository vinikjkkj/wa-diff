__d(
  "WamGuestNotifPermissionDialogResultFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8297"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamGuestNotifPermissionDialogResultFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGuestNotifPermissionDialogResultFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamGuestNotifPermissionDialogResultFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_guest_notif_permission_dialog_result",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
